import test from 'node:test'
import assert from 'node:assert/strict'
import {requestPhoto,garmentEndpoint} from '../src/design/cloudPhotos.js'
import {png} from '../cloud/png.js'

test('Cloud renderer sends only the recipe, respects abort and checks image type, dimensions and cut',async()=>{
 const body=JSON.stringify({sample:'only render parameters'})
 const cut={chest:131,length:70.5}
 const valid=await png({width:3,height:2,data:new Uint8Array(24)})
 const result=(blob=valid,dims=cut)=>new Response(blob,{headers:{'X-Formline-Cut':JSON.stringify(dims)}})
 const controller=new AbortController()
 const photo=await requestPhoto(body,cut,controller.signal,async(url,options)=>{
  assert.equal(url,garmentEndpoint)
  assert.equal(options.method,'POST')
  assert.equal(options.credentials,'omit')
  assert.equal(options.referrerPolicy,'no-referrer')
  assert.equal(options.body,body)
  assert.equal(options.signal,controller.signal)
  return result()
 })
 assert.equal(photo.size,valid.size)
 const bad=new Blob(['<html>'.repeat(21)],{type:'image/png'})
 const large=await png({width:1300,height:2,data:new Uint8Array(1300*8)})
 for(const invalid of [result(bad),result(large),result(valid,{chest:131}),result(valid,{...cut,chest:133}),new Response('oops'),new Response(valid)]){
  await assert.rejects(requestPhoto(body,cut,controller.signal,()=>invalid))
 }
 controller.abort()
 await assert.rejects(requestPhoto(body,cut,controller.signal,(_,opts)=>opts.signal.throwIfAborted()),{name:'AbortError'})
})

test('AI photo cache falls back to session previews if IndexedDB is blocked, full or unsupported',async t=>{
 const {readPhotos,cachePhoto}=await import('../src/design/photoCache.js')
 const previous=Object.getOwnPropertyDescriptor(globalThis,'indexedDB')
 t.after(()=>{if(previous)Object.defineProperty(globalThis,'indexedDB',previous);else delete globalThis.indexedDB})
 const recipe='private clothing brief',photo=new Blob(['test'],{type:'image/png'})
 const blocked={open(){throw new DOMException('blocked','SecurityError')}}
 const full={open(){
  const request={}
  queueMicrotask(()=>{
   const tx={objectStore(){return {put(){throw new DOMException('full','QuotaExceededError')},get(){throw new Error('unavailable')}}}}
   request.result={transaction(){return tx},close(){}}
   request.onsuccess()
  })
  return request
 }}
 for(const db of [undefined,blocked,full]){
  Object.defineProperty(globalThis,'indexedDB',{value:db,configurable:true})
  assert.deepEqual(await readPhotos([recipe]),[])
  assert.equal(await cachePhoto(recipe,photo),false)
 }
 assert.equal(await cachePhoto(recipe,new Blob(['not an image'],{type:'text/html'})),false)
})
