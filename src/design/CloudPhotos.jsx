import React,{useEffect,useState} from 'react'
import {IconCloud,IconCloudOff} from '@tabler/icons-react'
import {readPhotos,cachePhoto} from './photoCache.js'
import {requestPhoto} from './cloudPhotos.js'
import {photoRecipe} from './recipe.js'
import {t} from '../i18n.js'

export function useCloudPhotos(designs,face,frame,active){
 const keys=active?designs.map(d=>JSON.stringify(photoRecipe(d,face==='back',frame))):[]
 const signature=JSON.stringify(keys)
 const [batch,setBatch]=useState({}),[attempt,retry]=useState(0)
 useEffect(()=>{
  // Fitting uses its local thumbnails. Never post an intermediate
  // slider value or start a new batch while the 3D controls are in use.
  if(!active)return
  const urls=[],controller=new AbortController(),{signal}=controller
  let timer,timeout
  function show(i,blob){
   if(signal.aborted)return
   const url=URL.createObjectURL(blob)
   urls.push(url)
   setBatch(old=>({signature,images:{...(old.signature===signature?old.images:{}),[i]:url}}))
  }
  async function render(){
   const hits=await readPhotos(keys)
   if(signal.aborted)return
   hits.forEach((hit,i)=>{if(hit)show(i,hit)})
   // Offline exports and self-hosted copies do not send garment data.
   if(location.origin!=='https://jyang1219.github.io'){
    setBatch(b=>({...b,error:true}))
    return
   }
   timeout=setTimeout(()=>{
    controller.abort()
    setBatch(b=>({...b,error:true}))
   },30000)
   const status=await Promise.allSettled(keys.map(async(key,i)=>{
    if(hits[i])return
    const blob=await requestPhoto(key,designs[i].dims,signal)
    if(signal.aborted)return
    show(i,blob)
    void cachePhoto(key,blob)
   }))
   clearTimeout(timeout)
   if(!signal.aborted&&status.some(s=>s.status==='rejected'))setBatch(b=>({...b,error:true}))
  }
  setBatch({signature,images:{}})
  timer=setTimeout(render,330)
  return ()=>{
   controller.abort()
   clearTimeout(timer)
   clearTimeout(timeout)
   urls.forEach(url=>URL.revokeObjectURL(url))
  }
 },[signature,attempt,active])
 const images=batch.signature===signature?batch.images:{}
 return {images,count:Object.keys(images).length,total:keys.length,error:batch.signature===signature&&batch.error,retry:()=>retry(n=>n+1)}
}

export function CloudStatus({ai:{count,total,error,retry}}){
 const Icon=error?IconCloudOff:IconCloud
 const label=error?t('Showing local previews where needed','部分款式使用本地预览'):
  count===total?t('Cloud images ready','云端成衣图已生成'):t('Generating in the cloud…','正在云端生成…')
 return <div className="cloud-images" role="status">
  <Icon size={17}/><span>{label} · {count}/{total}</span>
  {error&&<button type="button" onClick={retry}>{t('Retry','重试')}</button>}
 </div>
}
