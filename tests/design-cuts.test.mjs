import test from 'node:test'
import assert from 'node:assert/strict'
import {lang,setLanguage,setUnit,unit} from '../src/i18n.js'
import {allSizes,create,forSize,gradeWarnings,kindName,kinds,localizedProject,stylesFor} from '../src/model.js'
import {projectData,projectFile,readProject} from '../src/projectFile.js'
import {beginDesign,choices,revisedDesign} from '../src/design/choices.js'
import {garmentHex} from '../src/fit3d/dye.js'
import {generateCuts,designTitle,designBrief} from '../src/design/brief.js'

test('A generated batch can be extended without changing earlier proposals or the input',()=>{
 for(const kind of kinds){
  const d=create(stylesFor(kind)[0].text)
  const before=structuredClone(d),seed=30248
  const first=generateCuts(d,seed)
  assert.equal(first.length,4)
  const batch=generateCuts(d,seed,16)
  assert.deepEqual(batch.slice(0,4),first)
  assert.deepEqual(before,d)
  const measurements=batch.map(c=>JSON.stringify(c.base))
  assert.equal(new Set(measurements).size,16)
  assert.notDeepEqual(measurements,generateCuts(d,seed+1,16).map(c=>JSON.stringify(c.base)))
  const edited=forSize({...batch[2],mat:17,weight:385,colorHex:'#77AB01',matchDye:true},'XL')
  const restored=generateCuts(edited,seed,16)
  assert.deepEqual(restored.map(c=>c.base),batch.map(c=>c.base))
  assert.deepEqual(restored.map(c=>c.design),batch.map(c=>c.design))
  assert.ok(restored.every(c=>c.size==='XL'&&c.mat===17&&c.weight===385&&c.colorHex==='#77AB01'))
  assert.equal(generateCuts(d,seed,2000).length,64)
 }
})

test('New patterns stay inside the editable and exportable ranges after grading',()=>{
 for(const kind of kinds){
  const d=create(kind)
  for(const p of generateCuts(d,0,12)){
   assert.deepEqual(gradeWarnings(p),[])
   for(const size of allSizes){
    const result=forSize(p,size)
    assert.doesNotThrow(()=>projectData(result))
    if(kind==='pants'){
     const {hip,thigh,knee,waist,opening}=result.dims
     assert.ok(hip>=waist+2&&hip>=thigh+12&&thigh>=knee&&opening<=knee+8)
    }
   }
  }
 }
})

test('A numeric part specification overrides generated dimensions at the brief size',()=>{
 const d=create('a cropped raglan hoodie, size L, chest 50 in, sleeve length 58 cm')
 for(const p of generateCuts(d,235,8)){
  assert.equal(p.dims.chest,127)
  assert.equal(p.dims.sleeve,58)
  assert.equal(p.design.panel,'raglan')
  const regenerated=generateCuts(forSize(p,'M'),235,8)[p.design.index]
  assert.deepEqual(regenerated.base,p.base)
  assert.deepEqual(forSize(regenerated,'L').dims,p.dims)
 }
})

test('Bilingual closures, stripes, cuffs and secondary colors are independently editable',()=>{
 for(const brief of ['black hoodie, white raglan sleeves, half zip, no drawcord, no pocket, no embroidery','黑色卫衣，白色插肩袖，半拉链，无抽绳，无口袋，无刺绣']){
  const batch=generateCuts(create(brief),400,8)
  for(const p of batch){
   assert.equal(garmentHex(p),'#212225')
   assert.equal(p.design.panel,'raglan')
   assert.equal(p.design.closure,'halfZip')
   assert.equal(p.design.accent,'#FAFAF7')
   assert.equal(p.design.cord,false)
   assert.equal(p.pocket,false)
   assert.equal(p.embroidery,false)
   assert.match(designBrief(p),/half zipper.+raglan sleeves.+no drawcords/)
  }
 }
 for(const [brief,color,accent,panel] of [
  ['black T-shirt with red sleeves','#303038','#B82531','contrast'],
  ['拼色黑色卫衣搭配红色袖子','#212225','#B82531','contrast'],
  ['黑色白袖卫衣','#212225','#FAFAF7','contrast'],
  ['navy pants with #FA7223 side tape','#26344D','#FA7223','stripe'],
  ['#7A6350 sweater with ivory chest stripe','#7A6350','#E9E2D6','stripe']
 ]){
  const [p]=generateCuts(create(brief),127)
  assert.equal(garmentHex(p).toUpperCase(),color,brief)
  assert.equal(p.design.accent,accent,brief)
  assert.equal(p.design.panel,panel,brief)
  const [changed]=generateCuts({...p,colorHex:'#96258F',matchDye:true},127)
  assert.equal(garmentHex(changed),'#96258F')
  assert.equal(changed.design.accent,accent)
 }
})

test('Paired prompts produce proportion changes under identical latent samples',t=>{
 const original=lang()
 t.after(()=>setLanguage(original))
 const pairs=[
  ['high waist wide-leg pants','low waist tapered pants',['rise','opening']],
  ['宽松落肩长款卫衣','短款修身正肩卫衣',['shoulder','length','chest']],
  ['boxy T-shirt with wide sleeves','slim tee with narrow sleeves',['cuff','chest']],
  ['longline oversized sweater with deep rib','cropped fitted sweater with thin rib',['length','band','chest']]
 ]
 for(const [bigger,smaller,keys] of pairs){
  const a=generateCuts(create(bigger),3721,8),b=generateCuts(create(smaller),3721,8)
  for(const [i,cut] of a.entries())for(const key of keys)assert.ok(cut.dims[key]>b[i].dims[key],key)
 }
 const [d]=generateCuts(create('藏蓝色连帽卫衣，拉链全开襟，纯色'),154)
 setLanguage('en')
 assert.match(designTitle(d),/Full zip/)
 setLanguage('zh')
 assert.match(designTitle(d),/全拉链/)
})

