import {isFT400,terryRatio} from './terry.js'
import {fabricResponse} from './calibration.js'

const {abs,min,max,sqrt,floor}=Math
const bound=(x,a,b)=>max(a,min(b,x))

// A rectangular sampling of a shaped 2D cut. Textile coordinates may be
// skewed, tapered or curved. Turn the last diagonal in towards the panel so
// that two sewn borders meeting at the corner never form a duplicate face
// with their lining. The facing is +Z for a panel
// ordered left to right and then top to bottom in world space.
export function triangulate(cols,rows){
 const ix=new Uint32Array(6*(cols-1)*(rows-1))
 let k=0
 for(let r=0;r<rows-1;r++)for(let j=0;j<cols-1;j++){
  const a=r*cols+j,b=a+1,c=a+cols,d=c+1
  if(r===rows-2&&j===cols-2){
   ix[k++]=a;ix[k++]=c;ix[k++]=d
   ix[k++]=a;ix[k++]=d;ix[k++]=b
  }else{
   ix[k++]=a;ix[k++]=c;ix[k++]=b
   ix[k++]=b;ix[k++]=c;ix[k++]=d
  }
 }
 return ix
}

// Eliminate the zero-length seam constraints before solving. A three-way
// join has one mass and one velocity even when the source panels have
// different grain directions and rest lengths along their sewn edges.
function stitch(panels,seams){
 let n=0
 const maps=panels.map(({cols,rows,xy,xyz,pins})=>{
  const count=cols*rows
  if(!Number.isInteger(cols)||!Number.isInteger(rows)||cols<2||rows<2||
     xy.length!==2*count||xyz.length!==3*count||(pins&&pins.length!==count))
   throw new RangeError('Invalid cut-panel grid')
  const ids=new Uint32Array(count)
  for(let i=0;i<count;i++)ids[i]=n++
  return ids
 })
 const parent=new Uint32Array(n),index=new Int32Array(n).fill(-1)
 for(let i=0;i<n;i++)parent[i]=i
 function root(i){
  while(i!==parent[i])i=parent[i]=parent[parent[i]]
  return i
 }
 for(const [a,i,b,j] of seams){
  const x=maps[a]?.[i],y=maps[b]?.[j]
  if(x==null||y==null)throw new RangeError('Stitch lies outside cut panel')
  const l=root(x),r=root(y)
  parent[max(l,r)]=min(l,r)
 }
 let count=0
 for(const ids of maps)for(let i=0;i<ids.length;i++){
  const id=root(ids[i])
  if(index[id]===-1)index[id]=count++
  ids[i]=index[id]
 }
 return {maps,count}
}

