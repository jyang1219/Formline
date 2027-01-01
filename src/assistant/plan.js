import {colorName,finishPatch} from '../colorway.js'
import {create,parseBrief,adjustSize,resetSize,forSize,allSizes,measuresFor,kindName,detectKind,fabrics,measureBounds} from '../model.js'
import {fmt,t,unit} from '../i18n.js'
import {sameProject} from '../cloudMerge.js'
import {projectData} from '../projectFile.js'
import {parseMeasurements,fieldIn} from './measure.js'
import {advice} from './advice.js'

const answer=(reply,suggestions=[],lastKey)=>({type:'answer',reply,suggestions,lastKey})
const norm=s=>s.replace(/(\d)([¼½¾⅛⅜⅝⅞⅓⅔])/g,'$1 $2').normalize('NFKC').replaceAll('⁄','/').replace(/[’‘]/g,"'").trim()
const startWords=/\b(new|another|create|design|draft|start|make (?:me )?an?)\b|新建|做一|另做|设计一|生成一|换一|来一/i
const factual=/\b(?:how (?:much|many|do|does|can|should)|which|what|why|compare|difference|recommend|suggest|could I|do I|is it|would it)\b|多少|怎么|如何|哪个|哪种|为什么|适合|建议|推荐|对比|比较|区别|是什么|能不能做|是否/i
const namedChange=/(?:改成|换成|调为|改为|修改|减小|减少|增加|调短|调长|放大|缩小|加宽|加大|改到|去掉|加上|放宽|收窄|调整|加长|缩短|帮我|试穿|\b(?:set|change|try|switch|add|remove|shorten|increase|decrease|reduce|lengthen|tighten|loosen|make)\b)/i
const sizeRE=/(?:^|[^a-z0-9'’/])(?:us\s*)?(XXXS|XXXL|XXL|XXS|XS|XL|S|M|L|[23456]XL|X{4,}L)(?![a-z0-9²]|['’]s)/gi
const explicitSize=text=>Array.from(text.matchAll(sizeRE),x=>x[1].toUpperCase().replace('2XL','XXL').replace('3XL','XXXL'))
const scopeAll=/all (?:the )?sizes|every size|whole (?:size )?range|全部尺码|全码|所有尺码|全尺码/i
const links=[
 [4,/^(?:3d\s*)?(?:fit(?:ting)?|try[- ]?on|试穿|试衣|上身效果|人台)$/i],
 [2,/^(?:2d\s*)?(?:pattern(?: editor|s)?|纸样(?:制版)?|版型|制版)$/i],
 [3,/^(?:fabric|materials?|面料(?:页)?)$/i],[5,/^(?:photo )?(?:studio|摄影棚|拍摄)$/i],
 [6,/^(?:production|tech ?pack|生产资料|工艺单|工厂资料|大货资料)$/i],
 [1,/^(?:design(?:s)?|设计方案|款式)$/i],[-1,/^(?:(?:my )?projects?|我的项目|项目库)$/i],
 [0,/^(?:home|首页|设计首页)$/i]
]
const cleanEnd=s=>s.replace(/[!！。.？，,?]+$/g,'').trim()
function navigate(text){
 const part=cleanEnd(text).replace(/^(?:please\s+|请|帮我|带我|我想|给我)*(?:(?:go to|open|switch to|show(?: me)?|take me to|see|review)\s+(?:the )?|看一下|打开|进入|跳到|切换到|查看|去|返回|回到)?/i,'').trim()
 if(/^(?:export(?: (?:my|the))?(?: (?:pack|zip|files|tech pack|patterns?|dxf|pdf))?|download (?:pack|zip|pdf|tech pack)|导出(?:生产资料|资料包|工艺单|纸样|文件|ZIP|PDF|DXF)?|下载资料包)$/i.test(part))return 'export'
 return links.find(([,pattern])=>pattern.test(part))?.[0]
}

