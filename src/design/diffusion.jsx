import React,{useEffect,useRef,useState} from 'react'
import {IconPhotoSpark,IconX,IconPhoto} from '@tabler/icons-react'
import {t} from '../i18n.js'
import {designBrief} from './brief.js'
import {generatePhotos,photoRequest} from './diffusion.js'
import {cachePhoto,readPhotos,photoLimit} from './photoCache.js'
import {roseIndex} from './rose.js'
import rose1 from '../art/rose/rose-1.webp'
import rose2 from '../art/rose/rose-2.webp'
import rose3 from '../art/rose/rose-3.webp'
import rose4 from '../art/rose/rose-4.webp'
import './diffusion.css'
const examples=[rose1,rose2,rose3,rose4]
async function restorePhotos(absent,keys,designs){
 const cached=await readPhotos(absent)
 return Promise.all(absent.map(async (key,i)=>{
  if(cached[i])return cached[i]
  const index=roseIndex(designs[keys.indexOf(key)],key)
  if(index<0)return null
  try{
   const image=await fetch(examples[index])
   return image.ok?await image.blob():null
  }catch{return null}
 }))
}

// URLs exist only in this tab. IndexedDB holds the original image blob and
// its recipe digest so the next visit can restore exact matches offline.
const photos=new Map()
function remember(key,blob){
 if(photos.has(key))URL.revokeObjectURL(photos.get(key))
 photos.delete(key)
 photos.set(key,URL.createObjectURL(blob))
 while(photos.size>photoLimit){
  const oldest=photos.keys().next().value
  URL.revokeObjectURL(photos.get(oldest))
  photos.delete(oldest)
 }
}

// generatePhotos reads this array only after checking the GPU and loading
// the model. Freeze its contents once rendering starts.
function target(job,page){
 const pending=page.requests.filter(r=>!photos.has(r.key))
 job.pending.splice(0,job.pending.length,...pending)
}

export function useDiffusion(designs,view,active=true){
 const requests=designs.map((d,i)=>photoRequest(d,view,designBrief(d),i))
 const signature=JSON.stringify(requests.map(r=>r.key))
 const [hidden,hide]=useState(false)
 const [state,set]=useState(null)
 const running=useRef(null),current=useRef(null)
 const [,refresh]=useState(0)
 const cancel=()=>running.current?.controller.abort()
 useEffect(()=>()=>{
  running.current?.controller.abort()
  running.current=null
 },[])
 useEffect(()=>{
  hide(false)
  const page={requests,signature,active}
  current.current=page
  const job=running.current
  if(job&&active&&!job.rendering&&!job.controller.signal.aborted){
   // The model has no garment inputs until the first render. Keep the
   // in-flight weights and replace the queue, including its progress owner.
   job.signature=signature
   target(job,page)
   set(prev=>({...prev,signature,busy:true}))
  }else{
   job?.controller.abort()
   running.current=null
   set(null)
  }
  const keys=requests.map(r=>r.key)
  // Refresh the recency of all visible URLs before restoring missing ones.
  for(const key of keys){
   const url=photos.get(key)
   if(url){photos.delete(key);photos.set(key,url)}
  }
  const absent=keys.filter(key=>!photos.has(key))
  page.ready=restorePhotos(absent,keys,designs).then(blobs=>{
   if(current.current!==page)return
   let changed=false
   blobs.forEach((blob,i)=>{
    if(blob&&!photos.has(absent[i])){
     remember(absent[i],blob)
     changed=true
    }
   })
   if(changed){
    if(running.current&&!running.current.rendering)target(running.current,page)
    refresh(n=>n+1)
   }
  })
  return ()=>{current.current=null}
 },[signature,active])
 const available=requests.map(request=>photos.get(request.key)||null)
 const count=available.filter(Boolean).length
 const status=state?.signature===signature?state:null
 async function start(){
  const page=current.current
  if(!page?.active||running.current)return
  const job={controller:new AbortController(),signature:page.signature,pending:[],rendering:false}
  const {signal}=job.controller
  running.current=job
  hide(false)
  const progress=update=>{
   if(signal.aborted)return
   if(update.stage==='render')job.rendering=true
   set({...update,busy:true,signature:job.signature})
  }
  try{
   progress({stage:'restoring'})
   await page.ready
   signal.throwIfAborted()
   if(!current.current?.active)return
   target(job,current.current)
   await generatePhotos(job.pending,{signal,progress,onImage:(request,blob)=>{
    if(signal.aborted||current.current?.signature!==job.signature)return
    remember(request.key,blob)
    void cachePhoto(request.key,blob)
    refresh(n=>n+1)
   }})
   if(!signal.aborted)set({signature:job.signature})
  }catch(error){
   if(!signal.aborted)set({signature:job.signature,error})
  }finally{
   if(running.current===job){
    running.current=null
    if(signal.aborted)set(null)
   }
  }
 }
 return {start,cancel,status,count,hidden,toggle:()=>hide(v=>!v),total:requests.length,missing:requests.length-count,
  images:available.map(url=>hidden?null:url)}
}

