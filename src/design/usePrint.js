import {useEffect,useRef,useState} from 'react'
import {asksForPrint,readPrint} from './chestPrint.js'

// Keep a matching motif on the cloth through size, textile and dye edits.
// Never add generated pixels to a synced project or manufacturing files.
export function usePrint(d,url){
 const matches=useRef(new Map())
 const id=asksForPrint(d)?[d.id,d.design.seed,d.design.index].join('-'):null
 const [,refresh]=useState(0)
 const [off,toggle]=useState(false)
 useEffect(()=>toggle(false),[id])
 useEffect(()=>{
  if(!id||!url||matches.current.get(id)?.id===url)return
  let cancelled=false
  readPrint(url).then(patch=>{
   if(cancelled)return
   matches.current.delete(id)
   if(patch)matches.current.set(id,patch)
   if(matches.current.size>24)matches.current.delete(matches.current.keys().next().value)
   refresh(n=>n+1)
  }).catch(()=>{})
  return ()=>{cancelled=true}
 },[id,url])
 const item=matches.current.get(id)
 const patch=item&&(!url||url===item.id)?item:null
 return {artwork:off?null:patch,available:!!patch,off,toggle}
}