// Lump area to vertices. The flat pattern supplies all rest distances,
// irrespective of how far the initial fold moves a point in world space.
function build(panels,maps,count,material){
 const mass=new Float32Array(count),pin=new Float32Array(count)
 const rest=new Float32Array(3*count),weights=new Float32Array(count)
 const bars=[],hinges=[]
 for(let panel=0;panel<panels.length;panel++){
  const {cols,rows,xy,xyz,pins}=panels[panel],ids=maps[panel]
  const triangles=triangulate(cols,rows)
  const directional=material.terry&&!panels[panel].rib
  const area=new Float32Array(ids.length)
  const twice=(a,b,c)=>(xy[2*b]-xy[2*a])*(xy[2*c+1]-xy[2*a+1])
                       -(xy[2*b+1]-xy[2*a+1])*(xy[2*c]-xy[2*a])
  for(let t=0;t<triangles.length;t+=3){
   const a=triangles[t],b=triangles[t+1],c=triangles[t+2],w=abs(twice(a,b,c))/6
   area[a]+=w;area[b]+=w;area[c]+=w
  }
  for(let i=0;i<ids.length;i++){
   const id=ids[i],p=bound(pins?.[i]??0,0,1),m=max(.001,area[i])
   mass[id]+=m
   // At a seam a fixed support takes priority over a free partner.
   if(p===1&&pin[id]!==1){
    weights[id]=rest[id*3]=rest[id*3+1]=rest[id*3+2]=0
   }
   if(pin[id]===1&&p!==1)continue
   pin[id]=max(pin[id],p)
   const w=m*(1+8*p)
   weights[id]+=w
   for(let j=0;j<3;j++)rest[3*id+j]+=xyz[3*i+j]*w
  }
  function bar(a,b,shear){
   if(ids[a]===ids[b])return
   const x=xy[2*a]-xy[2*b],y=xy[2*a+1]-xy[2*b+1],length=sqrt(x*x+y*y)
   if(!(length>.0001))return
   // Use the same course/wale ratio as the worn shell, in each
   // piece's flat chart. The bias links and rib trim are separate.
   const gain=directional&&!shear?terryRatio**(.5-y*y/(length*length)):1
   bars.push(ids[a],ids[b],length,(shear?1.48:.067)*material.compliance*gain)
  }
  // Quadratic bending energy at edge AB. The two opposite vertices C,D
  // intersect the edge at the same barycentric point when unfolded. Their
  // weighted residual vanishes for every rigid transform of the flat cut.
  function hinge(a,b,c,d){
   const x=xy[2*b]-xy[2*a],y=xy[2*b+1]-xy[2*a+1],l2=x*x+y*y
   const hc=abs(twice(a,b,c)),hd=abs(twice(a,b,d))
   if(min(l2,hc,hd)<1e-6)return
   const u=hd/(hc+hd),v=1-u
   const t=((u*xy[2*c]+v*xy[2*d]-xy[2*a])*x+(u*xy[2*c+1]+v*xy[2*d+1]-xy[2*a+1])*y)/l2
   if(t<-.5||t>1.5)return
   const span=(hc+hd)*.5/sqrt(l2)
   const grain=material.grain**(x*x/l2-.5)
   const stiffness=bound(.104*grain/(max(.6,span)*material.compliance),.032,.32)
   hinges.push(ids[a],ids[b],ids[c],ids[d],t-1,-t,u,v,stiffness)
  }
  for(let r=0;r<rows;r++)for(let j=0;j<cols;j++){
   const i=r*cols+j,turn=r===rows-2&&j===cols-2
   if(j+1<cols){
    bar(i,i+1,false)
    if(r&&r+1<rows)hinge(i,i+1,i-cols+1,turn?i+cols+1:i+cols)
   }
   if(r+1<rows){
    bar(i,i+cols,false)
    if(j&&j+1<cols)hinge(i,i+cols,i+cols-1,turn?i+cols+1:i+1)
    if(j+1<cols){
     bar(i+1,i+cols,true)
     // Symmetric bias restraint keeps the cut free of diagonal drift.
     bar(i,i+cols+1,true)
     if(turn)hinge(i,i+cols+1,i+1,i+cols)
     else hinge(i+1,i+cols,i,i+cols+1)
    }
   }
  }
 }
 let total=0
 for(let i=0;i<count;i++)total+=mass[i]
 const inv=new Float32Array(count)
 for(let i=0;i<count;i++){
  inv[i]=(1-pin[i])*bound(total/count/mass[i],.25,3)
  for(let j=0;j<3;j++)rest[3*i+j]/=weights[i]
 }
 // Pack the per-iteration stencils and precompute diagonal denominators.
 for(let k=0;k<hinges.length;k+=9){
  let s=0
  for(let j=0;j<4;j++)s+=inv[hinges[k+j]]*hinges[k+4+j]**2
  hinges[k+8]/=max(s,.1)
 }
 return {rest,inv,pin,bars:new Float32Array(bars),hinges:new Float32Array(hinges)}
}

function attachments(panels,maps,inv,options){
 const pairs=[],anchors=[]
 for(const [front,back,gap=0,subset] of options.layers||[]){
  const a=maps[front],b=maps[back]
  function link(i,j){
   const x=a[i],y=b[j],sum=inv[x]+inv[y]
   if(x==null||y==null)throw new RangeError('Invalid layer pair')
   if(x!==y&&sum>0)pairs.push(3*x+2,3*y+2,inv[x]/sum,gap)
  }
  if(subset)for(const [i,j] of subset)link(i,j)
  else{
   if(a.length!==b.length)throw new RangeError('Layer grids must correspond')
   for(let i=0;i<a.length;i++)link(i,i)
  }
 }
 for(const [part,i,base,row,col,lift=0,mode] of options.anchors||[]){
  const {rows,cols}=panels[base],ids=maps[base],id=maps[part][i]
  if(id==null)throw new RangeError('Invalid panel attachment')
  const r=bound(floor(row),0,rows-2),j=bound(floor(col),0,cols-2)
  const v=bound(row-r,0,1),u=bound(col-j,0,1),a=r*cols+j
  anchors.push(3*id,3*ids[a],3*ids[a+1],3*ids[a+cols],3*ids[a+cols+1],u,v,lift,mode==='limit'?1:0)
 }
 return {layers:new Float32Array(pairs),anchors:new Float32Array(anchors)}
}

