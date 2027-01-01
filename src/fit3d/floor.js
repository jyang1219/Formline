import {Vector3} from '../native/three.module.js'

// Cache only the contact rims of the dressed shoes. The upturned toe and
// the laces are above the floor and must not extend the contact patch.
export function solePoints(group){
 const shoes=group.getObjectByName('Low-top trainers')
 if(!shoes)return []
 shoes.updateWorldMatrix(true,false)
 const feet=[[],[]],p=shoes.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  if(p.getY(i)>-153.9)continue
  const point=new Vector3().fromBufferAttribute(p,i)
  feet[point.x<0?0:1].push(point.applyMatrix4(shoes.matrixWorld))
 }
 return feet.filter(foot=>foot.length)
}

// Use the same orthographic projection in CSS pixels for live fitting and
// output pixels for Studio. Project heel, arch and forefoot independently
// so an oblique camera sees a diagonal footprint instead of a floating oval.
function layers(points,camera,width,height){
 const result=[]
 if(!points?.length||width<=0||height<=0)return result
 const cm=height*camera.projectionMatrix.elements[5]/2
 const tilt=Math.abs(camera.matrixWorld.elements[9])
 const projected=new Vector3()
 for(const foot of points){
  const z=foot.map(p=>p.z),heel=Math.min(...z),length=Math.max(...z)-heel
  const regions=Array.from({length:4},()=>({l:Infinity,r:-Infinity,t:Infinity,b:-Infinity}))
  for(const p of foot){
   projected.copy(p).project(camera)
   const x=(1+projected.x)*width/2,y=(1-projected.y)*height/2
   const section=Math.min(2,Math.floor(3*(p.z-heel)/(length||1)))
   for(const box of [regions[section],regions[3]]){
    box.l=Math.min(box.l,x);box.r=Math.max(box.r,x)
    box.t=Math.min(box.t,y);box.b=Math.max(box.b,y)
   }
  }
  const sole=regions.pop()
  const edge=Math.min(sole.r,width-sole.l,sole.b+.5,height-sole.t+.5)
  if(edge<=0)continue
  const visibility=Math.min(1,edge/Math.max(1,cm))
  function add({l,r,t,b},rx,ry,alpha){
   if(l>r)return
   const a=alpha*visibility
   const stops=[[0,a],[.42,a*.54],[.78,a*.08],[1,0]]
    .map(([at,value])=>[at,'rgba(37,29,24,'+value.toFixed(3)+')'])
   result.push({x:(l+r)/2,y:(t+b)/2,rx,ry,stops})
  }
  for(const box of regions){
   add(box,(box.r-box.l)*.65+cm*2,Math.max(1.35,(box.b-box.t)*.65+cm*.84),.16+.12*tilt)
  }
  const halfX=(sole.r-sole.l)/2,halfY=(sole.b-sole.t)/2
  add(sole,halfX+cm*6,halfY+cm*2.5,.14)
  add(sole,halfX+cm*24,halfY+cm*(5.6+tilt*16),.065)
 }
 return result
}

export function groundBackground(points,camera,width,height){
 const px=n=>n.toFixed(2)+'px'
 return layers(points,camera,width,height).map(({x,y,rx,ry,stops})=>{
  const colors=stops.map(([at,color])=>color+' '+at*100+'%').join(',')
  return 'radial-gradient(ellipse '+px(rx)+' '+px(ry)+' at '+px(x)+' '+px(y)+','+colors+')'
 }).join(',')||'none'
}

// The caller paints the opaque studio background last, behind both the
// shoes and these soft shadows, using destination-over throughout.
export function drawGround(ctx,points,camera,width,height){
 for(const {x,y,rx,ry,stops} of layers(points,camera,width,height)){
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(rx,ry)
  const gradient=ctx.createRadialGradient(0,0,0,0,0,1)
  for(const [at,color] of stops)gradient.addColorStop(at,color)
  ctx.fillStyle=gradient
  ctx.fillRect(-1,-1,2,2)
  ctx.restore()
 }
}
