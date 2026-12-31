import {t} from './i18n'
import React,{useLayoutEffect,useState,useRef} from 'react'
import {pictureCanvas} from './media.js'
const urls=new Map()
export function Picture({view=0,color=0,kind='photo',alt=t('Garment reference','样衣参考图'),className='',style,...props}){
 const key=kind+'-'+color+'-'+view
 const frame=useRef(null)
 const [source,setSource]=useState(urls.get(key))
 useLayoutEffect(()=>{
  let alive=true,observer
  const show=()=>{
   observer?.disconnect()
   if(!alive)return
   if(urls.has(key))setSource(urls.get(key))
   else pictureCanvas(color,view,kind).then(canvas=>{
    if(!urls.has(key))urls.set(key,canvas.toDataURL('image/png'))
    if(alive)setSource(urls.get(key))
   })
  }
  if(kind==='fabric'&&!urls.has(key)&&typeof IntersectionObserver!=='undefined'){
   setSource(null)
   observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))show()},{rootMargin:'144px'})
   observer.observe(frame.current)
  }else show()
  return()=>{alive=false;observer?.disconnect()}
 },[key])
 return <div ref={frame} className={'picture '+className} style={style} {...props}>{source&&<img draggable={false} alt={alt} src={source}/>}</div>
}