test('Localizing a built-in brief cannot reshuffle generated proposals',t=>{
 const original=lang()
 t.after(()=>setLanguage(original))
 setLanguage('en')
 const samples=kinds.flatMap(kind=>stylesFor(kind).map(s=>create(s.text)))
 const data=d=>generateCuts(d,312).map(({design,base,embroidery,pocket})=>({design,base,embroidery,pocket}))
 const expected=samples.map(data)
 setLanguage('zh')
 assert.deepEqual(samples.map(d=>data(localizedProject(d))),expected)
})

test('The last selectable proposal round trips including trims and contrast dye',async()=>{
 const p=generateCuts(create('black full zip hoodie with #3A502E sleeves, no drawstrings'),2147483647,64).at(-1)
 assert.deepEqual(p.design,{seed:2147483647,index:63,panel:'contrast',closure:'zip',accent:'#3A502E',cord:false})
 const restored=await readProject(projectFile(p))
 assert.deepEqual(restored.design,p.design)
 assert.deepEqual(restored.base,p.base)
 for(const invalid of [{seed:0},{index:64},{closure:'arbitrary'},{panel:'arbitrary'},{accent:'red'},{cord:'false'}]){
  assert.throws(()=>projectData({...p,design:{...p.design,...invalid}}))
 }
})

test('An accent does not change the default hoodie fabric, pocket or project title',()=>{
 const base=beginDesign(create('black hoodie'),164)
 for(const text of ['black hoodie with white raglan sleeves','黑色卫衣，白色插肩袖']){
  const p=beginDesign(create(text),164)
  assert.equal(p.name,kindName('hoodie'))
  assert.equal(p.design.accent,'#FAFAF7')
  for(const key of ['mat','weight','color','colorHex','embroidery','pocket'])assert.equal(p[key],base[key],key)
 }
 for(const text of ['hoodie without embroidery or pockets','卫衣，无口袋，不要刺绣']){
  const p=beginDesign(create(text),164)
  assert.equal(p.pocket,false)
  assert.equal(p.embroidery,false)
 }
})

test('A brief revision keeps manual selections even if the original text mentions old values',async t=>{
 const units=unit()
 t.after(()=>setUnit(units))
 setUnit('in')
 const text='Black 400 GSM cotton French terry hoodie with white raglan sleeves, pocket and embroidery, size M, chest 50'
 const start=beginDesign(create(text),17)
 const edited=forSize({...start,mat:19,weight:380,matchFabric:true,colorHex:'#314763',matchDye:true,
  pocket:false,embroidery:false,design:{...start.design,accent:'#AA4422'},name:'Studio line',sizes:['M','L']},'L')
 setUnit('cm')
 const revised=revisedDesign(edited,text+', half zip')
 assert.equal(revised.id,edited.id)
 assert.equal(revised.name,edited.name)
 assert.deepEqual(revised.sizes,['M','L'])
 assert.equal(revised.specUnit,'in')
 assert.equal(revised.specSize,'M')
 assert.equal(revised.size,'L')
 assert.equal(forSize(revised,'M').dims.chest,127)
 const restored=await readProject(projectFile(revised))
 for(const p of choices(restored,restored.design.seed,4)){
  for(const key of ['name','colorHex','matchDye','mat','weight','matchFabric','pocket','embroidery','size'])assert.equal(p[key],edited[key],key)
  assert.equal(p.design.accent,'#AA4422')
  assert.equal(p.design.closure,'halfZip')
  assert.equal(p.design.panel,'raglan')
 }
 const updated=revisedDesign(restored,'藏蓝色卫衣，红色插肩袖，320 克精梳双面布，XXL，胸围 134 厘米，无口袋，无刺绣')
 assert.equal(garmentHex(updated).toUpperCase(),'#26344D')
 assert.equal(updated.design.accent,'#B82531')
 assert.equal(updated.mat,1)
 assert.equal(updated.weight,320)
 assert.equal(updated.size,'XXL')
 assert.equal(updated.dims.chest,134)
 assert.equal(updated.matchFabric,undefined)
 assert.equal(updated.matchDye,undefined)
 assert.equal(updated.pocket,false)
 const changed=revisedDesign(updated,'连帽卫衣，带袋鼠兜和胸标，360 克')
 assert.equal(changed.weight,360)
 assert.equal(changed.pocket,true)
 assert.equal(changed.embroidery,true)
 assert.equal(changed.design.panel,'raglan')
 assert.equal(changed.design.accent,'#B82531')
 assert.doesNotThrow(()=>projectData(changed))
})

test('A new garment type gets its own pattern and valid project settings',()=>{
 const p=beginDesign({...create('Black hoodie, size L'),seam:1.5,ratio:'1:1',qty:40},712)
 const next=revisedDesign(p,'Navy pants with white side tape, hip 112 cm')
 assert.notEqual(next.id,p.id)
 assert.equal(next.name,kindName('pants'))
 assert.equal(next.dims.hip,112)
 assert.equal(next.dims.chest,undefined)
 assert.equal(next.pocket,false)
 assert.equal(next.embroidery,false)
 for(const key of ['seam','ratio','qty','size'])assert.equal(next[key],p[key],key)
 assert.doesNotThrow(()=>projectData(next))
})
