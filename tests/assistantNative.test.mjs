import test from 'node:test'
import assert from 'node:assert/strict'
import {checkNative,installNative,askNative} from '../src/assistant/native.js'
import {setLanguage} from '../src/i18n.js'
import {create} from '../src/model.js'

function replace(t,key,value){
 const previous=Object.getOwnPropertyDescriptor(globalThis,key)
 Object.defineProperty(globalThis,key,{configurable:true,writable:true,value})
 t.after(()=>{
  if(previous)Object.defineProperty(globalThis,key,previous)
  else delete globalThis[key]
 })
}
const question='How could I soften the shoulder silhouette?'
const suggestion='Try a lighter knit for a softer silhouette. It will hold less structure at the shoulder.'
function mock(t){
 const state={status:'available',active:false,answer:suggestion,checks:[],starts:[],inputs:[],destroyed:0,requests:0}
 replace(t,'navigator',{userActivation:{get isActive(){return state.active}}})
 replace(t,'fetch',()=>{state.requests++;throw Error('unexpected network call')})
 t.after(()=>assert.equal(state.requests,0))
 replace(t,'LanguageModel',{
  async availability(opts){
   state.checks.push(opts)
   if(state.deny)throw Error('permission denied')
   return state.status
  },
  async create(opts){
   state.starts.push(opts)
   if(state.createError)throw Error('model missing')
   opts.monitor?.({addEventListener(name,fn){
    assert.equal(name,'downloadprogress')
    for(const loaded of [0,.4,1])fn({loaded})
   }})
   state.beforePrompt?.()
   return {
    async prompt(text,options){
     state.inputs.push({text,options})
     if(state.promptError)throw Error('prompt failed')
     state.beforeReply?.()
     return state.answer
    },
    destroy(){state.destroyed++}
   }
  }
 })
 return state
}

test('Missing and restricted browsers fall back without any session',async t=>{
 replace(t,'LanguageModel',undefined)
 assert.equal(await checkNative(),'unavailable')
 assert.equal(await askNative({text:question}),'')
 const state=mock(t)
 for(const status of ['unavailable','downloading','downloadable','unknown']){
  state.status=status
  assert.equal(await checkNative(),status==='unknown'?'unavailable':status)
  assert.equal(await askNative({text:question}),'')
 }
 state.deny=true
 assert.equal(await checkNative(),'unavailable')
 assert.equal(state.starts.length,0)
})

test('A separate install action requires user activation and reports browser progress',async t=>{
 const state=mock(t),progress=[]
 state.status='downloadable'
 assert.equal(await installNative(),false)
 assert.equal(state.starts.length,0)
 state.active=true
 assert.equal(await installNative(p=>progress.push(p)),true)
 assert.deepEqual(progress,[0,.4,1])
 assert.equal(state.destroyed,1)
 assert.equal(state.inputs.length,0)
 state.createError=true
 assert.equal(await installNative(),false)
})

test('Only whitelisted dimensions and recent plain chat reach an isolated local session',async t=>{
 const state=mock(t)
 const d={...create('hoodie'),id:'private-id',name:'private-name',notes:'private-notes',
  brief:'private-brief',instructions:'private-instructions',ref:'private-image',body:90.12}
 d.dims.private=65535
 const before=structuredClone(d)
 const history=[
  {role:'user',text:'private-old'},
  {role:'system',text:'private-system'},
  {role:'user',text:'FL1.'+'x'.repeat(32)},
  {role:'user',text:'I want softer shoulders.',ref:'private-ref'},
  {role:'assistant',text:'Which fabric do you prefer?'}
 ]
 assert.equal(await askNative({text:question,d,history}),suggestion)
 const options=state.starts[0],input=JSON.parse(state.inputs[0].text)
 assert.deepEqual(options.expectedInputs,[{type:'text',languages:['en']}])
 assert.deepEqual(options.expectedInputs,state.checks[0].expectedInputs)
 assert.deepEqual(options.expectedOutputs,state.checks[0].expectedOutputs)
 assert.deepEqual(options.initialPrompts.map(p=>p.role),['system'])
 assert.equal(input.garment.kind,d.kind)
 assert.equal(input.garment.cm.chest,d.dims.chest)
 assert.equal(input.recent.length,2)
 assert.doesNotMatch(JSON.stringify([options,input]),/private-|65535|FL1\.|90\.12/)
 assert.deepEqual(d,before)
 assert.equal(await askNative({text:question,d:null}),suggestion)
 const next=JSON.parse(state.inputs[1].text)
 assert.equal(next.garment,null)
 assert.deepEqual(next.recent,[])
 assert.equal(state.destroyed,2)
})

test('Non-English UI, private data and unsupported inputs leave the model idle',async t=>{
 const state=mock(t)
 for(const text of ['','输入建议','FL1.'+'A'.repeat(32),'Authorization: Bearer example',
  'data:image/png;base64,aaaa','name@example.org','x '.repeat(550)])assert.equal(await askNative({text}),'')
 try{
  setLanguage('zh')
  assert.equal(await askNative({text:question}),'')
 }finally{setLanguage('en')}
 assert.equal(state.starts.length,0)
})

test('Discard HTML, tool calls, output links, oversized suggestions and claimed edits',async t=>{
 const state=mock(t)
 const invalid=['PASS','<a href="#">click</a>','https://example.org','{"edit":"size"}','I changed the waist.',
  'Your sample is production-ready.','Done!','I can save the pattern.','I’ve narrowed the cuffs.',
  'Your sleeves are now shorter.','Go '.repeat(220),'']
 for(const answer of invalid){
  state.answer=answer
  assert.equal(await askNative({text:question}),'')
 }
 assert.equal(state.destroyed,invalid.length)
})

test('Aborted, failed and stale inference cannot append an answer or retain a session',async t=>{
 const state=mock(t)
 const controller=new AbortController()
 controller.abort()
 assert.equal(await askNative({text:question,signal:controller.signal}),'')
 assert.equal(state.starts.length,0)
 const during=new AbortController()
 state.beforePrompt=()=>during.abort()
 assert.equal(await askNative({text:question,signal:during.signal}),'')
 assert.equal(state.inputs.length,0)
 const late=new AbortController()
 state.beforeReply=()=>late.abort()
 assert.equal(await askNative({text:question,signal:late.signal}),'')
 assert.equal(state.starts[1].signal,late.signal)
 assert.equal(state.inputs[0].options.signal,late.signal)
 state.promptError=true
 assert.equal(await askNative({text:question}),'')
 assert.equal(state.destroyed,3)
 state.createError=true
 assert.equal(await askNative({text:question}),'')
 assert.equal(state.destroyed,3)
})
