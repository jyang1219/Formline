import test from 'node:test'
import assert from 'node:assert/strict'
import {allSizes,create,forSize,usSizes,adjustSize} from '../src/model.js'
import {setLanguage,setUnit} from '../src/i18n.js'
import {projectData} from '../src/projectFile.js'
import {plan,describeChanges,starters} from '../src/assistant/plan.js'

const sample=create('relaxed hoodie')
function proposal(text,d=sample,memory={}){
 const p=plan(text,d,memory)
 assert.equal(p.type,'proposal',text+' '+p.reply)
 assert.doesNotThrow(()=>projectData(p.next))
 assert.ok(describeChanges(p.created?null:d,p.next,p.all).length)
 return p
}
test('Garment briefs produce editable files for all four categories and eight US sizes',()=>{
 for(const [q,kind] of [['Design a navy hoodie','hoodie'],['做一件米白色 T 恤','tee'],['做一条裤子','pants'],['Make a sweater','sweater']]){
  for(const size of allSizes){
   const {next,created}=proposal(q+' '+size,null)
   assert.equal(created,true)
   assert.equal(next.kind,kind)
   assert.equal(next.size,size)
  }
 }
})
test('An initial description can be completed by choosing a garment',()=>{
 const start=plan('我想要米白色 XL 码',null)
 assert.equal(start.type,'answer')
 const {next}=proposal('毛衣',null,start)
 assert.equal(next.color,1)
 assert.equal(next.size,'XL')
 assert.equal(next.kind,'sweater')
})
test('Follow-ups refine the same preview, retain independent measurements and never change the input',()=>{
 const original=structuredClone(sample)
 const a=proposal('胸围放宽2厘米，袖长缩短1厘米，衣长不变')
 const b=proposal('可以把胸围加宽2cm吗？',a.next,a)
 const c=proposal('再加1厘米',b.next,b).next
 assert.equal(c.dims.chest,sample.dims.chest+5)
 assert.equal(c.dims.sleeve,sample.dims.sleeve-1)
 assert.equal(c.dims.length,sample.dims.length)
 assert.equal(c.id,sample.id)
 assert.equal(describeChanges(sample,c).length,2)
 assert.deepEqual(sample,original)
 assert.deepEqual(forSize(c,'L').dims,forSize(sample,'L').dims)
})
test('Ambiguous descriptions ask for a value, respecting the direction and part on the next turn',()=>{
 for(const [text,key,delta] of [['这件有点紧','chest',2],['衣服太松了','chest',-2],['袖子有点长','sleeve',-2],['Shorten the sleeves','sleeve',-2],['The sleeves are too short','sleeve',2]]){
  const question=plan(text,sample)
  assert.equal(question.type,'answer',text)
  assert.equal(question.follow.key,key)
  assert.equal(proposal('2 cm',sample,question).next.dims[key],sample.dims[key]+delta)
 }
})
test('All sizes can be adjusted together, and switching sizes grades a standard form',()=>{
 const p=proposal('所有尺码胸围放宽2厘米')
 for(const size of allSizes)assert.equal(forSize(p.next,size).dims.chest,forSize(sample,size).dims.chest+2)
 assert.ok(p.all)
 assert.equal(proposal('大一码').next.size,'L')
 const smaller=proposal('two sizes smaller').next
 assert.equal(smaller.size,'XS')
 assert.equal(smaller.body,usSizes.XS.body)
 assert.equal(plan('大一码',forSize(sample,'XXXL')).type,'answer')
})
test('Custom measurements persist until the user resets the form in either language',()=>{
 const custom=proposal('Set body chest to 92 cm').next
 const next=proposal('Switch to XL',custom).next
 assert.equal(next.body,92)
 assert.equal(next.bodyCustom,true)
 for(const command of ['Reset mannequin','重置人台']){
  const reset=proposal(command,next).next
  assert.equal(reset.body,usSizes.XL.body)
  assert.equal(reset.bodyWaist,usSizes.XL.waist)
  assert.equal(reset.bodyHip,usSizes.XL.hip)
  assert.equal(reset.bodyCustom,false)
  assert.deepEqual(reset.dims,next.dims)
 }
})
test('Garment dimensions and the body are distinct, even when starting a new design',()=>{
 const {next}=proposal('设计一件黑色卫衣，人台胸围100厘米',null)
 assert.equal(next.body,100)
 assert.equal(next.dims.chest,create('黑色卫衣').dims.chest)
 const revised=proposal('把人台胸围改成104厘米，衣服胸围放宽2厘米',next).next
 assert.equal(revised.body,104)
 assert.equal(revised.dims.chest,next.dims.chest+2)
 assert.equal(proposal('缝份改成8毫米').next.seam,0.8)
})
test('Material and construction edits keep the grading and account for negated colors',()=>{
 const source=proposal('Design a navy hoodie, size M',null).next
 const edited=proposal('把面料换成纯棉毛圈布，米白色，去掉口袋',source).next
 assert.equal(edited.color,1)
 assert.equal(edited.mat,0)
 assert.equal(edited.pocket,false)
 assert.deepEqual(edited.dims,source.dims)
 assert.equal(proposal('不想要白色了，换成黑色',edited).next.color,0)
 assert.equal(proposal('Set quantity to 100',edited).next.qty,100)
})
test('Reject impossible edits and unsupported actions without a partial proposal',()=>{
 for(const text of ['改成 4XL','换成米白色，胸围改成999厘米','缝份 5 厘米','订量改成 10000 件','删除这件卫衣','publish this design','email my patterns']){
  const p=plan(text,sample)
  assert.equal(p.type,'answer',text)
  assert.equal(p.next,undefined)
 }
})
test('Fit and cost questions are read-only, navigation and actions are explicit',()=>{
 assert.match(plan('Compare M and L',sample).reply,/M → L/)
 assert.match(plan('What does it cost?',sample).reply,/50/)
 for(const [q,dest] of [['打开试穿',4],['Open Pattern',2],['Export pack','export'],['打开生产资料',6]]){
  assert.deepEqual(plan(q,sample),{type:'navigate',dest})
 }
 for(const [q,type] of [['确认','apply'],['放弃修改','cancel'],['Undo','undo'],['重做','redo']])assert.equal(plan(q,sample).type,type)
})
test('Built-in suggestions work in both interface languages',()=>{
 for(const language of ['zh','en']){
  setLanguage(language)
  setUnit(language==='zh'?'cm':'in')
  for(const d of [null,sample,create('pants')])for(const s of starters(d))assert.notEqual(plan(s,d).type,'unhandled',s)
 }
})

test('Reset suggestions respect linked measurements in both languages',()=>{
 const base=create('','','M','pants')
 const cut=adjustSize(adjustSize(base,'knee',52),'opening',56)
 for(const command of ['reset knee','还原膝围']){
  const blocked=plan(command,cut)
  assert.equal(blocked.type,'answer')
  assert.match(blocked.reply,/54\.0 cm/)
  assert.equal(blocked.next,undefined)
  const safe=adjustSize(cut,'opening',54)
  const restored=proposal(command,safe).next
  assert.equal(restored.dims.knee,base.dims.knee)
  assert.equal(restored.dims.opening,54)
 }
})