const errorLabel=error=>{
 switch(error.code){
  case 'gpu':return t('AI photos need WebGPU on a compatible desktop GPU. Try current Chrome or Edge.','AI 成衣照需要支持 WebGPU 的显卡。请尝试电脑端新版 Chrome 或 Edge。')
  case 'unavailable':return t('This GPU cannot run the photo model. ','此设备暂不支持该模型。')+(error.reason||'')
  case 'space':return t('Free up browser storage for the 3.9 GB model and try again.','请为 3.9 GB 模型腾出浏览器存储空间后重试。')
  case 'network':return t('Could not load the photo model. Check access to Hugging Face and jsDelivr.','模型加载失败，请检查能否访问 Hugging Face 和 jsDelivr。')
  default:return t('Photo generation stopped. Close other GPU-heavy tabs and try again.','成衣照生成中断，请关闭占用显卡的其他页面后重试。')
 }
}
function progressLabel(status){
 if(status.stage==='restoring')return t('Checking saved photos…','正在检查本机缓存…')
 if(status.stage==='render'){
  const {current,count,step,total}=status
  return t('Rendering ','正在生成 ')+current+' / '+count+(step?' · '+t('Step ','第 ')+step+' / '+total:'')
 }
 if(status.stage==='loading'){
  const parts={text_encoder:t('Text encoder','文本编码器'),transformer:t('Image model','图像模型'),vae:t('Decoder','图像解码器')}
  return (parts[status.component]||t('Loading model','加载模型'))+(status.percent!=null?' · '+status.percent+'%':'…')
 }
 return t('Checking GPU…','检测显卡…')
}

export function DiffusionControls({ai}){
 const {status,count,missing,total,hidden}=ai
 const busy=status?.busy,error=status?.error
 const information=busy?progressLabel(status):error?errorLabel(error):count?
  t('AI photos '+count+' / '+total+'. Extra visual details may differ in 3D.','已生成 '+count+' / '+total+' 张 AI 成衣照，额外的视觉细节可能与 3D 不同。'):
  t('Optional · WebGPU · 3.9 GB model on first use. AI runs locally.','可选 · 需 WebGPU，首次下载 3.9 GB 模型。AI 在本机运行。')
 return <div className="diffusion-controls">
  <div className="diffusion-buttons">
   {busy?<button type="button" className="diffusion-stop" onClick={ai.cancel}><IconX size={15}/>{t('Stop','停止')}</button>:
    missing>0&&<button type="button" onClick={ai.start}><IconPhotoSpark size={16}/>{count?t('Finish AI photos','继续生成 AI 成衣照'):t('Generate AI photos','生成 AI 成衣照')}</button>}
   {count>0&&<button type="button" onClick={ai.toggle}><IconPhoto size={16}/>{hidden?t('Show AI photos','显示 AI 成衣照'):t('Show exact cuts','查看精确版型')}</button>}
  </div>
  <span role="status" className={error?'diffusion-error':''}>{information}</span>
  <a href="https://huggingface.co/prism-ml/bonsai-image-ternary-4B-mlx-2bit" target="_blank" rel="noreferrer">Bonsai Image · Prism ML</a>
 </div>
}
