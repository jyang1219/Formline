import React,{useEffect,useState} from 'react'
import {t} from './i18n.js'
import {garmentPhoto,photoKey} from './fit3d/snapshot.js'
const images=new WeakMap()
export function ProductPicture({d,view=0,className='',alt=t('3D garment','3D 样衣'),ratio='4:5',...props}){
 const [url,show]=useState('')
 const key=photoKey(d,view,ratio)
 useEffect(()=>{
  let active=true
  show('')
  garmentPhoto(d,view,ratio,true).then(canvas=>{
   if(!active)return
   if(!images.has(canvas))images.set(canvas,canvas.toDataURL('image/jpeg',.95))
   show(images.get(canvas))
  }).catch(e=>console.warn('3D preview unavailable',e))
  return ()=>{active=false}
 },[key])
 return <div className={'picture model-render '+className} {...props}>{url&&<img draggable={false} alt={alt} src={url}/>}</div>
}
