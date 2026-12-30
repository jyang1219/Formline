import {projectData} from './projectFile.js'
import {localizedProject} from './model.js'
import {mergeCloud,sameProjects} from './cloudMerge.js'

export const endpoint='https://formline-cloud-1219.keenghost65537.chatgpt.site/v1/library'
const enc=new TextEncoder()
const context=enc.encode('Formline/Library/v1')
const fail=code=>{throw new Error(code)}
function encode(bytes){
 let out=''
 for(let i=0;i<bytes.length;i+=16384)out+=String.fromCharCode(...bytes.subarray(i,i+16384))
 return btoa(out).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function decode(s){
 const raw=atob(s.replaceAll('-','+').replaceAll('_','/'))
 const bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return bytes
}
export function newCode(){
 if(!globalThis.crypto?.subtle)fail('unsupported')
 return 'FL1.'+encode(crypto.getRandomValues(new Uint8Array(24)))
}
// A random pairing secret never leaves the device. The server sees only
// a separate bearer capability and the authenticated, encrypted snapshot.
export async function keysFor(code){
 if(!globalThis.crypto?.subtle)fail('unsupported')
 if(!/^FL1\.[A-Za-z0-9_-]{32}$/.test(code))fail('wrong')
 const raw=await crypto.subtle.importKey('raw',decode(code.slice(4)),'HKDF',false,['deriveKey','deriveBits'])
 const params=label=>({name:'HKDF',hash:'SHA-256',salt:context,info:enc.encode(label)})
 const key=await crypto.subtle.deriveKey(params('content'),raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 const access=encode(new Uint8Array(await crypto.subtle.deriveBits(params('access'),raw,256)))
 return {key,access}
}
const isId=v=>typeof v==='string'&&/^\d{1,18}$/.test(v)
export function validatedProjects(projects){
 if(!Array.isArray(projects))fail('invalid')
 const seen=new Set()
 try{
  return projects.map(p=>{
   if(!isId(p.id)||seen.has(p.id)||!Number.isSafeInteger(p.updated)||p.updated<0||(p.family!=null&&!isId(p.family)))fail('invalid')
   seen.add(p.id)
   const clean=projectData(p)
   if(p.family!=null)clean.family=p.family
   return {...localizedProject(clean),id:p.id,updated:p.updated}
  })
 }catch{fail('invalid')}
}
export async function seal(key,projects){
 const bytes=enc.encode(JSON.stringify({version:1,projects}))
 if(bytes.length+28>4718592)fail('full')
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:context},key,bytes)
 const result=new Uint8Array(cipher.byteLength+12)
 result.set(iv)
 result.set(new Uint8Array(cipher),12)
 return encode(result)
}
export async function unseal(key,body){
 try{
  if(typeof body!=='string'||body.length>6291456||body.length<40)fail('invalid')
  const bytes=decode(body)
  const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12),additionalData:context},key,bytes.subarray(12))
  const data=JSON.parse(new TextDecoder().decode(raw))
  if(data.version!==1)fail('invalid')
  return validatedProjects(data.projects)
 }catch{fail('invalid')}
}
export async function request(payload){
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),18000)
 try{
  let response
  try{
   response=await fetch(endpoint,{method:'POST',credentials:'omit',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'text/plain'},signal:controller.signal,body:JSON.stringify(payload)})
  }catch{fail('network')}
  if(!response.ok)fail(({404:'missing',409:'changed',410:'revoked',413:'full',400:'invalid'})[response.status]||'network')
  const result=await response.json().catch(()=>fail('network'))
  if(!/^[\da-f]{32}$/.test(result?.rev))fail('network')
  return result
 }finally{clearTimeout(timer)}
}

// The accepted snapshot, not the wall clock, is the ancestor on the next run.
// A competing atomic write forces a fresh read and merge before retrying.
export async function reconcile({code,base=[],rev,local,create=false,send=request,guard=()=>{}}){
 const {access,key}=await keysFor(code)
 const here=validatedProjects(local)
 if(create){
  const body=await seal(key,here)
  guard()
  const reply=await send({op:'create',access,body})
  return {projects:here,rev:reply.rev,conflicts:0}
 }
 for(let i=0;i<4;i++){
  guard()
  const current=await send({op:'pull',access,rev})
  if(current.unchanged&&(!rev||current.rev!==rev))fail('invalid')
  const other=current.unchanged?base:await unseal(key,current.body)
  const result=mergeCloud(base,here,other)
  if(sameProjects(result.projects,other))return {...result,rev:current.rev}
  const body=await seal(key,result.projects)
  guard()
  try{
   const pushed=await send({op:'push',access,rev:current.rev,body})
   return {...result,rev:pushed.rev}
  }catch(e){if(e.message!=='changed')throw e}
 }
 fail('changed')
}
export async function retire(code,rev){
 if(!rev)fail('changed')
 const {access}=await keysFor(code)
 return request({op:'revoke',access,rev})
}