export function starters(d){
 if(!d)return [t('Design a navy hoodie, size M','设计一件 M 码藏蓝色卫衣'),t('Make an ivory T-shirt','做一件米白色 T 恤'),t('What can you do?','你能做什么？')]
 return [
  d.kind==='pants'?t('Add 2 cm to the waist','腰围放宽 2 厘米'):t('Widen the chest by 2 cm','胸围放宽 2 厘米'),
  t('Compare M and L','对比 M 和 L 码'),t('What does it cost?','成本是多少？')]
}
const details=(before,after,rows=[])=>{
 const add=(label,from,to)=>{if(from!==to)rows.push({label,from,to})}
 add(t('US size','美版尺码'),before.size,after.size)
 const formMode=d=>d.bodyCustom?t('Custom','自定义'):t('Match garment size','跟随样衣尺码')
 add(t('Dress form','试穿人台'),formMode(before),formMode(after))
 add(t('Color','颜色'),colorName(before),colorName(after))
 add(t('Fabric','面料'),fabrics[before.mat].name,fabrics[after.mat].name)
 add(t('Weight','克重'),before.weight+' g/m²',after.weight+' g/m²')
 add(t('Quantity','订量'),String(before.qty),String(after.qty))
 add(t('Seam allowance','缝份'),dimension(before.seam),dimension(after.seam))
 for(const [k,title] of [['body',t('Body chest','人台胸围')],['bodyWaist',t('Body waist','人台腰围')],['bodyHip',t('Body hip','人台臀围')]]){
  if(Number.isFinite(before[k])&&Number.isFinite(after[k]))add(title,dimension(before[k]),dimension(after[k]))
 }
 add(t('Style name','款名'),before.name,after.name)
 const enabled=b=>b?t('On','有'):t('Off','无')
 add(t('Pocket','口袋'),enabled(before.pocket),enabled(after.pocket))
 add(t('Embroidery','刺绣'),enabled(before.embroidery),enabled(after.embroidery))
 return rows
}
const dimension=n=>fmt(n)+' '+unit()
export function describeChanges(before,after,all=false){
 const basis=before&&before.kind===after.kind?before:null
 const compare=basis?forSize(basis,after.size):null
 const list=basis?details(basis,after):[
  {label:t('Garment','款式'),to:kindName(after.kind)+' · US '+after.size},
  {label:t('Color','颜色'),to:colorName(after)},
  {label:t('Fabric','面料'),to:fabrics[after.mat].name+' · '+after.weight+' g/m²'}
 ]
 if(!basis&&after.kind==='hoodie')for(const [key,title] of [['pocket',t('Pocket','口袋')],['embroidery',t('Embroidery','刺绣')]])list.push({label:title,to:after[key]?t('On','有'):t('Off','无')})
 if(!basis&&after.seam!==1)list.push({label:t('Seam allowance','缝份'),to:dimension(after.seam)})
 if(!basis&&after.bodyCustom){
  if(after.kind==='pants')list.push({label:t('Body waist / hip','人台腰围 / 臀围'),to:dimension(after.bodyWaist)+' / '+dimension(after.bodyHip)})
  else list.push({label:t('Body chest','人台胸围'),to:dimension(after.body)})
 }
 if(!basis&&after.qty!==50)list.push({label:t('Quantity','订量'),to:String(after.qty)})
 const principal=after.kind==='pants'?['waist','hip','inseam']:['chest','length','sleeve']
 for(const [key,[label]] of Object.entries(measuresFor(after))){
  if(key==='pocket'&&!after.pocket)continue
  const old=compare?.dims[key],next=after.dims[key]
  const otherSizes=!!compare&&allSizes.some(size=>Math.abs((after.offsets[size]?.[key]||0)-(compare.offsets[size]?.[key]||0))>1e-6)
  if(compare?Math.abs(old-next)>1e-6||otherSizes:principal.includes(key)||after.offsets[after.size]?.[key]){
   const multi=compare&&allSizes.filter(s=>Math.abs((compare.offsets[s]?.[key]||0)-(after.offsets[s]?.[key]||0))>1e-6)
   const suffix=multi?.length>1?(multi.length===allSizes.length?t(' · All sizes',' · 全尺码'):' · '+multi.join(', ')):all&&!compare?t(' · All sizes',' · 全尺码'):''
   const s=multi?.length&&!multi.includes(after.size)?multi[0]:after.size
   const suffixSize=s!==after.size?' · '+s:''
   list.push({label:label+suffix+suffixSize,from:compare?dimension(forSize(compare,s).dims[key]):null,to:dimension(forSize(after,s).dims[key])})
  }
 }
 return list
}

