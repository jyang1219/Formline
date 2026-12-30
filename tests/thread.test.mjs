import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../src/native/three.module.js'
import {softwareRenderer} from '../src/fit3d/software.js'

function swatch(t,backdrop=false){
 let image
 const canvas={getContext:()=>({
  createImageData:(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)}),
  putImageData:frame=>{image=frame}
 })}
 const renderer=softwareRenderer(canvas,{antialias:true,backdrop})
 renderer.setSize(240,240)
 t.after(()=>renderer.dispose())
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,12,-12,.1,100)
 camera.position.z=40
 const panel=new T.PlaneGeometry(18,18,18,18),material=new T.MeshStandardMaterial({color:0x5b6372})
 const cloth=new T.Mesh(panel,material)
 panel.userData.fabricIndex=0
 panel.userData.flatPanel=true
 panel.setAttribute('flatPos',panel.attributes.position.clone())
 scene.add(cloth)
 return {
  panel,cloth,scene,renderer,
  render(){renderer.render(scene,camera);return image.data.slice()}
 }
}
const red=(image,x,y)=>image[4*(x+240*y)]
const variance=a=>{
 const mean=a.reduce((sum,x)=>sum+x,0)/a.length
 return a.reduce((sum,x)=>sum+(x-mean)**2,0)/a.length
}

test('Studio uses dyed yarn anchored to the cut, with seven distinct reproducible swatches',t=>{
 const {panel,cloth,render}=swatch(t)
 const signatures=new Set()
 for(let id=0;id<7;id++){
  panel.userData.fabricIndex=id
  const image=render()
  assert.deepEqual(image,render())
  const line=Array.from({length:120},(_,x)=>red(image,x+60,125))
  assert.ok(variance(line)>1,'textile should retain visible grain')
  signatures.add(line.join(','))
  cloth.position.x=1.5
  const moved=render()
  for(let x=65;x<165;x++)assert.ok(Math.abs(red(image,x,125)-red(moved,x+15,125))<=1)
  cloth.position.x=0
 }
 assert.equal(signatures.size,7)
})

test('Ribbing follows a turning band and does not change the silhouette',t=>{
 const {panel,render}=swatch(t)
 const plain=render()
 const pos=panel.attributes.flatPos,ribs=new T.BufferAttribute(new Float32Array(pos.count*4),4)
 for(let i=0;i<pos.count;i++){
  const phase=pos.getX(i)*Math.PI/9
  ribs.setXYZW(i,1,Math.cos(phase),Math.sin(phase),36)
 }
 panel.setAttribute('ribs',ribs)
 const band=render(),row=image=>Array.from({length:120},(_,x)=>red(image,x+60,120))
 assert.ok(variance(row(band))>variance(row(plain))*3)
 for(let i=3;i<plain.length;i+=4)assert.equal(plain[i],band[i])
})

test('An overlapping panel darkens its immediate contact region without shadowing the entire garment',t=>{
 const {scene,render}=swatch(t)
 const before=render()
 const square=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({color:0x5b6372}))
 square.position.z=.5
 scene.add(square)
 const after=render()
 assert.ok(red(after,166,120)<red(before,166,120)*.9)
 assert.equal(red(after,198,120),red(before,198,120))
})

test('Print resolution is preserved at 1040 by 1300 without changing the live-render limit',t=>{
 const {renderer,render}=swatch(t)
 renderer.setSize(1040,1300)
 assert.equal(render().length,4*1040*1300)
})

test('Only product mode casts a translucent backdrop shadow, preserving the opaque centre',t=>{
 const clear=swatch(t).render(),product=swatch(t,true)
 const shadow=product.render(),alpha=(x,y)=>4*(y*240+x)+3
 assert.equal(clear[alpha(212,120)],0)
 assert.ok(shadow[alpha(212,120)]>shadow[alpha(27,120)])
 assert.ok(shadow[alpha(212,120)]<128)
 assert.equal(shadow[alpha(0,0)],0)
 assert.equal(red(clear,120,120),red(shadow,120,120))
 product.cloth.visible=false
 assert.ok(product.render().every(v=>v===0))
})

test('The yarn stays registered when material coordinates use a two-component cut',t=>{
 const {panel,render}=swatch(t)
 const before=render(),source=panel.attributes.flatPos
 const xy=new T.BufferAttribute(new Float32Array(source.count*2),2)
 for(let i=0;i<source.count;i++)xy.setXY(i,source.getX(i),source.getY(i))
 panel.setAttribute('flatPos',xy)
 assert.deepEqual(render(),before)
})

test('Raised cloth casts a directional soft shadow even beyond the contact distance',t=>{
 const {scene,cloth,render}=swatch(t,true)
 cloth.receiveShadow=true
 const before=render()
 const layer=new T.Mesh(new T.PlaneGeometry(8,8),new T.MeshStandardMaterial({color:0x5b6372}))
 layer.castShadow=true
 layer.position.set(-1,1,5)
 scene.add(layer)
 const after=render()
 assert.ok(red(before,165,165)-red(after,165,165)>7)
 assert.equal(red(before,50,175),red(after,50,175))
})
