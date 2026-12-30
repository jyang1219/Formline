import {bodyProfile} from './body.js'
import {oval,hipLevel} from './lower.js'
const {sin,cos,min,max,abs,PI}=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>max(0,min(1,x))
const smooth=x=>(x=clamp(x),x*x*(3-2*x))
// A smooth outer envelope keeps a garment larger than both the body and
// the pattern without a kink at the point where the cloth takes up slack.
const envelope=(a,b)=>max(a,b)+.35*max(0,1-abs(a-b)/1.4)**2
const seq=(length,fn)=>Array.from({length},(_,i)=>fn(i))

// A continuous waist and seat. The two leg rings share the entire curved
// crotch seam. Each boundary edge of this surface belongs to the waistband
// or one of the two leg openings, never to a hinge disguised as a seam.
export function pantsSpec(d,form){
 const profile=form?.leg?form:bodyProfile(d.body,d.bodyWaist,d.bodyHip,'pants')
 const m=d.dims,xyz=[],pins=[],regions=[],links=[],tri=[],fields=[],paths=[],tone=[],rib=[]
 function pt(x,h,z,w,region,shade=1,knit=0){
  const i=pins.length
  xyz.push(x,-h,z);pins.push(w);regions.push(region);tone.push(shade);rib.push(knit)
  return i
 }
 function surface(rows,side,label){
  const n=rows[0].length
  for(let r=0;r<rows.length;r++)for(let j=0;j<n;j++){
   const k=(j+1)%n,a=rows[r][j],b=rows[r][k],c=rows[r+1]?.[j],e=rows[r+1]?.[k]
   if(!side||r>0){
    links.push([a,b,'stretch'],[a,rows[r][(j+2)%n],'bend'])
   }
   if(c!=null){
    links.push([a,c,'stretch'],[a,e,'shear'],[b,c,'shear'])
    if(side<0)tri.push(a,b,c,b,e,c)
    else tri.push(a,c,b,b,c,e)
    const key=label(r,j)
    fields.push(key,key)
   }
   if(rows[r+2])links.push([a,rows[r+2][j],'bend'])
  }
 }
 const N=48,K=36,B=3,H=10,C=16,L=29
 // Front rise follows a curve around the seat. Include the saddle's
 // horizontal run, then share extra rise between the waist and crotch.
 const riseArc=7.6
 // When the wearer stretches an undersized pair, the belt rides toward
 // the natural waist and the rise draws closer to the body. Both offsets
 // saturate smoothly instead of clipping several sizes to one silhouette.
 const beltPull=1.78*Math.tanh(max(0,profile.waist-m.waist)/30)
 const seatPull=1.53*Math.tanh(max(0,profile.hip+5-m.hip)/30)
 const top=max(40,68.8+riseArc-m.rise-.48*max(0,28-m.rise))-beltPull
 const crotch=68.8+.82*max(0,m.rise-36.4)-seatPull
 const hip=min(crotch-5.8,max(hipLevel+1.5,top+m.band+5.6))
 const desired=crotch+m.inseam
 const slack=max(0,desired-144)
 const bottom=desired-.82*slack
 // A long hem rides gently up the instep. Keep the inside seam length
 // at its full drop rather than expanding the entire cuff over the foot.
 const instep=1.65*Math.tanh(slack/4)*(1-.75*smooth((m.opening-40)/20))
 // Stretch of the elastic flattens its gathers. A larger relaxed waist
 // shows more gathering even while the garment still hugs the mannequin.
 const fullness=smooth((m.waist-profile.waist+4)/12)
 const material=max(.64,min(1.4,1-(d.weight-300)/600))
 // Blend the worn waist and hip contours over the full yoke. Starting
 // from the relaxed waist below the band and clipping to the form would
 // compress most of the flare into a couple of rows just above the hip.
 const [waistX,waistZ]=oval(m.waist,.727),[hipX,hipZ]=oval(m.hip,.763)
 const [topX,topZ]=profile.section(-top)
 const [seatX,seatZ]=profile.section(-hip)
 const startX=max(waistX,topX+.43),startZ=max(waistZ,topZ+.42)
 const endX=max(hipX,seatX+.74),endZ=max(hipZ,seatZ+.73)
 const seat=seq(C+1,r=>seq(N,j=>{
  const side=j<=N/2?1:-1,k=j<=N/2?j:N-j
  const u=(k-12)/12,s=r<=B?0:smooth((r-B)/(H-B))
  const t=clamp((r-H)/(C-H)),v=smooth(t)
  const a=u*PI*(.5+.22*v),c=cos(a),w=-sin(a)
  const h=r<=B?top+m.band*r/B:r<=H?mix(top+m.band,hip,(r-B)/(H-B)):mix(hip,crotch,t)-3.65*v*u*u
  const fit=smooth((h-top-.32*m.band)/(hip-top-.32*m.band))
  const wx=mix(startX,endX,fit),wz=mix(startZ,endZ,fit)
  const [bx,bz,b0]=profile.section(-h)
  const [lx,lz,rx,rz]=profile.leg(h)
  const outside=max(lx+rx+.78,m.thigh*.304)
  const arc=PI*(.5+.22*v)
  const x=mix(envelope(wx,bx+.64),outside,v)*(c-cos(arc))/(1-cos(arc))
  const z=mix(envelope(wz,bz+.63),max(m.thigh*.173,rz+1),v)
  const crease=sin(9*a+.23*side)+.6*cos(15*a-.35*t)
  const gathers=(.055+.39*fullness)*(1-s)*smooth((r-1)/3)
  const ripple=(gathers+.075*s+.055*v)*material*crease
  const shade=1-(r===B?.21:0)-.06*(1-s)-.12*v*u**4
  return pt(side*max(0,x+ripple*c*(1-u*u)),h+.06*s*sin(a*4),mix(b0,lz,v)+(z+ripple)*w,r===0?1:r<=B?.54:r<6?.11:.028,3,shade,r<=B?1:0)
 }))
 surface(seat,0,(r,j)=>r<B?'band':r<B+3?'waist':r>C-4||j===0||j===N-1?'rise':'hip')
 const path=(ids,type='seam',closed=false)=>paths.push({ids,type,closed})
 path(seat[0],'edge',true);path(seat[B],'rib',true)
 for(const j of [0,24])path(seat.slice(B).map(row=>row[j]))
 const rear=seat[C][24],front=seat[C][0]
 const bridge=[rear,...seq(K-25,i=>{
  const f=(i+1)/(K-24),z=mix(xyz[rear*3+2],xyz[front*3+2],f)
  return pt(0,crotch-3.65*(1-2*f)**2,z,.085,3,.74)
 }),front]
 for(let i=1;i<bridge.length;i++){
  links.push([bridge[i-1],bridge[i],'seam'])
  if(i>1)links.push([bridge[i-2],bridge[i],'bend'])
 }
 const [kneeX]=profile.leg(101),[ankleX]=profile.leg(136)
 const legs=[]
 for(const side of [-1,1]){
  const first=[...seq(25,i=>seat[C][(N+side*i)%N]),...bridge.slice(1,-1)]
  const rows=[first]
  for(let r=1;r<=L;r++){
   const t=r/L,fall=smooth((t-.05)/.37)
   rows.push(seq(K,j=>{
    const a=(j-12)*PI*2/K,c=cos(a),s=-sin(a)
    const phase=side*.34
    const kneeH=min(104,mix(crotch,bottom,.55))
    const height=r<=13?mix(crotch,kneeH,r/13):r<L?mix(kneeH,bottom-1.95,(r-13)/(L-14)):bottom
    const start=first[j]*3
    const f=smooth(r/5)
    const h=height+(-xyz[start+1]-crotch)*(1-f)+(.11*sin(3*a+side)+.04*cos(7*a))*t-instep*smooth((t-.80)/.20)*max(0,s)**2
    const [cx,cz,rx,rz]=profile.leg(h)
    const circle=r<=13?mix(m.thigh,m.knee,smooth(r/13)):mix(m.knee,m.opening,(r-13)/(L-13))
    const ease=clamp((circle-2*PI*(rx+rz)*.5+2)/18)
    const w=envelope(rx+.82,circle*.151),z=envelope(rz+.85,circle*.166)
    // Free panels fall more vertically than the leg. The ankle and
    // heel are contact limits, not control points for every loose cut.
    const hang=fall*ease*.72
    const axis=mix(cx,mix(kneeX,ankleX,smooth((h-92)/52)),hang)
    const depth=mix(cz,.62-.86*smooth((h-93)/42),hang*(1-smooth((h-136)/10)))
    const lateral=envelope(axis,w+.86+.32*fall)
    const gathering=(.06+.12*ease+.32*Math.tanh(slack/10))*smooth((t-.68)/.26)*(1-smooth((t-.92)/.08))
    const diagonal=sin(37*t+2.5*sin(a)-phase)+.27*sin(51*t-3.7*sin(a)+phase)
    const crease=.10*cos(6*a+phase+.42*sin(8*t))+.14*sin(4*a+.4*side+t)
    // A pressed centre ridge follows the grain through the knee. It is in
    // the physical mesh and can flatten or buckle during contact.
    const press=smooth((t-.05)/.26)*abs(s)**26
    const wave=(.22*press+gathering*diagonal+crease*(.52+.64*ease)+.11*Math.exp(-((t-.49)**2)*160)*sin(t*44-a*2))*material
    const dx=max(.68,lateral+(w+wave)*c)
    const dz=depth+(z+wave)*s
    const blend=1-(1-min(1,r/6))**2
    const light=(1-.2*max(0,-c)**3)*(1-(r===L-1?.14:0))*(1+.047*press)
    return pt(mix(xyz[start],side*dx,blend),h,mix(xyz[start+2],dz,blend),.009+.046*(1-f),4*side,light)
   }))
  }
  surface(rows,side,r=>r<6?'thigh':r===6||r===7?'inseam':r<17?'knee':r<L-4?'inseam':'opening')
  path(rows[L-1],'seam',true);path(rows[L],'edge',true)
  path([...seat.slice(B).map(a=>a[side>0?12:36]),...rows.slice(1).map(row=>row[12])])
  path(rows.map(row=>row[30]))
  legs.push(rows)
 }
 const anchors={band:seat[2][0],waist:seat[0][3],hip:seat[10][5],rise:seat[14][0],thigh:legs[1][4][3],knee:legs[1][13][3],inseam:legs[1][20][34],opening:legs[1][L][3]}
 return {kind:'pants',rest:new Float32Array(xyz),pins:new Float32Array(pins),regions:new Int8Array(regions),links,tri:new Uint16Array(tri),fields,tone,rib,seat,legs,paths,anchors,sleeves:[],torso:seat,hood:[]}
}
