import {fabricBase,fabricFace,fabricWeave} from './fabricLibrary.js'
import {t} from './i18n.js'
import form from './art/form.webp'
import form2 from './art/form2.webp'
import photo from './art/studio.webp'
import photo2 from './art/studio2.webp'
import fabrics from './art/fabrics.webp'
const pics=new Map(),sheets=new Map()
async function sheet(url) {
  if(!sheets.has(url)) sheets.set(url,new Promise((resolve,reject)=>{
    const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error(t('Could not load the garment photo.','无法读取样衣图')));img.src=url
  }))
  return sheets.get(url)
}
export async function pictureCanvas(color,view,kind){
  const id=[kind,color,view].join('-')
  if(pics.has(id))return pics.get(id)
  if(kind==='fabric'&&color>=4){
    const canvas=document.createElement('canvas')
    const face=fabricFace(color),side=face?360:660
    canvas.width=canvas.height=side
    const ctx=canvas.getContext('2d'), im=ctx.createImageData(side,side)
    const {cos,sin}=Math, family=fabricBase(color),wool=family===5,twill=family===6
    const [repeat,nap,knit,bias,fibre,heather]=face||[]
    const {plain=0,ridge=0,grid=0}=fabricWeave(color)
    const base=face?[141,182,117,158,201,154,133][family]:wool?146:twill?89:197
    let seed=face?50+color:50
    for(let y=0,i=0;y<side;y++)for(let x=0;x<side;x++,i+=4){
      seed=seed*16807%2147483647
      const u=x+14*sin(y/147)+9*sin(x/155),v=y+5*cos(x/137)
      const grain=(seed/2147483647-.5)*(face?fibre*230+nap*430:wool?52:28)
      let texture
      if(face){
        const a=3.8*u/repeat,b=3.8*v/repeat
        texture=knit*(82*cos(a)+81*sin(1.25*b-Math.abs(sin(.5*a))*4))
          +bias*(84*sin(2*(a+b))+42*cos(b*2.3))+heather*87*sin(b*1.71+.23*cos(.41*a))
          +plain*142*cos(1.5*a)*cos(1.5*b)+ridge*145*cos(1.25*a)+grid*116*(cos(.5*a)+cos(.5*b))
      }else{
        const k=wool?u*.31:u*.94
        texture=twill?10*sin((u+v)*.81)+6*cos(v*2.52):12*cos(k)+14*cos(2*k)+15*sin(v*(wool?.35:1.2)-Math.abs(sin(k*.5))*4)
      }
      const light=grain+texture+17*sin((x+y*.5)/80)+9*cos((x-y)/130)
      im.data[i]=base+light;im.data[i+1]=base+light-(twill?9:4);im.data[i+2]=base+light-(twill?18:11);im.data[i+3]=255
    }
    ctx.putImageData(im,0,0);pics.set(id,canvas);return canvas
  }
  const sw=kind==='fabric', man=kind==='form', product=view===3
  const url=sw?fabrics:man?(color?form2:form):(color&&!product?photo2:photo)
  const src=await sheet(url)
  const w=src.width/(sw?2:3), h=src.height/(url===form?1:2)
  const x=w*(sw?color%2:product?color:view), y=h*(sw?Math.floor(color/2):product?1:Math.max(0,color-1))
  const canvas=document.createElement('canvas')
  canvas.width=Math.floor(w-4);canvas.height=Math.floor(h-4)
  canvas.getContext('2d').drawImage(src,Math.ceil(x+2),Math.ceil(y+2),canvas.width,canvas.height,0,0,canvas.width,canvas.height)
  pics.set(id,canvas);return canvas
}
export async function photoCanvas(d,view=d.photo,ratio=d.ratio){
  const src=await pictureCanvas(d.color,view,'photo'), out=document.createElement('canvas')
  const [w,h]=ratio.split(':').map(Number)
  const scale=Math.floor(Math.min(src.width/w,src.height/h))
  out.width=w*scale;out.height=h*scale
  out.getContext('2d').drawImage(src,Math.round((out.width-src.width)/2),Math.round((out.height-src.height)/2))
  return out
}
export function saveFile(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement('a')
  a.href=url; a.download=name;a.style.display='none';document.body.appendChild(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
}
export function referenceFile(file){
 return new Promise((resolve,reject)=>{
  if(!file||file.size>12e6||!/^image\/(png|jpeg|webp)$/.test(file.type))return reject(Error(t('Choose a JPG, PNG or WebP up to 12 MB.','请选择 12 MB 以内的 JPG、PNG 或 WebP 图片')))
  const u=URL.createObjectURL(file),img=new Image()
  img.onerror=()=>{URL.revokeObjectURL(u);reject(Error(t('Could not open this image.','图片无法打开')))}
  img.onload=()=>{
    URL.revokeObjectURL(u)
    const c=document.createElement('canvas'),r=Math.min(1,720/Math.max(img.width,img.height))
    c.width=img.width*r;c.height=img.height*r
    const ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.84))
  }
  img.src=u
 })
}
