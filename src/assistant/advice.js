import {colorName} from '../colorway.js'
import {fmt,signed,t,unit} from '../i18n.js'
import {
 allSizes,bomRows,contrastLabel,quoteNote,colors,cost,detectKind,fabrics,forSize,gradeWarnings,
 formMeasurements,measureBounds,measuresFor,recommend,recommendPants,sizeValue
} from '../model.js'
import {fieldIn} from './measure.js'

const display=n=>fmt(n)+' '+unit()
const delta=n=>signed(n)+' '+unit()
const money=n=>'¥'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const answer=(reply,suggestions=[],lastKey)=>({type:'answer',reply,suggestions,...(lastKey?{lastKey}:{})})
const examples=()=>t(['Design a navy hoodie, size M','Design an ivory T-shirt, size S'],['设计一件 M 码藏蓝色连帽卫衣','设计一件 S 码米白色 T 恤'])
const fit=()=>t('Open Fitting','打开试穿')
const pack=()=>t('Open Production','打开生产资料')
const estimate=()=>t('What does it cost?','成本是多少？')
const ease=()=>t('How much ease is there?','松量是多少？')
const sizesIn=s=>[...new Set(Array.from(s.matchAll(/(?:^|[^a-z0-9/'’])(xxxl|xxl|xl|l|m|s|xxs|xs|[23]xl)(?![a-z0-9²])/gi),
 m=>m[1].toUpperCase().replace('2XL','XXL').replace('3XL','XXXL')).filter(v=>allSizes.includes(v)))]
function compare(size){
 const i=allSizes.indexOf(size),a=allSizes[Math.min(i,6)],b=allSizes[Math.min(i+1,7)]
 return t('Compare '+a+' and '+b,'对比 '+a+' 和 '+b+' 码')
}

// Questions may contain numbers. Conversely a polite edit may end in a
// question mark. Route requested changes to the editor, never to a readout.
function isQuestion(s,comparing){
 if(/^how (?:do|can|would|should|to)|怎么|如何|怎样|哪里|在哪/i.test(s))return true
 if(/(?:^|[,.!?，。？！]\s*)(?:please\s+)?(?:(?:can|could|will|would) you\s+)?(?:please\s+)?(?:make|design|create|set|switch|change|adjust|add|increase|decrease|remove|shorten|lengthen|widen|narrow|reduce|open|export|download|try on|take in|turn|undo|redo)\b|(?:请|帮我|给我|麻烦).{0,15}(?:改|加宽|放|缩|收|设为|换|导出|删|打开|设计|做一)|(?:改成|改到|换成|调到|调成|加到|缩短|放宽|加长|减小|增大|设为|改为|去掉|收窄|减少|增加|调短|调长|放大|缩小|加宽|加大)/i.test(s))return false
 return comparing||/[?？]|多少|几码|多大|多重|多长|多宽|多高|几件|哪个|哪些|什么|为何|能否|是否|适合|推荐|建议|介绍|解释|看一下|告诉我|[吗呢么]$|^(?:你好|成本|松量|可选颜色|尺码表|帮助)$|\b(?:what|where|which|why|when|how|is|are|do|does|should|can|could|tell me|difference|would|explain|show me|recommend|suggest|estimate)\b|^(?:cost|measurements|size guide|fabric advice|help(?: me)?|hello|hi)$/i.test(s)
}

function fabricAnswer(s,d){
 const kind=detectKind(s)||d?.kind
 if(/available|what (?:other )?(?:fabrics|materials)|options|有哪些|几种|可选/.test(s)||!d&&!kind){
  return answer(fabrics.map(f=>f.name).join(t(', ','、')),d?[t('Which fabric would you recommend?','推荐什么面料？')]:examples())
 }
 if(/recommend|suggest|should|best|which|lighter|warmer|summer|winter|suitable|建议|推荐|适合|哪|轻薄|厚实|保暖|夏|冬/.test(s)||!d){
  const light=/summer|cool|light|breath|夏|轻薄|透气|凉快/.test(s),warm=/warm|winter|fleece|保暖|冬|厚实/.test(s)
  const index=kind==='pants'?6:kind==='sweater'?5:kind==='tee'?4:light?1:warm?2:0
  const f=fabrics[index],spec=f.name+' · '+f.weight+' g/m²'
  return answer(t('I’d try '+spec+'. '+f.desc,'建议试试'+spec+'。'+f.desc),d?[t('Open Fabric','打开面料'),estimate()]:examples())
 }
 const f=fabrics[d.mat]
 return answer(colorName(d)+' · '+f.name+' · '+d.weight+' g/m²\n'+f.composition+' · '+f.feel,[t('Which fabric would you recommend?','推荐什么面料？'),estimate()])
}

function costAnswer(s,d,size){
 const quantity=s.replace(/(\d)[,，](?=\d{3}(?:\D|$))/g,'$1')
 const m=quantity.match(/(?:^|[^\d.])([+-]?\d+(?:\.\d+)?)\s*(?:件|条|套|pcs?\b|pieces?\b|units?\b|hoodies?\b|sweaters?\b|t-?shirts?\b|pairs?\b|pants\b|tees?\b)/i)||quantity.match(/\bfor\s+([+-]?\d+(?:\.\d+)?)\s*[?？.]*$/)
 const qty=m?Number(m[1]):d.qty
 if(!Number.isInteger(qty)||qty<1||qty>9999)return answer(t('Choose a quantity between 1 and 9,999.','数量请填 1 至 9,999。'))
 const design={...forSize(d,size),qty},price=cost(design),amount=bomRows(design)[1][2]
 const fabric=contrastLabel(d)?t('gross fabric across both colors','主布及拼色布合计'):t('main fabric','主布')
 if(/how much (?:fabric|material)|usage|yardage|yards?|met(?:er|re)s?|用量|用布|布料用多少|多少布|多少[码米]布/.test(s)&&!/cost|price|成本|价格/.test(s)){
  const total=(parseFloat(amount)*qty).toFixed(3)+' kg'
  return answer(t('US '+size+' uses about '+amount+' of '+fabric+' per piece, or '+total+' for '+qty+'. Check fabric width and marker layout to estimate length.','US '+size+' 码每件'+fabric+'约 '+amount+'，'+qty+' 件共约 '+total+'。换算米数还要确认门幅和排料。'),[estimate(),pack()])
 }
 return answer(t(
  'US '+size+' · '+money(price)+' per piece, '+money(price*qty)+' for '+qty+'. Each piece uses about '+amount+' of '+fabric+'. These are CNY estimates for one size.',
  '按 US '+size+' 码估算，每件 '+money(price)+'，'+qty+' 件合计 '+money(price*qty)+'。每件'+fabric+'约 '+amount+'，价格按人民币估算。'
 )+quoteNote(d),[pack(),t('How do I export?','怎么导出？')])
}

// An explicit body measurement is used only for this question. It should
// never change either the form or the pattern merely by asking for a size.
function personalSize(s,d){
 function read(field){
  const value='(\\d{1,3}(?:\\.\\d+)?)(?![\\d.])\\s*(cm|厘米|inches|inch|in|英寸|["″])?'
  const m=s.match(new RegExp(field+'(?:\\s*(?:of|is|为|是|约|[:=：]))?\\s*'+value))||
   s.match(new RegExp(value+'\\s*(?:body )?'+field))
  if(!m)return
  const u=m[2]||(/[\u3400-\u9fff]/.test(s)?'cm':unit())
  return Number(m[1])*(/in|英寸|["″]/.test(u)?2.54:1)
 }
 const chest=read('(?:chest|bust|胸围)'),waist=read('(?:waist|腰围)'),hip=read('(?:hips?|臀围)')
 const kind=detectKind(s)||d?.kind,pants=kind?kind==='pants':waist!==undefined||hip!==undefined
 if([chest,waist,hip].every(v=>v===undefined)&&d&&!/\d|my (?:weight|height)|身高|体重/.test(s))return null
 if(pants&&(waist===undefined||hip===undefined)){
  return answer(t('What are your natural waist and full hip measurements? Include cm or in. I use the larger of the two US reference sizes.','请告诉我净腰围与臀部最宽处的净臀围，注明厘米或英寸。两个部位对应不同美码时，我会建议先试较大的码。'))
 }
 if(!pants&&chest===undefined){
  return answer(t('For a top, tell me your body chest measurement in cm or inches. For pants, include both body waist and hip.','选上装请告诉我净胸围，选裤子请提供净腰围和净臀围，并注明厘米或英寸。'))
 }
 const size=pants?recommendPants(waist,hip):recommend(chest)
 if(!size)return answer(t('These measurements fall outside the XXS–XXXL reference chart. Check the units and compare a garment that fits.','这些数据超出 XXS–XXXL 参考尺码表。请核对单位，并对照合身样衣复核。'))
 const who=pants?t('Waist ','净腰围 ')+display(waist)+t(', hip ','，净臀围 ')+display(hip):t('Body chest ','净胸围 ')+display(chest)
 return answer(who+t('. Try US '+size+' as a starting point.','。建议先试 US '+size+' 码。'),d?[compare(size),fit()]:examples())
}

function fitAnswer(s,d,size){
 const pants=d.kind==='pants'
 const keys=pants?['waist','hip']:['chest']
 const form=formMeasurements(d,size)
 const body=pants?[form.bodyWaist,form.bodyHip]:[form.body]
 const recommended=pants?recommendPants(...body):recommend(form.body)
 const rows=keys.map((key,i)=>{
  const value=sizeValue(d,key,size)
  return measuresFor(d)[key][0]+t(' · garment ',' · 成衣 ')+display(value)+t(', form ','，人台 ')+display(body[i])+t(', ease ','，松量 ')+delta(value-body[i])
 })
 let note=''
 if(/which size|what size|size (?:would|should|do)|recommend|suggest|reference|适合|穿多大|推荐|几码|什么码|哪个码|尺码怎么选|选.*码|参考/.test(s)){
  note=recommended?t('The form’s US reference size is '+recommended+'.','按当前人台，建议先试 US '+recommended+' 码。'):t('The form falls outside the US chart.','当前人台超出美版尺码表范围。')
 }else if(sizeValue(d,keys.at(-1),size)<=body.at(-1)){
  note=d.bodyCustom?t('There is no extra room here. Check a larger size on the same form.','该部位没有正松量，建议保持人台不变，试穿大一码。'):
   t('There is no extra room here. Increase the garment measurement for more ease.','该部位没有正松量。可以增加成衣围度来放松。')
 }
 return answer(['US '+size,...rows,note].filter(Boolean).join('\n'),[compare(size),fit()],keys.at(-1))
}

function measurements(s,d,sizes,comparing,memory){
 const fields=measuresFor(d),size=sizes[0]||d.size
 const named=[...new Set(s.split(/,|，|、|和|及|与|还有|\band\b|&/).map(part=>fieldIn(part,d)).filter(Boolean))]
 const focus=named[0]
 const follow=/^(?:what about|and |how about|那|还有)|呢/.test(s)&&Object.hasOwn(fields,memory.lastKey)
 const key=focus||(follow?memory.lastKey:null)
 if(key==='pocket'&&!d.pocket)return answer(t('This style has no pocket. Enable Kangaroo pocket in Pattern → Construction first.','这款未启用口袋。先到「纸样制版 → 工艺」打开袋鼠兜。'))
 if(!key&&!comparing&&!sizes.length&&!/measurements?|dimensions?|size|sizing|尺寸|尺码|多大|多长|规格|围度/.test(s))return null
 const all=/all (?:the )?(?:dimensions|measurements)|全部尺寸|所有尺寸/.test(s)
 const keys=(all?Object.keys(fields):named.length?named:key?[key]:d.kind==='pants'?['waist','hip','inseam']:['chest','length','sleeve']).filter(k=>k!=='pocket'||d.pocket)
 const lastKey=keys.length===1?keys[0]:undefined
 if(comparing){
  let [a,b]=sizes
  if(!b&&a&&a!==d.size){b=a;a=d.size}
  if(!b)return answer(t('Which two sizes should I compare?','想对比哪两个尺码？'),[compare(size)])
  const rows=keys.map(k=>{
   const first=sizeValue(d,k,a),second=sizeValue(d,k,b)
   return fields[k][0]+' · '+fmt(first)+' → '+fmt(second)+' '+unit()+' ('+delta(second-first)+')'
  })
  return answer(['US '+a+' → '+b,...rows].join('\n'),[fit(),ease()],lastKey)
 }
 const values=keys.map(k=>fields[k][0]+' '+display(sizeValue(d,k,size)))
 if(lastKey){
  const [name,,,method,,tolerance]=fields[key]
  if(/range|limit|maximum|minimum|how far|上限|下限|范围|最多|最少/.test(s)){
   const range=measureBounds(forSize(d,size),key,/all sizes|全部|所有/.test(s))
   return answer('US '+size+' · '+name+' · '+range.map(fmt).join('–')+' '+unit(),[fit()],key)
  }
  values.push(method+t(' · tolerance ±',' · 公差 ±')+display(tolerance))
 }
 return answer('US '+size+' · '+t('Garment','成衣')+'\n'+values.join('\n'),[compare(size),ease()],lastKey)
}

export function advice(text,d,memory={}){
 const s=String(text??'').slice(0,2000).trim().toLowerCase()
 if(!s)return null
 const sizes=sizesIn(s)
 const comparing=/\bcompare\b|\bvs\.?\b|对比|比较/.test(s)||sizes.length>=2&&/difference|bigger|smaller|which|不同|区别|多大|相差|差多少|比|哪个|[?？]/.test(s)
 if(!isQuestion(s,comparing))return null
 if(/what can i (?:make|design|create)|what (?:kinds?|types?) of (?:garments?|clothes)|做什么样|可.*做什么|支持.*品类|哪些款式/.test(s)){
  return answer(t('Start with a T-shirt, hoodie, sweater or pants. Each has three base styles and US XXS–XXXL sizing.','可以做 T 恤、连帽卫衣、毛衣和裤子。每种都有三款基础版型，可选美版 XXS 到 XXXL。'),examples())
 }
 if(/^(?:help(?: me)?|hi|hello|你好|帮助)[!！?？.。]*$|what can you do|where (?:do i|to) start|how (?:do i|to) (?:start|begin)|怎么开始|能做什么|能帮我做什么/.test(s)){
  return d?answer(t('Ask about this garment’s fit or cost, or tell me which measurements to adjust.','可以问我这款的松量和成本，也可以直接告诉我想调哪个部位、调多少。'),[compare(d.size),ease(),estimate()]):
   answer(t('Tell me a garment, color and US size to start. I can help with T-shirts, hoodies, pants and sweaters.','告诉我品类、颜色和美版尺码。可以做 T 恤、连帽卫衣、裤子和毛衣。'),examples())
 }
 if(/cloud sync|back ?up|another device|save (?:my |a |the )?(?:design|project)|同步|备份|换设备|保存项目/.test(s)){
  return answer(t('On the public website, open Projects → Set up cloud sync. Save your private code securely. For a separate backup, download the .formline file from Projects.','在网页版打开「我的项目 → 设置云同步」，妥善保管私密同步码。也可到「我的项目」下载 .formline 文件单独备份。'))
 }
 if(/ready for production|ready to cut|production.ready|直接生产|直接投产|下机|能投产|直接裁剪/.test(s)){
  return answer(t('Have a patternmaker check seam lengths, notches, grading and fabric shrinkage. Sew and fit a physical sample before cutting a production run.','请先让版师核对缝合边长、对位记号、放码与面料缩率，制作并试穿实物样衣后再安排批量裁剪。'),d?[pack(),t('How do I export?','怎么导出？')]:examples())
 }
 if(/export|dxf|tech pack|pdf|factory|zip|send .*production|cut (?:this|the)|导出|工厂|生产资料|工艺单|资料包|投产/.test(s)){
  return answer(t('In Production, select the sizes and choose Export pack → Download ZIP. The options include the PDF tech pack, size and materials CSVs, DXF patterns in mm and a JPG. Have the patternmaker check a sample before cutting.','在「生产资料」勾选尺码，点「导出资料包 → 下载 ZIP」。可选 PDF 工艺单、尺寸与物料 CSV、毫米制 DXF 纸样和 JPG 样图。裁剪前请让版师复核并打样。'),d?[pack(),estimate()]:examples())
 }
 if(/(?:how (?:do|can|to)|怎么|如何|怎样).*(?:model|dress form|mannequin|body (?:measurements?|chest|waist|hip)|人台|净围度)/.test(s)&&!/pan\b|zoom|rotate|旋转|缩放|平移/.test(s)){
  return answer(t('The form follows the US garment size. For a fixed form, enter your chest for a top or your waist and hip for pants in Pattern → Body. Say “Reset mannequin” to match sizes again.','人台默认跟随美版样衣尺码。在「纸样制版 → 人台」填写上装净胸围或裤装净腰围、净臀围，就能固定人台。输入「重置人台」可恢复自动匹配。'),d?[fit(),ease()]:examples())
 }
 if(/(?:how (?:do|can|to)|怎么|如何|怎样).*(?:switch|choose|change|改|切换|换|选).{0,20}(?:size\b|尺码|样衣码)/.test(s)&&!/all sizes|全部尺码|全码|所有尺码/.test(s)){
  return answer(t('In Fitting, choose a US size. The form follows the garment size unless you entered custom body measurements.','在「试穿」中选择美版尺码。人台自动匹配样衣尺码，手动填写的人体尺寸会保持固定。'),d?[fit(),compare(d.size)]:examples())
 }
 if(/how (?:do|can|to).*(?:adjust|resize|change|edit|shorten|lengthen|add|increase|decrease|reduce|widen)|(?:怎么|如何|怎样).*(?:调整|加长|缩短|改|放量)|all sizes|全部尺码|全码/.test(s)&&!/measurements?|compare|cost|fabric|color|units?|language|body (?:chest|waist|hip)|面料|颜色|单位|语言|人台|成本/.test(s)){
  return answer(t('In Pattern → Adjust, pick a measurement. Choose the current size or All sizes, then type a target or a change such as +1. All sizes applies the same increment to all eight sizes.','到「纸样制版 → 尺寸调整」选择部位，再选当前码或「全部尺码」。输入目标值或 +1 这样的增减量。全码调整会给八码加减同一数值。'),d?[t('Open Pattern','打开纸样制版'),compare(d.size)]:examples())
 }
 if(/how (?:do|can|to).*?(?:try on|pan\b|zoom|rotate|3d|pull|fitting)|(?:怎么|如何|怎样).*(?:试穿|旋转|缩放|平移|拉动)/.test(s)){
  return answer(t('Open Fitting. Drag the garment or a point in either view to resize it. The change appears in cm. Drag the 3D background to rotate, pinch to zoom, or use two fingers to pan. Select Pull to tug the fabric and release it.','在「试穿」中拖动 2D 或 3D 衣片或控制点，查看收放了多少厘米。拖动 3D 背景可旋转，双指捏合缩放、双指拖动平移。选择「拉动」可拉起布料再松手。'),d?[fit(),ease()]:examples())
 }
 if(/(?:how (?:do|can|to)|怎么|如何|怎样).*(?:fabric|colou?r|weight|面料|克重|颜色)/.test(s)&&/change|select|set|switch|换|改|调/.test(s)){
  return answer(t('Open Fabric, choose a swatch, then set the weight in g/m² and select a garment color.','打开「面料」，先选面料样卡，再设置克重（g/m²）和成衣配色。'),d?[t('Open Fabric','打开面料')]:examples())
 }
 if(/(?:how (?:do|can|to)|怎么|如何|怎样).*(?:units?|inches|centimeters|单位|英寸|厘米)/.test(s)&&/switch|change|toggle|切换|改成|换成/.test(s)){
  return answer(t('Use the in / cm switch in the header. It changes the displayed units and keeps the physical measurements.','点击顶部的 in / cm 切换显示单位，实际尺寸不变。'))
 }
 if(/(?:available|supported|offer|choose from).*colou?rs?|what (?:are the )?colou?rs|colou?rs?.*(?:available|options)|可选颜色|哪些颜色|几种颜色|能选什么颜色/.test(s)&&!/current|this|现在|当前|这款/.test(s)){
  return answer(colors.join(' · ')+t(' and more. Enter any HEX color, e.g. #59634D.','等，也可以直接指定色值，如 #59634D。'),d?[fit()]:examples())
 }
 if(/(?:what|which) sizes|sizes? (?:available|supported)|size guide|尺码表|哪些尺码|什么尺码可选/.test(s)){
  return answer(t('US unisex sizes range from XXS to XXXL. In Size guide, compare body chest for tops or waist and hip for pants.','美版中性尺码从 XXS 到 XXXL。在「尺码表」里，上装按净胸围参考，裤装按净腰围和净臀围参考。'),d?[compare(d.size),fit()]:examples())
 }
 const pricing=/cost|price|budget|quote|how much (?:for|fabric|material|does .*cost)|how much .*\d+ *(?:pieces|units|pcs)|yardage|how many (?:yards|meters|metres)|fabric usage|成本|价格|报价|预算|多少钱|用量|用布|布料用多少|多少布|要多少布|多少[码米]布/.test(s)
 if(!pricing&&/how many (?:pieces|units)|order quantity|订量|订单数量|订了几件|做了几件/.test(s)){
  return d?answer(t('The order estimate is set to '+d.qty+' pieces.','当前询价数量为 '+d.qty+' 件。'),[estimate(),pack()]):answer(t('Open a design to check its order quantity.','请先打开设计，再核对询价数量。'),examples())
 }
 if(!pricing&&/fabric|material|cotton|fleece|jersey|merino|gsm|面料|布料|克重|用什么布|哪种布/.test(s))return fabricAnswer(s,d)
 if(!pricing&&!comparing&&/which size|what size|size (?:would|should|do)|recommend.*size|穿多大|推荐.*码|几码|什么码|怎么选码|哪个码|尺码怎么选/.test(s)){
  const guide=personalSize(s,d)
  if(guide)return guide
 }
 if(!d){
  if(pricing||comparing||/chest|measurements?|ease|size|fit|胸围|松量|尺寸|尺码|成本/.test(s))return answer(t('Start a garment or open a project so I can check its measurements and costs.','先创建款式或打开项目，我就能按实际版型核对尺寸和成本。'),examples())
  return null
 }
 const size=sizes[0]||d.size
 if(pricing)return costAnswer(s,d,size)
 if(/(?:style|project) (?:name|id|code|number)|what (?:am i working on|is this design)|which (?:project|garment)|当前款式|款号|款名|这是什么款/.test(s)){
  return answer([d.name+' · '+d.code,'US '+d.size+' · '+colorName(d),fabrics[d.mat].name+' · '+d.weight+' g/m²'].join('\n'),[ease(),estimate()])
 }
 if(/colour|color|颜色/.test(s))return answer(colorName(d),[t('Which colors are available?','有哪些颜色？')])
 if(/seam allowance|缝份/.test(s))return answer(t('The main seam allowance is ','当前主缝份为 ')+display(d.seam)+t('. Adjust it in Pattern → Construction.','，可到「纸样制版 → 工艺」修改。'))
 if(/grading|grade warnings|放码|跳码/.test(s)){
  const warnings=gradeWarnings(d)
  return answer(warnings.length?warnings.slice(0,3).map(w=>w.message).join('\n'):t('No grading warnings for the selected export sizes. Check the patterns with a sample before production.','所选输出尺码没有放码警告。投产前仍需复核纸样并打样。'),[compare(size),pack()])
 }
 if(!comparing&&/ease|room|too (?:tight|loose|small|large)|fit\b|body (?:chest|hip|waist)|which size|what size|size (?:would|should|do)|松量|余量|太紧|太松|偏小|偏大|合身|人台|净胸|净腰|净臀|适合|几码|多大码|推荐.*码|穿多大|什么码|怎么选码|哪个码|尺码怎么选/.test(s))return fitAnswer(s,d,size)
 return measurements(s,d,sizes,comparing,memory)
}
