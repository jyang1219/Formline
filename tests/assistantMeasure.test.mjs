import assert from 'node:assert/strict'
import test from 'node:test'
import {adjustSize,allSizes,create,forSize,measuresFor} from '../src/model.js'
import {setLanguage,setUnit} from '../src/i18n.js'
import {fieldIn,parseMeasurements} from '../src/assistant/measure.js'

const hoodie=create('hoodie')
const pants=create('pants')
const entry=(key,target,all=false)=>({key,target,all})
const change=(text,d=hoodie,lastKey)=>parseMeasurements(text,d,{lastKey}).changes

test('Bilingual commands can edit multiple pieces and leave a specified field alone',()=>{
 const before=structuredClone(hoodie)
 assert.deepEqual(parseMeasurements('胸围放宽2厘米，袖长缩短1厘米，衣长不变',hoodie),{
  changes:[entry('chest',126),entry('sleeve',57)],lastKey:'sleeve'
 })
 assert.deepEqual(change('make chest 2 cm bigger and shorten sleeves by 1 in, keep the body length'),[
  entry('chest',126),entry('sleeve',55.46)
 ])
 assert.deepEqual(change('胸围放2厘米袖长缩1厘米衣长不变'),[entry('chest',126),entry('sleeve',57)])
 assert.deepEqual(change('胸围不要动，袖子加长两厘米'),[entry('sleeve',60)])
 assert.deepEqual(change('Add 1 cm to chest and hem'),[entry('chest',125),entry('hem',125)])
 assert.deepEqual(change('胸围和下摆各放两公分'),[entry('chest',126),entry('hem',126)])
 assert.deepEqual(hoodie,before)
})

test('Absolute vs. relative, mixed units and follow-ups preserve fractional precision',()=>{
 for(const [text,target] of [
  ['袖长改为60',60],['袖长缩短到55厘米',55],['把袖长增加到六十厘米',60],['lengthen the sleeves by 5 mm',58.5],
  ['shorten the sleeves by 1 1/2 inches',54.19],['袖长+1-1/4"',61.175],['袖长 −½ 英寸',56.73],
  ['shorten sleeves by 1½"',54.19],['袖长增加一厘米半',59.5],['袖长增加半英寸',59.27],
  ['set sleeve length to 23 inches',58.42],['shorten sleeves by a quarter inch',57.365],
  ['reduce sleeve length by 10%',52.2],['change sleeve length from 58 cm to 60 cm',60],
  ['袖长缩短一点',57],['再短1cm',57],['- 1/8 inch',57.6825],['make it 1 cm longer',59]
 ])assert.deepEqual(change(text,hoodie,'sleeve'),[entry('sleeve',target)],text)
 assert.match(parseMeasurements('放宽一点',hoodie).error,/which measurement/i)
 assert.deepEqual(change('放宽一点',hoodie,'chest'),[entry('chest',125)])
})

test('Natural questions, body dimensions, non-pattern numbers and excluded edits do not alter patterns',()=>{
 for(const text of [
  '胸围是多少？','How long are the sleeves?','What if the chest were 42 in?',
  'Would it fit my 38-inch chest?', 'compare waist and hip for sizes M and L',
  'my chest is 38 inches','body chest +2 cm','人台胸围改为 110 厘米','净胸围95cm',
  'change to size 2XL','换成 XL 码','订量设为200件','别动胸围','衣长保持70厘米','不要加长袖子2cm',
  'leave chest at 122 cm','do not increase the chest by 2 cm','change fabric weight to 320 gsm',
  'increase price by $3','chest 345 g/m²','increase seam allowance by 0.5 cm',
  'add a pocket','去掉口袋','add chest embroidery','increase the quantity by 10','recolor cuffs navy'
 ]){
  const result=parseMeasurements(text,hoodie,{lastKey:'chest'})
  assert.deepEqual(result,{changes:[]},text)
 }
})

test('Every panel label maps to a real field without leaking names across garment categories',()=>{
 try{
  for(const language of ['en','zh']){
   setLanguage(language)
   for(const kind of ['hoodie','tee','sweater','pants']){
    const d=create(kind)
    for(const [key,[name]] of Object.entries(measuresFor(d))){
     assert.equal(fieldIn(name,d),key,kind+' '+name)
     assert.deepEqual(change(name+' +0.5cm',d),[entry(key,d.dims[key]+.5)],kind+' '+name)
    }
   }
  }
 }finally{setLanguage('en')}
 assert.equal(fieldIn('What is the chest measurement?',hoodie),'chest')
 assert.equal(fieldIn('How long are the sleeves?',hoodie),'sleeve')
 assert.equal(fieldIn('袖长是多少？',hoodie),'sleeve')
 assert.equal(fieldIn('袖长',pants),undefined)
 assert.equal(fieldIn('leg opening',hoodie),undefined)
 assert.equal(fieldIn('hoodie',hoodie),undefined)
})

test('All-size edits maintain the original grading while single edits stay local',()=>{
 for(const text of ['all sizes, add 2 cm to the waist','腰围放宽2厘米，全码','所有尺码腰围+2 cm']){
  const [changeRequest]=change(text,pants)
  assert.deepEqual(changeRequest,entry('waist',88,true))
  const {key,target,all}=changeRequest,next=adjustSize(pants,key,target,all)
  for(const size of allSizes)assert.ok(Math.abs(forSize(next,size).dims.waist-forSize(pants,size).dims.waist-2)<1e-6)
 }
 assert.deepEqual(change('size M, waist +2cm',pants),[entry('waist',88)])
 assert.deepEqual(change('for this size only, chest +2cm'),[entry('chest',126)])
})

test('Out-of-bounds requests are rejected atomically and dependency-safe changes are ordered',()=>{
 for(const s of ['chest +1 cm, shoulder 200 cm','sleeve -1/0 in','chest +2 cm or 3 cm','pocket width 63 cm','胸围改成50厘米']){
  const result=parseMeasurements(s,hoodie)
  assert.ok(result.error,s)
  assert.deepEqual(result.changes,[],s)
 }
 assert.deepEqual(change('waist 111cm, hip 120cm',pants),[entry('hip',120),entry('waist',111)])
 assert.ok(parseMeasurements('口袋宽调到35cm',{...hoodie,pocket:false}).error)
 try{
  setLanguage('zh')
  setUnit('cm')
  assert.deepEqual(change('increase sleeve length by 2'),[entry('sleeve',60)])
  assert.match(parseMeasurements('胸围300厘米',hoodie).error,/范围/)
 }finally{setLanguage('en');setUnit('in')}
})

test('Actions before adjacent field names stay attached to their own numeric values',()=>{
 assert.deepEqual(change('收紧胸围2cm缩短衣长1cm'),[entry('chest',122),entry('length',69)])
 assert.deepEqual(change('不要改衣长只加胸围2厘米'),[entry('chest',126)])
 assert.deepEqual(change('with the chest increased by 2cm and sleeves shortened by an inch'),[
  entry('chest',126),entry('sleeve',55.46)
 ])
 assert.deepEqual(change('裤长缩短2厘米',pants),[entry('inseam',76)])
 assert.ok(parseMeasurements('裤长改到95厘米',pants).error)
 assert.deepEqual(change('Is chest 42 inches'),[])
 assert.deepEqual(change('胸围是110厘米吗'),[])
 assert.deepEqual(change('my hips measure 39 inches',pants),[])
 assert.deepEqual(change('sleeves +1 ft'),[])
})
