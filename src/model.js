import {designAccent} from './fit3d/designColors.js'
import {briefColor,colorName} from './colorway.js'
import {t,fmt,unit,onLocale} from './i18n.js'
import {fabricCatalog,fabricKind,matchFabric} from './fabricLibrary.js'
import {blocks,detectKind,variantBlocks,defaultMat,names,measurementSets} from './kinds.js'
export {kinds,kindName,detectKind} from './kinds.js'
export const swatches = ['#222226','#efece3','#212e44']
export const allSizes=['XXS','XS','S','M','L','XL','XXL','XXXL']
export const clamp=(n,min,max)=>Math.max(min,Math.min(n,max))
const cm=n=>+n.toFixed(6)
const waistRanges=[22.5,25.5,29,32,35,38,43,47.5,52.5], hipRanges=[28.5,31.5,35,37.5,41,44,47,50.5,53.5]
const chestRanges=[28.5,31.5,35,37.5,41,44,48.5,53.5,58]
// Men's-based US unisex body reference, in inches. Brand fit and garment ease vary.
export const sizeSource='https://www.nike.com/size-fit/gender-neutral-clothing-mens-based-alpha/'
export const usSizes=Object.fromEntries(allSizes.map((s,i)=>{
 const min=cm(chestRanges[i]*2.54),max=cm(chestRanges[i+1]*2.54)
 const waistMin=cm(waistRanges[i]*2.54),waistMax=cm(waistRanges[i+1]*2.54)
 const hipMin=cm(hipRanges[i]*2.54),hipMax=cm(hipRanges[i+1]*2.54)
 return [s,{min,max,body:cm((min+max)/2),waist:cm((waistMin+waistMax)/2),hip:cm((hipMin+hipMax)/2),waistMin,waistMax,hipMin,hipMax}]
}))
export const recommend=body=>allSizes.find(s=>body>=usSizes[s].min && (body<usSizes[s].max || (s==='XXXL'&&body<=usSizes[s].max)))
export const recommendWaist=waist=>allSizes.find(s=>waist>=usSizes[s].waistMin&&(waist<usSizes[s].waistMax||(s==='XXXL'&&waist<=usSizes[s].waistMax)))
export const recommendPants=(waist,hip)=>{
 const w=recommendWaist(waist),h=allSizes.find(s=>hip>=usSizes[s].hipMin&&(hip<usSizes[s].hipMax||(s==='XXXL'&&hip<=usSizes[s].hipMax)))
 return w&&h?allSizes[Math.max(allSizes.indexOf(w),allSizes.indexOf(h))]:undefined
}
const defaultNames=[
 ['Oversized Hoodie','宽松落肩连帽卫衣','Relaxed drop-shoulder hoodie'],
 ['Classic straight hoodie','极简直身连帽卫衣'],
 ['Boxy cropped hoodie','短款廓形连帽卫衣']
]
const namePair=(i,kind)=>blocks[kind]?.[i]?.slice(0,2)||defaultNames[i]
export const styleName=(i,kind)=>t(...namePair(i,kind))
export const stylesFor=kind=>variantBlocks(kind,variations)
let sets
export const measuresFor=d=>sets[d?.kind||d]||sets.hoodie
const samples=[
 ['A black oversized drop-shoulder hoodie in 400 GSM cotton French terry, with a double-layer hood, drawcord, kangaroo pocket and tonal left-chest embroidery.','一件黑色宽松落肩连帽卫衣，400 克纯棉毛圈布，双层帽、抽绳、袋鼠兜和左胸同色刺绣。'],
 ['An ivory straight-fit hoodie in 320 gsm combed double knit. No pocket or embroidery.','米白色连帽卫衣，直身微宽松，320 克精梳双面布，无口袋，不要刺绣。'],
 ['A boxy cropped navy hoodie in 360 gsm brushed cotton blend with drop shoulders, a kangaroo pocket and no embroidery.','藏蓝色短款连帽卫衣，宽身落肩，360 克棉混纺拉绒，前身袋鼠兜，无刺绣。']
]
const priorSample=['A relaxed black drop-shoulder hoodie in 400 gsm cotton French terry, with a kangaroo pocket and subtle tonal embroidery on the left chest.','一件炭黑色宽松落肩连帽卫衣，400 克纯棉毛圈布，袋鼠兜，左胸加一枚低调的同色刺绣。']
export const localizedBrief=str=>{const pair=[...samples,priorSample].find(a=>a.includes(str))||Object.values(blocks).flat().find(row=>row[2]===str||row[3]===str)?.slice(2,4);return pair?t(...pair):str}
export function fabricBrief(i){
 const f=fabrics[i],kind=fabricKind(i),color=colors[i%3]
 if(!f)return sample
 if(i>=4&&i<=6)return stylesFor(kind)[0].text
 const [en,garment]=names[kind]
 const name=kind==='tee'?en:en.toLowerCase(),item=kind==='pants'?'一条':'一件'
 return t((kind==='pants'?'Relaxed ':'A relaxed ')+color.toLowerCase()+' '+name+' in '+f.weight+' gsm '+f.name.toLowerCase()+'.',
  '使用'+f.weight+' 克'+f.name+'制作'+item+color+'色宽松'+garment+'。')
}
export const localizedProject=d=>({...d,kind:d.kind||'hoodie',name:namePair(d.variant,d.kind)?.includes(d.name)?styleName(d.variant,d.kind):d.name,brief:d.fabricTemplate!=null?fabricBrief(d.fabricTemplate):localizedBrief(d.brief)})
export let colors,fabrics,measures,variations,sample
function localize(){
 colors=t(['Jet black','Ivory','Navy'],['炭黑','米白','藏蓝'])
 fabrics=fabricCatalog(t)
 measures={
 length:[t('Body length','衣长'),40,110,t('High shoulder to hem','肩颈点至下摆'),2,1],
 chest:[t('Chest','胸围'),70,210,t('Underarm width × 2','腋下平量乘二'),4,2],
 hem:[t('Hem circumference','下摆围'),70,210,t('Above rib, flat × 2','接罗纹处平量乘二'),4,2],
 shoulder:[t('Shoulder width','肩宽'),33,87,t('Shoulder to shoulder','左右肩点直量'),1.5,1],
 sleeve:[t('Sleeve length','袖长'),32,90,t('Shoulder to cuff edge','落肩点至袖口'),1,1],
 cuff:[t('Cuff width','袖口宽'),5,20,t('Relaxed flat opening','罗纹口松量平量'),.5,.5],
 hood:[t('Hood height','帽高'),22,55,t('Crown to back neck','帽顶至后领中'),.5,.5],
 pocket:[t('Pocket width','袋宽'),16,65,t('Along bottom edge','口袋下缘平量'),1,.5],
 band:[t('Rib height','罗纹高'),2,14,t('Finished rib height','成品罗纹高度'),0,.3]
 }
 sets=measurementSets(measures)
 variations=[
 {title:t('Oversized drop shoulder','宽松落肩'),desc:t('400 GSM terry · Double hood','400 克毛圈布 · 双层帽'),text:t(...samples[0]),dims:{length:70,chest:124,hem:124,shoulder:58,sleeve:58,cuff:10,hood:38,pocket:35,band:6}},
 {title:t('Classic straight','极简直身'),desc:t('Combed cotton · Straight fit','精梳棉 · 轻盈直身'),text:t(...samples[1]),dims:{length:68,chest:116,hem:116,shoulder:53,sleeve:60,cuff:10,hood:36,pocket:33,band:5.5}},
 {title:t('Boxy crop','短款廓形'),desc:t('Brushed inside · Cropped fit','拉绒内里 · 宽身短款'),text:t(...samples[2]),dims:{length:62,chest:128,hem:128,shoulder:60,sleeve:57,cuff:11,hood:38,pocket:36,band:7}}
 ]
 sample=variations[0].text
}
onLocale(localize)
localize()

