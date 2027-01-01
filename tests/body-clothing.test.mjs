import test from 'node:test'
import assert from 'node:assert/strict'
import {createBody} from '../src/fit3d/body.js'
import {tryOn} from '../src/routes.js'

function form(kind,size){
 const d=tryOn('#try/'+kind+'/'+size)
 return createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
}

test('All four outfits have two level soles and finite shoe geometry across sizes',()=>{
 for(const kind of ['tee','hoodie','sweater','pants'])for(const size of ['XXS','M','XXXL']){
  const {group}=form(kind,size)
  const shoes=group.getObjectByName('Low-top trainers')
  const {position,normal,color}=shoes.geometry.attributes
  assert.equal(position.count,color.count)
  assert.ok(position.array.every(Number.isFinite))
  assert.ok(normal.array.every(Number.isFinite))
  assert.ok(color.array.every(Number.isFinite))
  const ground=[Infinity,Infinity]
  for(let i=0;i<position.count;i++){
   const side=position.getX(i)>0?1:0
   ground[side]=Math.min(ground[side],position.getY(i))
  }
  assert.deepEqual(ground,[-154,-154])
 }
})

test('The companion tee covers the torso through the waistband, leaving both forearms exposed',()=>{
 for(const size of ['XXS','M','XXXL']){
  const {group,profile}=form('pants',size)
  const {position,color}=group.getObjectByName('Fitting model').geometry.attributes
  const arms=new Set()
  let shirt=0
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),h=-position.getY(i)
   const r=color.getX(i),g=color.getY(i),b=color.getZ(i)
   if(h>6&&h<=44&&Math.abs(x)<profile.shoulder*.6){
    assert.ok(Math.abs(r-b)<.025&&Math.max(r,g,b)<.14)
    shirt++
   }
   if(h>45&&h<56&&Math.abs(x)>profile.shoulder+2){
    assert.ok(r>g&&g>b)
    arms.add(Math.sign(x))
   }
  }
  assert.ok(shirt>0)
  assert.equal(arms.size,2)
 }
})
