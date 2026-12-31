import {t} from './i18n.js'
import {allSizes,colors,fabrics,forSize,kinds,localizedProject,measuresFor,migrate,sizeValue,stylesFor} from './model.js'

const FORMAT='formline'
const VERSION=1
// A 720 × 720 reference image and the editable project fit comfortably in this limit.
const LIMIT=4*1024*1024
const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)
const inRange=(value,min,max)=>Number.isFinite(value)&&value>=min&&value<=max
const integer=(value,min,max)=>Number.isInteger(value)&&inRange(value,min,max)
const shortText=(value,max)=>typeof value==='string'&&value.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)
const check=(ok,en,zh)=>{if(!ok)throw new Error(t(en,zh))}
const invalidFile=()=>new Error(t('Choose a valid Formline project (.formline).','请选择有效的 Formline 项目文件（.formline）。'))
const invalidImage=()=>new Error(t('The project reference image is invalid.','项目中的参考图无效。'))

// referenceFile() stores canvas JPEGs, with PNG as the browser fallback. Never load URLs
// or vector documents from an imported file. Check dimensions before browser decoding.
function imageSize(bytes,type){
 const word=i=>bytes.charCodeAt(i)*256+bytes.charCodeAt(i+1)
 if(type==='png'){
  if(!bytes.startsWith('\x89PNG\r\n\x1a\n\x00\x00\x00\x0dIHDR')||!bytes.endsWith('IEND\xaeB\x60\x82'))throw invalidImage()
  return [word(16)*65536+word(18),word(20)*65536+word(22)]
 }
 if(word(0)!==0xffd8||word(bytes.length-2)!==0xffd9)throw invalidImage()
 let i=2
 while(i+4<bytes.length&&bytes.charCodeAt(i)===255){
  const marker=bytes.charCodeAt(i+1),length=word(i+2)
  if(length<2||i+2+length>bytes.length||marker===0xda)break
  if([0xc0,0xc1,0xc2].includes(marker)&&length>=8)return [word(i+7),word(i+5)]
  i+=length+2
 }
 throw invalidImage()
}

function reference(value){
 if(value==='')return value
 if(typeof value!=='string'||value.length>LIMIT)throw invalidImage()
 const header=/^data:image\/(jpeg|png);base64,/.exec(value)
 if(!header)throw invalidImage()
 const raw=value.slice(header[0].length)
 if(raw.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(raw))throw invalidImage()
 let bytes
 try{bytes=atob(raw)}catch{throw invalidImage()}
 const [w,h]=imageSize(bytes,header[1])
 if(!integer(w,1,720)||!integer(h,1,720))throw invalidImage()
 return value
}

function measurements(d){
 const fields=measuresFor(d.kind)
 const validKeys=row=>record(row)&&Object.keys(row).every(key=>Object.hasOwn(fields,key))
 const validate=pass=>check(pass,'Check the size chart and measurement adjustments.','请检查项目中的尺码表和部位调整值。')
 validate(validKeys(d.base)&&validKeys(d.dims)&&record(d.offsets))
 const base={},offsets={}
 // A brief can specify measurements at any size. The underlying M base can
 // legitimately lie outside the UI bounds after reversing the grade.
 for(const [key,[,min,max]] of Object.entries(fields)){
  const center=(min+max)/2
  const grade=sizeValue({kind:d.kind,base:{[key]:center}},key,d.specSize)-center
  validate(inRange(d.base[key],Math.min(min,min-grade)-1e-6,Math.max(max,max-grade)+1e-6))
  base[key]=d.base[key]
 }
 for(const [size,row] of Object.entries(d.offsets)){
  validate(allSizes.includes(size)&&validKeys(row))
  const copy={}
  for(const [key,n] of Object.entries(row)){
   validate(Number.isFinite(n))
   copy[key]=n
  }
  offsets[size]=copy
 }
 // Validate unselected sizes too, before any of them can be sent to the solver.
 for(const size of allSizes){
  for(const [key,[,min,max]] of Object.entries(fields)){
   const n=sizeValue({kind:d.kind,base,offsets},key,size)
   validate(inRange(n,min,max))
   if(size===d.size)validate(Number.isFinite(d.dims[key])&&Math.abs(n-d.dims[key])<1e-6)
  }
 }
 return {base,offsets}
}

function studio(d){
 const mode=d.studioMode===undefined?(d.kind==='hoodie'?'reference':'3d'):d.studioMode
 const valid=pass=>check(pass,'Check the studio angle, aspect ratio and crop.','请检查摄影棚视角、画幅和裁切范围。')
 valid(mode==='3d'||(mode==='reference'&&d.kind==='hoodie'))
 valid(integer(d.photo,0,mode==='3d'?4:3)&&['4:5','1:1','3:4'].includes(d.ratio))
 const out={studioMode:mode,photo:d.photo,ratio:d.ratio}
 if(d.photoCrop!=null){
  valid(record(d.photoCrop))
  const {zoom,x,y}=d.photoCrop
  valid(inRange(zoom,100,225))
  const bound=(zoom-100)/200
  valid(inRange(x,-bound-1e-7,bound+1e-7)&&inRange(y,-bound-1e-7,bound+1e-7))
  out.photoCrop={zoom,x,y}
 }
 return out
}

