import {test} from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from '../src/native/three.module.js'
import {create,forSize,stylesFor,usSizes} from '../src/model.js'
import {createBody} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {fittedPositions} from '../src/fit3d/fitted.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {frameCamera} from '../src/fit3d/navigation.js'
import {meshAxis,meshHandles,placeHandles} from '../src/fit3d/meshHandles.js'

const width=390,height=344
function make(kind,size='M'){
 const d=forSize(create(stylesFor(kind)[0].text),size)
 const {profile}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,profile),fit=fittedPositions(spec,profile,d)
 const outfit=garmentSurface(spec,d)
 outfit.update(fit,profile,true,true)
 const camera=new OrthographicCamera(-50,50,65,-65,1,700)
 const lower=kind==='pants',target=lower?-93:-27.2
 function project(yaw=.14,zoom=1,x=0,y=0){
  frameCamera(camera,{x,y,zoom},width,height,lower?135:129)
  camera.position.set(Math.sin(yaw)*250,target+10.75,Math.cos(yaw)*250)
  camera.lookAt(0,target,0)
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  return meshHandles(d,spec,outfit,camera,width,height,yaw)
 }
 return {d,spec,outfit,project}
}

test('The 33 measurements have separate on-garment targets at every US size',()=>{
 const fields=new Set()
 for(const kind of ['tee','hoodie','pants','sweater']){
  for(const size of Object.keys(usSizes)){
   const {d,project}=make(kind,size)
   const points=project()
   assert.deepEqual(new Set(points.keys()),new Set(Object.keys(d.dims)))
   for(const [field,p] of points){
    fields.add(kind+'/'+field)
    assert.ok(p.x>8&&p.x<width-8&&p.y>8&&p.y<height-8,kind+'/'+size+'/'+field)
    assert.ok(Math.abs(Math.hypot(p.dx,p.dy)-1)<1e-10)
    for(const [other,q] of points){
     if(field===other)continue
     assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>26,kind+'/'+size+'/'+field+'/'+other)
    }
   }
   for(const yaw of [Math.PI/2,Math.PI,-Math.PI/2,Math.PI*2/3,-Math.PI*2/3]){
    const turned=project(yaw)
    assert.equal(turned.size,points.size-(kind==='hoodie'?1:0))
    assert.ok(!turned.has('pocket'))
    for(const p of turned.values()){
     assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y))
     for(const q of turned.values())if(p!==q)assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>12)
    }
   }
  }
 }
 assert.equal(fields.size,33)
})

test('Handles track the painted mesh, camera scale and view offset',()=>{
 const {d,outfit,spec,project}=make('hoodie')
 const original=project(),zoomed=project(.14,1.7,13,-24)
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.001)
 for(const [field,p] of original){
  const q=zoomed.get(field)
  close(q.x,(p.x-width/2)*1.7+width/2+13)
  close(q.y,(p.y-height/2)*1.7+height/2-24)
  close(q.scale,p.scale*1.7)
 }
 const attr=outfit.main.geometry.attributes.position
 for(const index of spec.torso.at(-1))attr.setY(index,attr.getY(index)-5)
 const lowered=project()
 assert.ok(lowered.get('length').y>original.get('length').y+12)
 assert.deepEqual(lowered.get('shoulder'),original.get('shoulder'))
 d.pocket=false
 assert.ok(!project().has('pocket'))
 assert.equal(project().get('hood').dy,-1)
 assert.equal(project(Math.PI).get('hood').dy,1)
 assert.equal(meshAxis('hoodie','chest',-1,false).dx,-1)
 assert.equal(meshAxis('hoodie','chest',1,false).dx,1)
})

test('Projection hides clipped or unavailable markers and restores their style on re-entry',()=>{
 const {project}=make('hoodie')
 const element=()=>({hidden:true,dataset:{},style:{setProperty(k,v){this[k]=v}}})
 const chest=element(),pocket=element(),els=new Map([['chest',chest],['pocket',pocket]])
 const place=(...args)=>placeHandles(els,project(...args),width,height)
 place()
 assert.ok(!chest.hidden&&!pocket.hidden)
 assert.equal(chest.dataset.dx,'-1')
 assert.equal(chest.style['--axis'],'180deg')
 assert.equal(chest.style['--at'],chest.style.left)
 const before=Number(chest.dataset.scale)
 place(Math.PI)
 assert.ok(pocket.hidden&&!chest.hidden)
 place(.14,4,-150)
 assert.ok(chest.hidden)
 place(.14,2)
 assert.ok(!chest.hidden&&!pocket.hidden)
 assert.equal(Number(chest.dataset.scale),before*2)
 placeHandles(els,null)
 assert.ok(chest.hidden&&pocket.hidden)
})
