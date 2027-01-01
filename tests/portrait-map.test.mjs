import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../src/native/three.module.js'
import {softwareRenderer} from '../src/fit3d/software.js'

function fixture(t,antialias=false){
 let frame
 const ctx={
  createImageData:(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)}),
  putImageData:image=>{frame=image}
 }
 const renderer=softwareRenderer({getContext:()=>ctx},{antialias})
 renderer.setSize(101,101,true)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,20)
 camera.position.z=10
 const map=new T.DataTexture(new Uint8Array([
  255,0,0,255,   0,255,0,255,
  0,0,255,255,   255,255,255,255
 ]),2,2)
 map.colorSpace=T.SRGBColorSpace
 const face=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map}))
 const parent=new T.Group()
 parent.add(face)
 scene.add(parent)
 t.after(()=>{renderer.dispose();face.geometry.dispose();face.material.dispose();map.dispose()})
 const render=()=>renderer.render(scene,camera)
 const pixel=(x,y)=>Array.from(frame.data.slice((y*101+x)*4,(y*101+x)*4+4))
 return {scene,camera,parent,face,map,render,pixel}
}

test('A portrait attached to a moving form samples an unflipped sRGB atlas in linear light',t=>{
 const {parent,render,pixel,camera}=fixture(t)
 render()
 assert.deepEqual(pixel(5,95),[255,0,0,255])
 assert.deepEqual(pixel(95,95),[0,255,0,255])
 assert.deepEqual(pixel(5,5),[0,0,255,255])
 assert.deepEqual(pixel(95,5),[255,255,255,255])
 assert.deepEqual(pixel(50,50),[188,188,188,255])
 parent.position.x=.4
 render()
 assert.deepEqual(pixel(5,5),[0,0,0,0])
 assert.deepEqual(pixel(25,95),[255,0,0,255])
 camera.position.z=-10
 camera.lookAt(0,0,0)
 render()
 assert.deepEqual(pixel(75,95),[255,0,0,255])
 parent.visible=false
 render()
 assert.deepEqual(pixel(75,95),[0,0,0,0])
})

test('Studio applies interpolated skin tone and material tint before resolving the portrait',t=>{
 const {face,map,render,pixel}=fixture(t,true)
 face.geometry=face.geometry.toNonIndexed()
 const g=face.geometry
 const colors=new Uint8Array(g.attributes.position.count*3)
 for(let i=0;i<g.attributes.position.count;i++){
  colors.set([g.attributes.position.getX(i)>0?255:0,255,128],i*3)
 }
 g.setAttribute('color',new T.Uint8BufferAttribute(colors,3,true))
 face.material.vertexColors=true
 face.material.color.setRGB(1,.25,1)
 map.image.data.fill(255)
 render()
 assert.deepEqual(pixel(50,50),[188,137,188,255])
 assert.ok(pixel(20,50)[0]<pixel(80,50)[0])
})

test('A closer garment occludes the mapped head, which remains visible outside the garment',t=>{
 const {scene,face,map,render,pixel}=fixture(t)
 const uv=face.geometry.attributes.uv
 face.geometry.setAttribute('uv',new T.Uint16BufferAttribute(
  Uint16Array.from(uv.array,n=>n*65535),2,true))
 map.image.data.set([166,103,82,255],0)
 const garment=new T.Mesh(new T.PlaneGeometry(.6,.6),new T.MeshBasicMaterial({color:0x102030}))
 garment.position.z=.2
 scene.add(garment)
 render()
 assert.deepEqual(pixel(50,50),[16,32,48,255])
 assert.deepEqual(pixel(2,98),[166,103,82,255])
 garment.position.z=-.2
 render()
 assert.notDeepEqual(pixel(50,50),[16,32,48,255])
})
