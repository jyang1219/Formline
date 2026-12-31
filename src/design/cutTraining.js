// Rebuild with: node src/design/cutTraining.js
// Small conditional measurement decoders. Each learns the joint response of
// a relaxed US M block to nine normalized fit / style coordinates. The data
// below are synthetic drafting priors with variation in ease and trim. They
// are not factory specifications, body scans, or photographs. No user data.
// Only cutModel.js is shipped to clients, and sampling stays on the device.
import {writeFileSync} from 'node:fs'

let state=817941
const uniform=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
const rnd=()=>2*uniform()-1
const noise=()=>(rnd()+rnd()+rnd())*.45

function simulate(kind,x){
 if(kind==='pants'){
  const [ease,length,rise,volume,cut,flare,belt,waist,opening]=x
  const hip=109+8.5*ease+1.2*volume+noise()
  const thigh=64+.51*(hip-109)+3.7*volume+1.8*cut+noise()
  const knee=45+.34*(thigh-64)+10*cut+1.4*ease+noise()
  return {
   waist:85+2.2*ease+3.7*waist-1.2*rise+noise(),hip,
   rise:30+4.8*rise+ease+.5*volume+noise()*.45,
   inseam:77+12*length-.75*rise+noise(),thigh,knee,
   opening:Math.min(knee+4,42+.85*(knee-45)+3.5*cut+5*flare+2.4*opening+noise()),
   band:4.3+1.55*belt+.4*rise+noise()*.2
  }
 }
 const [ease,length,drop,arm,volume,rib,neck,pouch,sweep]=x
 const hood=kind==='hoodie',tee=kind==='tee'
 const chest=(hood?117:tee?110:113)+11.7*ease+1.5*drop+noise()
 const shoulder=(hood?52:tee?48:49)+.32*(chest-(hood?117:tee?110:113))+4.6*drop+noise()*.7
 return {
  length:(tee?69:68)+12.2*length+1.5*ease-1.1*drop*Math.abs(length)+noise(),
  chest,hem:chest-(tee?1:hood?2.2:5)+5.7*sweep+(length<0?-2*length:0)+noise(),
  shoulder,
  sleeve:tee?22+7.3*arm+volume+noise()*.6:60.4+6.5*arm-.43*(shoulder-52)+1.2*volume+noise()*.6,
  cuff:(tee?18:9.9)+(tee?3.5:1.5)*volume+(tee?1.8:.55)*ease+noise()*.25,
  ...(hood?{
   hood:37+4.5*neck+ease+noise()*.5,pocket:34.2+.19*(chest-117)+5.2*pouch+Math.min(length,0)*2.3+noise()*.5
  }:{neck:19+2.7*neck+.48*ease+noise()*.3}),
  band:(tee?2:hood?5.9:6.5)+(tee?0.85:2.25)*rib+noise()*.2
 }
}

// One hidden tanh layer and a linear multi-output head. Normalize each
// output separately so small trim dimensions count as much as body length.
function fit(kind){
 const hidden=16,samples=10240,batch=64
 const rows=Array.from({length:samples},()=>{
  const x=Array.from({length:9},rnd)
  return {x,y:simulate(kind,x)}
 })
 const keys=Object.keys(rows[0].y),m=keys.length
 const avg=keys.map(k=>rows.reduce((s,row)=>s+row.y[k],0)/samples)
 const scale=keys.map((k,i)=>Math.sqrt(rows.reduce((s,row)=>s+(row.y[k]-avg[i])**2,0)/samples))
 for(const r of rows)r.y=keys.map((k,i)=>(r.y[k]-avg[i])/scale[i])
 const head=hidden*10
 const n=head+m*(hidden+1)
 const w=Float64Array.from({length:n},()=>rnd()*.26)
 const a=new Float64Array(n),b=a.slice(),grad=a.slice(),h=new Float64Array(hidden),dh=h.slice()
 for(let step=1;step<=1000;step++){
  grad.fill(0)
  for(let j=0;j<batch;j++){
   const {x,y}=rows[Math.floor(uniform()*samples)]
   for(let i=0;i<hidden;i++){
    let s=w[10*i+9]
    for(let u=0;u<9;u++)s+=w[10*i+u]*x[u]
    h[i]=Math.tanh(s)
   }
   dh.fill(0)
   for(let k=0;k<m;k++){
    const p=head+k*(hidden+1)
    let diff=w[p+hidden]-y[k]
    for(let i=0;i<hidden;i++)diff+=w[p+i]*h[i]
    for(let i=0;i<hidden;i++){
     grad[p+i]+=diff*h[i]
     dh[i]+=diff*w[p+i]
    }
    grad[p+hidden]+=diff
   }
   for(let i=0;i<hidden;i++){
    const delta=dh[i]*(1-h[i]*h[i])
    for(let u=0;u<9;u++)grad[i*10+u]+=delta*x[u]
    grad[i*10+9]+=delta
   }
  }
  const rate=.012*(1-.93*step/1000)
  for(let k=0;k<n;k++){
   const g=grad[k]/batch
   a[k]=.9*a[k]+.1*g
   b[k]=.999*b[k]+.001*g*g
   w[k]-=rate*a[k]/(Math.sqrt(b[k])+1e-8)
  }
 }
 const rounded=array=>Array.from(array,v=>+v.toFixed(5))
 return {
  hidden:Array.from({length:hidden},(_,i)=>rounded(w.slice(i*10,i*10+10))),
  outputs:Object.fromEntries(keys.map((key,k)=>{
   const p=head+k*(hidden+1)
   return [key,rounded([...w.slice(p,p+hidden).map(v=>scale[k]*v),avg[k]+scale[k]*w[p+hidden]])]
  }))
 }
}
const models=Object.fromEntries(['tee','hoodie','sweater','pants'].map(kind=>[kind,fit(kind)]))
const body=JSON.stringify(models,null,1).replace(/\[\s+([-\d.,\s]+)\]/g,(_,numbers)=>'['+numbers.replace(/\s/g,'')+']')
writeFileSync(new URL('./cutModel.js',import.meta.url),'// Generated from synthetic drafting priors by cutTraining.js.\nexport default '+body+'\n')
