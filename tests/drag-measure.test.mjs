import test from 'node:test'
import assert from 'node:assert/strict'
import {allSizes,create,forSize,kinds,stylesFor,resetSize} from '../src/model.js'
import {frameFor} from '../src/design/appearance.js'
import {flatHandles} from '../src/fit3d/flatHandles.js'
import {meshAxis} from '../src/fit3d/meshHandles.js'
import {beginResize,centimeters,resizeAt} from '../src/fit3d/dragMeasure.js'

const garment=kind=>create(stylesFor(kind)[0].text,'','M')
test('Both views produce the same centimetres for all 33 fields independent of zoom and orientation',()=>{
 let count=0
 for(const kind of kinds){
  const d=garment(kind)
  const original=JSON.stringify(d)
  for(const p of flatHandles(d,frameFor([d]))){
   const field=p.field
   const flat=beginResize(d,{...p,scale:3})
   const result=resizeAt(flat,p.dx*6,p.dy*6)
   assert.equal(result.delta,1,kind+' '+field)
   assert.equal(resizeAt(flat,p.dy*10,-p.dx*10).delta,0)
   assert.equal(resizeAt(flat,0,0).next,d)
   assert.equal(resizeAt(flat,p.dx*-6000,p.dy*-6000).next.dims[field],flat.low)
   for(const back of [false,true]){
    const axis=meshAxis(kind,field,1,back)
    const stage=beginResize(d,{...axis,field,scale:12})
    assert.deepEqual(resizeAt(stage,12*axis.dx,12*axis.dy),result)
    const {next,limited}=resizeAt(stage,10000*axis.dx,10000*axis.dy)
    assert.equal(next.dims[field],stage.high)
    assert.ok(limited)
   }
   assert.deepEqual(forSize(result.next,'XXS').dims,forSize(d,'XXS').dims)
   assert.deepEqual(resetSize(result.next,field).dims,d.dims)
   count++
  }
  assert.equal(JSON.stringify(d),original)
 }
 assert.equal(count,33)
})
test('The original grade and a custom form stay fixed throughout repeated drag samples',()=>{
 const d={...garment('hoodie'),body:93,bodyCustom:true}
 const p={field:'chest',dx:-1,dy:0,scale:10}
 const start=beginResize(d,p,true)
 for(const x of [-1,-2,-3,4,0,-10,-1]){
  const {next,delta}=resizeAt(start,x,0)
  assert.equal(delta,-x/10||0)
  for(const size of allSizes){
   const s=forSize(next,size)
   assert.equal(s.body,93)
   assert.equal(s.dims.chest,+(forSize(d,size).dims.chest+delta).toFixed(4))
  }
 }
 assert.equal(beginResize(d,{...p,scale:NaN}),undefined)
 assert.equal(beginResize(d,{...p,dx:0}),undefined)
 assert.equal(beginResize(d,{...p,field:'inseam'}),undefined)
 assert.equal(beginResize({...d,pocket:false},{...p,field:'pocket'}),undefined)
 assert.equal(resizeAt(start,Infinity,1),undefined)
})
test('Readouts distinguish the sign and suppress negative zero',()=>{
 assert.equal(centimeters(1.5,true),'+1.5 cm')
 assert.equal(centimeters(-.1,true),'−0.1 cm')
 assert.equal(centimeters(-0,true),'0.0 cm')
 assert.equal(centimeters(99.75),'99.75 cm')
})
