import test from 'node:test'
import assert from 'node:assert/strict'
import {create,stylesFor,adjustSize} from '../src/model.js'
import {layout} from '../src/geometry.js'
import {cutPanels} from '../src/fit3d/cuts.js'
import {productPose} from '../src/fit3d/product.js'
import {sew} from '../src/fit3d/sew.js'
import {createBody} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'

for(const kind of ['tee','hoodie','sweater'])test(kind+' cut and assembled edges agree with the half-neckline and hem of the DXF',()=>{
 const d=create(stylesFor(kind)[0].text)
 const {panels,seams,layers,anchors}=cutPanels(d)
 const {pieces}=layout(d)
 for(const p of panels.slice(0,2)){
  const cut=pieces[p.name]
  for(const [r,j,i] of [[0,p.X/2,1],[0,p.X,3],[p.Y,p.X,5],[p.Y,0,6]]){
   const k=p.idx(r,j)*2
   assert.ok(Math.hypot(p.xy[k]-cut.coords[i][0],p.xy[k+1]-cut.coords[i][1])<.001)
  }
 }
 const actual=sew(d,panels,seams,{layers,anchors})
 assert.ok(seams.length>250)
 for(const [a,i,b,j] of seams)for(let k=0;k<3;k++)assert.equal(actual[a][3*i+k],actual[b][3*j+k])
 assert.ok(actual[0].some((v,i)=>Math.abs(v-panels[0].xyz[i])>.1))
 const names=panels.map(p=>p.name)
 if(kind==='hoodie'){
  assert.equal(names.filter(n=>n.startsWith('hood ')).length,4)
  assert.ok(anchors.some(a=>a[6]==='limit')&&anchors.some(a=>a[6]==='lock'))
  assert.ok(!cutPanels({...d,pocket:false}).panels.some(p=>p.name==='pocket'))
 }else assert.equal(names.filter(n=>n.includes('collar')).length,2)
})

test('Product geometry uses garment edits independently of the wearer and follows the chest size',()=>{
 const d=create('hoodie')
 const shape=p=>productPose(p).scene.getObjectByName('front').geometry.attributes.position
 const a=shape(d),b=shape({...d,body:d.body+20}),c=shape(adjustSize(d,'chest',d.dims.chest+16))
 assert.deepEqual(a.array,b.array)
 const span=p=>Math.max(...p.array.filter((_,i)=>i%3===0))
 assert.ok(span(c)>span(a)+1)
})

test('Yarn and seam coordinates stay attached to a pocket across a pull and a size edit',()=>{
 const d=create('hoodie'),{profile}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,profile),outfit=garmentSurface(spec,d)
 outfit.update(spec.rest,profile,true)
 const {flatPos,sewing,position}=outfit.pocket.geometry.attributes
 const xy=flatPos.array.slice(),before=position.array.slice()
 outfit.update(spec.rest.map((x,i)=>i%3===2?x+3:x),profile,true)
 assert.deepEqual(flatPos.array,xy)
 assert.notDeepEqual(position.array,before)
 assert.ok(sewing.array.some(x=>x>1)&&sewing.array.every(Number.isFinite))
 const next=adjustSize(d,'pocket',d.dims.pocket+5),resized=garmentSpec(next,profile)
 outfit.style(next,resized)
 outfit.update(resized.rest,profile,true)
 assert.notDeepEqual(flatPos.array,xy)
})
