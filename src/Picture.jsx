import {t} from './i18n'
import React,{useLayoutEffect,useState} from 'react'
import {pictureCanvas} from './media.js'
const urls=new Map()
export function Picture({view=0,color=0,kind='photo',alt=t('Garment reference','样衣参考图'),className='',style,...props}){
 const key=kind+'-'+color+'-'+view
 const [source,setSource]=useState(urls.get(key))
 useLayoutEffect(()=>{
  let alive=true
  if(urls.has(key))setSource(urls.get(key))
  else pictureCanvas(color,view,kind).then(canvas=>{
   if(!urls.has(key))urls.set(key,canvas.toDataURL('image/png'))
   if(alive)setSource(urls.get(key))
  })
  return()=>{alive=false}
 },[key])
 return <div className={'picture '+className} style={style} {...props}>{source&&<img draggable={false} alt={alt} src={source}/>}</div>
}
