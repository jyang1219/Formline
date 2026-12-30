import test from 'node:test'
import assert from 'node:assert/strict'
import {tryOn} from '../src/routes.js'
import {setLanguage} from '../src/i18n.js'
import {create,allSizes,adjustSize,forSize,localizedProject,bomRows,operations,cost} from '../src/model.js'
import {clothDye} from '../src/fit3d/dye.js'
import {productPose} from '../src/fit3d/product.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {garmentSurface} from '../src/fit3d/surface.js'

test('The fitting and studio links use one oversized black terry cut across locales and grades',()=>{
 try{
  for(const lang of ['en','zh']){
   setLanguage(lang)
   const legacy=localizedProject({...create('hoodie'),name:'Relaxed drop-shoulder hoodie'})
   for(const size of allSizes){
    const fit=tryOn('#try/hoodie/'+size),photo=tryOn('#studio/hoodie/'+size)
    assert.equal(fit.name,legacy.name)
    assert.equal(fit.size,size)
    assert.deepEqual([fit.stage,photo.stage,photo.photo,photo.studioMode],[4,5,4,'3d'])
    assert.deepEqual(fit.dims,photo.dims)
    assert.deepEqual([fit.mat,fit.weight,fit.color,fit.pocket,fit.embroidery],[0,400,0,true,true])
    assert.ok(fit.dims.chest-fit.body>20)
    const next=adjustSize(fit,'sleeve',fit.dims.sleeve+1)
    const restored=forSize(forSize(next,size==='M'?'XXS':'M'),size)
    assert.equal(restored.body,fit.body)
    assert.deepEqual(restored.dims,{...fit.dims,sleeve:fit.dims.sleeve+1})
   }
  }
 }finally{setLanguage('en')}
})

test('The live shell, pocket and laid-out garment share the same black dye and textile',()=>{
 const d=tryOn('#try/hoodie'),profile=bodyProfile(d.body)
 const spec=garmentSpec(d,profile),view=garmentSurface(spec,d)
 const laid=productPose(d).scene
 for(const o of [view.main,view.pocket,laid.getObjectByName('front'),laid.getObjectByName('pocket')]){
  assert.equal('#'+o.material.color.getHexString(),clothDye(d))
 }
 assert.equal(laid.getObjectByName('front').geometry.userData.fabricIndex,d.mat)
 assert.equal(view.pocket.geometry.userData.fabricIndex,d.mat)
 assert.notEqual(clothDye(d),clothDye({...d,color:1}))
})

test('Hoodie manufacturing notes carry the visible hardware and separate unquoted costs',()=>{
 const kit=d=>bomRows(d).find(r=>r[0]==='Drawcord kit')
 const d=tryOn('#try/hoodie')
 assert.match(kit(d)[1],/6 mm.*15 mm.*7 mm/)
 assert.deepEqual(kit(d).slice(2),['1 set','Get quote',''])
 assert.ok(Number.isFinite(cost(d))&&cost(d)>0)
 assert.ok(operations(d).some(row=>row[0]==='Drawcord'))
 for(const kind of ['pants','tee','sweater'])assert.equal(kit(tryOn('#try/'+kind)),undefined)
})
