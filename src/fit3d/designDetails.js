import {BufferAttribute,Color} from '../native/three.module.js'
import {designAccent} from './designColors.js'

const {abs,max,min}=Math
const hasZip=d=>['hoodie','sweater'].includes(d.kind)&&['zip','halfZip'].includes(d.design?.closure)
const panel=d=>d.design?.panel||'plain'
export const detailed=d=>panel(d)!=='plain'||hasZip(d)
export function colorDetails(material,d){
 const data=material.userData
 data.secondary??=new Color()
 data.secondary.set(designAccent(d))
 if(data.tailoringEnabled)data.tailoringEnabled.value=detailed(d)?1:0
}

// Seam coordinates belong to the unstrained pattern, not the pose. Each
// sample carries the signed distance inside a contrast region, distance to
// centre-front and position along the closed zipper from both stops (cm).
// Interpolating them on the solver's triangles avoids a floating overlay.
export function attachDetails(g){
 const a=new BufferAttribute(new Float32Array(g.attributes.position.count*4),4)
 g.setAttribute('tailoring',a)
 return a
}
function zipper(d){
 const partial=d.design?.closure==='halfZip'
 const stop=partial?d.dims.length*.4:d.dims.length+2
 return (attr,i,x,y,fromTop)=>{
  const k=i*4
  attr[k+1]=abs(x)
  attr[k+2]=fromTop
  attr[k+3]=stop-y
 }
}
const contrast=(d,x,y,halfWidth,under)=>{
 if(panel(d)==='stripe')return 3-abs(y-.33*d.dims.length)
 if(panel(d)==='raglan'){
  const neck=(d.dims.neck||17)*.5
  return abs(x)-neck-(halfWidth-neck)*max(0,y/under)
 }
 return -5
}
function reset(g,d){
 const attr=g.attributes.tailoring
 attr.needsUpdate=true
 const values=attr.array
 g.userData.detailed=detailed(d)
 if(!g.userData.detailed)return null
 for(let i=0;i<values.length;i+=4){
  values[i]=-5;values[i+1]=8;values[i+2]=-6;values[i+3]=-6
 }
 return values
}
function markLeg(row,p,values,center){
 values[4*row[center]]=2
 for(const dir of [-1,1]){
  let span=0
  for(let j=center+dir;span<3&&j>=0&&j<row.length;j+=dir){
   const a=row[j]*3,b=row[j-dir]*3
   span+=Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2])
   values[4*row[j]]=2-span
  }
 }
}
export function fitDetails(g,spec,d){
 const data=reset(g,d)
 if(!data)return
 const p=spec.rest,style=panel(d)
 if(d.kind==='pants'){
  // Match the sewn waist join and both outseam paths in pantsSpec.
  if(style==='contrast')for(let i=0;i<=3;i++)for(const id of spec.seat[i])data[4*id]=i===3?0:2
  if(style==='stripe'){
   for(const row of spec.seat.slice(3))for(const j of [12,36])markLeg(row,p,data,j)
   for(const leg of spec.legs)for(const row of leg.slice(1))markLeg(row,p,data,12)
  }
  return
 }
 const rows=spec.torso,top=-p[rows[0][0]*3+1],hem=-p[rows.at(-1)[0]*3+1]
 const scale=d.dims.length/max(hem,1)
 const zip=hasZip(d)?zipper(d):null
 const under=max(18,-p[rows[10][0]*3+1])
 for(const row of rows)for(let j=0;j<row.length;j++){
  const id=row[j]
  if(id<0)continue
  const x=p[id*3],y=-p[id*3+1]
  data[4*id]=contrast(d,x,y*scale,abs(p[rows[10][7]*3]),under*scale)
  if(zip&&(j<=5||j>=43))zip(data,id,x,y*scale,y-top)
 }
 if(zip&&spec.collar?.length){
  for(const row of spec.collar)for(let j=0;j<row.length;j++){
   if(j>5&&j<43)continue
   const id=row[j],y=-p[id*3+1]
   zip(data,id,p[id*3],y*scale,y-top+1.5)
  }
 }
 // Sleeve caps and the body share their boundary vertices. Centre the
 // dyed join on those vertices, including the underarm and cuff.
 for(const arm of spec.sleeves){
  const raglan=style==='raglan'
  for(const id of arm[0]){
   if(raglan)data[4*id]=max(0,data[4*id])
   else if(style==='contrast')data[4*id]=0
   else if(style==='stripe')data[4*id]=min(0,data[4*id])
  }
  if(raglan||style==='contrast'){
   for(const row of arm.slice(1))for(const id of row)data[4*id]=3
  }
 }
}

export function pocketDetails(g,d){
 const data=reset(g,d)
 if(!data)return
 const flat=g.attributes.flatPos.array,zip=zipper(d)
 const start=d.dims.length-d.dims.band-.57*d.dims.pocket
 for(let id=0;id<flat.length/3;id++){
  const y=start+flat[id*3+1]
  if(panel(d)==='stripe')data[id*4]=3-abs(y-.33*d.dims.length)
  if(d.design.closure==='zip')zip(data,id,flat[id*3],y,y)
 }
}

// The studio product has a different topology and a separate local origin
// on every sewn panel. Recover the same centre line and garment lengths.
export function productDetails(g,p,d){
 if(!detailed(d))return
 attachDetails(g)
 const data=reset(g,d),style=panel(d),flat=g.attributes.flatPos.array
 const {name}=p,cols=p.X*2+1
 const zip=hasZip(d)?zipper(d):null
 const m=d.dims
 for(let id=0;id<flat.length/3;id++){
  const x=flat[id*3],y=flat[id*3+1]
  if(d.kind==='pants'){
   if(name.startsWith('waistband')){
    if(style==='contrast')data[4*id]=2
   }else if(style==='stripe'){
    const outer=(id-id%cols+cols-1)*3
    data[4*id]=2-Math.hypot(x-flat[outer],y-flat[outer+1])
   }
  }else if(name==='front'||name==='back'){
   data[4*id]=contrast(d,x,y,m.chest*.25,24)
   if(zip&&name==='front')zip(data,id,x,y,y-flat[p.X*3+1]+(d.kind==='sweater'?1.5:0))
  }else if(name.includes('sleeve')){
   if(style==='contrast'||style==='raglan')data[4*id]=2
  }else if(zip&&(name==='front hem'||name==='front collar')){
   const center=x-flat[(cols-1)*3]*.5
   const h=name==='front hem'?m.length-m.band+y:y
   zip(data,id,center,h,h)
  }else if(name==='pocket'){
   const h=m.length-m.band-.57*m.pocket+y
   if(style==='stripe')data[id*4]=3-abs(h-.33*m.length)
   if(d.design.closure==='zip')zip(data,id,x,h,h)
  }
 }
}
