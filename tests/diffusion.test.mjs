import test from 'node:test'
import assert from 'node:assert/strict'
import {create,forSize} from '../src/model.js'
import {designBrief,generateCuts} from '../src/design/brief.js'
import {generatePhotos,photoRequest,model} from '../src/design/diffusion.js'
import {createServer} from 'vite'
import {createElement as h} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'

const requests=generateCuts(create('Dark blue hoodie with a silver koi print and black sleeves'),42)
const make=(d,i=0)=>photoRequest(d,'front',designBrief(d),i)
const jobs=requests.map(make)
test('Opt-in photo prompts honor user detail, exact dimensions, fabric changes and face',()=>{
 assert.equal(new Set(jobs.map(r=>r.key)).size,4)
 assert.equal(new Set(jobs.map(r=>r.seed)).size,4)
 const d=requests[0],initial=jobs[0]
 assert.match(initial.prompt,/silver koi print/)
 assert.match(initial.prompt,/wrinkle-free/)
 assert.doesNotMatch(initial.prompt,/no branding or graphics/)
 assert.ok(initial.prompt.includes(String(d.dims.chest)))
 const changed=make({...d,mat:23,matchFabric:true,matchDye:true,colorHex:'#00CC11',weight:375})
 assert.notEqual(changed.key,initial.key)
 assert.equal(changed.seed,initial.seed)
 assert.match(changed.prompt,/#00CC11, 375 GSM Corduroy/)
 assert.doesNotMatch(changed.prompt,/blue hoodie/)
 assert.notEqual(make(forSize(d,'XL')).key,initial.key)
 const back=photoRequest(d,'back',designBrief(d))
 assert.notEqual(back.key,initial.key)
 assert.match(back.prompt,/BACK view/)
})

test('No WebGPU or a rejected device check never starts a model download',async()=>{
 const options={signal:new AbortController().signal}
 let imported=0,loads=0
 const load=async()=>{
  imported++
  return {Flux2KleinPipeline:{
   checkAvailability:async()=>({ok:false,reason:'Insufficient buffer'}),
   from_pretrained:async()=>{loads++}
  }}
 }
 await assert.rejects(generatePhotos(jobs,options,{gpu:null,load}),{code:'gpu'})
 assert.equal(imported,0)
 await assert.rejects(generatePhotos(jobs,options,{gpu:{},load}),{code:'unavailable',reason:'Insufficient buffer'})
 assert.equal(imported,1)
 assert.equal(loads,0)
})

test('The local pipeline receives prompts only during inference and disposes after a sequential batch',async()=>{
 const sequence=[],events=[],results=[]
 let active=false
 const pipe=async ({prompt,generator,width,height,progress_callback})=>{
  assert.equal(active,false)
  active=true
  assert.equal(width,512)
  assert.equal(height,512)
  const req=jobs[sequence.filter(s=>s==='generated').length]
  assert.equal(prompt,req.prompt)
  assert.equal(generator.seed,req.seed)
  progress_callback('denoise',2,4)
  await Promise.resolve()
  active=false
  sequence.push('generated')
  return {images:[{toBlob:()=>new Blob(['test'],{type:'image/png'})}]}
 }
 pipe.enable_model_cpu_offload=()=>sequence.push('offload')
 pipe.dispose=async()=>sequence.push('disposed')
 const load=async()=>({
  Flux2KleinPipeline:{
   checkAvailability:async(id,{revision})=>{
    assert.equal(id,model)
    assert.match(revision,/^[a-f0-9]{40}$/)
    sequence.push('checked')
    return {ok:true}
   },
   from_pretrained:async(id,args)=>{
    assert.equal(args.prompt,undefined)
    assert.equal(id,model)
    sequence.push('loaded')
    args.progress_callback({component:'transformer',loaded:2,total:5})
    return pipe
   }
  },
  Generator:class{manual_seed(seed){return {seed}}}
 })
 await generatePhotos(jobs,{signal:new AbortController().signal,onImage:(req,blob)=>results.push([req.index,blob.type]),progress:e=>events.push(e)},{gpu:{},load})
 assert.deepEqual(sequence,['checked','loaded','offload',...jobs.map(()=>'generated'),'disposed'])
 assert.deepEqual(results,jobs.map(({index})=>[index,'image/png']))
 assert.ok(events.some(x=>x.percent===40))
 assert.ok(events.some(x=>x.step===2&&x.current===4))
})

test('Cancelling, failed network and invalid output cannot replace the instant flat',async()=>{
 for(const cause of ['cancel','network','empty']){
  const controller=new AbortController()
  let shown=0,disposed=0
  const pipe=async()=>{
   if(cause==='cancel')controller.abort()
   return {images:[{toBlob:()=>new Blob([],{type:'image/png'})}]}
  }
  pipe.dispose=async()=>{disposed++}
  pipe.enable_model_cpu_offload=()=>{}
  const load=async()=>({
   Flux2KleinPipeline:{
    checkAvailability:async()=>({ok:true}),
    from_pretrained:async()=>{
     if(cause==='network')throw Error('network failure')
     return pipe
    }
   },
   Generator:class{manual_seed(seed){return {seed}}}
  })
  await assert.rejects(generatePhotos(jobs,{signal:controller.signal,onImage:()=>{shown++}},{gpu:{},load}),
   cause==='cancel'?{name:'AbortError'}:{code:cause==='empty'?'generation':'network'})
  assert.equal(shown,0)
  assert.equal(disposed,cause==='network'?0:1)
 }
})

test('Rendering the initial controls does not fetch weights or runtime scripts',async t=>{
 const server=await createServer({configFile:false,logLevel:'error',server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
 t.after(()=>server.close())
 const {useDiffusion,DiffusionControls}=await server.ssrLoadModule('/src/design/diffusion.jsx')
 const fetch=globalThis.fetch
 let reads=0
 globalThis.fetch=async()=>{reads++;throw Error('Unexpected request')}
 try{
  function View(){
   const ai=useDiffusion(requests,'front')
   assert.deepEqual(ai.images,[null,null,null,null])
   return h(DiffusionControls,{ai})
  }
  const result=renderToStaticMarkup(h(View))
  assert.match(result,/3.9 GB/)
  assert.match(result,/Generate AI photos/)
  assert.equal(reads,0)
 }finally{globalThis.fetch=fetch}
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
