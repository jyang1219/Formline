import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,OrthographicCamera,Vector3} from '../src/native/three.module.js'
import {allSizes} from '../src/model.js'
import {tryOn} from '../src/routes.js'
import {createBody} from '../src/fit3d/body.js'
import {stance} from '../src/fit3d/stance.js'
import {relaxFace} from '../src/fit3d/expression.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {fittedPositions} from '../src/fit3d/fitted.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {softwareRenderer} from '../src/fit3d/software.js'

function setup(kind,size){
 const d=tryOn('#try/'+kind+'/'+size)
 const {profile,group}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const pose=stance(profile)
 pose.dress(group)
 const spec=garmentSpec(d,profile)
 return {pose,profile,group,spec,d}
}

test('Resting expression gently lifts both corners of the mouth without moving the jaw, pupils or neck',()=>{
 const center=relaxFace(0,566,1635)
 for(const side of [-1,1]){
  const corner=relaxFace(78*side,566,1570)
  assert.ok(center[1]-corner[1]>7&&center[1]-corner[1]<17)
  assert.ok(Math.abs(relaxFace(96*side,363,1560)[1]-363)<1.5)
 }
 for(const p of [[0,715,1577],[120,600,1190],[0,90,1500]])assert.deepEqual(relaxFace(...p),p)
})

test('The free shoe stands ahead of the support foot and both soles sit on the same ground',()=>{
 for(const kind of ['pants','hoodie'])for(const size of allSizes){
  const {group}=setup(kind,size)
  const p=group.getObjectByName('Low-top trainers').geometry.attributes.position
  const y=[0,0],z=[0,0]
  for(let i=0;i<p.count;i++){
   const side=p.getX(i)<0?0:1
   y[side]=Math.min(y[side],p.getY(i))
   z[side]=Math.max(z[side],p.getZ(i))
  }
  assert.deepEqual(y,[-154,-154])
  assert.ok(z[0]-z[1]>5&&z[0]-z[1]<11)
 }
})

test('The posed surface round-trips grabs without changing the measurements or solver coordinates',()=>{
 for(const kind of ['pants','tee','sweater','hoodie'])for(const size of ['XXS','M','XXXL']){
  const {pose,spec,profile,d}=setup(kind,size)
  const rest=spec.rest.slice(),p=fittedPositions(spec,profile,d),before=p.slice()
  const posed=pose.cloth(p)
  assert.ok(posed.every(Number.isFinite))
  assert.notDeepEqual(posed,p)
  const target=new Vector3()
  for(let i=0;i<p.length;i+=3){
   const q=pose.solverTarget(target.fromArray(posed,i))
   assert.ok(Math.hypot(p[i]-q[0],p[i+1]-q[1],p[i+2]-q[2])<.01,kind+' '+size+' particle '+i/3)
  }
  assert.deepEqual(spec.rest,rest)
  assert.deepEqual(before,p)
 }
})

test('The nape has a continuous skin gradient across the head and torso in the rendered outfit',t=>{
 let image
 const renderer=softwareRenderer({getContext:()=>({
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData:value=>{image=value.data}
 })},{antialias:true})
 t.after(()=>renderer.dispose())
 // 20 px/cm from the back. Check the actual depth winner including the
 // Studio contact pass, from 7.7 to 10.7 cm above the neckline.
 const width=240,height=160
 renderer.setSize(width,height)
 const camera=new OrthographicCamera(-6,6,4,-4,1,600)
 for(const size of allSizes){
  const {pose,spec,profile,d,group}=setup('hoodie',size)
  const outfit=garmentSurface(spec,d),scene=new Scene()
  outfit.update(pose.cloth(fittedPositions(spec,profile,d)),profile,true,true)
  scene.add(group,outfit.group)
  for(const angle of [0,-.38,.38]){
   camera.position.set(.8+250*Math.sin(angle),9,-250*Math.cos(angle))
   camera.lookAt(.8,9,0)
   renderer.render(scene,camera)
   let maxStep=0
   for(let y=46;y<=106;y++)for(let x=50;x<190;x++){
    const offset=4*(y*width+x)
    assert.ok(image[offset]>65&&image[offset+3]===255)
    for(let k=0;k<3;k++)maxStep=Math.max(maxStep,Math.abs(image[offset+k]-image[offset+k+width*4]))
   }
   assert.ok(maxStep<=5,size+' at '+angle+' has a colour step of '+maxStep)
  }
 }
})
