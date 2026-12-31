import test from 'node:test'
import assert from 'node:assert/strict'
import {lang,setLanguage} from '../src/i18n.js'
import {fabrics,create,fabricBrief,localizedProject,parseBrief,stylesFor,kinds,bomRows,cost} from '../src/model.js'
import {fabricBase,fabricGroup,fabricKind} from '../src/fabricLibrary.js'
import {projectFile,readProject} from '../src/projectFile.js'
import {fabricResponse,swatch} from '../src/fit3d/calibration.js'
import {textile} from '../src/fit3d/textile.js'
import {textilePass} from '../src/fit3d/thread.js'
import {PlaneGeometry,MeshStandardMaterial} from '../src/native/three.module.js'

test('Fabric codes and bilingual library briefs identify the same garment, material and weight',async t=>{
 const original=lang()
 t.after(()=>setLanguage(original))
 setLanguage('en')
 const english=fabrics.slice(),codes=fabrics.map(f=>f.code)
 assert.deepEqual(codes.slice(0,7),['FT-400','DK-320','BF-360','ML-380','JS-190','MK-330','TW-280'])
 assert.equal(new Set(codes).size,codes.length)
 assert.ok(codes.length>=24)
 for(const [mat,f] of english.entries()){
  assert.equal(parseBrief(f.code.toLowerCase()).mat,mat)
  assert.ok(f.weight>=125&&f.weight<=600&&f.price>0)
  assert.equal([...f.composition.matchAll(/(\d+)%/g)].reduce((sum,m)=>sum+Number(m[1]),0),100)
 }
 const saved=english.map((f,i)=>projectFile({...create(fabricBrief(i)),fabricTemplate:i}))
 for(const locale of ['zh','en']){
  setLanguage(locale)
  for(const [mat,f] of fabrics.entries()){
   assert.equal(f.code,codes[mat])
   assert.equal(parseBrief(f.name).mat,mat,f.name)
   if(locale==='zh')for(const k of ['name','composition','feel','desc'])assert.notEqual(f[k],english[mat][k])
   const d=create(fabricBrief(mat)),restored=localizedProject(await readProject(saved[mat]))
   assert.deepEqual([d.kind,d.mat,d.weight],[fabricKind(mat),mat,f.weight],d.brief)
   assert.deepEqual([restored.kind,restored.mat,restored.weight,restored.brief],[d.kind,d.mat,d.weight,d.brief])
  }
 }
})

test('Specific textile names outrank generic terms and dyes never set garment weights',()=>{
 const cases=[
  ['260 GSM sky blue modal jersey tee','MJ-165',260],
  ['灯芯绒长裤，350 克，#234','CD-330',350],
  ['cotton denim pants #112233 GSM','DM-385',385],
  ['#fca hoodie in polar fleece','PF-280',280],
  ['羊毛羊绒混纺毛衣，#ace，320 克','WC-300',320],
  ['短袖 T 恤，莱赛尔汗布，210 克，#C42754','LJ-180',210]
 ]
 for(const [text,code,weight] of cases){
  const d=create(text)
  assert.equal(parseBrief(text).color,null,text)
  assert.equal(fabrics[d.mat].code,code,text)
  assert.equal(d.weight,weight,text)
  assert.match(d.colorHex,/^#[0-9A-F]{6}$/)
  const row=bomRows(d)[1]
  for(const part of [d.colorHex,fabrics[d.mat].name,weight+'g/m²'])assert.ok(row[1].includes(part))
 }
})

test('Each preset maps to a reference, uses finite response gains and works in all four bills of materials',()=>{
 assert.deepEqual(new Set(fabrics.map((f,i)=>fabricGroup(i))),new Set(['Knit','Woven','Fleece','Sweater']))
 const designs=kinds.map(k=>create(stylesFor(k)[0].text))
 for(const [mat,f] of fabrics.entries()){
  const base=fabricBase(mat)
  assert.ok(base>=0&&base<=6)
  for(const weight of [125,f.weight,600]){
   const s=swatch(mat,weight)
   assert.equal(s.proxy,mat>=7)
   assert.deepEqual(s.ids,swatch(base,weight).ids)
   const r=fabricResponse({mat,weight})
   assert.ok(Object.values(r).every(Number.isFinite))
   assert.ok(r.compliance>=.50&&r.compliance<=1.35)
   assert.ok(Math.abs(r.skin)<.067)
  }
  for(const project of designs){
   const d={...project,mat,weight:f.weight}
   assert.ok(cost(d)>0)
   assert.ok(bomRows(d)[1][1].includes(f.name))
  }
 }
})

test('WebGL and studio yarn profiles stay distinct when changing fabrics in place',t=>{
 const panel=new PlaneGeometry(),cloth=textile(new MeshStandardMaterial(),'tee')
 t.after(()=>{panel.dispose();cloth.dispose()})
 const shader={uniforms:{},vertexShader:'',fragmentShader:''}
 cloth.onBeforeCompile(shader)
 const gpu=new Set(),cpu=new Set()
 for(const [mat,f] of fabrics.entries()){
  cloth.userData.setTextile(mat)
  const {fibreParams,fibreContrast,weaveDetail}=shader.uniforms
  const row=[...fibreParams.value.toArray(),...fibreContrast.value.toArray(),...weaveDetail.value.toArray()]
  assert.ok(row.every(Number.isFinite),f.code)
  gpu.add(row.join(','))
  panel.userData.fabricIndex=mat
  const result=textilePass(panel,cloth)
  const sample=result.grid.tile.slice(0,32)
  assert.ok(sample.every(Number.isFinite),f.code)
  cpu.add(sample.join(','))
 }
 assert.equal(gpu.size,fabrics.length)
 assert.equal(cpu.size,fabrics.length)
})