function project(p,layers,anchors){
 for(let k=0;k<layers.length;k+=4){
  const a=layers[k],b=layers[k+1],gap=layers[k+3]+p[b]-p[a]
  if(gap<=0)continue
  p[a]+=layers[k+2]*gap
  p[b]-=(1-layers[k+2])*gap
 }
 for(let k=0;k<anchors.length;k+=9){
  const dst=anchors[k],a=anchors[k+1],b=anchors[k+2],c=anchors[k+3],d=anchors[k+4]
  const u=anchors[k+5],v=anchors[k+6],lift=anchors[k+7],limit=anchors[k+8]
  for(let j=limit?2:0;j<3;j++){
   const l=p[a+j]*(1-u)+p[b+j]*u,r=p[c+j]*(1-u)+p[d+j]*u
   const value=l*(1-v)+r*v+(j===2?lift:0)
   p[dst+j]=limit?max(p[dst+j],value):value
  }
 }
}

// XPBD stretch and bias springs. Multipliers persist across the relaxation
// sweeps of one time step, including the reverse sweep at the seam.
function stretch(p,inv,bars,lambda,reverse){
 const step=reverse?-4:4
 for(let i=reverse?bars.length-4:0;i>=0&&i<bars.length;i+=step){
  const l=bars[i],r=bars[i+1],a=l*3,b=r*3
  const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],len=sqrt(x*x+y*y+z*z)
  if(len<1e-6)continue
  const alpha=bars[i+3],q=i>>2
  const diff=(len-bars[i+2]-alpha*lambda[q])/(inv[l]+inv[r]+alpha)
  lambda[q]+=diff
  const s=diff/len,dl=inv[l]*s,dr=inv[r]*s
  p[a]+=x*dl;p[a+1]+=y*dl;p[a+2]+=z*dl
  p[b]-=x*dr;p[b+1]-=y*dr;p[b+2]-=z*dr
 }
}
function bend(p,inv,h){
 for(let i=0;i<h.length;i+=9){
  const a=h[i],b=h[i+1],c=h[i+2],d=h[i+3]
  const x=h[i+4],y=h[i+5],z=h[i+6],w=h[i+7],gain=h[i+8]
  const ca=x*gain*inv[a],cb=y*gain*inv[b],cc=z*gain*inv[c],cd=w*gain*inv[d]
  for(let k=0;k<3;k++){
   const error=x*p[3*a+k]+y*p[3*b+k]+z*p[3*c+k]+w*p[3*d+k]
   p[3*a+k]-=error*ca;p[3*b+k]-=error*cb;p[3*c+k]-=error*cc;p[3*d+k]-=error*cd
  }
 }
}

// World centimetres, +Y up and +Z forward. This equilibrium solve is for
// an arranged, supported product shot. Attachments provide distributed
// support against gravity, with extra restraint at the shoulder or belt.
export function sew(d,panels,seams=[],options={}){
 const material={...fabricResponse(d),terry:isFT400(d)},{maps,count}=stitch(panels,seams)
 const {rest,inv,pin,bars,hinges}=build(panels,maps,count,material)
 const {layers,anchors}=attachments(panels,maps,inv,options)
 const p=rest.slice(),previous=rest.slice(),lambda=new Float32Array(bars.length/4)
 const steps=options.steps??24,gravity=(options.gravity??981)/(90*90)
 const guide=options.guide??.17,hold=new Float32Array(count),supports=[]
 for(let i=0;i<count;i++){
  hold[i]=1-(1-guide)*(1-pin[i])**3
  // Where adjacent particles both have low mobility the normalised
  // stretch impulse can still move the whole support. Enforce its
  // positional compliance after every local relaxation sweep.
  if(pin[i]>.4&&pin[i]<1){
   const t=(pin[i]-.4)/.6
   supports.push(3*i,t*t*(3-2*t))
  }
 }
 project(p,layers,anchors)
 previous.set(p)
 for(let f=0;f<steps;f++){
  const damping=f<steps*.75?.72:.33
  for(let i=0,j=0;i<count;i++,j+=3){
   const free=1-hold[i]
   for(let k=j;k<j+3;k++){
    const v=p[k]-previous[k]
    previous[k]=p[k]
    p[k]=rest[k]+free*(p[k]-rest[k]+v*damping-(k===j+1?gravity:0))
   }
  }
  lambda.fill(0)
  bend(p,inv,hinges)
  for(let s=0;s<3;s++){
   stretch(p,inv,bars,lambda,(f+s)%2)
   for(let k=0;k<supports.length;k+=2){
    const i=supports[k],w=supports[k+1]
    for(let j=i;j<i+3;j++)p[j]+=w*(rest[j]-p[j])
   }
   project(p,layers,anchors)
  }
 }
 return maps.map(ids=>{
  const xyz=new Float32Array(ids.length*3)
  for(let i=0;i<ids.length;i++){
   const a=ids[i]*3
   for(let j=0;j<3;j++)xyz[i*3+j]=p[a+j]
  }
  return xyz
 })
}
