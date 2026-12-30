import {test} from 'node:test'
import assert from 'node:assert/strict'
import {setLanguage} from '../src/i18n.js'
import {create,stylesFor,kindName,kinds,measuresFor,allSizes,localizedProject,forSize,adjustSize,measureBounds,parseBrief,migrate,sizeRows,cost} from '../src/model.js'

test('English and Chinese presets keep garment, variant, size, color and fit table',()=>{
 for(const locale of ['en','zh']){
  setLanguage(locale)
  for(const kind of kinds)for(const [i,v] of stylesFor(kind).entries()){
   const d=create(v.text)
   assert.equal(d.variant,i,kindName(kind)+' '+v.text)
   assert.equal(d.color,i)
   assert.equal(d.kind,kind)
   assert.deepEqual(d.dims,v.dims)
   assert.equal(d.size,'M')
   assert.equal(stylesFor(kind).length,3)
   assert.equal(migrate(d).kind,kind)
   assert.ok(cost(d)>0)
   for(const size of allSizes){
    const piece=forSize(d,size)
    assert.deepEqual(Object.keys(piece.dims),Object.keys(measuresFor(piece)))
    for(const field of Object.keys(piece.dims)){
     const [min,max]=measureBounds(piece,field)
     assert.ok(min<=piece.dims[field]&&max>=piece.dims[field],kind+' '+size+' '+field)
    }
    assert.ok(sizeRows(piece).every(row=>!row.join(' ').match(/NaN|undefined/)))
   }
  }
 }
 setLanguage('en')
})
test('Garment measurements survive size, locale and browser round trips',()=>{
 for(const kind of kinds){
  const d=create(stylesFor(kind)[0].text)
  for(const field of Object.keys(d.dims)){
   const target=d.dims[field]+.5
   const changed=adjustSize(d,field,target)
   setLanguage('zh')
   const reloaded=migrate(JSON.parse(JSON.stringify(localizedProject(changed))))
   assert.equal(reloaded.dims[field],target)
   assert.equal(forSize(reloaded,'XXXL').dims[field],forSize(d,'XXXL').dims[field])
   assert.equal(forSize(forSize(reloaded,'XXS'),'M').dims[field],target)
   setLanguage('en')
   assert.equal(localizedProject(reloaded).name,d.name)
  }
 }
})
test('Mixed language briefs allow direct measurements and US sizing',()=>{
 assert.deepEqual(parseBrief('T shirt XL, sleeve length 8 in, neck width 19cm').dims,{sleeve:20.32,neck:19})
 assert.deepEqual(parseBrief('裤子，腰围 88cm，臀围106，裤脚围38，内长76').dims,{waist:88,hip:106,opening:38,inseam:76})
 assert.equal(create('T').kind,'tee')
 assert.equal(create('US 3XL 羊毛毛衣').size,'XXXL')
 assert.equal(create('US 2XL 连帽卫衣').size,'XXL')
 assert.equal(create('grey sweater, rib height 7cm').dims.band,7)
})
