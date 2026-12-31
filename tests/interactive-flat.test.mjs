import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {create} from '../src/model.js'
import {frameFor} from '../src/design/appearance.js'
import {motifRecipe} from '../src/design/motifs.js'

function mock(t,values){
 for(const [key,value] of Object.entries(values)){
  const before=Object.getOwnPropertyDescriptor(globalThis,key)
  Object.defineProperty(globalThis,key,{configurable:true,value})
  t.after(()=>{if(before)Object.defineProperty(globalThis,key,before);else delete globalThis[key]})
 }
}

test('Active fit wins over thumbnails, coalesces drag frames and restores the final image on release',async t=>{
 const server=await createServer({configFile:false,logLevel:'error',server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
 t.after(()=>server.close())
 const {requestFlat}=await server.ssrLoadModule('/src/design/PhotoFlat.jsx')
 const sent=[],frames=new Map()
 let worker,frameID=0
 class Worker{
  constructor(){worker=this}
  postMessage(task){sent.push(task)}
  reply(task=sent.at(-1)){
   const {id,width}=task
   this.onmessage({data:{id,result:{width,height:width,data:id}}})
  }
 }
 function canvas(){
  return {images:[],setAttribute(key,value){this[key]=value},getContext(){return {putImageData:({id})=>this.images.push(id)}}}
 }
 const next=()=>{for(const f of [...frames.values()])f();frames.clear()}
 mock(t,{
  Worker,OffscreenCanvas:class {},location:{protocol:'https:'},ImageData:class {constructor(id){this.id=id}},
  requestAnimationFrame:f=>{frames.set(++frameID,f);return frameID},cancelAnimationFrame:id=>frames.delete(id)
 })
 const big=canvas(),thumb=canvas(),info={d:{},frame:{width:100,height:80},back:false}
 const ask=(canvas,opts={})=>requestFlat(canvas,info,{drawn(){},failed(){assert.fail('unexpected fallback')},...opts})
 const drag=()=>ask(big,{interactive:true,scene:1})
 ask(thumb,{small:true})
 let cancel=drag()
 assert.equal(sent.length,1)
 assert.ok(sent[0].width<660)
 for(let n=0;n<100;n++){
  cancel()
  cancel=drag()
 }
 next()
 assert.equal(sent.length,1)
 worker.reply()
 assert.equal(sent.length,2)
 assert.equal(sent[1].width,sent[0].width)
 assert.equal(big['aria-busy'],'true')
 assert.deepEqual(big.images,[sent[0].id])
 cancel()
 ask(big,{large:true})
 worker.reply()
 next()
 assert.deepEqual(big.images,[sent[0].id])
 assert.equal(sent[2].width,1000)
 worker.reply()
 assert.equal(big['aria-busy'],'false')
 assert.deepEqual(big.images,[sent[0].id,sent[2].id])
 next()
 assert.equal(sent[3].width,210)
 worker.reply()
 assert.deepEqual(thumb.images,[sent[3].id])
 // Replacing the view or unmounting must reject the old drag frame.
 drag()()
 const stop=ask(big,{interactive:true,scene:2})
 worker.reply()
 stop()
 worker.reply()
 assert.deepEqual(big.images,[sent[0].id,sent[2].id])
 assert.equal(frames.size,0)
})

test('The flat worker renders a compact chest motif and keeps its pixels off the back',async t=>{
 const output=[],sheet={data:new Uint8ClampedArray(1254*1254*4).fill(120)}
 let closed=0
 mock(t,{
  self:{postMessage:message=>output.push(message)},
  fetch:async()=>({ok:true,blob:async()=>({})}),
  createImageBitmap:async()=>({close(){closed++}}),
  OffscreenCanvas:class{getContext(){return {drawImage(){},getImageData:()=>sheet}}}
 })
 await import('../src/design/garment.worker.js')
 const project=create('Black hoodie with a small red heart on left chest')
 const motif=motifRecipe(project)
 assert.equal(motif.kind,'heart')
 for(const back of [false,true]){
  for(const art of [motif,null]){
   const d={...project}
   await self.onmessage({data:{id:output.length,url:'atlas',d,motif:art,back,frame:frameFor([d]),width:215}})
   assert.ok(output.at(-1).result?.data instanceof Uint8ClampedArray)
  }
 }
 assert.equal(closed,1)
 assert.notDeepEqual(output[0].result.data,output[1].result.data)
 assert.deepEqual(output[2].result.data,output[3].result.data)
})
