import {photoCanvas} from './media.js'
import {garmentPhoto} from './fit3d/snapshot.js'
import {studioSettings,drawStudioFrame} from './studio.js'
import {t} from './i18n.js'

export function studioSource(d) {
  const {reference,view,ratio}=studioSettings(d)
  return (reference?photoCanvas:garmentPhoto)(d,view,ratio)
}

// The preview, direct download and ZIP use the same source, crop and encoder.
export async function studioJpeg(d,source) {
  const {ratio}=studioSettings(d)
  const master=source??await studioSource(d)
  const canvas=drawStudioFrame(document.createElement('canvas'),master,ratio,d.photoCrop)
  return new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>{
      canvas.width=0
      if(blob)resolve(blob)
      else reject(new Error(t('Could not encode the image','无法编码图片')))
    },'image/jpeg',.96)
  })
}
