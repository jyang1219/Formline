import test from 'node:test'
import assert from 'node:assert/strict'
import {advice} from '../src/assistant/advice.js'
import {
 create,stylesFor,kinds,allSizes,adjustSize,forSize,measuresFor,bomRows,cost,sizeValue
} from '../src/model.js'
import {setLanguage,setUnit,fmt,signed} from '../src/i18n.js'

const use=(lang='en',u='in')=>{setLanguage(lang);setUnit(u)}
const ask=(q,d,memory)=>{
 const result=advice(q,d,memory)
 assert.equal(result?.type,'answer',q)
 assert.ok(result.reply.trim()&&!/undefined|NaN/.test(result.reply),q)
 assert.ok(result.suggestions.length<=3&&result.suggestions.every(x=>typeof x==='string'&&x.length<80),q)
 return result
}

test('Before starting, guide the user without inventing a current garment',()=>{
 use()
 assert.match(ask('How do I start?',null).reply,/T-shirts.*hoodies.*pants.*sweaters/)
 assert.match(ask('What sizes are available?',null).reply,/XXS.*XXXL/)
 assert.match(ask('What does it cost?',null).reply,/open a project/)
 assert.match(ask('Which fabric for a sweater?',null).reply,/Merino blend/)
 assert.match(ask('Which fabric for pants?',null).reply,/Stretch twill/)
 assert.match(ask('How do I export?',null).reply,/DXF/)
 use('zh','cm')
 assert.match(ask('适合夏天的卫衣面料是什么？',null).reply,/精梳双面布/)
 assert.match(ask('尺码表',null).reply,/美版/)
})

test('Edited grade columns, measured part and follow-up size come from the design',()=>{
 use()
 const original=create('hoodie')
 const edited=adjustSize(original,'sleeve',original.dims.sleeve+1.27)
 const before=structuredClone(edited)
 const {reply,lastKey}=ask('How long are the sleeves?',edited)
 assert.equal(lastKey,'sleeve')
 assert.ok(reply.includes(fmt(edited.dims.sleeve)+' in'))
 assert.match(reply,/tolerance/)
 const follow=ask('What about size L?',edited,{lastKey})
 assert.equal(follow.lastKey,'sleeve')
 assert.ok(follow.reply.includes(fmt(sizeValue(edited,'sleeve','L'))))
 const comparison=ask('Compare M and L sleeve length',edited).reply
 assert.ok(comparison.includes(signed(sizeValue(edited,'sleeve','L')-edited.dims.sleeve)))
 assert.ok(ask('Compare M and L',edited,{lastKey}).reply.includes('Chest'))
 assert.deepEqual(before,edited)
})

test('All four families and all sizes report current ease and the next measurement',()=>{
 for(const [lang,u] of [['en','cm'],['zh','in']]){
  use(lang,u)
  for(const kind of kinds){
   const seed=create(stylesFor(kind)[0].text)
   for(const size of allSizes){
    const d=forSize(seed,size),pants=kind==='pants'
    const key=pants?'hip':'chest'
    const {reply}=ask(lang==='en'?'How much ease is there?':'松量是多少？',d)
    assert.ok(reply.includes(signed(d.dims[key]-(pants?d.bodyHip:d.body))+' '+u))
    if(pants)assert.ok(reply.includes(signed(d.dims.waist-d.bodyWaist)+' '+u))
    const other=size==='S'?'M':'S'
    const pair=ask(lang==='en'?'Compare '+size+' with '+other:'对比 '+size+' 和 '+other+' 码',d)
    assert.ok(pair.reply.includes('US '+size+' → '+other))
    assert.ok(pair.reply.includes(measuresFor(d)[key][0]))
    assert.ok(pair.reply.includes(fmt(d.dims[key])+' → '+fmt(sizeValue(d,key,other))))
   }
  }
 }
})

