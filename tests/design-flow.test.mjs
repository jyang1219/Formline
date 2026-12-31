import test from 'node:test'
import assert from 'node:assert/strict'
import {kinds,allSizes,create,bomRows,adjustSize,forSize,option,parseBrief,fabrics} from '../src/model.js'
import {briefColor,finishPatch,matchFinish,palette} from '../src/colorway.js'
import {plan} from '../src/assistant/plan.js'
import {studioSettings} from '../src/studio.js'
import {tryOn} from '../src/routes.js'
import {projectFile,readProject} from '../src/projectFile.js'
import {sameProject} from '../src/cloudMerge.js'

test('Design links start at the flat comparison for every valid template and US size',()=>{
 for(const kind of kinds)for(const size of allSizes){
  const d=tryOn('#design/'+kind+'/'+size)
  assert.deepEqual([d.stage,d.kind,d.size],[1,kind,size])
  assert.equal(tryOn('#try/'+kind+'/'+size).stage,4)
 }
 for(const url of ['#design/hoodie/XXXXL','#design/coat/M','#design/tee/M/custom','#design/__proto__'])assert.equal(tryOn(url),null)
})
test('Brief colors accept short and long HEX codes, avoid partial codes and do not change the cut',()=>{
 assert.equal(briefColor('Sweater #02f'),'#0022FF')
 assert.equal(briefColor('纯棉落肩卫衣 #B7d0E6'),'#B7D0E6')
 assert.equal(briefColor('a tailored, layered hoodie #9999'),undefined)
 assert.equal(briefColor('#1234567'),undefined)
 assert.equal(briefColor('粉红色上衣'),briefColor('pink tee'))
 assert.equal(parseBrief('sky blue hoodie').color,null)
 assert.equal(create('sky blue hoodie').variant,0)
 assert.equal(create('oversized rust hoodie').colorHex,briefColor('铁锈红'))
 assert.equal(create('直身酒红色卫衣').variant,1)
 assert.equal(palette('tee').length,10)
})
test('A manual dye and textile survive cut changes, grade edits, export, cloud comparison and the BOM',async()=>{
 for(const kind of kinds){
  const original=tryOn('#design/'+kind+'/XL')
  const mat=fabrics.findIndex(f=>f.code==='CD-330')
  const changed={...original,...finishPatch(original,{mat,weight:345,colorHex:'#056A9C'})}
  const second=matchFinish(changed,option(original.brief,1,original.size,original.specUnit,kind))
  assert.equal(second.variant,1)
  const field=kind==='pants'?'hip':'chest'
  const d=forSize(adjustSize({...changed,...second},field,second.dims[field]+1),'L')
  const copy=await readProject(projectFile(d))
  assert.deepEqual([copy.mat,copy.weight,copy.colorHex,copy.matchFabric,copy.matchDye],[mat,345,'#056A9C',true,true])
  assert.match(bomRows(copy)[1][1],/#056A9C/)
  if(kind!=='pants')assert.match(bomRows(copy)[2][1],/#056A9C/)
  assert.ok(!sameProject(d,{...d,colorHex:'#001122'}))
  assert.deepEqual(copy.offsets,d.offsets)
 }
})
test('Assistant opens a new design in 2D and can change or clear a custom dye',()=>{
 const start=plan('Make a red hoodie, size XL',null)
 assert.equal(start.stage,1)
 assert.equal(start.next.colorHex,briefColor('red'))
 const green=plan('改成绿色',start.next).next
 assert.equal(green.colorHex,briefColor('green'))
 const ink=plan('Change to #1234ef',green).next
 assert.equal(ink.colorHex,'#1234EF')
 const navy=plan('Change to navy',ink).next
 assert.equal(navy.color,2)
 assert.equal(navy.colorHex,undefined)
 assert.deepEqual(navy.dims,start.next.dims)
})
test('Applying a dye to a past reference image activates live rendering at the corresponding angle',()=>{
 const d={...create('hoodie'),studioMode:'reference',photo:3}
 assert.equal(studioSettings(d).reference,true)
 const change=finishPatch(d,{colorHex:'#AE123D'})
 assert.equal(change.photo,4)
 assert.equal(studioSettings({...d,...change}).reference,false)
 assert.equal(studioSettings({...d,colorHex:'#AE123D'}).reference,false)
})
