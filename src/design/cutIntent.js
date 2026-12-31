import {briefColor} from '../colorway.js'

// Undefined coordinates are sampled freely. Specified traits still allow a
// small range of ease, consistent with the language in the brief.
export function intent(text,lower){
 const s=text.toLowerCase().replace(/[‐‑–—_-]/g,' ')
 const fit=/贴身|紧身|修身|收身|窄版|\b(?:fitted|skinny|slim|bodycon|tight)\b/.test(s)?-.83:
  /超宽|超大|超松|宽松落肩连帽|oversiz|baggy|extra wide/.test(s)?0.91:
  /直身|合身|常规|标准|\b(?:classic|regular|standard|straight fit)\b/.test(s)?-.1:
  /宽松|落肩|宽身|廓形|阔腿|宽腿|relaxed|loose|boxy|roomy|drop(?:ped)? shoulder|wide leg/.test(s)?0.63:undefined
 const length=lower?
  /九分|踝上|短版|短款|crop|ankle|7\/8/.test(s)?-.68:/加长|拖地|堆叠|超长|stacked|floor length|extra long/.test(s)?0.77:undefined:
  /超短|micro crop/.test(s)?-.97:/短款|短版|露脐|及腰|crop|waist length/.test(s)?-.78:
  /长款|长版|加长|盖臀|过臀|longline|long line|long length|extended length|tunic/.test(s)?0.8:undefined
 const rib=/宽罗纹|宽腰头|宽边|加宽罗纹|deep rib|wide rib|deep waistband|wide waistband/.test(s)?0.81:
  /窄罗纹|细罗纹|窄腰头|thin rib|narrow rib|fine rib|fine crew|ribbed trim/.test(s)?-.75:undefined
 if(lower){
  const rise=/高腰|高裆|high (?:elastic )?(?:waist|rise)/.test(s)?0.85:/低腰|低裆|low (?:waist|rise)/.test(s)?-.83:/中腰|mid rise/.test(s)?0:undefined
  const thigh=/宽裤腿|宽大腿|宽松大腿|roomy thigh|full thigh/.test(s)?0.82:/窄腿|skinny/.test(s)?-.83:undefined
  const leg=/阔腿|宽腿|宽裤管|wide leg|palazzo|baggy/.test(s)?0.91:/锥形|小脚|收脚|束脚|taper|jogger|skinny/.test(s)?-.76:/直筒|裤腿宽松|straight/.test(s)?0.09:undefined
  const flare=/喇叭|bootcut|bell bottom|flar/.test(s)?0.95:/小脚|锥形|束脚|收口|jogger|taper/.test(s)?-.8:undefined
  return [fit,length,rise,thigh,leg,flare,rib,undefined,flare]
 }
 const drop=/正肩|合肩|set in sleeve|narrow shoulder|natural shoulder/.test(s)?-.68:
  /落肩|垮肩|drop(?:ped)? shoulder/.test(s)?0.82:/宽肩|宽身|廓形|boxy|broad shoulder/.test(s)?0.54:undefined
 const arm=/加长袖|长袖子|超长袖|extended sleeve|extra long sleeve|elbow length/.test(s)?0.77:/五分袖|中袖|half sleeve/.test(s)?0.65:/短袖口|短袖长|cap sleeve/.test(s)?-.61:undefined
 const volume=/蓬袖|灯笼袖|泡泡袖|宽袖|肥袖|宽松袖|balloon|puff|full sleeve|wide sleeve|wide short sleeve|voluminous/.test(s)?0.85:
  /窄袖|紧袖|修身袖|fitted sleeve|slim sleeve|narrow sleeve/.test(s)?-.8:undefined
 const neck=/大帽|宽领|大领|wide neck|roomy hood|deep hood|oversized hood\b|big hood/.test(s)?0.8:/小圆领|窄领|小帽|ribbed crew neck|high crew|tight neck|narrow neck|small hood/.test(s)?-.68:undefined
 const pocket=/大口袋|大兜|大袋鼠|加大袋|oversized pocket|large pocket|large kangaroo/.test(s)?0.88:/小口袋|小兜|small pocket/.test(s)?-.78:undefined
 const sweep=/收腰|收紧|收下摆|cinched|tapered hem|fitted hem/.test(s)?-.88:/宽摆|宽下摆|放摆|flared hem|wide hem/.test(s)?0.91:/直身|classic|straight fit|straight cut/.test(s)?0.2:undefined
 return [fit,length,drop,arm,volume,rib,neck,pocket,sweep]
}

