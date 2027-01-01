import test from 'node:test'
import assert from 'node:assert/strict'
import {lang,setLanguage} from '../src/i18n.js'
import {adjustSize,allSizes,defaultDims,forSize,measuresFor,resetSize} from '../src/model.js'
import {tryOn} from '../src/routes.js'

function expectBlocked(d,field,conflict,size=d.size,all=false){
 const before=structuredClone(d),messages=[]
 const result=resetSize(d,field,all,message=>messages.push(message))
 assert.ok(result===d,'A blocked reset must return the original garment')
 assert.deepEqual(d,before)
 assert.equal(messages.length,1)
 assert.match(messages[0],new RegExp('\\b'+size+'\\b'))
 assert.ok(messages[0].toLowerCase().includes(measuresFor(d)[conflict][0].toLowerCase()),messages[0])
}

test('A knee reset after switching sizes respects the leg opening, including the exact boundary',()=>{
 const original=tryOn('#try/pants/M')
 const wider=adjustSize(original,'knee',52)
 const edited=adjustSize(wider,'opening',56)
 const large=forSize(edited,'L')
 assert.deepEqual(large.dims,defaultDims(large))
 const medium=forSize(large,'M')
 expectBlocked(medium,'knee','opening')
 assert.ok(resetSize(medium,'knee')===medium)
 const atLimit=adjustSize(medium,'opening',original.dims.knee+8)
 const restored=resetSize(atLimit,'knee',false,assert.fail)
 assert.deepEqual(restored.dims,{...original.dims,opening:54})
})

test('A hip reset cannot erase the room needed by an edited waist',()=>{
 const original=tryOn('#try/pants/M')
 const edited=adjustSize(adjustSize(original,'hip',116),'waist',110)
 expectBlocked(edited,'hip','waist')
 const restored=resetSize(resetSize(edited,'waist'),'hip',false,assert.fail)
 assert.deepEqual(restored.dims,original.dims)
})

test('A blocked pocket reset names the current size and limiting chest in the selected language',t=>{
 const original=tryOn('#try/hoodie/M')
 const edited=adjustSize(adjustSize(original,'pocket',24),'chest',70)
 const language=lang()
 t.after(()=>setLanguage(language))
 for(const locale of ['en','zh']){
  setLanguage(locale)
  expectBlocked(edited,'pocket','chest')
 }
 assert.deepEqual(resetSize(resetSize(edited,'chest'),'pocket').dims,original.dims)
})

test('An off-screen conflict blocks the entire range, but a complete reset can clear linked edits',()=>{
 const graded=adjustSize(tryOn('#try/pants/M'),'knee',52,true)
 const large=adjustSize(forSize(graded,'L'),'opening',56)
 const medium=forSize(large,'M')
 expectBlocked(medium,'knee','opening','L',true)
 const single=resetSize(medium,'knee',false,assert.fail)
 assert.deepEqual(single.dims,defaultDims(medium))
 assert.deepEqual(forSize(single,'L').dims,large.dims)
 const cleared=resetSize(medium,undefined,true,assert.fail)
 const unblocked=resetSize(resetSize(medium,'opening',true),'knee',true,assert.fail)
 for(const size of allSizes){
  assert.deepEqual(forSize(cleared,size).dims,defaultDims(medium,size))
  assert.deepEqual(forSize(unblocked,size).dims,defaultDims(medium,size))
 }
})
