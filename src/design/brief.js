import {decode} from './decoder.js'
import {intent,details} from './cutIntent.js'
import {t} from '../i18n.js'
import {blocks} from '../kinds.js'
import {allSizes,clamp,fabrics,forSize,kindName,measuresFor,parseBrief,sizeValue,styleName} from '../model.js'

// Low-discrepancy sampling keeps prefixes diverse. Changing the number of
// requested images, display size, dye or fabric never shifts a prior sample.
const primes=[2,3,5,7,11,13,17,19,23]
function fraction(n,p){
 let v=0,w=1
 for(;n>0;n=Math.floor(n/p))v+=(n%p)*(w/=p)
 return v
}
function shift(seed,j){
 let a=seed+Math.imul(j+1,0x9e3779b9)
 a=Math.imul(a^(a>>>16),0x7feb352d)
 a=Math.imul(a^(a>>>15),0x846ca68b)
 return ((a^(a>>>16))>>>0)/4294967296
}
function controls(intent,seed,index){
 return intent.map((v,j)=>{
  const z=((fraction(index,primes[j])+shift(seed,j))%1)*2-1
  if(v!=null)return clamp(v+z*(index?0.27:.12),-1,1)
  // Stay near the centre for a generic brief's first proposal.
  return z*(index?(j===1?0.85:1):.36)
 })
}
function specification(d,dims){
 const fields=measuresFor(d)
 const base={}
 for(const [key,n] of Object.entries(dims)){
  if(!fields[key])continue
  const [,min,max]=fields[key],center=(min+max)/2
  const grade=sizeValue({kind:d.kind,base:{[key]:center}},key,d.specSize)-center
  base[key]=+(n-grade).toFixed(6)
 }
 return base
}
// Constrain generated dimensions, never an explicit numeric specification.
// Impossible combinations are left to the existing grade warnings.
function constrain(d,spec){
 const b=d.base,auto=k=>!Object.hasOwn(spec,k)
 if(d.kind==='pants'){
  for(const s of allSizes){
   const m=k=>sizeValue(d,k,s)
   if(auto('waist'))b.waist-=Math.max(0,m('waist')-m('hip')+2)
   if(auto('thigh'))b.thigh-=Math.max(0,m('thigh')-m('hip')+12)
   if(auto('knee'))b.knee-=Math.max(0,m('knee')-m('thigh'))
   if(auto('opening'))b.opening-=Math.max(0,m('opening')-m('knee')-8)
  }
 }else{
  if(!auto('chest')&&auto('hem'))b.hem=b.chest
  if(d.pocket&&auto('pocket')){
   for(const s of allSizes){
    const m=k=>sizeValue(d,k,s)
    const limit=Math.min(Math.min(m('chest'),m('hem'))/2-2,(m('length')-m('band')-12)/.57)
    b.pocket-=Math.max(0,m('pocket')-limit)
   }
  }
 }
 for(const [k,[,lo,hi]] of Object.entries(measuresFor(d))){
  if(auto(k))b[k]=clamp(Math.floor((b[k]+1e-6)*10)/10,lo,hi)
 }
}

function fitIntent(d){
 // Combine known translations only for the stock briefs, so switching
 // locale does not alter their underlying fit controls or future proposals.
 const pair=blocks[d.kind]?.find(row=>row[2]===d.brief||row[3]===d.brief)
 const words=pair?pair[2]+' '+pair[3]:(d.brief||'')
 return intent(words,d.kind==='pants')
}

// Only bounded design coordinates, not the natural language description,
// need to leave the browser for the garment image service.
export function fitVector(d,seed,index){
 return controls(fitIntent(d),seed,index)
}

