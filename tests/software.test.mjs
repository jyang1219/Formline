import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../src/native/three.module.js'
import {softwareRenderer} from '../src/fit3d/software.js'
import {createBody} from '../src/fit3d/body.js'
import {hoodieSpec} from '../src/fit3d/hoodie.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {createSolver} from '../src/fit3d/solver.js'
import {create,sample,forSize} from '../src/model.js'

function setup(t,options) {
 let frame
 const canvas={
  getContext(type){
   assert.equal(type,'2d')
   return {
    createImageData:(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)}),
    putImageData:image=>{frame=image}
   }
  }
 }
 const renderer=softwareRenderer(canvas,options)
 renderer.setSize(120,120)
 const scene=new T.Scene()
 const camera=new T.OrthographicCamera(-2,2,2,-2,.1,25)
 camera.position.set(0,0,10)
 const render=()=>{renderer.render(scene,camera);return frame}
 const pixel=(x=0,y=0)=>{
  const i=4*(Math.floor((2-y)*.25*frame.height)*frame.width+Math.floor((2+x)*.25*frame.width))
  return Array.from(frame.data.slice(i,i+4))
 }
 t.after(()=>renderer.dispose())
 return {renderer,scene,camera,canvas,render,pixel}
}
const plane=(size,color,z)=>{
 const mesh=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({color}))
 mesh.position.z=z
 return mesh
}

test('Opaque fragments use depth, preserve transparent background and clip to the camera range',t=>{
 const {scene,render,pixel}=setup(t)
 const near=plane(1,0xff0000,2),far=plane(2,0x0080ff,-2)
 scene.add(near,far,plane(3,0x00ff00,11),plane(3,0x00ff00,-17))
 render()
 assert.deepEqual(pixel(),[255,0,0,255])
 assert.deepEqual(pixel(.8,0),[0,128,255,255])
 assert.deepEqual(pixel(-1.25,.6),[0,0,0,0])
 // Moving the camera is not required to invalidate the frame.
 near.visible=false
 render()
 assert.deepEqual(pixel(),[0,128,255,255])
 far.visible=false
 assert.equal(render().data.some(v=>v!==0),false)
})

test('Parent transforms, unindexed triangles and a reversed camera keep both faces visible',t=>{
 const {scene,camera,render,pixel}=setup(t)
 const group=new T.Group()
 const a=plane(1,0x6789ab,0)
 a.geometry=a.geometry.toNonIndexed()
 group.add(a)
 scene.add(group)
 group.position.x=1
 render()
 assert.deepEqual(pixel(1),[103,137,171,255])
 assert.deepEqual(pixel(),[0,0,0,0])
 camera.position.z=-10
 camera.lookAt(0,0,0)
 render()
 assert.deepEqual(pixel(-1),[103,137,171,255])
 group.visible=false
 assert.equal(render().data.some(Boolean),false)
})

test('Linear vertex colors and smooth normals are shaded before interpolation',t=>{
 const {scene,render,pixel}=setup(t)
 const mesh=plane(3,0xffffff,0)
 const geo=mesh.geometry
 geo.setAttribute('color',new T.Float32BufferAttribute([
  .25,.25,.25,.25,.25,.25,.25,.25,.25,.25,.25,.25
 ],3))
 mesh.material.vertexColors=true
 scene.add(mesh)
 render()
 assert.deepEqual(pixel(),[137,137,137,255])
 mesh.material=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.9})
 geo.setAttribute('normal',new T.Float32BufferAttribute([
  -.6,.6,.5,.7,-.5,.3,-.6,.6,.5,.7,-.5,.3
 ],3))
 render()
 assert.ok(pixel(-1)[0]>pixel()[0]&&pixel()[0]>pixel(1)[0])
 geo.attributes.color.array.fill(.85)
 render()
 assert.ok(pixel(-1)[0]>180)
})

test('A resized image reuses its pixel buffer, caps CPU fill cost and leaves no shared-edge cracks',t=>{
 const {renderer,scene,canvas,render}=setup(t)
 scene.add(plane(4,0xffffff,0))
 const a=render()
 for(let i=3;i<a.data.length;i+=4)assert.equal(a.data[i],255)
 renderer.setSize(120,120)
 assert.equal(render(),a)
 renderer.setSize(2048,1536)
 const b=render()
 assert.ok(b.width*b.height<600000)
 assert.ok(Math.abs(b.width/b.height-4/3)<.005)
 assert.notEqual(b,a)
 renderer.dispose()
 assert.equal(canvas.width*canvas.height,1)
})

test('The fitting scene responds to a size change and orbit using the same solver buffers as WebGL',t=>{
 const {scene,camera,renderer,render}=setup(t)
 renderer.setSize(246,290)
 const d=create(sample)
 const {group,profile}=createBody(d.body)
 const spec=hoodieSpec(d,profile),cloth=createSolver(spec,profile,d)
 const surface=garmentSurface(spec,d)
 scene.add(group,surface.group)
 camera.position.set(0,-25,250)
 Object.assign(camera,{left:-55,right:55,bottom:-65,top:65,far:700})
 camera.updateProjectionMatrix()
 const capture=()=>{
  for(let i=0;i<5;i++)cloth.step(1/60)
  surface.update(cloth.positions)
  const image=render()
  let filled=0
  for(let i=3;i<image.data.length;i+=4)filled+=image.data[i]>0
  assert.ok(filled>.15*image.width*image.height)
  assert.ok(filled<.8*image.width*image.height)
  return image.data.slice()
 }
 const first=capture()
 const bigger=forSize(d,'XXL'),target=hoodieSpec(bigger,profile)
 cloth.retarget(target,profile,bigger)
 surface.style(bigger,target)
 const second=capture()
 const difference=(a,b)=>a.reduce((sum,v,i)=>sum+(Math.abs(v-b[i])>10),0)
 assert.ok(difference(first,second)>first.length*.025)
 camera.position.set(-210,-25,-135)
 camera.lookAt(0,-25,0)
 assert.ok(difference(second,capture())>first.length*.08)
})

test('A grazing vertex does not flip its lighting while its triangle still faces the camera',t=>{
 const {scene,render,pixel}=setup(t)
 const mesh=plane(3,0xababab,0)
 mesh.material=new T.MeshStandardMaterial({color:0xababab})
 const n=mesh.geometry.attributes.normal
 scene.add(mesh)
 for(let i=0;i<n.count;i++)n.setXYZ(i,-1,0,.001)
 render()
 const before=pixel(-1,1)[0]
 n.setXYZ(0,-1,0,-.001)
 render()
 assert.ok(Math.abs(pixel(-1,1)[0]-before)<2)
})

test('Still image sampling smooths the silhouette, preserving color and clearing old edges',t=>{
 const {scene,render}=setup(t,{antialias:true})
 const mesh=plane(2.6,0xf08c30,0)
 mesh.rotation.z=.36
 scene.add(mesh)
 const {data}=render()
 let partial=0
 for(let i=0;i<data.length;i+=4)if(data[i+3]&&data[i+3]<255){
  partial++
  assert.deepEqual(Array.from(data.subarray(i,i+3)),[240,140,48])
 }
 assert.ok(partial>100)
 scene.remove(mesh)
 assert.ok(render().data.every(v=>v===0))
})