test('Personal size questions use supplied units and do not change the dress form',()=>{
 use('en','cm')
 const d=create('tee')
 assert.match(ask('My chest is 44 inches, which size should I try?',d).reply,/US XL/)
 assert.match(ask('What size for 38 in chest?',null).reply,/US M/)
 assert.match(ask('What size for waist 32 in and hips 42 in?',create('pants')).reply,/US L/)
 assert.match(ask('What size for waist 32 in?',create('pants')).reply,/hip/)
 assert.match(ask('What size for chest 160 cm?',d).reply,/outside/)
 assert.match(ask('How much ease is there?',{...d,body:160,bodyCustom:true}).reply,/larger size/)
 use('zh','in')
 assert.match(ask('我的净胸围是120厘米，穿几码？',d).reply,/US XL/)
 assert.match(ask('我的腰围80厘米，臀围104厘米，裤子选什么码？',null).reply,/US M/)
 assert.equal(d.size,'M')
})

test('Order estimates mirror the production BOM including the labor tier and requested size',()=>{
 use()
 const d=create('hoodie')
 for(const qty of [1,50,99,100,125]){
  const sample={...forSize(d,'XL'),qty}
  const {reply}=ask('What would '+qty+' pieces in size XL cost?',d)
  assert.ok(reply.includes(bomRows(sample)[1][2]))
  assert.ok(reply.includes('¥'+cost(sample).toFixed(2)))
  assert.ok(reply.includes((cost(sample)*qty).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})))
 }
 assert.match(ask('How much for 10000 pieces?',d).reply,/9,999/)
 assert.equal(d.qty,50)
 use('zh','cm')
 assert.match(ask('100件成本是多少？',d).reply,/100 件/)
})

test('Use the actual cloth weight, seam allowance, controls and export warnings',()=>{
 use('zh','cm')
 const d={...create('hoodie'),weight:415,seam:1.5,pocket:false}
 assert.match(ask('我的面料克重是多少？',d).reply,/415 g/)
 assert.match(ask('缝份是多少？',d).reply,/1.5 cm/)
 assert.match(ask('袋宽是多少？',d).reply,/未启用/)
 assert.match(ask('怎么导出生产资料？',d).reply,/PDF.*CSV.*DXF.*JPG.*打样/)
 assert.match(ask('怎么调整全部尺码？',d).reply,/全部尺码/)
 assert.match(ask('怎么旋转人台？',d).reply,/双指/)
 assert.match(ask('如何同步项目？',d).reply,/私密同步码/)
 use()
 assert.match(ask('How do I change the color?',d).reply,/Fabric/)
 assert.match(ask('How do I adjust all sizes?',d).reply,/All sizes/)
})

test('Direct edits, polite requests, navigation and unrelated questions fall through',()=>{
 use()
 const d=create('hoodie')
 for(const q of ['Can you make the chest 2 cm wider?', 'Could you shorten the sleeves by 1 inch?', 'Please remove the pocket.', 'Switch to XL', 'Try size L', 'Open Production', 'Export pack', 'Design a navy hoodie, size M', '请帮我把胸围改到120cm可以吗', '袖长缩短 2 厘米', '衣长改为60', '试穿 L 码', '打开面料', 'What time is it?', '']){
  assert.equal(advice(q,d),null,q)
 }
})

test('Multiple measurements, material use and editable order count come from the same project',()=>{
 use('zh','cm')
 const d={...create('hoodie'),qty:135}
 const comparison=ask('比较 M 码和 L 码的衣长、胸围和袖长',d).reply
 for(const k of ['衣长','胸围','袖长'])assert.ok(comparison.includes(k))
 assert.match(ask('3XL 比 XL 大多少？',d).reply,/XXXL → XL/)
 assert.match(ask('这件衣服是什么颜色？',d).reply,/炭黑$/)
 assert.match(ask('我要做 135 件，需要多少米布？',d).reply,/kg.*门幅/)
 assert.match(ask('当前订量是多少？',d).reply,/135/)
 assert.ok(ask('款号是多少？',d).reply.includes(d.code))
 use()
 assert.match(ask('How much for 1,000 pieces?',d).reply,/for 1000/)
 assert.match(ask('What would 2.5 pieces cost?',d).reply,/9,999/)
 assert.match(ask('Is this ready for production?',d).reply,/physical sample/)
 assert.match(ask('How do I change the body chest?',d).reply,/Pattern → Body/)
 assert.match(ask('How do I change the size?',d).reply,/Fitting/)
 assert.match(ask('How do I switch units?',d).reply,/in \/ cm/)
})
