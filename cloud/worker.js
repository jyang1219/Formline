import {renderGarment} from './render.js'
import {loadSheet} from './atlas.js'

const origin = 'https://jyang1219.github.io'
const limit = 6 * 1024 * 1024
const enc = new TextEncoder()
const tokenPattern = /^[A-Za-z0-9_-]{43}$/
const revision = /^[a-f0-9]{32}$/
const headers = {
  'Cache-Control':'no-store, private',
  'Content-Type':'application/json; charset=utf-8',
  'Access-Control-Allow-Origin':origin,
  'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type',
  'Referrer-Policy':'no-referrer',
  'X-Content-Type-Options':'nosniff',
  'Vary':'Origin'
}
const reply = (status,value={})=>new Response(JSON.stringify(value),{status,headers})
const hex = bytes => Array.from(new Uint8Array(bytes), v=>v.toString(16).padStart(2,'0')).join('')
async function objectKey(token){
  return 'sync/v1/'+hex(await crypto.subtle.digest('SHA-256',enc.encode('Formline/v1/'+token)))
}
// Bound the bytes even for streams without a declared content length.
async function readBody(req){
  if(!req.body || Number(req.headers.get('Content-Length'))>limit+512)return null
  const reader=req.body.getReader(), decoder=new TextDecoder()
  let length=0, text=''
  while(true){
    const {done,value}=await reader.read()
    if(done)return JSON.parse(text+decoder.decode())
    if((length+=value.byteLength)>limit+512){await reader.cancel();return null}
    text+=decoder.decode(value,{stream:true})
  }
}
// An encrypted library is one R2 object. The access capability is unrelated to
// the content key. All updates, including retirement, require a matching ETag.
async function route(req,env){
  const url=new URL(req.url)
  if(url.pathname==='/')return Response.redirect(origin+'/Formline/#projects',302)
  const image=url.pathname==='/v2/garment'
  if((!image&&url.pathname!=='/v1/library')||url.search)return reply(404)
  const from=req.headers.get('Origin')
  if(from && from!==origin)return reply(403)
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
  if(req.method!=='POST')return reply(405)
  if(image){
    if(from!==origin)return reply(403)
    return renderGarment(req,headers,loadSheet)
  }
  if(req.headers.get('Content-Type')?.split(';')[0]!=='text/plain')return reply(415)
  let input
  try{input=await readBody(req)}catch{return reply(400)}
  if(!input)return reply(413)
  const {op,access,rev,body}=input
  if(typeof access!=='string'||!tokenPattern.test(access)||!['create','pull','push','revoke'].includes(op))return reply(400)
  const path=await objectKey(access), bucket=env.BUCKET
  if(op==='pull'){
    const current=await bucket.get(path,rev&&revision.test(rev)?{onlyIf:{etagDoesNotMatch:rev}}:{})
    if(!current)return reply(404)
    if(current.size===0)return reply(410)
    if(!current.body)return reply(200,{rev:current.etag,unchanged:true})
    return reply(200,{rev:current.etag,body:await current.text()})
  }
  if(op!=='create'&&(typeof rev!=='string'||!revision.test(rev)))return reply(400)
  if(op!=='revoke'){
    if(typeof body!=='string'||body.length<40||body.length>limit)return reply(413)
    if(/[^A-Za-z0-9_-]/.test(body))return reply(400)
  }
  if(op!=='create'){
    const prev=await bucket.head(path)
    if(!prev)return reply(404)
    if(prev.size===0)return reply(410)
    if(prev.etag!==rev)return reply(409)
  }
  const onlyIf=op==='create'?new Headers({'If-None-Match':'*'}):{etagMatches:rev}
  const written=await bucket.put(path,op==='revoke'?'':body,{onlyIf,httpMetadata:{contentType:'application/octet-stream'}})
  return written ? reply(200,{rev:written.etag}) : reply(409)
}
export default {async fetch(req,env){
  try{return await route(req,env)}catch{return reply(503)}
}}