// Reconstruct only supported fields. A file cannot restore local IDs, family links,
// navigation history, account settings, other projects or arbitrary extra properties.
export function projectData(d){
 if(!record(d))throw invalidFile()
 check(kinds.includes(d.kind)&&integer(d.variant,0,stylesFor(d.kind).length-1)&&integer(d.stage,1,6),
  'Unsupported garment, style or workflow step.','项目中的服装品类、版型或步骤无效。')
 check(shortText(d.name,64)&&d.name.trim()&&typeof d.code==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(d.code)
  &&shortText(d.brief,260)&&shortText(d.notes,120)&&shortText(d.instructions,150),
  'Check the project name, style code, design brief and notes.','请检查款式名称、款号、设计描述及备注。')
 check((d.colorHex===undefined||(typeof d.colorHex==='string'&&/^#[a-f0-9]{6}$/i.test(d.colorHex)))
  &&[d.matchDye,d.matchFabric].every(v=>v===undefined||typeof v==='boolean')
  &&integer(d.mat,0,fabrics.length-1)&&integer(d.color,0,colors.length-1)&&integer(d.weight,125,600)
  &&(d.fabricTemplate==null||integer(d.fabricTemplate,0,fabrics.length-1)),
  'Check the fabric, weight and color.','请检查面料、克重和颜色。')
 check(allSizes.includes(d.size)&&allSizes.includes(d.specSize)&&['cm','in'].includes(d.specUnit)
  &&Array.isArray(d.sizes)&&d.sizes.length<=allSizes.length&&d.sizes.includes(d.size)
  &&d.sizes.every(size=>allSizes.includes(size))&&new Set(d.sizes).size===d.sizes.length,
  'Check the sample size, export sizes and units.','请检查样衣尺码、导出尺码和单位。')
 check(inRange(d.body,66,165)&&(d.bodyCustom===undefined||typeof d.bodyCustom==='boolean')
  &&(d.bodyWaist===undefined&&d.kind!=='pants'||inRange(d.bodyWaist,54,165))
  &&(d.bodyHip===undefined&&d.kind!=='pants'||inRange(d.bodyHip,66,165)),
  'Check the dress form measurements.','请检查人台尺寸。')
 // A minimum seam converted to inches and back can be 0.49999999999999994 cm.
 check(integer(d.qty,1,9999)&&inRange(d.seam,.5-1e-9,2+1e-9)&&typeof d.pocket==='boolean'&&typeof d.embroidery==='boolean'
  &&(d.kind==='hoodie'||(!d.embroidery&&!d.pocket)),
  'Check the seam allowance, construction details and quantity.','请检查缝份、工艺细节和订量。')
 const clean={
  kind:d.kind,variant:d.variant,code:d.code,name:d.name,stage:d.stage,brief:d.brief,ref:reference(d.ref),
  notes:d.notes,instructions:d.instructions,qty:d.qty,seam:d.seam,pocket:d.pocket,embroidery:d.embroidery,
  mat:d.mat,color:d.color,weight:d.weight,body:d.body,size:d.size,sizes:[...d.sizes],specSize:d.specSize,specUnit:d.specUnit,
  ...measurements(d),...studio(d)
 }
 for(const key of ['bodyWaist','bodyHip','bodyCustom','fabricTemplate','matchDye','matchFabric'])if(d[key]!=null)clean[key]=d[key]
 if(d.design!==undefined){
  const a=d.design
  check(record(a)&&integer(a.seed,1,2147483647)&&integer(a.index,0,63)&&typeof a.cord==='boolean'
   &&['plain','contrast','stripe','raglan'].includes(a.panel)
   &&['pullover','zip','halfZip'].includes(a.closure)
   &&(a.closure==='pullover'||d.kind==='hoodie'||d.kind==='sweater')
   &&(a.accent===undefined||(typeof a.accent==='string'&&/^#[0-9a-f]{6}$/i.test(a.accent))),
   'Check the design settings.','请检查设计参数。')
  clean.design={seed:a.seed,index:a.index,closure:a.closure,cord:a.cord,panel:a.panel,...(a.accent?{accent:a.accent.toUpperCase()}:{})}
 }
 if(d.colorHex)clean.colorHex=d.colorHex.toUpperCase()
 return forSize(clean,d.size)
}

export function projectFile(d){
 // Older local hoodie records used a single edited size and no offset table.
 if(!record(d))throw invalidFile()
 const current=d.offsets&&d.kind?d:migrate(d)
 const project=projectData(current)
 const file=new Blob([JSON.stringify({format:FORMAT,version:VERSION,project})],{type:'application/json'})
 check(file.size<=LIMIT,'Project exceeds the 4 MB file limit.','项目超过 4 MB 文件上限。')
 return file
}

let lastId=0
export async function readProject(file,usedIds=[]){
 if(!file||!Number.isSafeInteger(file.size)||file.size<1||typeof file.text!=='function')throw invalidFile()
 check(file.size<=LIMIT,'Choose a project file up to 4 MB.','请选择 4 MB 以内的项目文件。')
 let raw
 try{raw=JSON.parse(await file.text())}catch{throw invalidFile()}
 if(!record(raw)||raw.format!==FORMAT)throw invalidFile()
 check(raw.version===VERSION,'This project version is unsupported.','暂不支持这个项目文件版本。')
 const project=projectData(raw.project)
 if(project.ref&&typeof Image!=='undefined'&&Image.prototype.decode){
  const image=new Image()
  image.src=project.ref
  try{await image.decode()}catch{throw invalidImage()}
 }
 const used=new Set(Array.from(usedIds,item=>String(item?.id??item)))
 const updated=Date.now()
 // Keep imported IDs separate from the normal millisecond-based IDs of new designs.
 let id=Math.max(updated*1000,lastId+1)
 while(used.has(String(id)))id++
 lastId=id
 return {...localizedProject(project),id:String(id),updated}
}
