import React,{useEffect,useRef,useState} from 'react'
import {motifRecipe,renderArtwork} from './motifs.js'
import front from '../art/atlas/front.webp'
import rear from '../art/atlas/back.webp'
import {decodeSheet,frameFor,synthesize} from './appearance.js'
import {FlatGarment} from '../FlatGarment.jsx'
import {t} from '../i18n.js'
export {frameFor}

let instance=null,disabled=false,sequence=0
const sheets=new Map(),jobs=new Map(),waiting=new Map()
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
// At most one active synthesis per canvas. Palette drags supersede queued
// requests without transferring entire projects, notes or references.
function pump(canvas){
 if(!waiting.has(canvas)||jobs.has(canvas))return
 const task=waiting.get(canvas)
 waiting.delete(canvas)
 const {payload,show,failed}=task
 const finish=()=>{
  jobs.delete(canvas)
  pump(canvas)
 }
 const receive=result=>{
  if(!task.dead&&result)show(result)
  finish()
 }
 const fallback=()=>local(payload.url).then(sheet=>{
  if(task.dead)return
  return synthesize(sheet,payload.d,payload.back,payload.frame,payload.width)
 }).then(receive).catch(()=>{if(!task.dead)failed();finish()})
 if(disabled||typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'||location.protocol==='file:'){
  jobs.set(canvas,{})
  fallback()
  return
 }
 try{
  if(!instance){
   instance=new Worker(new URL('./garment.worker.js',import.meta.url),{type:'module'})
   instance.onmessage=({data:{id,result,error}})=>{
    const pending=[...jobs.values()].find(x=>x.id===id)
    if(pending)error?pending.fallback():pending.receive(result)
   }
   instance.onerror=()=>{
    instance?.terminate();instance=null;disabled=true
    for(const job of [...jobs.values()])job.fallback?.()
   }
  }
  jobs.set(canvas,{id:payload.id,receive,fallback})
  instance.postMessage(payload)
 }catch{disabled=true;fallback()}
}
export function PhotoFlat({d,view='front',alt,frame=frameFor([d]),small=false,large=false,source}){
 const ref=useRef(null),[error,fail]=useState(false),[ready,drawn]=useState(false)
 const {kind,dims,mat,color,colorHex,weight,design,pocket,embroidery}=d
 const params=JSON.stringify({d:{kind,dims,mat,color,colorHex,weight,design,pocket,embroidery},motif:motifRecipe(d),frame,back:view==='back'})
 useEffect(()=>{
  const canvas=ref.current
  if(!canvas||source)return
  canvas.setAttribute('aria-busy','true')
  const info=JSON.parse(params)
  if(info.motif&&!info.back)info.d.artwork=renderArtwork(info.motif)
  const width=Math.round((small?210:large?1000:660)*Math.min(1,frame.width/frame.height))
  const task={payload:{id:++sequence,...info,width,url:info.back?rear:front},show:result=>{
   const {width,height,data}=result
   canvas.width=width;canvas.height=height
   canvas.getContext('2d').putImageData(new ImageData(data,width,height),0,0)
   canvas.setAttribute('aria-busy','false')
   drawn(true)
  },failed:()=>fail(true)}
  waiting.set(canvas,task)
  const raf=requestAnimationFrame(()=>pump(canvas))
  return ()=>{
   task.dead=true
   cancelAnimationFrame(raf)
   if(waiting.get(canvas)===task)waiting.delete(canvas)
  }
 },[params,small,large,source])
 if(source)return <img className="concept-image" src={source} alt={alt}/>
 if(error)return <FlatGarment d={d} view={view} alt={alt}/>
 return <>{!ready&&<span className="photo-wait" role="status">{t('Rendering…','生成中…')}</span>}
  <canvas className="photo-flat" ref={ref} role="img" aria-label={alt} aria-busy={!ready}/>
 </>
}
