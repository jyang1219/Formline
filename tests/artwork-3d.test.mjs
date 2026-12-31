import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera,Scene,SRGBColorSpace} from '../src/native/three.module.js'
import {create,forSize} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {sampleMark} from '../src/fit3d/artwork.js'
import {softwareRenderer} from '../src/fit3d/software.js'
import {fitKey} from '../src/fit3d/fit-targets.js'

function artwork(id='patch'){
 const width=16,height=12,pixels=new Uint8Array(width*height*4)
 for(let j=0;j<height;j++)for(let i=0;i<width;i++){
  pixels.set([j<6?255:0,0,j<6?0:255,i<2?0:255],4*(j*width+i))
 }
 return {id,width,height,pixels}
}
function setup(kind='hoodie',art=artwork()){
 const d={...create('','','M',kind),artwork:art}
 const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,body)
 const live=garmentSurface(spec,d)
 live.update(spec.rest,body,true)
 const material=live.cloth.material,mark=material.userData.artwork
 return {d,body,spec,live,material,mark}
}
function compile(material){
 const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <lights_physical_fragment>',uniforms:{}}
 material.onBeforeCompile(shader)
 return shader
}

test('Minified chest art cannot repeat outside its bounds along either axis',()=>{
 const {material,mark}=setup()
 const shader=compile(material).fragmentShader
 assert.match(shader,/all\(lessThan\(abs\(markUV-\.5\),vec2\(\.5\)\)\)/)
 const p=mark.placement
 for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]){
  assert.equal(sampleMark(mark,p.x+dx/p.z,-p.y+dy/p.w,new Float32Array(4)),false)
 }
 material.dispose()
})

test('Chest print is front only, uses unstretched cm and leaves the solver unchanged',()=>{
 for(const kind of ['hoodie','tee','sweater']){
  const {d,body,spec,live,material,mark}=setup(kind)
  assert.equal(fitKey(d),fitKey({...d,artwork:undefined}))
  assert.equal(live.group.getObjectByName('Embroidery').visible,false)
  const shader=compile(material),p=mark.placement,tex=mark.map.value
  assert.match(shader.vertexShader,/isChest=chestPanel/)
  assert.match(shader.fragmentShader,/isChest > .99 && gl_FrontFacing/)
  assert.equal(shader.uniforms.markMap.value,tex)
  assert.equal(tex.flipY,false)
  assert.equal(tex.colorSpace,SRGBColorSpace)
  const {flatPos,chestPanel}=live.cloth.geometry.attributes
  assert.equal(chestPanel.getX(spec.torso[9][3]),1)
  assert.equal(chestPanel.getX(spec.torso[9][24]),0)
  for(const arm of spec.sleeves)for(const row of arm.slice(1))for(const i of row)assert.equal(chestPanel.getX(i),0)
  if(kind==='hoodie')assert.ok(live.pocket.geometry.attributes.chestPanel.array.every(x=>x===0))
  assert.equal(p.x,.34*d.dims.chest/4)
  assert.equal(p.y,.32*d.dims.length)
  assert.equal(d.artwork.width/(p.z*tex.image.width),5)
  assert.ok(Math.abs(d.artwork.height/(p.w*tex.image.height)-3.75)<1e-6)
  const before=flatPos.array.slice(),pulled=spec.rest.slice()
  pulled[3*spec.torso[9][3]+2]+=4
  live.update(pulled,body,true)
  assert.deepEqual(flatPos.array,before)
  const edited=forSize(d,'XXL')
  live.style(edited,garmentSpec(edited,body))
  assert.equal(p.x,.34*edited.dims.chest/4)
  assert.equal(p.y,.32*edited.dims.length)
  assert.equal(mark.map.value,tex)
  material.dispose()
 }
})

test('Artwork keeps pixel orientation and alpha, frees replaced textures and restores the original embroidery',()=>{
 const {d,live,material,mark}=setup()
 const p=mark.placement,out=new Float32Array(4)
 sampleMark(mark,p.x,-p.y+1,out)
 assert.ok(out[0]>.999&&out[1]===0&&out[2]===0&&out[3]>.999)
 sampleMark(mark,p.x,-p.y-1,out)
 assert.ok(out[0]===0&&out[1]===0&&out[2]>.999&&out[3]>.999)
 sampleMark(mark,p.x-2.2,-p.y,out)
 assert.deepEqual([...out],[0,0,0,0])
 let released=0
 const watch=()=>mark.map.value.addEventListener('dispose',()=>released++)
 watch()
 live.style({...d,artwork:artwork('next')})
 assert.equal(released,1)
 watch()
 live.style({...d,artwork:undefined,embroidery:true})
 assert.equal(released,2)
 assert.equal(mark.map.value,null)
 assert.equal(live.group.getObjectByName('Embroidery').visible,true)
 assert.doesNotMatch(compile(material).fragmentShader,/markMap/)
 live.style(d)
 watch()
 material.dispose()
 assert.equal(released,3)
 assert.equal(mark.map.value,null)
})

test('Invalid artwork and pants keep the original material and allocate no chest attributes',()=>{
 for(const [kind,a] of [['hoodie',{...artwork(),width:97}],['tee',{...artwork(),pixels:new Uint8Array(3)}],['pants',artwork()]]){
  const {live,mark,material}=setup(kind,a)
  assert.equal(mark.map.value,null)
  assert.equal(live.cloth.geometry.attributes.chestPanel,undefined)
  assert.equal(material.customProgramCacheKey(),kind)
  assert.doesNotMatch(compile(material).fragmentShader,/markMap/)
  material.dispose()
 }
})

test('Software Live Fit fallback shows the two ink colors on the chest but never on the back',()=>{
 const {live,material}=setup('tee')
 let frame
 const renderer=softwareRenderer({getContext:()=>({
  createImageData:(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)}),
  putImageData:image=>{frame=image}
 })})
 renderer.setSize(240,240)
 const scene=new Scene()
 scene.add(live.group)
 const camera=new OrthographicCamera(-30,30,30,-30,1,400)
 function countInk(z){
  camera.position.set(0,-25,z)
  camera.lookAt(0,-25,0)
  renderer.render(scene,camera)
  let red=0,blue=0
  for(let i=0;i<frame.data.length;i+=4){
   if(frame.data[i]>frame.data[i+2]+90)red++
   if(frame.data[i+2]>frame.data[i]+90)blue++
  }
  return {red,blue}
 }
 const {red,blue}=countInk(150)
 assert.ok(red>30&&blue>30,JSON.stringify({red,blue}))
 assert.deepEqual(countInk(-150),{red:0,blue:0})
 renderer.dispose()
 material.dispose()
})

test('A chest stripe cannot cover the printed motif in either shading pass',()=>{
 const {d,live,material,mark}=setup()
 const striped={...d,design:{panel:'stripe',closure:'pullover',cord:true}}
 live.style(striped)
 const {fragmentShader}=compile(material)
 const dye=fragmentShader.indexOf('mix(diffuseColor.rgb,tint,dye)')
 const ink=fragmentShader.indexOf('inkSample.rgb;')
 assert.ok(dye>=0&&ink>dye)
 assert.ok(mark.placement.y+2<=.33*striped.dims.length-3)
 material.dispose()
})