const unsupported=t=>/delete|erase|publish|share |email|upload|send (?:to|the)|付款|下单|删除|清空|分享|发送|上传|发布|邮件|覆盖原|同步码|sync code/i.test(t)
function decoration(text,pattern,current){
 const pieces=text.split(/[,，。;；]|(?:\bbut\b|但是|保留|不改)/i)
 for(const p of pieces){
  if(!pattern.test(p))continue
  if(/去掉|去除|无|取消|不要|移除|拿掉|不加|没有|删掉|\b(?:no|without|remove|drop|disable|off|lose)\b/i.test(p))return false
  if(/加(?:个|一个|上)?|带|要有|开启|\b(?:add|with|enable|on|include|give)\b/i.test(p))return true
 }
 return current
}
function setOptions(text,d,parsed){
 const x={...d}
 if(parsed.color!=null||parsed.colorHex)Object.assign(x,finishPatch(d,{color:parsed.color??d.color,colorHex:parsed.colorHex}))
 if(parsed.mat==null&&/(?:轻薄|薄一点|轻一点|透气|凉快|夏天|夏季|lighter|more breathable|for summer)/i.test(text))parsed.mat=d.kind==='hoodie'&&d.weight>320?1:4
 if(parsed.mat==null&&/(?:保暖|厚实|厚一点|冬天|冬季|warmer|heavier|for winter)/i.test(text))parsed.mat=d.kind==='sweater'?5:2
 const custom=[
  ['seam',/(?:seam allowance|缝份)/i,.5,2],
  ['body',/(?:(?:form|body|mannequin)\s*chest|(?:人台|人体|净体|净)胸围)/i,66,165],
  ['bodyWaist',/(?:(?:form|body|mannequin)\s*waist|(?:人台|人体|净体|净)腰围)/i,54,165],
  ['bodyHip',/(?:(?:form|body|mannequin)\s*hips?|(?:人台|人体|净体|净)臀围)/i,66,165]
 ]
 for(const [k,re,min,max] of custom){
  const part=text.match(re)
  if(!part)continue
  const m=text.slice(part.index+part[0].length).match(/^\s*(?:调到|改到|改为|改成|设为|设置为|设置成|到|为|是|:|=|of|to|is)?\s*(\d*\.?\d+)\s*(cm|厘米|mm|毫米|inches|inch|in\b|英寸|")?/i)
  if(!m)continue
  if(k!=='seam'&&((k==='body')===(x.kind==='pants')))return answer(t('For pants, set the body waist and hips. For tops, set body chest.','裤装可改人台腰围和臀围，上装可改人台胸围。'))
  const u=m[2]||(/[\u4e00-\u9fff]/.test(part[0])?'cm':unit())
  const n=+(Number(m[1])*(/mm|毫米/i.test(u)?.1:/in|英寸|"/i.test(u)?2.54:1)).toFixed(6)
  if(n<min||n>max)return answer(t('Choose a value from '+min+' to '+max+' cm.','请填写 '+min+' 至 '+max+' 厘米之间的数值。'))
  if(x[k]!==n&&k!=='seam')x.bodyCustom=true
  x[k]=n
 }
 if(parsed.mat!=null&&parsed.mat!==x.mat){
  Object.assign(x,finishPatch(d,{mat:parsed.mat,weight:fabrics[parsed.mat].weight}))
  delete x.fabricTemplate
 }
 const gram=text.match(/(?:^|[^\d.])(\d{1,5}(?:\.\d+)?)\s*(?:克(?:重)?|gsm\b|g(?:\/m2)?\b)/i)||text.match(/(?:克重|fabric weight|gsm)\s*(?:改成|改到|调到|为|到|to|of|=|:)?\s*(\d{1,5})/i)
 if(gram){
  if(!Number.isInteger(+gram[1])||+gram[1]<125||+gram[1]>600)return answer(t('Choose a fabric weight between 125 and 600 gsm.','克重可设为 125 至 600 g/m²。'))
  Object.assign(x,finishPatch(d,{weight:+gram[1]}))
 }
 const qty=text.match(/(?:数量|件数|订量|订购|生产|订单|qty|quantity|order)\s*(?:设置为|改成|改为|设为|改到|为|to|of|=|:)?\s*(\d+)/i)||text.match(/(\d+)\s*(?:件(?:货|衣服)?|pieces\b|pcs\b|units\b)/i)
 if(qty){
  if(+qty[1]<1||+qty[1]>9999)return answer(t('Quantity must be between 1 and 9,999 pieces.','订量应在 1 至 9,999 件之间。'))
  x.qty=+qty[1]
 }
 if(d.kind==='hoodie'){
  x.pocket=decoration(text,/口袋|袋鼠兜|pockets?/i,x.pocket)
  x.embroidery=decoration(text,/刺绣|绣花|胸标|embroider/i,x.embroidery)
 }
 return x
}
function finish(d,next,opts={}){
 try{projectData(next)}catch{return answer(t('These settings would make an invalid project. Try a smaller change.','这些设置会让项目超出可用范围，请减小调整幅度。'))}
 if(d&&sameProject(d,next))return answer(t('Those settings already match the design.','当前设计已经是这个设置。'),starters(d),opts.lastKey)
 return {type:'proposal',next,reply:d?
  t('Review the changes before applying them.','请先核对修改，再应用到样衣。'):
  t('Here’s a new design. Existing projects will stay as they are.','这是新款预览，已有项目会保留。'),...opts}
}
export function plan(input,d,memory={},home={}){
 let text=cleanEnd(norm(input))
 const follow=memory.follow
 if(d&&follow&&measuresFor(d)[follow.key]&&/^(?:\d+(?:\.\d+)?|\d+\/\d+|[一二两三四五六七八九十半]+)\s*(?:cm|mm|in(?:ch|ches)?|厘米|公分|英寸|毫米|")?$/i.test(text)){
  text=measuresFor(d)[follow.key][0]+' '+follow.dir+text+(/\d$/.test(text)?' '+follow.unit:'')
  input=text
 }
 if(!text)return answer(t('Tell me what you’d like to change.','告诉我你想调整哪里。'))
 if(/^(?:undo(?: that| last change)?|撤销(?:上一步|修改)?|回退|还原上一步)$/i.test(text))return {type:'undo'}
 if(/^(?:redo|重做|恢复上一步)$/i.test(text))return {type:'redo'}
 if(/^(?:cancel|discard|取消|算了|放弃修改|不改了)$/i.test(text))return {type:'cancel'}
 if(/^(?:apply(?: changes)?|confirm|yes|ok|应用|可以|确定|确认(?:修改)?|好的|就这样)$/i.test(text))return {type:'apply'}
 if(/^(?:hi|hello(?: there)?|hey|help|你好|在吗|嗨|你能做什么|怎么用|what can you do|帮助)$/i.test(text))
  return answer(d?t('I can adjust the fit, change colors and fabric, compare sizes or review costs. You’ll see a preview before I change your design.','我能调版、换色、换面料，也能比较尺码和估算成本。改动会先给你预览。'):
   t('I can start a T-shirt, hoodie, sweater or pair of pants. Tell me the garment, size and fit you want.','我能帮你做 T 恤、卫衣、毛衣和长裤。告诉我想要的品类、尺码和版型。'),starters(d).slice(0,2))
 const dest=navigate(text)
 if(dest!==undefined)return !d&&(dest>0||dest==='export')?answer(t('Open a project first, or describe a new garment.','先打开一个项目，或描述一件想做的衣服。'),starters(null)):{type:'navigate',dest}
 if(unsupported(text))return answer(t('I can help prepare the design. Sharing, deletion, cloud access and ordering stay under your control.','我可以帮你完善设计。分享、删除、云端权限和下单需由你自己操作。'))
 const query=factual.test(text)&&!(/(?:帮我把|请把|can you|could you)/i.test(text)&&namedChange.test(text))||
  /[?？]\s*$/.test(input)&&!namedChange.test(text)
 if(query)return advice(norm(input),d,memory)||{type:'unhandled'}
 if(d&&/^(?:reset (?:the |my )?(?:mannequin|dress form|body measurements)|(?:重置|恢复)(?:标准|默认)?人台(?:尺寸)?)$/i.test(text)){
  return finish(d,forSize({...d,bodyCustom:false},d.size),{stage:4})
 }
 const renamed=d&&text.match(/^(?:把(?:这个)?(?:项目|款式)?(?:名称)?(?:改名为|改名叫|重命名为)|改名(?:为|叫)?|命名为|rename(?: (?:this|project|it|style))?(?: to)?|name (?:it|this))\s*["“]?(.+?)["”]?$/i)
 if(renamed){
  if(renamed[1].length>64)return answer(t('Use a name up to 64 characters.','款名请控制在 64 个字符内。'))
  return finish(d,{...d,name:renamed[1].trim()})
 }
 const originalText=text
 if(!d&&memory.brief&&detectKind(text)&&!startWords.test(text))text=memory.brief+', '+text
 const clean=text.replace(/(?:不想要|不要|不喜欢|别用|不用|no |not |without )\s*(?:黑色?|藏蓝色?|深蓝色?|米白色?|白色?|蓝色?|黑色?|black|white|ivory|navy|blue|红色?|绿色?|紫色?|粉色?|棕色?|灰色?|red|green|purple|pink|brown|gr[ae]y|#[a-f\d]{6})\s*(?:了)?/gi,' ').replace(/\b(?:don't|do not|keep|leave|except)\b[^,;]*(?:,|;|$)|(?:不要改|保持|保留|不改)[^，,。；;]*(?:[，,。；;]|$)/ig,' ')
 const kind=detectKind(clean.replace(/\b\w+'t\b/gi,''))
 const createNew=!!kind&&(!d||kind!==d.kind||startWords.test(clean)&&!/\bmake (?:it|the|my)\b/i.test(clean))
 const parsed=parseBrief(clean,unit(),d?.kind||kind||'hoodie')
 const sizes=[...new Set(explicitSize(clean))]
 if(d&&!sizes.length){
  const shift=clean.match(/(?:大|小|升|降|加大|减小)\s*([一两二12])?\s*(?:个)?码|\b(?:go |move |size |try (?:a )?size )?(up|down)(?: (?:by )?(one|two|1|2))? (?:a )?sizes?\b|\b(?:one |two |[12] )?sizes? (?:up|down|larger|bigger|smaller)\b/i)
  if(shift){
   const sign=/小|降|down|smaller/i.test(shift[0])?-1:1
   const dest=allSizes[allSizes.indexOf(d.size)+sign*(/二|两|2|two/i.test(shift[0])?2:1)]
   if(!dest)return answer(t('That goes beyond the XXS–XXXL size range.','超出 XXS 至 XXXL 的可选范围。'))
   sizes.push(dest)
  }
 }
 if(sizes.some(v=>!allSizes.includes(v)))return answer(t('Choose a US size from XXS through XXXL.','支持美版 XXS 至 XXXL。'))
 if(sizes.length>1)return advice(text,d,memory)||answer(t('Which single sample size should I show?','这次试穿要用哪个样衣尺码？'))
 if(!d&&!kind){
  const info=advice(text,null,memory)
  if(info)return info
  if(!sizes.length&&parsed.color==null&&!parsed.colorHex&&parsed.mat==null&&!/做|款|衣|设计|size|wear/i.test(text))return {type:'unhandled'}
  return {...answer(t('Which garment should I start with?','想从哪个品类开始？'),['tee','hoodie','pants','sweater'].map(k=>kindName(k))),brief:originalText}
 }
 const size=sizes[0]||parsed.size||(createNew?home.size||d?.size:undefined)
 if(!createNew&&!/\d|不|别|保持|不要|don't|keep|leave/i.test(text)&&!size&&parsed.color==null&&!parsed.colorHex&&parsed.mat==null){
  const tight=/(?:太|有点|偏|过于)(?:紧|窄|小)|too (?:tight|narrow|small)/i
  const loose=/(?:太|有点|偏|过于)(?:松|宽|大)|too (?:loose|wide|large|big)/i
  const long=/(?:太|有点|偏|过于)长|too long/i,short=/(?:太|有点|偏|过于)短|too short/i
  const delta=tight.test(text)||short.test(text)?1:loose.test(text)||long.test(text)?-1:0
  if(delta){
   const key=fieldIn(text,d)||((long.test(text)||short.test(text))?(d.kind==='pants'?'inseam':'length'):(d.kind==='pants'?'hip':'chest'))
   const label=measuresFor(d)[key][0],dir=delta>0?'+':'-'
   return {...answer(t('How much should I adjust the '+label.toLowerCase()+'? Choose a starting point or type an amount.','想把'+label+(delta>0?'放大':'缩小')+'多少？可以选一个幅度，也可以直接回复数值。'),[1,2].map(n=>label+' '+dir+n+' cm'),key),follow:{key,dir,unit:'cm'}}
  }
 }
 if(!createNew&&d&&!namedChange.test(text)&&!size&&parsed.color==null&&!parsed.colorHex&&parsed.mat==null){
  const info=advice(text,d,memory)
  if(info)return info
 }
 let next
 if(createNew){
  if(text.length>260)return answer(t('Shorten the design brief to 260 characters first.','请将初始设计描述缩短到 260 字以内。'))
  // Keep body dimensions out of the garment template parser.
  const brief=clean.replace(/(?:(?:人台|人体|净体|净|我的)(?:胸围|腰围|臀围)|(?:mannequin|body|my)\s+(?:chest|waist|hips?))/gi,' ')
  next={...create(brief,home.reference||'',size,kind),brief:text}
 }else{
  next=size?forSize(d,size):d
  if(size&&d.sizes.length===1)next={...next,sizes:[size]}
 }
 if(!next)return {type:'unhandled'}
 if(next.kind!=='hoodie'&&/刺绣|口袋|袋鼠兜|embroider|pockets?/i.test(clean))return answer(t('Pocket and embroidery controls are available for hoodies.','仅卫衣支持添加口袋和刺绣。'))
 if(!createNew&&/^(?:reset|恢复|重置|还原)/i.test(clean)){
  const key=fieldIn(text,d)
  if(key||/尺寸|调整|measurements|fit/i.test(clean)){
   const all=scopeAll.test(clean)
   let reason
   const restored=resetSize(next,key,all,message=>{reason=message})
   if(reason)return answer(reason,[],key)
   return finish(d,restored,{all,lastKey:key})
  }
 }
 next=setOptions(clean,next,parsed)
 if(next.type==='answer')return next
 const command=namedChange.test(text)?text.replace(/(?:可以吗|好吗|吗)$/,''):input
 const m=parseMeasurements(command.replace(/(?:和|以及|并且|并| and )(?=(?:把|将)?(?:面料|克重|颜色|口袋|刺绣|缝份|fabric|material|weight|color|colour|seam|switch|change|remove|add a pocket))/ig,','),next,memory)
 if(m.error){
  const key=m.lastKey
  if(key&&measuresFor(next)[key]&&!/[0-9]/.test(text)){
   const label=measuresFor(next)[key][0]
   const dir=/short|narrow|tight|reduce|decrease|remove|收|短|窄|减|紧/i.test(text)?'-':'+'
   const reply=t('By how much should I '+(dir==='-'?'reduce':'increase')+' the '+label.toLowerCase()+'?','想把'+label+(dir==='-'?'缩小':'放大')+'多少？')
   return {...answer(reply,[1,2].map(n=>label+' '+dir+n+' cm'),key),follow:{key,dir,unit:'cm'}}
  }
  return answer(m.error,[],key)
 }
 for(const change of m.changes){
  const [lo,hi]=measureBounds(next,change.key,change.all)
  if(change.target<lo-1e-6||change.target>hi+1e-6)return answer(t('That measurement is outside the pattern limits.','这个数值超出版型可调范围。'))
  next=adjustSize(next,change.key,change.target,change.all)
 }
 if(!createNew&&sameProject(d,next)&&!m.changes.length&&!size&&parsed.color==null&&!parsed.colorHex&&parsed.mat==null&&!/克重|gsm|刺绣|口袋|embroider|pocket|件数|订量|quantity/i.test(clean)){
  const room=/(?:more (?:fitted|tailored)|slimmer|tighter|less baggy|closer fit|修身|合身一点|收紧一点|窄一点|瘦一点)/i.test(text)?-1:
   /宽松|松一点|宽一点|大一点|roomier|looser|more relaxed|boxier|wider fit|oversized|baggy/i.test(text)?1:0
  const length=/(?:cropped|crop it|短款|短版)/i.test(text)?-5:/(?:shorter|短一点|短一些)/i.test(text)?-2:/(?:longer|长一点|长一些)/i.test(text)?2:0
  if((room||length)&&!/\d|(?:不|别|保持|不要|don't|keep|leave)/i.test(text)){
   const key=fieldIn(text,d)||(length?(d.kind==='pants'?'inseam':'length'):(d.kind==='pants'?'hip':'chest'))
   const target=d.dims[key]+(length||room*2)
   const [minimum,maximum]=measureBounds(d,key)
   if(target<minimum||target>maximum)return answer(t('This part is at its pattern limit. Try another size.','这个部位已达版型限制，建议换一个尺码。'))
   return finish(d,adjustSize(d,key,target),{lastKey:key,reply:t('Here’s a starting adjustment. The dress form stays the same.','可以先试试这个幅度，人台尺寸保持不变。')})
  }
  return advice(text,d,memory)||{type:'unhandled'}
 }
 return finish(createNew?null:d,next,{created:createNew,lastKey:m.lastKey,all:m.changes.some(c=>c.all),stage:createNew?1:next.qty!==d.qty&&!m.changes.length?6:next.seam!==d.seam?2:4})
}