const grade=(key,s,kind='hoodie')=>{
 const ref=['chest','hem'].includes(key)?'body':key==='waist'||key==='hip'?key:null
 return ref?+(usSizes[s][ref]-usSizes.M[ref]).toFixed(1):(allSizes.indexOf(s)-3)*measuresFor(kind)[key][4]
}
const valid=s=>allSizes.includes(s)
const mapDims=(fn,d)=>Object.fromEntries(Object.keys(measuresFor(d)).map(k=>[k,fn(k)]))
const standard=(d,k,s)=>cm(clamp(d.base[k]+grade(k,s,d.kind),measuresFor(d)[k][1],measuresFor(d)[k][2]))
export const defaultDims=(d,s=d.size)=>mapDims(k=>standard(d,k,s),d)
export const sizeValue=(d,k,s=d.size)=>cm(standard(d,k,s)+(d.offsets?.[s]?.[k]||0))
export const changedSize=(d,s)=>Object.values(d.offsets?.[s]||{}).some(x=>Math.abs(x)>1e-6)
// A standard form follows the garment grade. A personal fitting freezes all
// three measurements together, including when switching garment categories.
export function formMeasurements(d,size=d.size){
 const custom=d.bodyCustom===true
 const ref=usSizes[custom&&valid(d.size)?d.size:valid(size)?size:'M']
 const value=(field,fallback)=>custom&&Number.isFinite(d[field])?d[field]:fallback
 return {body:value('body',ref.body),bodyWaist:value('bodyWaist',ref.waist),bodyHip:value('bodyHip',ref.hip)}
}
export function forSize(d,size){
 const s=valid(size)?size:'M'
 const sizes=d.sizes?{sizes:allSizes.filter(x=>d.sizes.includes(x)||s===x)}:{}
 return {...d,...sizes,...formMeasurements(d,s),size:s,dims:mapDims(k=>sizeValue(d,k,s),d)}
}
const scopeSizes=(d,all)=>all?allSizes:[d.size]
// Keep the reason for each bound so a reset can identify the linked
// measurement without editing it. Values and limits are in centimetres.
function sizeLimits(d,key,s){
 let [,min,max]=measuresFor(d)[key],minBy,maxBy
 const at=k=>sizeValue(d,k,s)
 const floor=(value,by)=>{if(value>min){min=value;minBy=by}}
 const ceiling=(value,by)=>{if(value<max){max=value;maxBy=by}}
 if(d.kind==='pants'){
  if(key==='waist')ceiling(at('hip')-2,'hip')
  if(key==='hip'){floor(at('waist')+2,'waist');floor(at('thigh')+12,'thigh')}
  if(key==='thigh'){floor(at('knee'),'knee');ceiling(at('hip')-12,'hip')}
  if(key==='knee'){floor(at('opening')-8,'opening');ceiling(at('thigh'),'thigh')}
  if(key==='opening')ceiling(at('knee')+8,'knee')
 }
 if(d.pocket){
  const h=at('pocket')*.57
  if(key==='pocket'){
   ceiling(at('chest')/2-2,'chest')
   ceiling(at('hem')/2-2,'hem')
   ceiling((at('length')-at('band')-12)/.57,at('length')<standard(d,'length',s)?'length':'band')
  }
  if(key==='length')floor(h+at('band')+12,at('pocket')>standard(d,'pocket',s)?'pocket':'band')
  if(key==='band')ceiling(at('length')-h-12,at('pocket')>standard(d,'pocket',s)?'pocket':'length')
  if(key==='chest'||key==='hem')floor(2*(at('pocket')+2),'pocket')
 }
 return {min,max,minBy,maxBy}
}
export function measureBounds(d,key,all=false){
 let lo=-Infinity,hi=Infinity
 for(const s of scopeSizes(d,all)){
  const current=sizeValue(d,key,s)
  const {min,max}=sizeLimits(d,key,s)
  lo=Math.max(lo,Math.min(0,min-current))
  hi=Math.min(hi,Math.max(0,max-current))
 }
 return [cm(d.dims[key]+lo),cm(d.dims[key]+hi)]
}
export function adjustSize(d,key,target,all=false){
 if(!Number.isFinite(target)||!measuresFor(d)[key])return d
 const delta=cm(clamp(target,...measureBounds(d,key,all))-d.dims[key])
 if(!delta)return d
 const offsets={...d.offsets}
 for(const s of scopeSizes(d,all)){
  const row={...offsets[s]},next=cm((row[key]||0)+delta)
  if(next)row[key]=next
  else delete row[key]
  offsets[s]=row
 }
 return forSize({...d,offsets},d.size)
}
export function resetSize(d,key,all=false,onBlocked){
 const offsets={...d.offsets}
 for(const s of scopeSizes(d,all)){
  if(!key){offsets[s]={};continue}
  if(!offsets[s]?.[key])continue
  // A later edit may have moved the original cut outside today's range.
  // Check each grade independently and commit the reset as a single change.
  const target=standard(d,key,s),{min,max,minBy,maxBy}=sizeLimits(d,key,s)
  const linked=target<min-1e-6?minBy:target>max+1e-6?maxBy:null
  const row={...offsets[s]}
  delete row[key]
  if(linked){
   // Evaluate the linked field on the requested cut, rounding toward a
   // usable value. The proposed row never touches the actual measurements.
   const proposed={...d,offsets:{...d.offsets,[s]:row}}
   const range=sizeLimits(proposed,linked,s)
   const up=sizeValue(d,linked,s)<range.min
   const limit=up?Math.ceil(range.min*10-1e-5):Math.floor(range.max*10+1e-5)
   const bound=(limit/10).toFixed(1)+' cm'
   const labels=measuresFor(d),field=labels[key][0],other=labels[linked][0]
   onBlocked?.(t(s+' · To reset '+field+', set '+other+' to '+bound+(up?' or more.':' or less.'),
    s+' 码 · 要还原'+field+'，请先将'+other+'调至'+bound+(up?' 或以上。':' 或以下。')))
   return d
  }
  offsets[s]=row
 }
 return forSize({...d,offsets},d.size)
}
// Both absolute spec values and signed increments accept decimal and fractional inches.
export function parseMeasure(text){
 const raw=String(text).trim().replace(/[−–]/g,'-').replace(/,/g,'.').replace(/\s*(?:in(?:ches)?|["”″]|cm|厘米|英寸)$/i,'').trim()
 const m=raw.match(/^([+-]?)\s*(?:(\d+)(?:\s+|-))?(\d+\.?\d*|\.\d+)(?:\s*\/\s*(\d+))?$/)
 if(!m || (m[2]&&!m[4]) || m[4]&&+m[4]===0)return null
 return {relative:Boolean(m[1]),n:(m[1]==='-'?-1:1)*(+(m[2]||0)+Number(m[3])/Number(m[4]||1))}
}

const patterns={length:'衣长|(?:body )?length',chest:'胸围|chest(?: circumference)?|bust',hem:'下摆围?|hem(?: circumference)?',shoulder:'肩宽|shoulder(?: width)?',sleeve:'袖长|sleeve(?:[ -]+length)?',cuff:'袖口宽|cuff(?: width)?',hood:'帽高|hood height',pocket:'袋宽|pocket width',band:'领罗纹高|罗纹高|腰头高|(?:waistband|rib) height',neck:'领宽|neck width',waist:'腰围|waist(?: circumference)?',hip:'臀围|hips?(?: circumference)?',rise:'前浪|前裆|(?:front )?rise',inseam:'内长|内缝长|inseam',thigh:'大腿围|thigh(?: circumference)?',knee:'膝围|knee(?: circumference)?',opening:'裤脚围|脚口围|leg opening'}
export function parseBrief(s='',inputUnit=unit(),fallback='hoodie'){
 const colorHex=briefColor(s)
 // Hex dyes may include three-digit sequences that look like a fabric weight.
 s=s.replace(/#(?:[a-f\d]{6}|[a-f\d]{3})(?![a-z\d])/gi,' ')
 const kind=detectKind(s)||fallback,measures=measuresFor(kind)
 const color=colorHex?null:/米白|白色|乳白|象牙|奶油|white|ivory|cream/i.test(s)?1:/藏蓝|蓝色|深蓝|海军蓝|blue|navy/i.test(s)?2:/黑|black/i.test(s)?0:null
 const style=/直身|classic|tapered|锥形/i.test(s)?1:/短款|短版|阔腿|crop|wide.leg/i.test(s)?2:/宽松|落肩|oversize|relaxed/i.test(s)?0:/直筒|修身|合身|regular|straight|fitted/i.test(s)?1:/drop.shoulder/i.test(s)?0:null
 const mat=matchFabric(s,kind)??(/纯棉|cotton/i.test(s)?(defaultMat[kind]??0):null)
 const weight=Number(s.match(/(?:^|[^\d.])(\d{3})\s*(?:克|gsm\b|g\b)/i)?.[1]||0)
 const sz=s.match(/(?:^|[^a-z0-9\/'’])(?:us\s*)?(XXS|XS|S|M|L|XL|XXL|XXXL|2XL|3XL)(?![a-z0-9²]|['’]s)/i)?.[1]
 const size=sz?.toUpperCase().replace('2XL','XXL').replace('3XL','XXXL')
 const dims={}
 for(const [k,pat] of Object.entries(patterns)){
  if(!measures[k])continue
  const input=k==='length'?s.replace(/sleeve[ -]+length/gi,'sleeve'):s
  const match=input.match(new RegExp('(?:'+pat+')(?:约|为|\\s|是|改到|到|改成|加到|:|：|=|of|to)*([0-9]+(?:[.][0-9]+)?)\\s*(cm|厘米|英寸|in(?:ches)?|["”″])?','i'))
  if(!match)continue
  const isInch=match[2]?/英寸|in|["”″]/i.test(match[2]):(/[a-z]/i.test(match[0])&&inputUnit==='in'&&+match[1]*2.54<=measures[k][2])
  const n=cm(+match[1]*(isInch?2.54:1))
  if(n>=measures[k][1]&&n<=measures[k][2])dims[k]=n
 }
 return {kind,color,...(colorHex?{colorHex}:{}),style,mat,size,weight:weight>=125&&weight<=600?weight:null,dims}
}
export function option(s,i,specSize,specUnit=unit(),fallback){
 const r=parseBrief(s,specUnit,fallback),kind=r.kind, main=i===(r.style??(kind==='hoodie'?r.color:0)??0), size=specSize||r.size||'M'
 const color=main?r.color??i:(i===(r.color??-1)?r.style??i:i)
 const mat=kind==='hoodie'?(main?(r.mat??color):i):(r.mat??defaultMat[kind])
 const base={...stylesFor(kind)[i].dims}
 if(r.dims.chest&&!r.dims.hem)r.dims.hem=r.dims.chest
 for(const [k,v] of Object.entries(r.dims))base[k]=cm(v-grade(k,size,kind))
 const embroidery=main?!/无刺绣|不要刺绣|不绣|不加刺绣|去掉刺绣|纯色|无标|(?:no|without|remove)[^.。]*embroider/i.test(s)&&(/刺绣|胸标|绣花|embroider/i.test(s)||color===0):color===0
 const pocket=main?(/袋鼠兜|口袋|pocket/i.test(s)||i!==1)&&!/(无|不要|去掉|不加|取消|没有)(袋鼠兜|口袋|袋鼠口袋)|(?:no|without|remove)[^.。]*pocket/i.test(s):color!==1
 return forSize({kind,variant:i,mat,color,...(main&&r.colorHex?{colorHex:r.colorHex}:{}),weight:((main||mat===r.mat)&&r.weight)||fabrics[mat].weight,base,specUnit,specSize:size,offsets:{},embroidery:kind==='hoodie'&&embroidery,pocket:kind==='hoodie'&&pocket},size)
}
export function create(s,reference='',preferred,fallback){
 const r=parseBrief(s,unit(),fallback), v=option(s,r.style??(r.kind==='hoodie'?r.color:0)??0,preferred,unit(),r.kind)
 const now=Date.now()
 return {...v,brief:s,code:'FL-'+String(now).slice(-5),id:String(now),name:styleName(v.variant,v.kind),ref:reference,
  sizes:[...allSizes],qty:50,notes:'',instructions:'',seam:1,studioMode:'3d',photo:0,ratio:'4:5',updated:now,stage:1}
}
export function migrate(item){
 const d=localizedProject(item)
 if(!d.studioMode)d.studioMode=d.kind==='hoodie'?'reference':'3d'
 if(d.offsets&&valid(d.size))return forSize(d,d.size)
 const base={...variations[d.variant??0].dims,...(d.base||d.dims),hem:d.base?.chest??d.dims.chest}
 const dims={...base,...d.dims,hem:d.dims.chest}
 const offsets=Object.fromEntries(allSizes.map(s=>[s,mapDims(k=>cm(clamp(standard({base},k,s)+dims[k]-base[k],measures[k][1],measures[k][2])-standard({base},k,s)))]))
 return forSize({...d,specUnit:'cm',specSize:'M',sizes:d.sizes||allSizes,base,offsets},d.fitSize)
}
export function sizeRows(d){
 const measures=measuresFor(d)
 return [[t('Measurement','测量部位'),t('Method','测量方法'),...d.sizes,t('Tol. ±','公差 ±')],...Object.entries(measures).filter(([k])=>k!=='pocket'||d.pocket).map(([k,[n,,,desc]])=>[n,desc,...d.sizes.map(size=>fmt(sizeValue(d,k,size))),fmt(measures[k][5])])]
}
// Cloth usage is the gross estimate before the marker is split by dye.
// Keep all unpriced additions separate, including their extra operations.
export const hasCord=d=>d.kind==='hoodie'&&d.design?.cord!==false
const opening=d=>['hoodie','sweater'].includes(d.kind)?d.design?.closure:undefined
export const zipLabel=d=>opening(d)==='zip'?t('Full zip','全拉链'):opening(d)==='halfZip'?t('Half zip','半拉链'):''
export function contrastLabel(d){
 const panel=d.design?.panel,pants=d.kind==='pants'
 if(panel==='stripe')return pants?t('4 cm outseam tape','4 cm 外侧缝饰条'):t('6 cm chest stripe','6 cm 胸前横条')
 if(panel==='contrast')return pants?t('Contrast waistband','撞色腰头'):t('Contrast sleeves','撞色衣袖')
 if(panel==='raglan'&&!pants)return t('Raglan color block','插肩撞色')
 return ''
}
export const detailReview=d=>!!(zipLabel(d)||contrastLabel(d))
export const requiresQuote=d=>hasCord(d)||detailReview(d)
export function quoteNote(d){
 const labels=[hasCord(d)&&t('drawcord kit','帽绳套件'),zipLabel(d)&&t('zipper','拉链'),contrastLabel(d)&&t('color split','拼色工艺')].filter(Boolean)
 if(!labels.length)return ''
 return t(' Request a separate quote for '+labels.join(', ')+'.',labels.join('、')+'另询价。')
}
function contrastStep(d){
 const label=contrastLabel(d)
 if(!label)return []
 const check=t('Approve swatch ','核对实物色样 ')+designAccent(d)
 const instruction=d.design.panel==='stripe'?(d.kind==='pants'
  ?t('Center tape on each outer leg seam below the waistband.','腰头以下，饰条居中对齐两侧外缝。')
  :t('Match front and back bands. Place centers at ⅓ length from high shoulder.','前后幅横条对齐，中心距肩颈高点为衣长的三分之一。')):
  d.kind==='pants'?t('Cut waistband in the approved contrast shade.','腰头按确认的撞色色样裁剪。'):
  d.design.panel==='raglan'?t('Use contrast sleeves and cuffs. Mark diagonal splits from neck to armholes.','衣袖及袖口用撞色布，从领口至袖窿标明斜向分割。'):
  t('Use contrast fabric for both sleeves and any cuffs.','左右袖及袖口均用撞色布。')
 return [[label,instruction,check]]
}
export function bomRows(d){
 const f=fabrics[d.mat],m=d.dims
 const pants=d.kind==='pants', tee=d.kind==='tee', trim=tee?0:m.band
 const area=pants?m.hip*(m.rise+m.band)+m.inseam*(m.thigh+2*m.knee+m.opening)/2:
  (m.length-trim)*(m.chest+m.hem)/2+(m.sleeve-trim)*(m.chest*.38+m.cuff*2)+(m.hood||0)*32*4+(d.pocket?m.pocket*22:0)
 const kg=+(area*1.18*d.weight/1e7).toFixed(3)
 const rib=(tee?0:(m.hem*.86+m.cuff*4)*m.band)+(m.neck||0)*2.55*(tee?m.band:2)
 const accentCuffs=!pants&&!tee&&['contrast','raglan'].includes(d.design?.panel)
 const items=[
 [contrastLabel(d)?t('Gross fabric','布料合计'):t('Main fabric','主布'),colorName(d)+' '+f.name+' '+d.weight+'g/m²',kg,'kg',f.price],
 pants?[t('Elastic','松紧带'),t('Waist, relaxed length','自然腰围参考长度'),+(m.waist/100).toFixed(3),'m',4.6]:
 [t('Rib knit','罗纹'),colorName(d)+t(' stretch rib',' 弹力罗纹')+(accentCuffs?t(' · Cuffs ',' · 袖口 ')+designAccent(d):''),+(rib*.000105).toFixed(3),'kg',62],
 ...(contrastLabel(d)?[[t('Color split','拼色工艺'),contrastLabel(d)+' · '+designAccent(d)+t(' · Confirm marker split',' · 复核分色排料'),1,t('set','套'),null]]:[]),
 ...(zipLabel(d)?[[zipLabel(d),opening(d)==='zip'?t('Separating zipper. Confirm front opening length.','开尾拉链，长度按前中开口复核。'):t('Closed end. Stop at 40% of body length from high shoulder.','闭尾拉链，下止距肩颈高点为衣长的 40%。'),1,t('pc','条'),null]]:[]),
 ...(hasCord(d)?[[t('Drawcord kit','帽绳套件'),t('6 mm cotton cord, two 15 mm tips, two 7 mm ID gunmetal eyelets','6 mm 纯棉绳，15 mm 绳头 ×2，内径 7 mm 枪色鸡眼 ×2'),1,t('set','套'),null]]:[]),
 [t('Thread','缝纫线'),t('Matching 40s/2','同色 40s/2'),1,t('set','套'),1.2],
 ...(d.embroidery?[[t('Embroidery','胸前绣花'),t('Tonal mark, artwork pending','同色小标 · 图稿待确认'),1,t('pc','处'),3.5]]:[]),
 [t('Labels','标识'),d.kind==='pants'?t('Main and care labels','主标、洗标'):t('Neck and care labels','领标、洗标'),1,t('set','套'),1.4],
 [t('Packaging','包装'),t('Bag and size sticker','防尘袋、尺码贴'),1,t('set','套'),1.5],
 [t('Labor','车缝整烫'),t('Sewing and pressing estimate','按基础工序估算'),1,t('pc','件'),d.qty>=100?22:26]]
 return [[t('Item','物料'),t('Specification','规格'),t('Usage','用量'),t('Rate ¥','单价 ¥'),t('Total ¥','金额 ¥')],...items.map(([label,spec,n,u,price])=>[label,spec,n+' '+u,price==null?t('Get quote','另询价'):price.toFixed(2),price==null?'':(n*price).toFixed(2)])]
}
export const cost=d=>+bomRows(d).slice(1).reduce((sum,r)=>sum+Number(r[4]),0).toFixed(2)
const topOperations=d=>[
 t(['Operation','Instructions','Quality check'],['工序','工艺要求','检查重点']),
 t(['Preparation','Inspect and relax fabric before cutting. Test wash shrinkage.','Shade and shrinkage'],['预处理','验布并测试洗后缩率，静置后排料','确认色差与缩水率']),
 ...contrastStep(d),
 ...(d.embroidery?[t(['Embroidery','Apply approved tonal artwork on left chest.','Test for puckering'],['绣花','左胸同色绣花，按确认图稿定位','先试绣，检查起皱'])]:[]),
 ...(d.pocket&&opening(d)==='zip'?[t(['Split pocket','Divide pocket at center front and finish both openings.','Match both sides at zip'],['分体袋','袋鼠兜前中分开，两侧袋口分别收边。','拉链两侧袋口对称'])]:d.pocket?[t(['Pocket','Finish openings. Center and topstitch pocket.','Even openings'],['贴袋','先收袋口，再居中压线固定袋鼠兜','两侧袋口等长'])]:[]),
 t(['Shoulder & sleeve','Four-thread overlock with '+fmt(d.seam)+' '+unit()+' seam allowance.','Align sleeve cap'],['拼肩上袖','四线包缝，主体缝份 '+fmt(d.seam)+' '+unit(),'对齐肩点和袖山']),
 t(['Side seams','Overlock from sleeve to hem on both sides.','Match underarm seams'],['合侧缝','袖底至下摆连续包缝，左右对称','检查腋下十字缝']),
 ...(zipLabel(d)?[d.kind==='hoodie'?t(['Hood','Join hood layers. Match center back and finish at the front opening.','Verify hood ends'],['装帽','帽片双层车合，后中对齐，帽口止于前中开口。','检查两侧帽口']):t(['Neckband','Apply rib with open ends at center front.','Check neck stretch'],['领口','绱罗纹领口，前中留拉链开口。','检查领口回弹'])]:d.kind==='tee'||d.kind==='sweater'?[t(['Neckband','Join rib ends, quarter-mark and attach at neck.','Check neck stretch'],['领口','拼合罗纹，四等分对位后绱领。','检查领口回弹'])]:[t(['Hood','Join both layers. Match center back to neckline.','Check front overlap'],['装帽','双层帽合缝，后中点对准后领中','前中搭位待确认'])]),
 ...(hasCord(d)?[t(['Drawcord','Reinforce eyelets. Thread cord and crimp both tips.','Fit to channel + 42 cm exposed'],['帽绳','加固鸡眼位，穿绳，压紧两端绳头','绳长按帽口通道加外露共 42 cm'])]:[]),
 d.kind==='tee'?t(['Hems','Turn and coverstitch both sleeves and the lower edge.','Even hem depth'],['下摆袖口','袖口与下摆折边绷缝。','核对折边宽度']):t(['Ribbing','Quarter-mark cuffs and hem, stretch evenly to sew.','Stretch and recovery'],['绱罗纹','袖口与下摆四等分，均匀拉伸车缝','确认弹性和回缩']),
 ...(zipLabel(d)?[[zipLabel(d),opening(d)==='zip'?t('Install separating zip from neckline through the hem.','领口至下摆前中绱开尾拉链。'):t('Reinforce the lower stop at 40% of body length from high shoulder.','下止距肩颈高点为衣长的 40%，止口处加固。'),t('Check alignment and travel','检查对位及拉合')]]:[]),
 t(['Finishing','Press, verify measurements and bag by size.','Trim threads, check labels'],['整烫包装','复测成衣尺寸，按尺码折叠装袋','清理线头，核对标识'])]

export function operations(d){
 const ops=topOperations(d)
 if(d.kind!=='pants')return ops
 return [ops[0],ops[1],...contrastStep(d),
  t(['Legs','Match inseams and side seams. Allow '+fmt(d.seam)+' '+unit()+'.','Compare left and right'],['裤腿','对齐内外侧缝并车合，缝份 '+fmt(d.seam)+' '+unit(),'核对左右对称']),
  t(['Rise','Join front and back rises. Reinforce the crotch.','Check rise length'],['合裆','前后裆弧对齐车合，裆底加固。','复核前后浪']),
  t(['Waistband','Fold casing and insert elastic. Test the relaxed waist.','Stretch over hips'],['腰头','翻折腰头后穿入松紧带，调整至自然腰围。','确认拉伸可过臀']),
  t(['Hem','Finish both leg openings and press.','Match inseams'],['脚口','两条裤腿脚口折边车缝并整烫。','检查内缝等长']),
  ops.at(-1)]
}

export function gradeWarnings(d,sizes=d.sizes){
 const measures=measuresFor(d)
 const list=[]
 if(d.pocket){
  for(const s of sizes){
   const m=k=>sizeValue(d,k,s)
   if(m('pocket')>Math.min(m('chest'),m('hem'))/2-2+.00001 || m('pocket')*.57+12>m('length')-m('band')+.00001)
    list.push({key:'pocket',a:s,message:t('Check the pocket fit on size '+s+'.',s+' 码口袋可能过大，请复核。')})
  }
 }
 for(const key of Object.keys(measures)){
  if(key==='pocket'&&!d.pocket)continue
  for(let i=1;i<sizes.length;i++){
   const a=sizes[i-1],b=sizes[i]
   if(sizeValue(d,key,a)>sizeValue(d,key,b)+.00001){
    list.push({key,a,b,message:t(measures[key][0]+' is larger in '+a+' than in '+b+'.',a+' 码的'+measures[key][0]+'大于 '+b+' 码。')})
   }
  }
 }
 return list
}
