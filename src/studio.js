import {t} from './i18n.js'

// A reference side shot and the rendered three-quarter view share index 1.
// Keep each source's original numbering so previously saved views still work.
export function studioSettings(d) {
  const reference=!d.design&&!d.colorHex&&(!d.kind||d.kind==='hoodie')&&d.studioMode==='reference'
  const views=reference?['front','side','back','product']:['front','angle','back','side','product']
  const labels={
    front:t('Front','正面'),angle:t('Angle','斜侧'),back:t('Back','背面'),
    side:t('Side','侧面'),product:t('Product','单品')
  }
  const view=Number.isInteger(d.photo)&&views[d.photo]?d.photo:0
  const ratio=['4:5','1:1','3:4'].includes(d.ratio)?d.ratio:'4:5'
  return {reference,view,ratio,views,angles:views.map(k=>labels[k]),product:views.length-1}
}

export function changeStudioMode(d,mode) {
  const from=studioSettings(d),to=studioSettings({...d,studioMode:mode})
  const photo=Math.max(0,to.views.indexOf(from.views[from.view]))
  return {studioMode:to.reference?'reference':'3d',photo,photoCrop:undefined}
}

// Store offsets in fractions of the output frame. A crop survives rotation,
// reloads, changes of viewport size, and restoration on another device.
export function normalizeCrop(value) {
  const bound=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
  const zoom=Number.isFinite(value?.zoom)?bound(value.zoom,100,225):100
  const limit=(zoom-100)/200
  const offset=n=>limit&&Number.isFinite(n)?bound(n,-limit,limit):0
  return {zoom,x:offset(value?.x),y:offset(value?.y)}
}

export function frameSize(source,ratio) {
  const [w,h]=ratio.split(':').map(Number)
  const factor=Math.max(1,Math.floor(Math.min(source.width/w,source.height/h)))
  return {width:w*factor,height:h*factor}
}

export function drawStudioFrame(canvas,source,ratio,settings) {
  const {width,height}=frameSize(source,ratio)
  const {zoom,x,y}=normalizeCrop(settings)
  if(canvas.width!==width)canvas.width=width
  if(canvas.height!==height)canvas.height=height
  const ctx=canvas.getContext('2d')
  const scale=Math.max(width/source.width,height/source.height)*zoom/100
  const w=width/scale,h=height/scale
  const sx=Math.max(0,Math.min(source.width-w,(source.width-w)/2-x*w))
  const sy=Math.max(0,Math.min(source.height-h,(source.height-h)/2-y*h))
  ctx.imageSmoothingEnabled=true
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(source,sx,sy,w,h,0,0,width,height)
  return canvas
}
