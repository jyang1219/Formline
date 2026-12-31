// Browser-only AI previews. Never persist the prompt, design, project ID,
// model URL, filename, or data from the project's cloud sync.
export const photoLimit=24
const dbName='formline:local-photos-v1',table='photos'
const valid=blob=>blob instanceof Blob&&blob.size>0&&blob.size<=2*1024*1024&&
 /^image\/(png|jpeg|webp)$/.test(blob.type)
let tick=0

async function digest(key){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))
 return Array.from(new Uint8Array(bytes),byte=>byte.toString(16).padStart(2,'0')).join('')
}

// Cache misses, disabled storage, quota errors and blocked database upgrades
// must never stop the immediate flat renderer or hold up an opt-in generation.
function transaction(mode,run){
 return new Promise(resolve=>{
  let db,done=false
  const finish=value=>{
   if(done)return
   done=true
   clearTimeout(timer)
   db?.close()
   resolve(value)
  }
  const timer=setTimeout(()=>finish(null),1800)
  try{
   const opening=indexedDB.open(dbName,1)
   opening.onupgradeneeded=()=>{
    const store=opening.result.createObjectStore(table,{keyPath:'hash'})
    store.createIndex('created','created')
   }
   opening.onerror=opening.onblocked=()=>finish(null)
   opening.onsuccess=()=>{
    db=opening.result
    if(done){db.close();return}
    try{
     const tx=db.transaction(table,mode)
     tx.onabort=tx.onerror=()=>finish(null)
     const result=run(tx.objectStore(table))
     tx.oncomplete=()=>finish(result)
    }catch{finish(null)}
   }
  }catch{finish(null)}
 })
}

export async function readPhotos(keys){
 if(!keys.length)return []
 try{
  const hashes=await Promise.all(keys.map(digest))
  const rows=await transaction('readonly',store=>hashes.map(hash=>store.get(hash)))
  return rows?.map((row,i)=>row.result?.hash===hashes[i]&&valid(row.result.blob)?row.result.blob:null)||[]
 }catch{return []}
}

export async function cachePhoto(key,blob){
 if(!valid(blob))return false
 try{
  const hash=await digest(key)
  return !!(await transaction('readwrite',store=>{
   tick=Math.max(tick+1,Date.now()*1000)
   store.put({hash,blob:blob.slice(0,blob.size,blob.type),created:tick})
   // Prune in the writing transaction. A key cursor avoids materializing
   // every PNG just to evict the oldest across all projects and views.
   const scan=store.index('created').openKeyCursor(null,'prev')
   let n=0
   scan.onsuccess=()=>{
    const cursor=scan.result
    if(!cursor)return
    if(++n>photoLimit)store.delete(cursor.primaryKey)
    cursor.continue()
   }
   return true
  }))
 }catch{return false}
}
