import {photoKey,renderPhoto} from './frame.js'
import {withArtwork} from './product.js'
export {drapeKey,photoKey} from './frame.js'

const stills=new Map(),previews=new Map(),queue=[]
let worker,working=false,paused
let local=typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'

async function draw(task){
 const {design,view,ratio,thumbnail}=task
 const canvas=document.createElement('canvas')
 if(!local){
  try{
   if(!worker){
    const {default:PhotoWorker}=await import('./photo.worker.js?worker&inline')
    worker=new PhotoWorker()
   }
   const bitmap=await new Promise((resolve,reject)=>{
    const deadline=setTimeout(()=>reject(Error('Image timed out')),30000)
    worker.onerror=event=>{event.preventDefault();clearTimeout(deadline);reject(Error('Renderer unavailable'))}
    worker.onmessage=({data})=>{
     clearTimeout(deadline)
     if(data.bitmap)resolve(data.bitmap)
     else reject(Error('Offscreen rendering unavailable'))
    }
    worker.postMessage({design,view,ratio,thumbnail})
   })
   try{
    canvas.width=bitmap.width;canvas.height=bitmap.height
    canvas.getContext('2d').drawImage(bitmap,0,0)
    return canvas
   }finally{bitmap.close()}
  }catch{
   worker?.terminate();worker=null;local=true
  }
 }
 return renderPhoto(design,view,ratio,canvas,thumbnail)
}

// Render one view at a time. The selected shot and the factory pack take
// priority over the gallery strip. Bound peak memory on mobile browsers.
async function run(){
 if(working)return
 working=true
 clearTimeout(paused)
 await Promise.resolve()
 while(queue.length){
  const task=queue.shift()
  try{task.resolve(await draw(task))}catch(error){task.reject(error)}
 }
 working=false
 if(worker)paused=setTimeout(()=>{worker?.terminate();worker=null},60000)
}

export function garmentPhoto(input,view=0,ratio='4:5',thumbnail=false){
 const d=withArtwork(input)
 const key=photoKey(d,view,ratio),cache=thumbnail?previews:stills
 if(stills.has(key))return stills.get(key)
 if(cache.has(key))return cache.get(key)
 const {kind,dims,mat,weight,color,colorHex,pocket,embroidery,body,bodyHip,bodyWaist}=d
 const design={kind,dims,mat,weight,color,colorHex,pocket,embroidery,body,bodyHip,bodyWaist,design:d.design,artwork:d.artwork}
 const pending=new Promise((resolve,reject)=>{
  const job={resolve,reject,design,view,ratio,thumbnail}
  if(thumbnail)queue.push(job)
  else queue.unshift(job)
 }).catch(error=>{
  if(cache.get(key)===pending)cache.delete(key)
  throw error
 })
 if(cache.size>=(thumbnail?24:8))cache.delete(cache.keys().next().value)
 cache.set(key,pending)
 run()
 return pending
}