export function generateCuts(d,seed,count=4){
 const code=Math.trunc(Number(seed))>>>0
 const batch=code===0?1:1+(code-1)%2147483647
 const parsed=parseBrief(d.brief,d.specUnit,d.kind)
 const lower=d.kind==='pants',z=fitIntent(d),opts=details(d,parsed),spec=specification(d,parsed.dims)
 const name=d.name===styleName(d.variant,d.kind)?kindName(d.kind):d.name
 const textile=opts.autoMat==null?{}:{mat:opts.autoMat,weight:parsed.weight??fabrics[opts.autoMat].weight}
 const panels=lower?['plain','stripe','contrast']:['plain','raglan','stripe','contrast']
 const offset=Math.floor(shift(batch,9)*(panels.length-1))
 return Array.from({length:clamp(Math.trunc(count)||0,0,64)},(_,index)=>{
  const x=controls(z,batch,index)
  const base={...decode(d.kind,x),...spec}
  const closure=opts.closure||(index%3===0?'pullover':(index+batch)%2?'zip':'halfZip')
  const panel=opts.panel||(!index?'plain':panels[1+(index-1+offset)%(panels.length-1)])
  const design={seed:batch,index,closure,panel,cord:opts.cord,...(opts.color?{accent:opts.color}:{})}
  const draft={...d,...opts.mainDye,...textile,name,base,design,pocket:opts.pocket,embroidery:opts.embroidery,offsets:{},photoCrop:undefined,studioMode:'3d'}
  constrain(draft,spec)
  return forSize(draft,d.size)
 })
}

function shape(d){
 const m=d.base
 if(d.kind==='pants')return m.opening>m.knee+1?['Flared','微喇']:m.opening>49?['Wide leg','阔腿']:m.opening<36?['Tapered','锥形']:['Straight leg','直筒']
 if(m.length<63)return ['Cropped','短款']
 if(m.length>74)return ['Longline','长款']
 if(m.shoulder>55)return ['Drop shoulder','落肩']
 if(m.chest>=(d.kind==='hoodie'?122:116))return ['Relaxed','宽松']
 if(m.chest<(d.kind==='hoodie'?111:107))return ['Fitted','修身']
 return ['Regular','常规']
}
export function designTitle(d){
 const {closure,panel}=d.design||{}
 const detail=panel==='stripe'?(d.kind==='pants'?['Side tape','侧边条']:['Chest stripe','胸前横条']):
  panel==='contrast'?(d.kind==='pants'?['Contrast waist','拼色腰头']:['Contrast sleeves','撞色袖']):
  panel==='raglan'?['Raglan','插肩袖']:
  closure==='zip'?['Full zip','全拉链']:closure==='halfZip'?['Half zip','半拉链']:
  d.kind==='pants'?(d.base.rise>32?['High rise','高腰']:d.base.rise<28?['Low rise','低腰']:['Mid rise','中腰']):
  d.kind==='hoodie'?['Pullover','套头']:['Crew neck','圆领']
 return [t(...shape(d)),t(...detail)].join(' · ')
}

export function designBrief(d){
 const {closure,panel,cord,accent}=d.design||{}
 const m=d.dims,lower=d.kind==='pants',hood=d.kind==='hoodie'
 const main={hoodie:'hooded sweatshirt',tee:'short-sleeve T-shirt',sweater:'knit sweater',pants:'trousers with an elastic waistband'}[d.kind]
 const dims=lower?'relaxed waist '+m.waist+' cm, hip '+m.hip+' cm, rise '+m.rise+' cm, inseam '+m.inseam+' cm, leg opening '+m.opening+' cm':
  'body length '+m.length+' cm, chest circumference '+m.chest+' cm, shoulders '+m.shoulder+' cm, sleeve '+m.sleeve+' cm'
 const artwork=/print|graphic|heart|爱心|花朵|字母|motif|logo|illustration|typography|patterned|印花|图案|字样|字母|贴布|绣花/i.test(d.brief)
 const placement=panel==='stripe'?(lower?'4 cm tape down both outer leg seams':'one horizontal 6 cm stripe across torso front and back at one third of garment length'):
  panel==='contrast'?(lower?'contrasting waistband':'contrasting sleeves'):panel==='raglan'?'contrasting raglan sleeves to the neckline':artwork?'':'solid body'
 return [
  shape(d)[0]+' '+main,dims,
  (hood||d.kind==='sweater')&&(closure==='zip'?'closed full front zipper':closure==='halfZip'?'closed half zipper ending at 40% body length':'no zipper'),
  placement+(panel&&panel!=='plain'&&accent?' in '+accent:''),
  hood&&(cord===false?'no drawcords':'matching hood drawcords'),
  hood&&(d.pocket?(closure==='zip'?'split kangaroo pocket':'kangaroo pocket'):'no front pocket'),
  artwork?'':d.embroidery?'small tonal left chest embroidery':'no branding'
 ].filter(Boolean).join('. ')+'.'
}
