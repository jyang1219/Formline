import React,{useEffect,useRef,useState} from 'react'
import {IconCloud,IconCloudOff} from '@tabler/icons-react'
import {readPhotos,cachePhoto} from './photoCache.js'
import {requestPhoto} from './cloudPhotos.js'
import {photoRecipe} from './recipe.js'
import {t} from '../i18n.js'

export function useCloudPhotos(designs,face,frame,active){
 const keys=designs.map(d=>JSON.stringify(photoRecipe(d,face==='back',frame)))
 const signature=JSON.stringify(keys)
 const [failed,fail]=useState(null),[attempt,retry]=useState(0)
 const photos=useRef(new Map()),[,redraw]=useState(0)
 const hosted=globalThis.location?.origin==='https://jyang1219.github.io'
 useEffect(()=>()=>{
  for(const url of photos.current.values())URL.revokeObjectURL(url)
  photos.current.clear()
 },[])
 useEffect(()=>{
  // Keep identical cloud images when entering the fitting room. Local fit
  // edits can update immediately without making requests during a drag.
  const cache=photos.current
  for(const [key,url] of cache){
   if(!keys.includes(key)){
    cache.delete(key)
    URL.revokeObjectURL(url)
   }
  }
  fail(null)
  if(!active||!hosted||keys.every(k=>cache.has(k)))return
  const controller=new AbortController(),{signal}=controller
  let timeout
  function show(key,blob){
   if(signal.aborted||cache.has(key))return
   cache.set(key,URL.createObjectURL(blob))
   redraw(n=>n+1)
  }
  async function render(){
   const hits=await readPhotos(keys)
   if(signal.aborted)return
   hits.forEach((hit,i)=>{if(hit)show(keys[i],hit)})
   timeout=setTimeout(()=>{
    controller.abort()
    fail(signature)
   },30000)
   const status=await Promise.allSettled(keys.map(async(key,i)=>{
    if(cache.has(key))return
    const blob=await requestPhoto(key,designs[i].dims,signal)
    if(signal.aborted)return
    show(key,blob)
    void cachePhoto(key,blob)
   }))
   clearTimeout(timeout)
   if(!signal.aborted&&status.some(s=>s.status==='rejected'))fail(signature)
  }
  const timer=setTimeout(render,330)
  return ()=>{
   controller.abort()
   clearTimeout(timer)
   clearTimeout(timeout)
  }
 },[signature,attempt,active,hosted])
 const images=keys.map(k=>photos.current.get(k))
 return {images,count:images.filter(Boolean).length,total:keys.length,hosted,error:failed===signature,retry:()=>retry(n=>n+1)}
}

export function CloudStatus({ai:{count,total,error,retry,hosted}}){
 if(!hosted)return <div className="cloud-images"><IconCloudOff size={17}/>{t('Local previews','本地预览')}</div>
 const Icon=error?IconCloudOff:IconCloud
 const label=error?t('Showing local previews where needed','部分款式使用本地预览'):
  count===total?t('Cloud images ready','云端成衣图已生成'):t('Generating in the cloud…','正在云端生成…')
 return <div className="cloud-images" role="status">
  <Icon size={17}/><span>{label} · {count}/{total}</span>
  {error&&<button type="button" onClick={retry}>{t('Retry','重试')}</button>}
 </div>
}
