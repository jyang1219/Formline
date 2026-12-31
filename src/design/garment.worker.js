import {decodeSheet,synthesize} from './appearance.js'

const sheets=new Map()
async function read(url){
 const response=await fetch(url)
 if(!response.ok)throw Error('atlas')
 const img=await createImageBitmap(await response.blob())
 const ctx=new OffscreenCanvas(1254,1254).getContext('2d')
 ctx.drawImage(img,0,0)
 img.close()
 return decodeSheet(ctx.getImageData(0,0,1254,1254).data)
}
self.onmessage=async({data:{id,url,d,back,frame,width}})=>{
 try{
  if(!sheets.has(url))sheets.set(url,read(url))
  const sheet=await sheets.get(url)
  const result=synthesize(sheet,d,back,frame,width)
  self.postMessage({id,result},[result.data.buffer])
 }catch{
  sheets.delete(url)
  self.postMessage({id,error:true})
 }
}
