import {photoRecipe} from '../src/design/recipe.js'
import {tryOn} from '../src/routes.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {create,adjustSize,kinds,stylesFor} from '../src/model.js'
import {beginDesign,choices,selection} from '../src/design/choices.js'
import {frameFor,synthesize} from '../src/design/appearance.js'
import {projectData,projectFile,readProject} from '../src/projectFile.js'
import {studioSettings} from '../src/studio.js'

test('Selection in a later batch survives file export, grading edits and restoration for all four types',async()=>{
 for(const kind of kinds){
  const first=beginDesign(create(stylesFor(kind)[0].text,'','L'),237)
  assert.deepEqual(selection(first),{seed:237,index:0})
  const options=choices(first,237,4)
  assert.deepEqual(options.map(d=>selection(d).index),[4,5,6,7])
  const cut=options[3],key=kind==='pants'?'hip':'chest'
  const edited=adjustSize(cut,key,cut.dims[key]+1.5)
  const restored=await readProject(projectFile(edited))
  assert.deepEqual(selection(restored),{seed:237,index:7})
  const group=choices(restored,237,4)
  assert.equal(group[3],restored)
  assert.deepEqual(group[3].dims,edited.dims)
  assert.deepEqual(group.slice(0,3).map(o=>o.dims),options.slice(0,3).map(o=>o.dims))
  assert.ok(choices(restored,237,60).every(d=>d.design.index<=63))
 }
})

test('Photos, previews and file validation respond to a custom secondary dye',()=>{
 const d=beginDesign(create('black hoodie with red raglan sleeves'),28)
 const dyed={...d,design:{...d.design,accent:'#0055AA'}}
 const photo=p=>JSON.stringify(photoRecipe(p,false,frameFor([p])))
 assert.notEqual(photo(dyed),photo(d))
 assert.equal(studioSettings({...dyed,studioMode:'reference'}).reference,false)
 for(const invalid of [{index:64},{seed:0},{closure:'xx'},{panel:'xx'},{accent:'#012'},{cord:null}]){
  assert.throws(()=>projectData({...d,design:{...d.design,...invalid}}))
 }
 const sheet={alpha:new Uint8Array(1254**2).fill(255),lum:new Uint8Array(1254**2).fill(110)}
 const flat=p=>synthesize(sheet,p,false,frameFor([p]),140).data
 const a=flat(d),b=flat(dyed)
 assert.ok(b.some((channel,i)=>channel!==a[i]))
 assert.ok(b.every((channel,i)=>i%4!==3||channel===a[i]))
})

test('Artwork color stays separate from the garment dye in edited recipes',()=>{
 for(const brief of ['blue hoodie with an embroidered pink heart','藏蓝色卫衣，粉色爱心图案']){
  const d=beginDesign(create(brief),3)
  assert.equal(d.color,2)
  assert.equal(d.colorHex,undefined)
  const red={...d,matchDye:true,colorHex:'#DA2811'}
  const recipe=photoRecipe(red,false,frameFor([red]))
  assert.equal(recipe.hex.toUpperCase(),'#DA2811')
  assert.equal(recipe.motif.kind,'heart')
  assert.notEqual(recipe.motif.ink.toUpperCase(),recipe.hex.toUpperCase())
 }
})

test('The shared collection generates distinct cloud requests after changes, including on the back',()=>{
 const original=tryOn('#collection/rose')
 const {seed}=selection(original),opts=choices(original,seed)
 const key=(p,back=false)=>JSON.stringify(photoRecipe(p,back,frameFor(opts)))
 assert.equal(new Set(opts.map(p=>key(p))).size,4)
 for(const d of opts){
  assert.equal(JSON.parse(key(d)).motif.kind,'rose')
  assert.equal(JSON.parse(key(d,true)).motif,null)
  for(const change of [{colorHex:'#00AA99'},{mat:4},{weight:375},{brief:'A different hoodie'},{design:{...d.design,seed:55}}]){
   assert.notEqual(key(d),key({...d,...change}))
  }
 }
})
