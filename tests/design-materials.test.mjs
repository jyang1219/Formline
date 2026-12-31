import test from 'node:test'
import assert from 'node:assert/strict'
import {advice} from '../src/assistant/advice.js'
import {setLanguage} from '../src/i18n.js'
import {bomRows,cost,create,detailReview,forSize,operations,quoteNote,requiresQuote} from '../src/model.js'

const cut=(kind,options={})=>({...create('','','M',kind),
 design:{seed:3,index:0,cord:false,closure:'pullover',panel:'plain',...options}})
const names=rows=>rows.map(([name])=>name)
const unquoted=d=>bomRows(d).slice(1).filter(r=>r[3]==='Get quote')

test('Only selected hardware appears in operations, quotes and materials',()=>{
 setLanguage('en')
 const off=cut('hoodie'),on=cut('hoodie',{cord:true})
 assert.equal(cost(off),cost(on))
 assert.deepEqual(unquoted(off),[])
 assert.equal(quoteNote(off),'')
 assert.equal(requiresQuote(off),false)
 assert.equal(detailReview(on),false)
 assert.equal(requiresQuote(on),true)
 assert.deepEqual(names(unquoted(on)),['Drawcord kit'])
 assert.ok(names(operations(on)).includes('Drawcord'))
 assert.doesNotMatch(JSON.stringify(operations(off)),/cord|eyelet|tip/i)
 assert.doesNotMatch(advice('What does it cost?',off).reply,/cord/i)
})

test('Full zip hoodie carries the split pocket and both dyes into graded materials and instructions',()=>{
 setLanguage('en')
 const d={...cut('hoodie',{cord:true,closure:'zip',panel:'raglan',accent:'#c7600d'}),pocket:true,colorHex:'#8848EC'}
 for(const size of ['XXS','M','XXXL']){
  const sample=forSize(d,size),rows=bomRows(sample),steps=operations(sample)
  assert.equal(detailReview(sample),true)
  assert.match(rows[1][1],/#8848EC/)
  assert.match(rows[2][1],/#C7600D/)
  assert.match(steps.find(r=>r[0]==='Raglan color block')[2],/#C7600D/)
  assert.deepEqual(names(unquoted(sample)),['Color split','Full zip','Drawcord kit'])
  assert.ok(unquoted(sample).every(r=>r[4]===''))
  assert.equal(cost(sample),+rows.slice(1).reduce((sum,r)=>sum+Number(r[4]),0).toFixed(2))
  assert.ok(names(steps).includes('Split pocket')&&names(steps).includes('Full zip'))
  assert.doesNotMatch(JSON.stringify(steps),/front overlap/i)
  assert.match(advice('What does it cost?',sample).reply,/separate quote for drawcord kit, zipper, color split/)
 }
})

test('Half zip, stripe and contrast placements describe the actual garment in English and Chinese',()=>{
 setLanguage('en')
 const sweater=cut('sweater',{closure:'halfZip',panel:'stripe'})
 assert.deepEqual(names(unquoted(sweater)),['Color split','Half zip'])
 assert.match(JSON.stringify(operations(sweater)),/6 cm chest stripe.*open ends.*40%/)
 assert.doesNotMatch(JSON.stringify(operations(sweater)),/pocket|drawcord|hood/i)
 const pants=cut('pants',{panel:'stripe'}),tee=cut('tee',{panel:'contrast'})
 assert.match(JSON.stringify(operations(pants)),/4 cm outseam tape/)
 assert.match(JSON.stringify(operations(tee)),/Contrast sleeves/)
 assert.equal(quoteNote(tee),' Request a separate quote for color split.')
 setLanguage('zh')
 assert.match(JSON.stringify(bomRows(sweater)),/拼色工艺.*半拉链.*另询价/)
 assert.match(JSON.stringify(operations(pants)),/4 cm 外侧缝饰条/)
 assert.match(quoteNote(sweater),/拉链、拼色工艺另询价/)
})
