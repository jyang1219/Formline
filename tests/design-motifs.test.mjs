import test from 'node:test'
import assert from 'node:assert/strict'
import {designArtwork,motifRecipe,renderArtwork} from '../src/design/motifs.js'

const hoodie=brief=>({kind:'hoodie',embroidery:true,design:{seed:1181,index:0},brief})
const guide=[
 ['red rose','红玫瑰','rose'],['pink heart','粉色爱心','heart'],['gold star','金色五角星','star'],
 ['navy mountain','藏蓝色雪山','mountain'],['white daisy','白色雏菊','daisy'],
 ['silver crescent','银色月牙','moon'],['orange cat','橙色小猫','cat'],
 ['blue bird','蓝色小鸟','bird'],['green diamond','绿色菱形','diamond'],
 ['purple triangle','紫色三角形','triangle'],['golden geometric badge','金色几何徽章','badge'],
 ['teal “FL” monogram','青绿色「FL」字母','text']
]

test('Equivalent English and Chinese chest artwork produces identical pixels in worker and live renderer',()=>{
 for(const [en,zh,kind] of guide){
  const english=hoodie('A black oversized hoodie with a small embroidered '+en+' on the left chest')
  const chinese=hoodie('一件黑色落肩连帽卫衣，左胸刺绣'+zh)
  const recipe=motifRecipe(english)
  assert.equal(recipe?.kind,kind,en)
  assert.deepEqual(motifRecipe(chinese),recipe,zh)
  const a=renderArtwork(JSON.parse(JSON.stringify(recipe)))
  assert.equal(a,designArtwork(chinese))
  assert.ok(a.id&&a.width>0&&a.height>0&&a.width<=96&&a.height<=96)
  assert.ok(a.pixels instanceof Uint8Array)
  assert.equal(a.pixels.length,a.width*a.height*4)
  const alpha=a.pixels.filter((_,i)=>i%4===3)
  assert.ok(alpha.some(v=>v===0)&&alpha.some(v=>v===255))
  for(const edge of [0,a.height-1])assert.ok(alpha.subarray(edge*a.width,(edge+1)*a.width).some(Boolean))
  for(const edge of [0,a.width-1])assert.ok(alpha.some((v,i)=>i%a.width===edge&&v))
 }
})

test('Placement, edit state and negative instructions win over keywords',()=>{
 const d=hoodie('Red rose embroidery on a black hoodie')
 assert.equal(designArtwork({...d,kind:'pants'}),null)
 assert.equal(designArtwork({...d,embroidery:false}),null)
 for(const kind of ['tee','sweater'])assert.ok(designArtwork({...d,kind,embroidery:false}))
 for(const brief of [
  'A rose pink hoodie', 'Long sleeve hoodie with cat ears','Black hoodie without a star',
  'Black hoodie with NO embroidery, red rose','No red rose logo on my tee',
  'Daisy on the right chest','Bird print on the back','Black sweater with mountain print on sleeves',
  'Sweater with a phoenix emblem','Ribbed tee with a tonal chest logo',
  '细罗纹连帽卫衣，左胸不要绣红玫瑰','奶白毛衣，无刺绣，无爱心','背面印蓝色小鸟图案',
  '袖口刺绣红玫瑰','无图案黑卫衣','加厚连帽卫衣配抽绳','红色玫瑰金色面料',
  'Hoodie with the text “PLANNING” on the chest', '星星领'
 ])assert.equal(designArtwork(hoodie(brief)),null,brief)
 assert.ok(designArtwork(hoodie('Oversized black hoodie with a double hood, 400 GSM French terry, no drawcords. Small embroidered red rose at the left chest.')))
})

test('Dyes and sizes preserve artwork, while thread choices and separate proposals change it',()=>{
 const d=hoodie('White hoodie with a #3f6 heart emblem')
 const patch=designArtwork(d)
 assert.equal(motifRecipe(d).ink,'#33FF66')
 assert.equal(designArtwork({...d,size:'XXL',colorHex:'#8C5954',mat:7}),patch)
 assert.deepEqual(motifRecipe(hoodie('Blue hoodie with a heart in #33FF66')),motifRecipe(d))
 assert.equal(motifRecipe(hoodie('blue hoodie with embroidered rose in gold')).ink,'#EDB440')
 assert.notEqual(designArtwork({...d,design:{...d.design,index:1}}).id,patch.id)
 assert.notDeepEqual(designArtwork({...d,design:{...d.design,index:1}}).pixels,patch.pixels)
 assert.notDeepEqual(designArtwork({...d,brief:'White hoodie with a red heart'}).pixels,patch.pixels)
 const copy=structuredClone(patch)
 for(let seed=0;seed<50;seed++)designArtwork({...d,brief:'Tee with mountain motif',design:{seed}})
 for(let seed=0;seed<50;seed++)designArtwork({...d,brief:'Tee with bird motif',design:{seed}})
 assert.deepEqual(copy,designArtwork(d))
})

test('External artwork recipes have bounded parameters and never execute text or fetch resources',()=>{
 const recipe=motifRecipe(hoodie('Monogram “FL” in black'))
 assert.equal(recipe.text,'FL')
 assert.equal(motifRecipe(hoodie('左胸加印白色字母“NY”')).ink,'#FBFAF8')
 assert.equal(motifRecipe(hoodie('embroidered “HI” on left chest in red')).ink,'#DC2C40')
 assert.equal(motifRecipe(hoodie('Tee with a white star on the chest and no print on the back')).kind,'star')
 for(const patch of [{variant:-1},{variant:16},{kind:'script'},{ink:'currentColor'},{text:'<img>'},{text:'abcde'},{text:'中文'}]){
  assert.equal(renderArtwork({...recipe,...patch}),null)
 }
 assert.equal(designArtwork(null),null)
 assert.equal(renderArtwork(null),null)
})
