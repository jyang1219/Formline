import {renderPhoto} from './frame.js'

// Only numerical dimensions and garment options enter the render worker.
// Return an opaque bitmap to the page without encoding a temporary JPEG.
self.onmessage=async({data:{design,view,ratio,thumbnail}})=>{
 try{
  const target=new OffscreenCanvas(1,1)
  await renderPhoto(design,view,ratio,target,thumbnail)
  const bitmap=target.transferToImageBitmap()
  self.postMessage({bitmap},[bitmap])
 }catch{
  self.postMessage({failed:true})
 }
}
