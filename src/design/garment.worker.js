import {decodeSheet,synthesize} from './appearance.js'
import {renderArtwork} from './motifs.js'

const sheets=new Map()
async function read(url){
 const response=await fetch(url)
 if(!response.ok)throw Error('atlas')
 const img=await createImageBitmap(await response.blob())
 try{
  const ctx=new OffscreenCanvas(1254,1254).getContext('2d')
  ctx.drawImage(img,0,0)
  return decodeSheet(ctx.getImageData(0,0,1254,1254).data)
 }finally{img.close()}
}
self.onmessage=async({data:{id,url,d,motif,back,frame,width}})=>{
 try{
  if(!sheets.has(url))sheets.set(url,read(url))
  const sheet=await sheets.get(url)
  // Send only the compact recipe across threads. The worker reuses the
  // cached artwork pixels for every measurement of this garment.
  if(motif&&!back)d.artwork=renderArtwork(motif)
  const result=synthesize(sheet,d,back,frame,width)
  self.postMessage({id,result},[result.data.buffer])
 }catch{
  sheets.delete(url)
  self.postMessage({id,error:true})
 }
}
