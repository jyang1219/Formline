import test from 'node:test'
import assert from 'node:assert/strict'
import {adjustSize,allSizes,create,kinds,measuresFor,stylesFor} from '../src/model.js'
import {frameFor} from '../src/design/appearance.js'
import {flatHandles,flatTarget} from '../src/fit3d/flatHandles.js'

const garment=(kind,size='M')=>create(stylesFor(kind)[0].text,'',size)
const check=d=>{
 const frame=frameFor([d])
 for(const back of [false,true]){
  const handles=flatHandles(d,frame,back)
  const expected=Object.keys(measuresFor(d)).filter(k=>k!=='pocket'||(!back&&d.pocket))
  assert.deepEqual(handles.map(p=>p.field).sort(),expected.sort())
  for(const point of handles){
   const {field,x,y,dx,dy}=point
   const label=d.kind+' '+d.size+' '+field
   assert.ok(x>0&&x<1&&y>0&&y<1,label)
   assert.ok(Math.abs(Math.hypot(dx,dy)-1)<1e-6,label)
   assert.deepEqual(flatTarget(d,frame,back,x,y),point,label)
  }
  for(const [x,y] of [[0,0],[1,0],[1,1],[0,1],[-.01,.5],[.5,1.1],[NaN,.5]]){
   assert.equal(flatTarget(d,frame,back,x,y),null)
  }
 }
}

test('All 33 flat controls are reachable on graded garments, with only visible pockets interactive',()=>{
 let fields=0
 for(const kind of kinds){
  fields+=flatHandles(garment(kind),frameFor([garment(kind)])).length
  for(const size of allSizes)check(garment(kind,size))
  const d=garment(kind)
  for(const [field,[,lo,hi]] of Object.entries(measuresFor(kind))){
   for(const limit of [lo,hi])check(adjustSize(d,field,limit))
  }
 }
 assert.equal(fields,33)
 check({...garment('hoodie'),pocket:false})
})

test('Flat zone targeting respects garment sides and maps clicks inside panels, not just on handles',()=>{
 for(const kind of kinds){
  const d=garment(kind),m=d.dims,frame=frameFor([d])
  const at=(x,y,back=false)=>flatTarget(d,frame,back,.5+x/frame.width,(frame.up+y)/frame.height)
  for(const sign of [-1,1]){
   const width=kind==='pants'?at(sign*10,16):at(sign*10,26)
   assert.equal(width.field,kind==='pants'?'hip':'chest')
   assert.equal(width.dx,sign)
   if(kind==='pants'){
    assert.equal(at(sign*16,2).field,'waist')
    assert.equal(at(sign*3,2).field,'band')
    assert.equal(at(sign*9,37).field,'thigh')
    assert.equal(at(sign*12,66).field,'knee')
    assert.equal(at(sign*5,60).field,'inseam')
    assert.equal(at(sign*20,104).field,'opening')
    assert.equal(at(0,23).field,'rise')
    assert.equal(at(0,75),null)
   }else{
    assert.equal(at(sign*19,8).field,'shoulder')
    const sleeve=at(sign*(m.chest/4+5),kind==='tee'?18:32)
    assert.equal(sleeve.field,'sleeve')
    if(kind==='tee')assert.equal(Math.sign(sleeve.dx),sign)
    assert.equal(at(sign*m.hem*.224,m.length-5).field,'hem')
    assert.equal(at(0,m.length-1).field,'length')
   }
  }
  if(kind==='hoodie'){
   assert.equal(at(0,-8).field,'hood')
   assert.equal(at(0,54).field,'pocket')
   assert.notEqual(at(0,54,true).field,'pocket')
  }
 }
})

test('Batch framing adds transparent padding without shifting handle coordinates in garment centimetres',()=>{
 for(const kind of kinds){
  const d=garment(kind,'XXS')
  const frames=[frameFor([d]),frameFor([d,garment(kind,'XXXL')])]
  const [a,b]=frames.map(f=>flatHandles(d,f).map(p=>[(p.x-.5)*f.width,p.y*f.height-f.up]))
  a.forEach(([x,y],i)=>assert.ok(Math.hypot(x-b[i][0],y-b[i][1])<1e-6))
 }
})
