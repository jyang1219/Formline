import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,OrthographicCamera} from '../src/native/three.module.js'
import {tryOn} from '../src/routes.js'
import {createBody} from '../src/fit3d/body.js'
import {stance} from '../src/fit3d/stance.js'
import {frameCamera} from '../src/fit3d/navigation.js'
import {solePoints,groundBackground} from '../src/fit3d/floor.js'
import {renderPhoto} from '../src/fit3d/frame.js'

function dressed(kind,size){
 const d=tryOn('#try/'+kind+'/'+size)
 const {profile,group}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
 stance(profile).dress(group)
 return {d,group,feet:solePoints(group)}
}

function cameraFor(yaw,pitch,y=-62){
 const camera=new OrthographicCamera(-60,60,106,-106,1,700)
 camera.position.set(Math.sin(yaw)*Math.cos(pitch)*250,y+Math.sin(pitch)*250,Math.cos(yaw)*Math.cos(pitch)*250)
 camera.lookAt(0,y,0)
 camera.updateMatrixWorld()
 return camera
}

function ellipses(css){
 return [...css.matchAll(/ellipse ([.\d]+)px ([.\d]+)px at ([-.\d]+)px ([-.\d]+)px/g)]
  .map(([,rx,ry,x,y])=>({rx:+rx,ry:+ry,x:+x,y:+y}))
}

test('Contact shadows follow both dressed soles when orbiting and tilting, including graded extremes',()=>{
 for(const [kind,size] of [['hoodie','XXS'],['pants','M'],['sweater','XXXL'],['tee','XL']]){
  const {feet,group}=dressed(kind,size)
  const p=group.getObjectByName('Low-top trainers').geometry.attributes.position
  const count=[0,0]
  for(let i=0;i<p.count;i++)if(p.getY(i)<=-153.9)count[p.getX(i)<0?0:1]++
  assert.deepEqual(feet.map(foot=>foot.length),count)
  assert.ok(count.every(n=>n>20))
  for(const [yaw,pitch] of [[0,.043],[Math.PI/2,0],[Math.PI,-.64],[.72,.78]]){
   const camera=cameraFor(yaw,pitch)
   const css=groundBackground(feet,camera,480,848)
   assert.doesNotMatch(css,/NaN|Infinity/)
   const all=ellipses(css)
   assert.equal(all.length,10)
   for(const [i,foot] of feet.entries()){
    const contact=all.slice(i*5,i*5+3),ambient=all[i*5+4]
    assert.ok(contact.every(e=>e.rx<ambient.rx&&e.ry<ambient.ry))
    for(const p of foot){
     const v=p.clone().project(camera),x=(1+v.x)*240,y=(1-v.y)*424
     assert.ok(contact.some(e=>Math.hypot((x-e.x)/e.rx,(y-e.y)/e.ry)<1.1),
      [kind,size,yaw,pitch,x,y].join(' '))
    }
   }
  }
 }
})

test('Pan, zoom and portrait crops remove offscreen shadows independently without altering the shoe data',()=>{
 const {feet}=dressed('hoodie','M'),camera=cameraFor(0,0)
 const original=JSON.stringify(feet)
 const initial=groundBackground(feet,camera,480,848)
 assert.equal(groundBackground(solePoints(new Group()),camera,480,848),'none')
 assert.equal(groundBackground(feet,cameraFor(0,.04,11),480,848),'none')
 assert.equal(groundBackground(feet,camera,0,0),'none')
 // Zoom in on one foot with the other shoe fully past the right edge.
 frameCamera(camera,{zoom:3,x:185,y:-1104},480,848,212)
 camera.updateProjectionMatrix()
 const single=ellipses(groundBackground(feet,camera,480,848))
 assert.equal(single.length,5)
 assert.ok(Math.abs(single[0].rx/ellipses(initial)[0].rx-3)<.01)
 assert.equal(JSON.stringify(feet),original)
})

test('Studio paints projected contacts behind the full-body render and before the opaque backdrop',async()=>{
 const {d,feet}=dressed('pants','M')
 const calls=[]
 const ctx={
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData(){calls.push('model')},
  createLinearGradient:()=>({addColorStop(){},bg:true}),
  save(){},restore(){},
  translate(x,y){this.xy={x,y}},
  scale(rx,ry){this.ellipse={...this.xy,rx,ry}},
  createRadialGradient:()=>({addColorStop(){}}),
  fillRect(){
   assert.equal(this.globalCompositeOperation,'destination-over')
   calls.push(this.fillStyle.bg?'backdrop':this.ellipse)
  }
 }
 const canvas={getContext:()=>ctx}
 await renderPhoto(d,0,'4:5',canvas,true)
 assert.equal(calls.shift(),'model')
 assert.equal(calls.pop(),'backdrop')
 assert.equal(ctx.globalCompositeOperation,'source-over')
 const camera=cameraFor(0,Math.atan2(8,250))
 frameCamera(camera,{zoom:1,x:0,y:0},canvas.width,canvas.height,200)
 camera.updateProjectionMatrix()
 const live=ellipses(groundBackground(feet,camera,canvas.width,canvas.height))
 assert.equal(calls.length,10)
 for(const [i,ellipse] of calls.entries()){
  for(const k of ['x','y','rx','ry'])assert.ok(Math.abs(ellipse[k]-live[i][k])<.01)
 }
 calls.length=0
 await renderPhoto(d,4,'4:5',canvas,true)
 assert.deepEqual(calls,['model','backdrop'])
})
