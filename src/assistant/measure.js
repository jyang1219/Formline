import {adjustSize,measureBounds,measuresFor,parseMeasure} from '../model.js'
import {fmt,t,unit} from '../i18n.js'

// Match whole measurement names before shorter ones (e.g. sleeve length,
// neck rib height, trouser waist). The same names also serve fit questions.
const fields={
 band:['领口?罗纹(?:高度?|宽度?)?|螺纹(?:高度?|宽度?)?|罗纹(?:高度?|宽度?)?|腰头(?:高度?|宽度?)?|裤腰带(?:高度?|宽度?)?', '(?:neck |collar |hem )?rib(?:bing)?(?: height| width)?|(?:waist ?band|hem band)(?: height| width)?'],
 cuff:['袖口(?:宽度?|围)?','sleeve (?:openings?|hems?)(?: width)?|cuffs?(?: width)?'],
 sleeve:['袖子(?:长度?)?|衣袖(?:长度?)?|袖长(?:度)?|袖(?=子|加|减|增|放|缩|短|[+-])','sleeves?(?: length)?|arm length'],
 neck:['领口(?:宽度?)?|领宽(?:度)?','neck(?:line)?(?: opening)?(?: width)?|collar width'],
 shoulder:['肩膀(?:宽度?)?|肩宽(?:度)?|肩部','shoulders?(?: width)?'],
 hood:['帽子(?:高度?)?|帽高(?:度)?|帽身高度?','hood(?: height)?'],
 pocket:['(?:袋鼠)?口袋(?:宽度?)?|袋鼠兜(?:宽度?)?|袋宽(?:度)?','(?:kangaroo )?pockets?(?: width)?'],
 chest:['胸围|胸宽|胸部|胸口','chest(?: circumference| width)?|bust(?: circumference)?'],
 hem:['(?:衣服?|底)?下摆(?:围|宽度?)?|底摆(?:围)?|摆围','(?:bottom )?hem(?: circumference| width)?'],
 waist:['裤腰(?:围|宽度?)?|腰围|腰部|腰(?=[+放减加收0-9-])','waist(?: circumference| width)?'],
 hip:['臀围|坐围|臀部','hips?(?: circumference| width)?|seat circumference'],
 rise:['前裆(?:长|深)?|前浪(?:长)?|裆深|裆长','(?:front )?rise'],
 inseam:['(?:裤子?)?内(?:侧|缝)?长(?:度)?|裤内缝|裤子?长(?:度)?','in ?seam(?: length)?|inside leg(?: length)?|(?:pants?|trousers?) length'],
 thigh:['大腿(?:围|宽度?)?|腿围','thighs?(?: circumference| width)?'],
 knee:['膝盖(?:围)?|膝围|膝部','knees?(?: circumference| width)?'],
 opening:['裤脚(?:口)?(?:围|宽度?)?|脚口(?:围|宽度?)?','(?:pant|trouser|leg) (?:openings?|hems?)(?: circumference| width)?|ankle openings?'],
 length:['衣长(?:度)?|衣服?的?长度|衣身长度?|身长','(?:(?:body|back|garment|shirt|top|hoodie|sweater) )?length']
}
const fieldPattern=new RegExp(Object.entries(fields).map(([key,[zh,en]])=>
 '(?<'+key+'>'+zh+'|(?<![a-z])(?:'+en.replace(/ \??/g,s=>s.length===2?'[ -]*':'[ -]+')+')(?![a-z]))'
).join('|'),'gi')
function mentions(text){
 return Array.from(text.matchAll(fieldPattern),match=>({
  key:Object.keys(match.groups).find(k=>match.groups[k]),
  start:match.index,end:match.index+match[0].length
 }))
}
export function fieldIn(text,d){
 const available=measuresFor(d)
 return mentions(String(text)).find(({key})=>available[key])?.key
}