const colorToken=/#(?:[a-f0-9]{6}|[a-f0-9]{3})(?![a-z0-9])|\b(?:royal blue|sky blue|light blue|navy blue|forest green|dark green|army green|powder blue|wine red|brick red|charcoal|jet black|black|white|ivory|cream|navy|blue|burgundy|maroon|rust|camel|olive|lilac|lavender|gr[ae]y|teal|green|red|yellow|orange|purple|pink|brown|beige|khaki|chocolate)\b|(?:炭黑|纯黑|黑|米白|乳白|奶油|象牙白|纯白|白|浅蓝|天蓝|宝蓝|藏蓝|海军蓝|深蓝|蓝|酒红|枣红|砖红|铁锈红|正红|橄榄绿|军绿|驼|浅紫|薰衣草|丁香紫|灰|墨绿|深绿|青绿|蓝绿|绿|粉红|大红|红|黄|橙|橘|紫|粉|巧克力|咖啡色|棕|褐|米色|卡其)色?/gi
const panelZone=/(?:^\s*(?:的|色|拼接|拼|撞色|对比色|contrast(?:ing)?|raglan|插肩|侧|单|双|横|竖|胸前|前胸|两侧|腰部|宽|细|宽幅|horizontal|side|vertical|wide|narrow|outer|chest|\s)*(?:条纹|色带|条带|饰条|织带|袖|腰头|腰带|边条|条|拼色|sleeves?|stripes?|panel|waistband|tape\b))/
const panelBefore=/(?:袖子?|拼袖|条纹|腰头|饰条|色带|sleeves?|stripe|waistband|tape\b)\s*(?:in|are|is|是|为|用|做成|[:：])?\s*$/
// Keep decoration colors separate from garment dyes, including when a
// designer changes the main swatch and regenerates the illustration.
const artZone=/^(?:的|色|小|刺绣|绣的|印的|embroidered |printed |small )*(?:图案|印花|字母|字样|胸标|爱心|心形|玫瑰|花朵|图形|刺绣|花纹|徽标|logo|lettering|hearts?|graphics?|rose|flower|motif|print|emblem|embroidery|illustration|stars?|daisy|daisies|mountain|moon|cat\b|bird|badge|crest|monogram|triangle|diamond|雏菊|小猫|猫|鸟|月亮|月牙|山峰|山脉|星星|五角星|徽章|几何|三角|菱形|心(?:刺绣|图案|标志|印花|胸标)|geometric|crescent|kitten|swallow|sparrow|雪山|燕子)/i
function decoration(context,before){
 return artZone.test(context)||/(?:印花|图案|字母|刺绣|胸标|徽标|logo|lettering|print|motif|embroidery)\s*(?:in|is|为|是|用|做成|[:：])\s*$/i.test(before)
}
export const removeDyes=s=>s.replace(colorToken,(word,i)=>decoration(s.slice(i+word.length).trimStart(),s.slice(0,i))?word:' ')
function colors(s){
 const tokens=[...s.matchAll(colorToken)]
 const tagged=tokens.map(m=>({color:m[0],context:s.slice(m.index+m[0].length).trimStart(),
  before:s.slice(0,m.index)}))
 const accent=tagged.find((a,i)=>panelZone.test(a.context)&&!(i===0&&tagged.length>1&&/^(?:拼色|条纹|stripe)/.test(a.context))||
  panelBefore.test(a.before)&&!/^(?:卫衣|毛衣|裤|hoodie|pants|tee|sweater)/.test(a.context))
 const main=tagged.find(a=>a!==accent&&!decoration(a.context,a.before))
 return [main?.color,accent?.color,tagged.some(a=>a!==accent&&decoration(a.context,a.before))]
}
function dye(token){
 if(!token)return null
 const hex=briefColor(token)
 if(hex)return {colorHex:hex}
 if(/黑|black|charcoal/.test(token))return {color:0,colorHex:undefined}
 if(/白|奶油|象牙|white|cream|ivory/.test(token))return {color:1,colorHex:undefined}
 if(/蓝|navy|blue/.test(token))return {color:2,colorHex:undefined}
 return null
}
function accentHex(token){
 const choice=dye(token)
 if(!choice)return null
 return choice.colorHex||['#202124',/^(?:纯白|白|white)/.test(token)?'#FAFAF7':'#E9E2D6','#26344D'][choice.color]
}

