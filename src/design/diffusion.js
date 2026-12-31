// Optional local text-to-image. This module, including its imports, must stay
// network-silent until the user explicitly chooses the large model download.
import {removeDyes} from './cutIntent.js'
import {fabricCatalog} from '../fabricLibrary.js'
import {garmentHex} from '../fit3d/dye.js'
import {designAccent} from '../fit3d/designColors.js'

export const model='prism-ml/bonsai-image-ternary-4B-mlx-2bit'
const revision='2c24c81b934a658ba5590cf39088ba929985b4a8'
const runtimeURL='https://cdn.jsdelivr.net/npm/@huggingface/diffusers@0.0.1-preview.3/diffusers.min.js'
// Pinned against the self-contained ES module from the matching npm release.
const integrity='sha384-IFa2tKSTONjunhSLodjnnrMeD+SBPb//KNtbweI8zZFpvzNVQ84ZaTjk/prt1TF1'
const materials=fabricCatalog(en=>en)
const names=fabricCatalog((en,zh)=>[en,zh]).flatMap(f=>f.name).sort((a,b)=>b.length-a.length)
const panels={
 contrast:['contrasting sleeves','contrast waistband'],
 stripe:['one 6 cm horizontal band on the upper chest and back, body only','4 cm side tape on both outside leg seams'],
 raglan:['diagonal contrasting raglan sleeves up to the neck','contrast waistband']
}
const hues=['red','orange','yellow','lime','green','jade','teal','sky blue','blue','indigo','purple','magenta','rose']
function dye(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16))
 const hi=Math.max(r,g,b),lo=Math.min(r,g,b),range=hi-lo,light=(hi+lo)/2
 let word
 if(range<26)word=light<50?'jet black':light<99?'charcoal':light<192?'grey':light<242&&r>b+7?'ivory':'white'
 else{
  let h=hi===r?(g-b)/range:hi===g?2+(b-r)/range:4+(r-g)/range
  if(h<0)h+=6
  const name=h>.2&&h<1.28&&light<122?'brown':h>=3.35&&h<4.5&&light<80?'navy':hues[Math.round(h*2)]
  word=(light<82?'dark ':light>178?'pale ':range<82?'muted ':'')+name
 }
 return word+' '+hex
}
// Keep free-form detail, dropping stale shorthand when the designer picked
// a different finish. The same cut description and measurements drive 3D.
function detail(d){
 let s=String(d.brief||'').replace(/\s+/g,' ')
 if(d.matchDye)s=removeDyes(s)
 if(d.matchFabric){
  s=s.replace(/\d+\s*(gsm|g\/m²|克重?|g\b)|\b[a-z]{2}-\d{3}\b/gi,' ')
  for(const name of names)s=s.replace(new RegExp(name,'gi'),' ')
  s=s.replace(/\b(?:cotton|jersey|knit|twill|denim|velvet|satin|silk|wool|linen|polyester|nylon|fleece|terry)\b|(?:纯棉|毛圈布?|羊毛|灯芯绒|棉麻|牛仔布?|针织布?|拉绒布?|双面布)/gi,' ')
 }
 return Array.from(s.trim().replace(/\s+/g,' ')).slice(0,260).join('')
}

export function photoRequest(d,view,cut,index=0){
 const face=view==='back'?'BACK':'FRONT'
 const f=materials[d.mat],accent=panels[d.design?.panel]?.[d.kind==='pants'?1:0]
 const trim=accent?accent+' in '+dye(designAccent(d)):''
 const brief=detail(d).replace(/[.。]+$/,'')
 const graphic=/graphic|print|letter|motif|illustration|logo|图案|印花|印字|图形|字母|标志/i.test(brief)
 const instructions=(graphic?cut.replace(/no branding or graphics\.?/i,''):cut).replace(/[.\s]+$/,'')
 const prompt=[
  'Professional apparel product photo. Directly overhead, '+face+' view of one garment laid perfectly flat on an empty warm white seamless background.',
  brief?'Style details from the customer: '+brief+'.':'',
  'Final cut and material take priority. '+instructions+'.',
  'Main color '+dye(garmentHex(d))+', '+d.weight+' GSM '+f.name+', '+f.composition+'.',
  trim?trim+'.':'',
  face==='BACK'?'Only the exterior back is visible. Hide front openings, chest decorations and front pockets.':'',
  'Freshly steam pressed, flawless smooth wrinkle-free flat panels, parallel straight seams, fine fabric grain, authentic stitching. Entire garment centered with even margins and symmetrical edges. Diffuse studio light. Garment alone, no person, mannequin, accessories or captions.'
 ].filter(Boolean).join(' ')
 const seed=((d.design?.seed||1)+Math.imul((d.design?.index??index)+1,104729))>>>0
 // File import or sync may change field order without changing the cut.
 const sorted=object=>Object.entries(object||{}).sort(([a],[b])=>a<b?-1:a>b?1:0)
 return {prompt,seed,index,key:JSON.stringify([revision,prompt,seed,d.size,sorted(d.dims),d.pocket,d.embroidery,sorted(d.design)])}
}

