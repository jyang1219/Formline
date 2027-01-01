import {stance} from './stance.js'
import {solePoints,drawGround} from './floor.js'
import * as T from '../native/three.module.js'
import {createBody} from './body.js'
import {garmentSpec} from './garment.js'
import {fittedPositions} from './fitted.js'
import {garmentSurface} from './surface.js'
import {softwareRenderer} from './software.js'
import {productPose,withArtwork} from './product.js'
import {designKey,designAccent} from './designColors.js'
import {garmentHex} from './dye.js'

const products=new Map(), drapes=new Map(), poses=new Map()
const later=()=>new Promise(done=>setTimeout(done,0))
export const drapeKey=d=>JSON.stringify([d.kind,d.body,d.bodyWaist,d.bodyHip,d.mat,d.weight,d.dims])
const poseKey=d=>JSON.stringify([drapeKey(d),d.pocket,d.embroidery,d.artwork?.id,...designKey(d)])
export const photoKey=(d,view,ratio)=>JSON.stringify([poseKey(withArtwork(d)),garmentHex(d).toLowerCase(),designAccent(d),view,ratio])
function cached(map,key,count,create){
 if(!map.has(key)){
  if(map.size>=count)map.delete(map.keys().next().value)
  map.set(key,create().catch(error=>{map.delete(key);throw error}))
 }
 return map.get(key)
}
// Use the same smooth fit on the graded form for Studio and PDF images.
// Product photography keeps its separate flat pattern assembly.
function pose(d){
 return cached(poses,poseKey(d),3,async()=>{
  await later()
  const {group,profile}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
  const spec=garmentSpec(d,profile)
  const p=await cached(drapes,drapeKey(d),8,async()=>fittedPositions(spec,profile,d))
  await later()
  const scene=new T.Scene(),outfit=garmentSurface(spec,d)
  const posture=stance(profile)
  posture.dress(group)
  outfit.update(posture.cloth(p),profile,true,true)
  group.traverse(node=>node.layers.set(1))
  scene.add(outfit.group,group)
  return {scene,feet:solePoints(group),box:new T.Box3().setFromObject(outfit.main,true),recolor:outfit.recolor}
 })
}
export async function renderPhoto(input,view,ratio,canvas,thumbnail=false){
  const d=withArtwork(input)
  const {scene,feet,box,recolor}=view===4
   ?await cached(products,poseKey(d),2,async()=>{await later();return productPose(d)})
   :await pose(d)
  await later()
  const [w,h]=ratio.split(':').map(Number),aspect=w/h
  const camera=new T.OrthographicCamera(-50,50,65,-65,1,700)
  if(view!==4)camera.layers.enable(1)
  const center=box.getCenter(new T.Vector3()),extent=box.getSize(new T.Vector3())
  const yaw=[0,.72,Math.PI,Math.PI/2,0][view]||0
  // Trouser looks include the model and footwear. Pack shots still fit
  // only the product, and tops retain the closer waist-up framing.
  const full=view!==4&&d.kind==='pants'
  const y=view===4?center.y:full?(30+Math.min(-154,box.min.y))/2:Math.min(-25,(box.min.y+29)/2)
  const height=Math.max((full?Math.max(extent.x+5,102):extent.x+5)*1.11/aspect,
   view===4?extent.y*1.16:2*(33-y)+(full?10:5))
  camera.left=-height*aspect/2;camera.right=-camera.left
  camera.top=height/2;camera.bottom=-camera.top
  camera.position.set(Math.sin(yaw)*250,y+8,Math.cos(yaw)*250)
  camera.lookAt(0,y,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  const renderer=softwareRenderer(canvas,{antialias:true,backdrop:view===4})
  const pixels=thumbnail?480:aspect<=.8?1300:1200
  // Dyes share the same settled scene. Apply this shot's dye after the
  // last await, so concurrent shots cannot change it before rendering.
  recolor(d)
  renderer.setSize(pixels*aspect,pixels);renderer.render(scene,camera)
  const ctx=canvas.getContext('2d'),bg=ctx.createLinearGradient(0,0,canvas.width,canvas.height)
  bg.addColorStop(0,'#efedeb');bg.addColorStop(1,'#dfdddb')
  ctx.globalCompositeOperation='destination-over'
  if(feet)drawGround(ctx,feet,camera,canvas.width,canvas.height)
  ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.globalCompositeOperation='source-over'
  return canvas
}