const fractions={'¼':'1/4','½':'1/2','¾':'3/4','⅛':'1/8','⅜':'3/8','⅝':'5/8','⅞':'7/8','⅓':'1/3','⅔':'2/3'}
const numerals='零一二三四五六七八九'
function chineseNumber(s){
 const digits=s.replaceAll('两','二').replace(/[零一二三四五六七八九]/g,c=>numerals.indexOf(c))
 const [whole,decimal]=digits.split('点')
 const [hundreds,tens,ones]=whole.match(/^(?:(\d?)百)?(?:(\d?)十)?(\d*)$/)?.slice(1)||[]
 if(ones==null)return s
 const value=(hundreds===''?1:+hundreds||0)*100+(tens===''?1:+tens||0)*10+Number(ones)
 return String(value)+(decimal?'.'+decimal:'')
}
function normalize(text){
 return String(text).slice(0,2000).replace(/[¼½¾⅛⅜⅝⅞⅓⅔]/g,c=>' '+fractions[c])
  .normalize('NFKC').toLowerCase().replace(/[−–]/g,'-').replace(/⁄/g,'/').replace(/[”″]/g,'"').replace(/’/g,"'")
  .replace(/\b(?:one|two|three|four|five|six|seven|eight|nine|ten|twelve)\b/g,n=>({one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12})[n])
  .replace(/\b(?:(?:a|1) )?(half|quarter)(?: an?)?\b(?![- ](?:chest|width))/g,(_,v)=>v==='half'?'1/2':'1/4')
  .replace(/(\d) and (1\/[24])/g,'$1 $2')
  .replace(/\ban? (?=inch\b|(?:centi|milli)met(?:er|re)\b)/g,'1 ')
  .replace(/半(?=厘米|公分|英寸|寸|毫米)/g,'1/2')
  .replace(/[零一二两三四五六七八九十百]+(?:点[零一二三四五六七八九]+)?(?=\s*(?:厘米|公分|英寸|寸|毫米|cm|mm|in\b))/g,chineseNumber)
  .replace(/(\d+)(厘米|公分|毫米|英寸|寸)半/g,'$1.5$2')
  .replace(/\b(?:2|3)xl\b/g,n=>n==='2xl'?'xxl':'xxxl')
}
const allSizes=/全(?:部|套)?的?(?:尺?码|码数|号型)|(?:每个?|各个?|所有|全部)(?:的)?(?:尺码|码数?|号型|尺寸)|\b(?:all|each|every|across)(?: the)?(?: us)? sizes?\b|\b(?:whole|entire|full) (?:size )?range\b/
const oneSize=/仅(?:这|当前|本)|只(?:改|调整)?(?:这|当前|本)|当前尺?码|\b(?:only |just )?(?:this|(?:the )?current) size\b/
const query=/^(?:is|are|does|do i|would|will)\b(?! you)|\b(?:what|why|how|should|which|would it|can i|could i|if i|is it|is the|are the|difference|explain|recommend|suggest|compare|tell me)\b|多少|怎样|怎么|如何|多大|多宽|多长|是否|为什么|吗$|建议|对比|比较|如果|会不会|能否|可以吗/
const skip=/不(?:再|要|用|需要|可|必|变|改|动|调整|加|减)|别(?:动|调|改|变|收|放|加|减|把)|别再|维持|保持|原样|照旧|保留|不用动|\b(?:don't|dont|do not|keep|leave|unchanged|same|no change|without|except|avoid|never)\b/
const body=/人台|人体|净(?:体|身|胸|腰|臀)|模特|身体|本人|我的(?:身高|体重|胸|腰|臀)|\b(?:body measurements?|mannequin|dress form|avatar|model['’]?s?)\b|\b(?:my|her|his|body|actual|natural) (?:chest|bust|waist|hips?|thighs?)\b/
const more=/放宽|放松(?!量)|放大|放长|加|增|变大|调大|延长|扩大|拉长|宽点|更宽|松点|多点|(?<!过)[放宽长松大高深多](?=\s*(?:[0-9.]+|一点|些|点))|\b(?:add|increased?|extend(?:ed)?|lengthen(?:ed)?|raise|widen(?:ed)?|enlarge|loosen|grow|broaden|expand|plus|longer|more|bigger|larger|greater|wider|deeper|higher|looser|roomier|let out)\b/
const less=/缩|减|扣|收|调小|变小|改小|变短|调低|降低|变窄|剪短|裁短|(?<!过)[短窄紧小少低浅](?=\s*(?:[0-9.]+|一点|些|点))|\b(?:cut|reduced?|decreased?|subtract|shorten(?:ed)?|shrink|remove|lower|tighten|narrow(?:ed)?|minus|shorter|less|smaller|narrower|tighter|slimmer|take in|take off|take .+ off|trim)\b/
const small=/点|些|少许|稍微|略微|稍稍|略(?:长|短|宽|松|窄|紧|大|小)|\b(?:slightly|a bit|a little|a touch|just a bit)\b/
const numeral=/([+-]?\s*(?:(?:\d+[\s-]+)?\d+\s*\/\s*\d+|\d+(?:\.\d+)?|\.\d+))\s*(centimet(?:er|re)s?|millimet(?:er|re)s?|inches|inch|in\b|cm|mm|厘米|公分|毫米|英寸|寸|"|%)?/g
const category=/布料|面料|克重|缝份|针距|下单|件数|订量|数量|价格|成本|预算|缝边|刺绣|印花|辅料|平米|\b(?:qty|quantity|fabric|weight|embroidery|logo|cost|price|budget|seam allowance|stitch|print|order)\b/
const otherNumber=/\d\s*(?:美元|人民币|元|块|克|件|公斤|千克|码|号|套|张|条|磅|斤|个|英尺|米|倍|gsm\b|g\b|kg\b|grams?\b|oz\b|usd\b|dollars?\b|pieces?\b|units?\b|pcs\b|lbs?\b|xl\b|sizes?\b|m\b|yards?\b|feet\b|ft\b|')|[$¥€£]|(?:quantity|size|order)\s*\d/
const clarify=()=>t('Which measurement should change, and by how much? For example, “shorten the sleeves by 1 cm”.','请告诉我要改哪个部位、改多少，比如“袖长缩短 1 厘米”。')

// Decompose each action into its subject(s) and a value. Keep “chest and
// hem” together, but split “chest +2 and hem -1” into independent edits.
function clauses(text){
 const found=mentions(text)
 for(let i=found.length-1;i>0;i--){
  const left=found[i-1].end,right=found[i].start
  if(/^\s*(?:和|与|及|以及|、|&|and(?: the)?)\s*$/.test(text.slice(left,right)))
   text=text.slice(0,left)+'&'+text.slice(right)
 }
 return text.split(/[,;。!?、\n]|(?<!\d)\.(?!\d)|\b(?:and|then|but|also)\b|然后|并且|同时|另外|还有|但是|以及|并|但/).map(s=>s.trim()).filter(Boolean)
}
function groups(clause){
 const groups=[]
 for(const m of mentions(clause)){
  const prev=groups.at(-1)
  if(prev&&clause.slice(prev.end,m.start)==='&'){
   prev.keys.push(m.key)
   prev.end=m.end
  }else groups.push({...m,keys:[m.key]})
 }
 // An action directly before the next name belongs with that name,
 // even when no comma separates two Chinese pattern instructions.
 const starts=groups.map((g,i)=>{
  if(!i)return 0
  const gap=clause.slice(groups[i-1].end,g.start)
  const lead=gap.match(/(?:只|再|还要|然后)?(?:增大|增加|减小|减少|放宽|加宽|收窄|加长|缩短|调低|调高|加|减|放|缩|收|保持|不要改|不改|把)\s*$/)
  return g.start-(lead?.[0].length||0)
 })
 return groups.map((g,i)=>({
  keys:g.keys,raw:clause.slice(starts[i],starts[i+1]),
  instruction:clause.slice(starts[i],g.start)+' # '+clause.slice(g.end,starts[i+1])
 }))
}
function targetFor(instruction,raw,key,d){
 const numbers=[...instruction.matchAll(numeral)]
 const current=d.dims[key], isCm=/[\u3400-\u9fff]/.test(raw)||unit()==='cm'
 const abs=/改(?:为|成)|设(?:为|定为)|调(?:为|成|整为)|至|到|[:=]|\bto\s*$/.test(instruction.slice(0,numbers.at(-1)?.index))
 const up=more.test(instruction),down=less.test(instruction)
 if(!numbers.length){
  if(!up&&!down||key==='pocket'&&/加|添加|增添|\b(?:add|remove)\b/.test(instruction)&&!/袋宽|宽度|width/.test(raw))return {}
  if(!small.test(instruction)||up===down)return {error:clarify()}
  const fine=['cuff','neck','band'].includes(key)
  return {target:current+(up?1:-1)*(isCm?1:.635)*(fine ? .5 : 1)}
 }
 if(numbers.length>1&&!(numbers.length===2&&abs&&/(?:从|\bfrom\b)/.test(instruction)))return {error:clarify()}
 const [,digits,suffix]=numbers.at(-1)
 const value=parseMeasure(digits)
 if(!value||!Number.isFinite(value.n))return {error:clarify()}
 const explicit=value.relative?Math.sign(value.n):0
 if(!abs&&(up&&down||explicit===-1&&up||explicit===1&&down))return {error:clarify()}
 const direction=abs?0:explicit||(up?1:down?-1:0)
 if(!direction&&key==='inseam'&&/裤子?长|(?:pants?|trousers?) length/.test(raw)){
  return {error:t('Give the inseam from crotch to hem, or tell me how much to lengthen or shorten the leg.','请提供裆底到裤脚的内长，或告诉我裤腿要加长或缩短多少。')}
 }
 if(abs&&explicit||suffix==='%'&&!direction||!direction&&/\bby\s*$/.test(instruction.slice(0,numbers[0].index)))return {error:clarify()}
 const factor=!suffix ? (isCm?1:2.54) :
  /^(?:in|英寸|寸|")/.test(suffix) ? 2.54 :
  /^(?:mm|milli|毫米)/.test(suffix) ? .1 :
  suffix==='%' ? current/100 : 1
 let cm=Math.abs(value.n)*factor
 if(/平量|半胸|半围|\bflat\b|\bhalf (?:chest|width)\b/.test(raw)&&['chest','hem','waist','hip','thigh','knee','opening'].includes(key))cm*=2
 if(!direction&&/松量|放松量|\bease\b/.test(raw)){
  const reference={chest:d.body,waist:d.bodyWaist,hip:d.bodyHip}[key]
  if(!reference)return {error:clarify()}
  cm+=reference
 }
 return {target:+(direction?current+cm*direction:cm).toFixed(6)}
}

export function parseMeasurements(text,d,memory={}){
 const normalized=normalize(text)
 const edits=[],available=measuresFor(d)
 const invalid=(error,lastKey)=>({changes:[],error,...(lastKey?{lastKey}:{})})
 const broad=allSizes.test(normalized)
 let priorKey=memory.lastKey
 if(query.test(normalized)||/[?？]/.test(normalized)&&!/\b(?:can|would|could) you\b|能不能帮|可以帮/.test(normalized))return {changes:[]}
 for(const clause of clauses(normalized)){
  const all=broad&&!oneSize.test(clause)
  const requests=groups(clause)
  if(!requests.length){
   if(skip.test(clause)||body.test(clause)||category.test(clause)||otherNumber.test(clause))continue
   const follow=/^(?:please\s+)?(?:再|继续|还要|再来|再来个|加|减|缩|放|收|短|长|窄|大|小|改为|改到|改成|[+-]|\b(?:another|shorter|longer|smaller|wider|tighter|looser|narrower|reduce|increase|shorten|lengthen|add|subtract|make it|set it to)\b)/.test(clause)
   if(!follow||!(more.test(clause)||less.test(clause)||/^[+-]|改为|改到|改成|\bto\b/.test(clause))||!(/[\d]/.test(clause)||small.test(clause)))continue
   if(!Object.hasOwn(available,priorKey))return invalid(clarify())
   requests.push({keys:[priorKey],raw:clause,instruction:clause})
  }
  for(const {keys,instruction,raw} of requests){
   if(skip.test(raw)||body.test(raw)||category.test(raw)||otherNumber.test(raw))continue
   for(const key of keys){
    if(!available[key])continue
    priorKey=key
    const {target,error}=targetFor(instruction,raw,key,d)
    if(error)return invalid(error,key)
    if(target==null)continue
    if(key==='pocket'&&!d.pocket)return invalid(t('Add a pocket before setting its width.','请先添加口袋，再调整袋宽。'),key)
    if(target===d.dims[key])continue
    if(edits.some(e=>e.key===key))return invalid(clarify(),key)
    edits.push({key,target,all})
   }
  }
 }
 if(!edits.length)return {changes:[]}
 // Re-evaluate dependent bounds on a scratch design. A larger hip can
 // enable a waist change that was infeasible before the first operation.
 const todo=[...edits],changes=[]
 let scratch=d
 while(todo.length){
  const index=todo.findIndex(({key,target,all})=>{
   const [min,max]=measureBounds(scratch,key,all)
   return target>=min&&target<=max
  })
  if(index===-1){
   const {key,all}=todo[0],[lo,hi]=measureBounds(scratch,key,all),label=available[key][0]
   const range=fmt(lo)+'–'+fmt(hi)+' '+unit()
   return invalid(t('For '+(all?'all sizes':'US '+d.size)+', set '+label+' within '+range+'.',label+'超出范围。'+(all?'全部尺码联动':'美码 '+d.size)+'可调范围为 '+range+'。'),key)
  }
  const [edit]=todo.splice(index,1)
  changes.push(edit)
  scratch=adjustSize(scratch,edit.key,edit.target,edit.all)
 }
 return {changes,lastKey:edits.at(-1).key}
}
