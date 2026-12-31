import React,{useLayoutEffect,useRef,useState} from 'react'
import {motifRecipe,renderArtwork} from './motifs.js'
import front from '../art/atlas/front.webp'
import rear from '../art/atlas/back.webp'
import {decodeSheet,frameFor,synthesize} from './appearance.js'
import {FlatGarment} from '../FlatGarment.jsx'
import {t} from '../i18n.js'
export {frameFor}

let instance=null,disabled=false,sequence=0,running=null,scheduled=0
const sheets=new Map(),waiting=new Map()
function local(url){
 if(!sheets.has(url))sheets.set(url,(async()=>{
  const img=new Image()
  img.src=url
  await img.decode()
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=1254
  const ctx=canvas.getContext('2d')
  ctx.drawImage(img,0,0)
  return decodeSheet(ctx.getImageData(0,0,1254,1254).data)
 })().catch(e=>{sheets.delete(url);throw e}))
 return sheets.get(url)
}
// Synthesis is CPU-bound on a single worker. Keep just one task in flight,
// with the newest request per canvas still replaceable on this side of it.
// Drag frames bypass the thumbnail queue and need not wait an extra paint.
function canUseWorker(){
 return !disabled&&typeof Worker!=='undefined'&&typeof OffscreenCanvas!=='undefined'&&location.protocol!=='file:'
}
function schedule(){
 if(running||!waiting.size)return
 if(canUseWorker()){
  for(const task of waiting.values())if(task.interactive){pump();return}
 }
 if(!scheduled)scheduled=requestAnimationFrame(()=>{scheduled=0;pump()})
}
function finish(task,result){
 if(task!==running)return
 running=null
 // If a slow device misses a frame, keep showing motion during that same
 // drag. Never publish it as the final image, or after a face/style switch.
 const replacement=waiting.get(task.canvas)
 const preview=task.interactive&&replacement?.interactive&&replacement.scene===task.scene
 try{
  if(result&&(!task.dead||preview))task.show(result,task.dead)
  else if(!task.dead)task.failed()
 }catch{if(!task.dead)task.failed()}
 schedule()
}
async function fallback(task){
 const {url,d,motif,back,frame,width}=task.payload
 if(task.dead){finish(task);return}
 try{
  const sheet=await local(url)
  if(task.dead){finish(task);return}
  if(motif&&!back)d.artwork=renderArtwork(motif)
  finish(task,synthesize(sheet,d,back,frame,width))
 }catch{finish(task)}
}
function disableWorker(){
 instance?.terminate()
 instance=null;disabled=true
 if(running)fallback(running)
}
function pump(){
 if(running||!waiting.size)return
 let task
 for(const request of waiting.values()){
  if(!task||request.priority>task.priority)task=request
  if(task.interactive)break
 }
 waiting.delete(task.canvas)
 running=task
 if(!canUseWorker()){fallback(task);return}
 try{
  if(!instance){
   instance=new Worker(new URL('./garment.worker.js',import.meta.url),{type:'module'})
   instance.onmessage=({data:{id,result,error}})=>{
    if(running?.payload.id===id)error?fallback(running):finish(running,result)
   }
   instance.onerror=instance.onmessageerror=disableWorker
  }
  instance.postMessage(task.payload)
 }catch{disableWorker()}
}

export function requestFlat(canvas,info,{small,large,interactive,scene,drawn,failed}){
 canvas.setAttribute('aria-busy','true')
 const {frame}=info
 const pixels=interactive?(canUseWorker()?336:220):small?210:large?1000:660
 const width=Math.round(pixels*Math.min(1,frame.width/frame.height))
 const task={
  canvas,interactive,scene,failed,dead:false,priority:interactive?3:large?2:small?0:1,
  payload:{id:++sequence,...info,width,url:info.back?rear:front},
  show({width,height,data},intermediate){
   // Reassigning either dimension even when unchanged clears the canvas.
   if(canvas.width!==width)canvas.width=width
   if(canvas.height!==height)canvas.height=height
   canvas.getContext('2d').putImageData(new ImageData(data,width,height),0,0)
   if(!intermediate)canvas.setAttribute('aria-busy','false')
   drawn(true)
  }
 }
 waiting.set(canvas,task)
 schedule()
 return ()=>{
  task.dead=true
  if(waiting.get(canvas)===task)waiting.delete(canvas)
  if(!waiting.size&&scheduled){cancelAnimationFrame(scheduled);scheduled=0}
 }
}

export function PhotoFlat({d,view='front',alt,frame=frameFor([d]),small=false,large=false,interactive=false,source}){
 const ref=useRef(null),[error,fail]=useState(false),[ready,drawn]=useState(false)
 const {kind,dims,mat,color,colorHex,weight,design,pocket,embroidery}=d
 const style={kind,mat,color,colorHex,weight,design,pocket,embroidery}
 const motif=view==='back'?null:motifRecipe(d)
 const params=JSON.stringify({d:{...style,dims},motif,frame,back:view==='back'})
 const signature=interactive?JSON.stringify([d.id,d.size,style,motif,view]):null
 const scene=React.useMemo(()=>({signature}),[signature,source])
 useLayoutEffect(()=>{
  if(!ref.current||source)return
  return requestFlat(ref.current,JSON.parse(params),{small,large,interactive,scene,drawn,failed:()=>fail(true)})
 },[params,small,large,interactive,scene,source])
 if(source)return <img className="concept-image" src={source} alt={alt}/>
 if(error)return <FlatGarment d={d} view={view} alt={alt}/>
 return <>{!ready&&<span className="photo-wait" role="status">{t('Rendering…','生成中…')}</span>}
  <canvas className="photo-flat" ref={ref} role="img" aria-label={alt} aria-busy={!ready}/>
 </>
}