export class DiffusionError extends Error{
 constructor(code,reason=''){super(code);this.code=code;this.reason=reason}
}

let runtime
async function loadRuntime(signal){
 if(runtime)return runtime
 const result=await fetch(runtimeURL,{signal,integrity,credentials:'omit',referrerPolicy:'no-referrer'})
 if(!result.ok)throw new DiffusionError('network')
 const module=URL.createObjectURL(new Blob([await result.arrayBuffer()],{type:'text/javascript'}))
 try{
  signal.throwIfAborted()
  runtime=await import(/* @vite-ignore */ module)
  return runtime
 }finally{URL.revokeObjectURL(module)}
}

// Isolate the large runtime behind one opt-in boundary. Never expose prompts
// to fetch(). Weights and JS only, no tokens, no analytics, no remote inference.
export async function generatePhotos(requests,{signal,onImage,progress=()=>{}},environment){
 if(!requests.length)return
 signal.throwIfAborted()
 const gpu=environment?environment.gpu:globalThis.navigator?.gpu
 if(!gpu)throw new DiffusionError('gpu')
 let pipe,stage='network'
 try{
  progress({stage:'checking'})
  const {Flux2KleinPipeline:Pipeline,Generator}=await (environment?.load||loadRuntime)(signal)
  signal.throwIfAborted()
  const check=await Pipeline.checkAvailability(model,{revision,
   fetch:(url,init)=>fetch(url,{...init,signal,credentials:'omit',referrerPolicy:'no-referrer'})
  })
  signal.throwIfAborted()
  if(!check.ok)throw new DiffusionError('unavailable',check.reason)
  progress({stage:'loading'})
  let generating=false,prev=''
  pipe=await Pipeline.from_pretrained(model,{
   signal,revision,device_map:'cpu',
   progress_callback:({component,phase,loaded,total})=>{
    if(generating||!component||signal.aborted)return
    const percent=phase==='loaded'?100:total&&Number.isFinite(loaded)?Math.min(100,Math.floor(loaded*100/total)):null
    const id=component+percent
    if(id===prev)return
    prev=id
    progress({stage:'loading',component,percent})
   }
  })
  generating=true
  stage='generation'
  pipe.enable_model_cpu_offload()
  for(const [i,request] of requests.entries()){
   signal.throwIfAborted()
   const status={stage:'render',current:i+1,count:requests.length,index:request.index}
   progress(status)
   const {images}=await pipe({
    signal,prompt:request.prompt,width:512,height:512,num_inference_steps:4,
    generator:new Generator().manual_seed(request.seed),
    progress_callback:(name,step,total)=>{
     if(!signal.aborted&&name==='denoise'&&total)progress({...status,step,total})
    }
   })
   signal.throwIfAborted()
   const photo=await images[0].toBlob()
   signal.throwIfAborted()
   if(!photo?.size||!photo.type.startsWith('image/'))throw new DiffusionError('generation')
   onImage(request,photo)
  }
 }catch(error){
  signal.throwIfAborted()
  if(error instanceof DiffusionError)throw error
  if(/quota|insufficient space/i.test(error?.message||''))throw new DiffusionError('space')
  if(/webgpu|gpu adapter|shader-f16/i.test(error?.message||''))throw new DiffusionError('gpu')
  throw new DiffusionError(stage)
 }finally{
  if(pipe)await pipe.dispose()
 }
}
