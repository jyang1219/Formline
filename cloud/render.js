import {decode} from '../src/design/decoder.js'
import {renderArtwork} from '../src/design/motifs.js'
import {synthesize,frameFor} from '../src/design/appearance.js'
import {yarnTexture} from '../src/design/yarnModel.js'
import {measuresFor,kinds,fabrics} from '../src/model.js'
import {png} from './png.js'

const hex=h=>typeof h==='string'&&/^#[0-9a-f]{6}$/i.test(h)
const range=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b
const whole=(v,a,b)=>Number.isInteger(v)&&range(v,a,b)
const record=o=>o&&typeof o==='object'&&!Array.isArray(o)
function check(ok){if(!ok)throw Error('Unsupported design')}
const flag=x=>typeof x==='boolean'
export function reconstruct(input){
 check(record(input)&&input.version===2)
 const {kind,mat,weight,hex:colorHex,vector,design,adjust,pocket,embroidery,motif,back,frame}=input
 check(kinds.includes(kind)&&whole(mat,0,fabrics.length-1)&&whole(weight,125,600)&&hex(colorHex))
 check(flag(pocket)&&flag(embroidery)&&flag(back)&&record(frame)&&record(design))
 check(Array.isArray(vector)&&vector.length===9&&vector.every(x=>range(x,-1,1)))
 const {seed,index,closure,panel,cord,accent}=design
 check(whole(seed,1,2147483647)&&whole(index,0,63)&&flag(cord)&&hex(accent))
 check(['plain','stripe','raglan','contrast'].includes(panel))
 check(closure==='pullover'||(['hoodie','sweater'].includes(kind)&&['halfZip','zip'].includes(closure)))
 const dims=decode(kind,vector),bounds=measuresFor(kind)
 check(record(adjust)&&Object.keys(adjust).every(k=>Object.hasOwn(dims,k)&&range(adjust[k],-200,200)))
 for(const k in dims){
  dims[k]=Number((dims[k]+(adjust[k]??0)).toFixed(6))
  check(range(dims[k],bounds[k][1],bounds[k][2]))
 }
 const d={kind,mat,weight,colorHex,dims,pocket,embroidery,design:{seed,index,closure,panel,cord,accent}}
 const minFrame=frameFor([d])
 check(range(frame.width,minFrame.width-.001,240)&&range(frame.height,minFrame.height-.001,170)&&range(frame.up,minFrame.up-.001,24))
 check(frame.height-frame.up>=minFrame.height-minFrame.up-.001)
 if(motif!==null){
  check(!back&&kind!=='pants'&&record(motif)&&typeof motif.kind==='string'&&/^[a-zA-Z0-9-]{1,28}$/.test(motif.kind))
  check(hex(motif.ink)&&typeof motif.text==='string'&&motif.text.length<=20&&whole(motif.variant,0,2147483647))
  d.artwork=renderArtwork({kind:motif.kind,ink:motif.ink,text:motif.text,variant:motif.variant})
  check(d.artwork?.pixels instanceof Uint8Array)
 }
 return d
}

// Each request renders precisely one front or back. Bounds checked before
// opening the artwork sheet or allocating any raster buffers.
export async function renderGarment(req,headers,loadSheet){
 if(req.headers.get('Content-Type')?.split(';')[0]!=='text/plain')return new Response(null,{status:415,headers})
 if(!req.body||Number(req.headers.get('content-length'))>4096)return new Response(null,{status:413,headers})
 let input,d
 try{
  const stream=req.body.getReader(),decoder=new TextDecoder()
  let txt='',size=0
  for(;;){
   const {done,value}=await stream.read()
   if(done)break
   size+=value.length
   if(size>4096){await stream.cancel();return new Response(null,{status:413,headers})}
   txt+=decoder.decode(value,{stream:true})
  }
  input=JSON.parse(txt+decoder.decode())
  d=reconstruct(input)
 }catch{return new Response(null,{status:400,headers})}
 const {frame,back}=input,sheet=await loadSheet(back)
 const width=Math.round(960*Math.min(1,frame.width/frame.height))
 const photo=await png(synthesize(sheet,d,back,frame,width,yarnTexture))
 return new Response(photo,{headers:{...headers,'Content-Type':'image/png',
  'Access-Control-Expose-Headers':'X-Formline-Cut',
  'X-Formline-Cut':JSON.stringify(d.dims)}})
}
