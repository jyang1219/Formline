import {mergeCloud,sameProjects} from './cloudMerge.js'
import {newCode,reconcile,retire,validatedProjects} from './cloudProtocol.js'
import {storeKey,storedProjects} from './projectStore.js'

const lock='formline:sync-v1'
const fail=message=>{throw new Error(message)}
const initial={active:false,busy:false,state:'off',last:0,error:'',conflicts:0,code:''}
const exclusive=fn=>globalThis.navigator?.locks?.request ? navigator.locks.request(lock,fn):fn()
export const channel=lock+':event'

// Keep the last confirmed snapshot in IndexedDB, outside the much smaller
// localStorage project quota. Do not put the pairing key in a URL or message.
const checkpoint=(operation='get',value)=>new Promise((resolve,reject)=>{
 const request=indexedDB.open(lock,1)
 request.onupgradeneeded=()=>request.result.createObjectStore('current')
 const failed=()=>reject(new Error('storage'))
 request.onerror=failed
 request.onblocked=failed
 request.onsuccess=()=>{
  const db=request.result,tx=db.transaction('current',operation==='get'?'readonly':'readwrite')
  const store=tx.objectStore('current')
  const action=operation==='get'?store.get(1):operation==='drop'?store.delete(1):store.put(value,1)
  tx.oncomplete=()=>{db.close();resolve(action.result)}
  tx.onabort=()=>{db.close();failed()}
 }
})

export function readLibrary(storage){
 const raw=storage.getItem(storeKey)
 if(raw===null)return null
 try{
  const source=JSON.parse(raw),rows=storedProjects(raw)
  // A missing or corrupt local row must never turn into a cloud deletion.
  if(!Array.isArray(source)||rows.length!==source.length)fail('invalid')
  return validatedProjects(rows)
 }catch{fail('invalid')}
}

export function createCloudEngine({read,apply,publish,available=()=>true,db=checkpoint,run=exclusive,
 exchange=reconcile,remove=retire,announce=()=>{},online=()=>true}){
 let info={...initial},timer,disposed=false,queued=false,failures=0,serial=0
 function notify(patch){
  info={...info,...patch}
  if(!disposed)publish(info)
 }
 function schedule(delay){
  clearTimeout(timer)
  if(!disposed&&info.active)timer=setTimeout(()=>{if(available()||queued)sync();else schedule(30000)},delay)
 }
 function changed(){
  if(disposed||!info.active||info.error==='revoked')return
  queued=true
  if(!info.busy)notify({state:online()?'pending':'offline'})
  schedule(1200)
 }
 async function load(){
  const id=++serial
  clearTimeout(timer)
  if(!globalThis.indexedDB&&db===checkpoint)return
  try{
   const entry=await db()
   if(disposed||id!==serial)return
   if(!entry){notify({...initial});return}
   notify({...initial,active:true,state:'pending',last:entry.last,code:entry.code})
   schedule(30)
  }catch{if(!disposed&&id===serial)notify({state:'error',error:'storage'})}
 }
 async function sync(action='sync',provided=''){
  if(info.busy||disposed)return false
  if(action==='sync'&&!info.active)return false
  const id=++serial
  const guard=()=>{if(disposed||id!==serial)fail('changed')}
  clearTimeout(timer)
  queued=false
  notify({busy:true,state:'working',error:''})
  try{
   return await run(async()=>{
    guard()
    if(!globalThis.indexedDB&&db===checkpoint)fail('unsupported')
    const entry=await db()
    guard()
    if((entry?.code||'')!==info.code){
     await load()
     return false
    }
    if(action==='disconnect'||action==='revoke'){
     if(action==='revoke')await remove(entry.code,entry.rev)
     await db('drop')
     notify({...initial})
     announce()
     return true
    }
    if(!online())fail('network')
    if(entry&&action!=='sync')fail('changed')
    const code=entry?.code||(action==='start'?newCode():provided.trim())
    const raw=read(), local=raw||[]
    // If the local store went missing, restore it; never publish an implicit wipe.
    const base=raw===null?[]:entry?.base||[]
    const rev=raw===null?undefined:entry?.rev
    // Commit the key before the first network write. If the browser closes
    // before the response arrives, reconnect to the same library on restart.
    if(action==='start'){
     await db('put',{code,creating:true,base:local,last:0})
     guard()
     notify({active:true,code})
     announce()
    }
    let result
    const create=action==='start'||!!entry?.creating
    try{
     result=await exchange({code,base,rev,local,create,guard})
    }catch(e){
     if(!entry?.creating||e.message!=='changed')throw e
     result=await exchange({code,base,local,guard})
    }
    guard()
    // While the request was in flight the user might have sewn another
    // panel, resized, or removed a garment. Rebase these edits as well.
    const latest=read()
    const now=latest||local
    const final=mergeCloud(local,now,result.projects)
    if(latest===null||!sameProjects(final.projects,now))apply(final.projects)
    const last=Date.now()
    queued=!sameProjects(final.projects,result.projects)
    const changedRev=result.rev!==entry?.rev
    if(changedRev)await db('put',{code,rev:result.rev,base:result.projects,last})
    if(action==='join')announce()
    guard()
    failures=0
    notify({active:true,code,busy:false,state:queued?'pending':'synced',last,
     conflicts:info.conflicts+result.conflicts+final.conflicts,error:''})
    schedule(queued?500:30000)
    return true
   })
  }catch(e){
   if(disposed||id!==serial)return false
   const error=['changed','network','storage','full','missing','revoked','wrong','invalid','unsupported'].includes(e.message)?e.message:'storage'
   notify({busy:false,state:error==='network'?'offline':'error',error})
   if(action!=='revoke'&&(error==='network'||error==='changed'))schedule(error==='changed'?1500:Math.min(120000,2500*2**Math.min(failures++,6)))
   return false
  }finally{
   if(id===serial&&info.busy)notify({busy:false})
  }
 }
 function wake(){
  if(!disposed&&info.active&&!info.busy&&info.error!=='revoked')schedule(25)
 }
 return {
  load,changed,wake,start:()=>sync('start'),join:code=>sync('join',code),
  retry:()=>sync(),disconnect:()=>sync('disconnect'),revoke:()=>sync('revoke'),
  clearConflicts:()=>notify({conflicts:0}),
  stop:()=>{disposed=true;++serial;clearTimeout(timer)}
 }
}
export const cloudDefaults=initial
