import test from 'node:test'
import assert from 'node:assert/strict'
import {allSizes,usSizes,kinds,stylesFor,create,forSize,adjustSize,migrate} from '../src/model.js'
import {projectData,projectFile,readProject} from '../src/projectFile.js'
import {storedProjects} from '../src/projectStore.js'
import {beginDesign,revisedDesign,choices} from '../src/design/choices.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {hipLevel} from '../src/fit3d/lower.js'
import {advice} from '../src/assistant/advice.js'
import {fmt,unit,signed} from '../src/i18n.js'

function body(d){return [d.body,d.bodyWaist,d.bodyHip]}
function chart(size){
 const {body,waist,hip}=usSizes[size]
 return [body,waist,hip]
}
function perimeter([a,b]){
 // Independent numerical integration of the cross-section boundary in cm.
 let x=a,z=0,arc=0
 for(let j=1;j<=2048;j++){
  const t=j*Math.PI/1024,u=a*Math.cos(t),v=b*Math.sin(t)
  arc+=Math.hypot(u-x,v-z)
  x=u;z=v
 }
 return arc
}

test('All eight garment grades use measured chest, waist and hip on every mannequin',()=>{
 for(const kind of kinds){
  const seed=beginDesign(create(stylesFor(kind)[0].text),43)
  let current=seed
  for(const s of allSizes){
   current=forSize(current,s)
   const expected=chart(s)
   assert.deepEqual(body(current),expected)
   const p=bodyProfile(...body(current),kind)
   for(const [i,height] of [19,42,kind==='pants'?hipLevel:61].entries()){
    const actual=perimeter(p.section(-height))
    assert.ok(Math.abs(actual-expected[i])<.001,kind+' '+s+' section '+i+' got '+actual+' instead of '+expected[i])
   }
   const key=kind==='pants'?'hip':'chest'
   const target=current.dims[key]+.5
   const altered=adjustSize(current,key,target)
   assert.equal(altered.dims[key],target)
   assert.deepEqual(body(altered),expected)
   for(const option of choices(altered,43))assert.deepEqual(body(option),expected)
   const reply=advice('How much ease does '+s+' have?',seed).reply
   const reference=kind==='pants'?current.bodyHip:current.body
   assert.ok(reply.includes(fmt(reference)+' '+unit()))
   assert.ok(reply.includes(signed(current.dims[key]-reference)+' '+unit()))
  }
 }
})

test('Old standard projects repair stale values without changing patterns or edits',async()=>{
 for(const kind of kinds){
  const source=create(stylesFor(kind)[0].text,'','XXXL')
  const field=kind==='pants'?'inseam':'sleeve'
  const d=adjustSize(source,field,source.dims[field]-1)
  for(const bodyCustom of [undefined,false]){
   const stale={...d,body:88,bodyWaist:78,bodyHip:100,bodyCustom}
   for(const p of [migrate(stale),storedProjects(JSON.stringify([stale]))[0],projectData(stale),await readProject(projectFile(stale))]){
    assert.deepEqual(body(p),chart(d.size))
    assert.deepEqual(p.offsets,d.offsets)
    assert.deepEqual(p.dims,d.dims)
   }
  }
 }
})

test('Rewording the brief changes the automatic form and preserves a personal one',async()=>{
 const source=beginDesign(create('Hoodie US M'),37)
 const custom={...source,bodyCustom:true,body:91.5,bodyWaist:77.3,bodyHip:97.1}
 for(const brief of ['Hoodie US XS','US XS trousers','US XS T-shirt','US XS sweater']){
  const automatic=revisedDesign(source,brief)
  assert.equal(automatic.size,'XS')
  assert.deepEqual(body(automatic),chart('XS'))
  const edited=revisedDesign(custom,brief)
  const restored=await readProject(projectFile(edited))
  for(const size of allSizes){
   const fixed=forSize(restored,size)
   assert.deepEqual(body(fixed),body(custom))
   const matched=forSize({...fixed,bodyCustom:false},size)
   assert.deepEqual(body(matched),chart(size))
   assert.deepEqual(matched.dims,fixed.dims)
  }
 }
})
