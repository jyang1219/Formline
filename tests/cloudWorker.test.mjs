import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../cloud/worker.js'
import {randomBytes} from 'node:crypto'

const key=()=>randomBytes(32).toString('base64url')
const origin='https://jyang1219.github.io'
function fixture(){
 const files=new Map()
 const BUCKET={
  async get(path,opts){
   const file=files.get(path)
   return file&&file.etag===opts.onlyIf?.etagDoesNotMatch?{...file,body:null}:file
  },
  async head(path){return files.get(path)},
  async put(path,v,{onlyIf}){
   const old=files.get(path)
   if(onlyIf instanceof Headers ? old&&onlyIf.get('If-None-Match')==='*':old?.etag!==onlyIf.etagMatches)return null
   const file={etag:randomBytes(16).toString('hex'),size:v.length,body:true,text:async()=>v}
   files.set(path,file)
   return file
  }
 }
 const send=async(data,from=origin)=>{
  const request=new Request('https://service.test/v1/library',{method:'POST',headers:{Origin:from,'Content-Type':'text/plain'},body:JSON.stringify(data)})
  const r=await worker.fetch(request,{BUCKET})
  assert.equal(r.headers.get('Access-Control-Allow-Origin'),origin)
  return {status:r.status,...await r.json()}
 }
 return {files,send}
}
test('Isolated libraries, conditional writes and permanent revocation',async()=>{
 const {files,send}=fixture(),access=key(),body=key()
 const item={access,op:'create',body}
 const {rev,status}=await send(item)
 assert.equal(status,200)
 assert.ok(![...files.keys()][0].includes(access))
 assert.equal((await send(item)).status,409)
 assert.equal((await send({op:'pull',access:key()})).status,404)
 assert.deepEqual(await send({op:'pull',access}),{rev,status:200,body})
 assert.equal((await send({op:'pull',access,rev})).unchanged,true)
 const pair=await Promise.all([key(),key()].map(body=>send({op:'push',access,body,rev})))
 assert.deepEqual(pair.map(r=>r.status).sort(),[200,409])
 const latest=pair.find(x=>x.status===200)
 assert.equal((await send({op:'revoke',access,rev})).status,409)
 const retired=await send({op:'revoke',access,rev:latest.rev})
 assert.equal(retired.status,200)
 assert.equal((await send({op:'pull',access})).status,410)
 assert.equal((await send(item)).status,409)
 assert.equal((await send({op:'push',access,body,rev:retired.rev})).status,410)
})
test('Invalid inputs never reach storage',async()=>{
 const {files,send}=fixture()
 const input={op:'create',access:key(),body:key()}
 assert.equal((await send(input,'https://elsewhere.test')).status,403)
 assert.equal((await send({...input,access:'a'})).status,400)
 assert.equal((await send({...input,body:'a'.repeat(6300000)})).status,413)
 assert.equal((await send({...input,body:input.body+'<'})).status,400)
 assert.equal(files.size,0)
})
