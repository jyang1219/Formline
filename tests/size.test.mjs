import assert from 'node:assert/strict'
import test from 'node:test'
import {allSizes,create,forSize,defaultDims,gradeWarnings,measures,migrate,adjustSize,measureBounds,resetSize,recommend,usSizes,parseBrief,parseMeasure,sample,variations,sizeRows,localizedProject,styleName,option,operations,bomRows,sizeValue} from '../src/model.js'
import {fmt,toDisplay,fromDisplay,setUnit,setLanguage,lang,unit} from '../src/i18n.js'
import {dxf} from '../src/geometry.js'

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,a+' differs from '+b)

test('New hoodies use US M and eight export sizes, with separate body and finished measurements',()=>{
 assert.equal(lang(),'en')
 assert.equal(unit(),'in')
 assert.deepEqual(allSizes,['XXS','XS','S','M','L','XL','XXL','XXXL'])
 for(const v of variations){
  const d=create(v.text)
  assert.equal(d.size,'M')
  assert.deepEqual(d.sizes,allSizes)
  assert.deepEqual(d.dims,v.dims)
  assert.deepEqual(gradeWarnings(d),[])
  for(const size of allSizes){
   const p=forSize(d,size)
   assert.equal(recommend(usSizes[size].body),size)
   assert.ok(p.dims.chest>usSizes[size].body)
   near(p.body,usSizes[size].body)
   near(create(v.text,'',size).body,usSizes[size].body)
   assert.deepEqual(p.dims,defaultDims(p))
  }
 }
 assert.equal(recommend(fromDisplay(37.5)),'M')
 assert.equal(recommend(fromDisplay(58)),'XXXL')
 assert.equal(recommend(165),undefined)
})

test('A single edit persists across all size switches, and a shared delta preserves differences',()=>{
 const d=create(sample,'','XL')
 const x=adjustSize(d,'sleeve',d.dims.sleeve+1.27)
 assert.equal(fmt(x.dims.sleeve),'24.12')
 assert.equal(gradeWarnings(x)[0].key,'sleeve')
 assert.equal(sizeValue(x,'sleeve','XXL'),61)
 const y=adjustSize(x,'hem',x.dims.hem-3.81,true)
 for(const s of allSizes){
  const p=forSize(y,s)
  near(p.dims.chest,sizeValue(d,'chest',s))
  near(p.dims.hem,sizeValue(d,'hem',s)-3.81)
  near(p.dims.sleeve,sizeValue(d,'sleeve',s)+(s==='XL'?1.27:0))
  assert.deepEqual(forSize(p,'XL').dims,y.dims)
 }
 const z=adjustSize(y,'sleeve',y.dims.sleeve-1,true)
 near(sizeValue(z,'sleeve','XL'),60.27)
 near(sizeValue(z,'sleeve','XS'),55)
 const restored=resetSize(z,'sleeve',true)
 near(restored.dims.hem,y.dims.hem)
 assert.deepEqual(resetSize(restored,'hem',true).dims,d.dims)
 assert.equal(forSize({...x,body:93,bodyCustom:true},'XXS').body,93)
})

test('Every measurement can be edited independently across eight sizes without exceeding shared bounds',()=>{
 for(const {text} of variations){
  const d=create(text)
  for(const k of Object.keys(measures)){
   const [,min,max]=measures[k]
   const [low,high]=measureBounds(d,k,true)
   assert.ok(low<d.dims[k]&&high>d.dims[k])
   for(const target of [-1,1000]){
    const p=adjustSize(d,k,target,true)
    for(const s of allSizes){
     const n=sizeValue(p,k,s)
     assert.ok(n>=min&&n<=max)
     near(n-sizeValue(d,k,s),p.dims[k]-d.dims[k])
    }
    for(const other of Object.keys(measures).filter(x=>x!==k))assert.equal(d.dims[other],p.dims[other])
   }
  }
 }
})

test('Direct values and signed edits accept fractions and reject malformed input',()=>{
 for(const [s,n] of [['+1/8',.125],['−1 1/2',-1.5],['+0.5 in',.5],['-.25',-.25],['-1,25',-1.25]])
  assert.deepEqual(parseMeasure(s),{n,relative:true})
 assert.deepEqual(parseMeasure('22 3/8"'),{n:22.375,relative:false})
 for(const s of ['','abc','1/0','21 2','--4','1e3'])assert.equal(parseMeasure(s),null)
})
test('Bilingual briefs target the selected size, keeping dimensions stable when input units change',()=>{
 assert.equal(parseBrief('men’s cotton, 400 g/m², 3XL').size,'XXXL')
 assert.equal(parseBrief('US 2XL').size,'XXL')
 assert.equal(parseBrief('women’s 400 g/m²').size,undefined)
 const p=create('US L hoodie, sleeve length 24 in, chest 130 cm')
 assert.equal(p.size,'L')
 near(p.dims.sleeve,60.96)
 near(p.dims.chest,130)
 near(p.dims.length,72)
 const z=create('美码XXS，胸围105厘米，袖长53厘米')
 assert.equal(z.size,'XXS')
 near(z.dims.chest,105)
 near(z.dims.sleeve,53)
 const x=create('chest 50','','XL')
 near(x.dims.chest,127)
 setUnit('cm')
 const next=option(x.brief,1,x.specSize,x.specUnit)
 near(next.dims.chest,127)
 setUnit('in')
})
test('All display languages, units and sizes use the same values as the size chart and DXF',()=>{
 const d=adjustSize(create(sample),'sleeve',59.27)
 for(const locale of ['en','zh']){
  setLanguage(locale)
  for(const u of ['cm','in']){
   setUnit(u)
   for(const size of allSizes){
    const x=localizedProject(forSize(d,size)), rows=sizeRows(x)
    near(fromDisplay(toDisplay(x.dims.sleeve)),x.dims.sleeve)
    assert.equal(x.name,styleName(x.variant))
    const col=rows[0].indexOf(size)
    Object.keys(measures).forEach((k,i)=>assert.equal(rows[i+1][col],fmt(x.dims[k])))
    const pattern=dxf(x)
    assert.ok(pattern.includes('US '+size+'     '))
    assert.match(pattern,/\$INSUNITS\r\n70\r\n4/)
    assert.doesNotMatch(pattern,/NaN|undefined|Infinity/)
    if(locale==='en')assert.doesNotMatch(JSON.stringify([rows,operations(x),bomRows(x),x.name,x.brief]),/\p{Script=Han}/u)
   }
  }
 }
 setLanguage('en');setUnit('in')
})
test('Existing projects keep old M measurements, custom notes, names and selected export sizes',()=>{
 const d=create(sample),base={...d.base}
 delete base.hem
 const old={...d,base,body:96,dims:{...base,chest:126,sleeve:57.5},offsets:undefined,size:undefined,sizes:['M','L'],notes:'留样',name:'宽松落肩连帽卫衣'}
 const migrated=migrate(old)
 assert.equal(migrated.name,styleName(0))
 assert.equal(migrated.notes,'留样')
 assert.equal(migrated.dims.hem,126)
 assert.equal(migrated.dims.sleeve,57.5)
 assert.deepEqual(migrated.sizes,['M','L'])
 const personal={...migrated,name:'私人款式',brief:'保留原文'}
 assert.deepEqual(migrate(JSON.parse(JSON.stringify(personal))),personal)
})