const normalized=text=>(text||'').toLowerCase().replace(/[‐‑–—_-]/g,' ')

// Keep unspecified separate from explicit "no" so a wording change never
// discards a choice made in the editor.
export function finishIntent(text){
 const s=normalized(text)
 const [main,accent,artDye]=colors(s)
 const pocket=/(?:无|没有|不要|不带|不加|取消|去掉)(?:兜|前袋|口袋|袋鼠(?:兜|口袋|袋))|pocketless|(?:no|without|remove) (?:a |the )?(?:embroidery (?:and|or) )?(?:front |kangaroo |patch )*(?:pockets?|pouch)/.test(s)?false:
  /袋鼠(?:兜|口袋|袋)|口袋|前袋|大兜|小兜|袋宽|pocket|pouch/.test(s)?true:undefined
 const embroidery=/无标|无图案|空白|无绣花|无装饰|不要标|无\s*logo|无刺绣|不加刺绣|去掉刺绣|不要刺绣|不绣|\b(?:blank|unbranded|logo free|no logos?|without logos?)\b|(?:no|without|remove) (?:a |the )?(?:pockets? (?:and|or) )?(?:tonal |chest )*embroider/.test(s)?false:
  /刺绣|绣花|胸标|embroider/.test(s)?true:undefined
 return {artDye,primary:dye(main),accent:accentHex(accent),pocket,embroidery}
}

export function details(d,parsed){
 const s=normalized(d.brief)
 const lower=d.kind==='pants',hood=d.kind==='hoodie'
 const request=finishIntent(s)
 const color=request.accent
 // The legacy single-dye parser sometimes interprets the sleeve/stripe
 // color as the body and then uses it to select a fabric and pocket.
 // Resolve the two dyes independently only at initial creation.
 const freshAccent=(color||request.artDye)&&!d.design&&!d.matchDye
 const mainDye=freshAccent?{color:0,colorHex:undefined,...request.primary}:{}
 const mainColor=mainDye.color??d.color
 const autoFabric=freshAccent&&hood&&!d.matchFabric&&d.fabricTemplate==null&&parsed.mat==null
 const closure=lower||d.kind==='tee'||/无拉链|不要拉链|无拉锁|no (?:front )?zip|without (?:a )?zip/.test(s)?'pullover':
  /半开襟|半开拉链|半拉|四分之一|quarter zip|half zip|1\/[24] zip/.test(s)?'halfZip':
  /拉链|拉锁|拉练|开衫|开襟|zip|cardigan/.test(s)?'zip':/套头|pullover/.test(s)?'pullover':undefined
 const panel=/纯色|不拼色|无拼色|不要拼色|无条纹|单色|同色袖|\b(?:solid|monochrome|plain|tonal only|no stripes?)\b/.test(s)&&!color?'plain':
  /条纹|横条|侧条|饰条|织带|色带|条带|边条|侧边线|\b(?:stripe\w*|banded chest|side tape|racing tape)\b/.test(s)?'stripe':
  !lower&&/插肩|斜肩|连肩|raglan/.test(s)?'raglan':
  /拼色|拼接|撞色|拼袖|异色|双色|配色袖|color ?block|colour ?block|contrast|two tone/.test(s)||color?'contrast':undefined
 const cord=hood&&!/(?:无|没有|不要|不带|取消|去掉)(?:抽绳|帽绳|绳子?|拉绳)|(?:no|without|remove) (?:a |the )?(?:hood )?(?:draw|cord|string)|cordless/.test(s)
 const defaultPocket=freshAccent?(parsed.style??mainColor)!==1:d.pocket
 const defaultEmbroidery=freshAccent?mainColor===0&&!/纯色/.test(s):d.embroidery
 const pocket=hood&&(d.design?d.pocket:request.pocket??defaultPocket)
 const embroidery=hood&&(d.design?d.embroidery:request.embroidery??defaultEmbroidery)
 return {mainDye,autoMat:autoFabric?mainColor:null,color:d.design?.accent||color,closure,panel,cord,pocket,embroidery}
}
