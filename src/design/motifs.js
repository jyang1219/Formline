// Only supported front, left-chest artwork is interpreted. A compact recipe
// travels with the design. Both the flat renderer and live textile use the
// same sRGB pixels, independently of the garment dye, material and grading.
const subjects=[
 ['rose',/\broses?\b|玫瑰花?/i,'#CE3446'],
 ['heart',/\bhearts?\b|爱心|心形|红心|[❤♥]/i,'#E3374F'],
 ['star',/\bstars?\b|星星|五角星|星形|[★⭐]/i,'#F3C055'],
 ['mountain',/\b(?:mountains?|mountain range|alpine peaks?)\b|山峰|山脉|雪山|山峦|山形/i,'#467580'],
 ['daisy',/\b(?:dais(?:y|ies)|flowers?)\b|雏菊|花朵|小花|菊花/i,'#FBF6EA'],
 ['moon',/\b(?:crescent(?: moon)?|moon)\b|月牙|弯月|月亮/i,'#EFC262'],
 ['cat',/\b(?:cats?|kittens?|kitty)\b|小猫咪?|猫咪|猫头|猫脸|猫(?=图案|刺绣|徽章|咪|标识|印花|胸标)/i,'#DA9458'],
 ['bird',/\b(?:birds?|swallows?|sparrow)\b|小鸟|飞鸟|鸟(?=图案|刺绣|徽章|标识|印花)|燕子|麻雀/i,'#6399B9'],
 ['diamond',/\b(?:diamond|rhombus)\b|菱形|钻石/i,'#76B4AA'],
 ['triangle',/\btriangle\b|三角形/i,'#E99851'],
 ['badge',/\b(?:geometric (?:badge|patch|emblem|shapes?)|round badge|circle emblem|crest)\b|几何(?:徽章|标|图案)|圆形徽章|盾徽/i,'#CCA355']
]
const colors=[
 [/^(?:charcoal|jet black|black|炭黑|黑)$/i,'#161A20'],
 [/^(?:white|白|纯白)$/i,'#FBFAF8'],[/^(?:ivory|cream|象牙白|米白|奶油白)$/i,'#F7EBD0'],
 [/^(?:gold|golden|金)$/i,'#EDB440'],[/^(?:silver|银)$/i,'#C1CED8'],
 [/^(?:navy(?: blue)?|藏蓝|深蓝)$/i,'#1B3658'],[/^(?:blue|蓝|宝蓝|royal blue)$/i,'#315FCC'],
 [/^(?:sky blue|天蓝|浅蓝)$/i,'#8ACAF2'],[/^(?:crimson|scarlet|red|红|正红|大红)$/i,'#DC2C40'],
 [/^(?:burgundy|wine red|酒红)$/i,'#982E49'],[/^(?:pink|粉红|粉)$/i,'#E995AB'],
 [/^(?:green|绿|翠绿)$/i,'#368652'],[/^(?:olive|军绿|橄榄绿)$/i,'#758248'],
 [/^(?:yellow|黄)$/i,'#F7CF46'],[/^(?:orange|橘|橙)$/i,'#ED793A'],
 [/^(?:purple|violet|紫)$/i,'#8652B6'],[/^(?:teal|青绿|蓝绿)$/i,'#24888E'],
 [/^(?:gr[ae]y|灰)$/i,'#898A93'],[/^(?:brown|棕|褐)$/i,'#92512F']
]
const inkToken=/#(?:[a-f\d]{6}|[a-f\d]{3})(?![a-z\d])|\b(?:jet black|charcoal|black|white|ivory|cream|golden|gold|silver|navy blue|navy|royal blue|sky blue|blue|wine red|red|scarlet|crimson|burgundy|pink|green|olive|yellow|orange|purple|violet|teal|gr[ae]y|brown)\b|炭黑|黑|纯白|象牙白|米白|奶油白|白|金|银|藏蓝|深蓝|宝蓝|天蓝|浅蓝|酒红|粉红|红|粉|军绿|橄榄绿|翠绿|青绿|蓝绿|绿|黄|橘|橙|紫|灰|棕|褐|蓝/gi
function inkFor(before,after,fallback){
 const left=[...before.matchAll(inkToken)].at(-1)
 const right=after.matchAll(inkToken).next().value
 const join=/^(?:\s|[.:-]|stitched|embroidered|printed|small|tiny|little|mini|thread|embroidery|monogram|letters?|text|lettering|left chest|chest|色|的|线|绣|刺|印|一朵|一个|小|字母|胸前|左胸)*$/i
 const token=left&&join.test(before.slice(left.index+left[0].length))?left[0]:
  right&&/^(?:\s|in|using|of|thread|motif|emblem|print|embroidery|logo|badge|on|the|left|chest|[:：]|用|为|是|图案|刺绣|标识|字母)*$/i.test(after.slice(0,right.index))?right[0]:null
 if(!token)return fallback
 if(token[0]==='#')return (token.length===4?'#'+token.slice(1).replace(/./g,'$&$&'):token).toUpperCase()
 return colors.find(([re])=>re.test(token))?.[1]||fallback
}

const trimRequest=/\b(?:embroider\w*|logo|monogram|badge|print\w*|chest|graphic|emblem|motif|artwork|patch|stitch\w*|lettering|letters?|text|illustration)\b|刺绣|绣|胸|图案|印|字母|徽章|贴布|标志|文字|字样/i
const negated=/(?:\b(?:no|without|remove|omit|exclude|avoid|not)\s+(?:a |the |any |small |chest |left |tonal |front |embroidered )*(?:logos?|embroider\w*|prints?|graphics?|artwork|patches|motif|badge)\b|\b(?:logo|print|graphic) free\b)|(?:没有|无|不带|不加|不要|去掉|取消|去除|禁止)(?:左胸|胸前|小|任何)?(?:刺绣|图案|印花|绣花|标志|标识|胸标|装饰|logo)|不绣/i
const location=/\b(?:on |across |at |over )?(?:the )?(?:back|right (?:breast|chest)|(?:left |right )?sleeves?|cuffs?|hood|pocket)\b|背后|后背|后片|背面|右胸|袖口|袖子|帽子|口袋/i

export function motifRecipe(d){
 if(!['hoodie','tee','sweater'].includes(d?.kind)||typeof d.brief!=='string')return null
 const s=d.brief.slice(0,260).normalize('NFKC').replace(/[‐‑–—_-]/g,' ').replace(/\s+/g,' ')
  .replace(/\b(?:no|without) (?:back (?:print|logo|graphic)|(?:print|logo|graphic) on (?:the )?back)\b|(?:背面|后面|后背)(?:不要|无|不加)(?:印花|标志|刺绣|图案)/gi,',')
 if(negated.test(s)||d.kind==='hoodie'&&d.embroidery===false&&/embroider|刺绣|绣花|胸标/i.test(s))return null
 const textMatch=s.match(/["“‘'「『]([A-Za-z0-9]{1,4})["”’'」』]/)
 let match,kind,base,text=''
 if(textMatch&&trimRequest.test(s)){
  kind='text';match=textMatch;text=match[1].toUpperCase();base='#F4E9CE'
 }else{
  for(const [name,re,color] of subjects){
   const m=s.match(re)
   if(m&&(!match||m.index<match.index)){match=m;kind=name;base=color}
  }
 }
 if(!match)return null
 const before=s.slice(0,match.index),after=s.slice(match.index+match[0].length)
 // Avoid interpreting a color name, neckline, cut, or literal description
 // of a garment as a request for decoration.
 if(!trimRequest.test(s)&&!/(?:\bwith\b|\badd\b|配|带|加|搭|绣|印|[，,、])[^.,，。]*$/i.test(before))return null
 if(/^(?:\s*(?:gold|pink|red|neckline|neck|ears?|collar|sleeves?|cutout)\b|金|色|粉|红|领|耳)/i.test(after))return null
 const lead=before.split(/[,.;，。；、]|\b(?:with|but|plus|and|add)\b|配上|带有|加上/i).at(-1)
 if(/\b(?:no|without|not|remove|omit|exclude|avoid)\b|无需|不要|去掉|不带|取消|不加|没有|无(?!帽|袖|口袋|兜|拉链|抽绳|帽绳)/i.test(lead))return null
 const nearby=after.split(/[,.;，。；、]|\b(?:with|but|and|plus)\b/i)[0]
 if(location.test(lead)&&!/(?:left (?:chest|breast)|左胸|胸前)/i.test(lead)||
   location.test(nearby)&&!/(?:left (?:chest|breast)|左胸|胸前)/i.test(nearby))return null
 const ink=inkFor(before,after,base)
 const variant=(((d.design?.seed|0)^(d.design?.seed>>>7))+(d.design?.index|0))&15
 return {kind,ink,text,variant}
}

// Draw filled, quadratic contours into a two-sample-per-axis coverage grid.
// No native canvas, fonts, document or external image resources are needed.
const N=192
const {PI,sin,cos,min,max,ceil,round}=Math
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
function paint({kind,ink,text,variant:v}){
 const map=new Uint8Array(N*N)
 const thread=[null]
 function shade(source=ink,level=1){
  const tint=rgb(source).map(c=>level<1?c*level:c+(255-c)*(level-1))
  return thread.push(tint)-1
 }
 const main=shade(),dark=shade(ink,.54),mid=shade(ink,.76),light=shade(ink,1.26),glint=shade(ink,1.58)
 function draw(color,x,y,...points){
  // [cx, cy, x, y] is a quadratic segment and [x, y] is a corner.
  const p=[x*2,y*2]
  for(const a of points){
   if(a.length===4){
    for(let i=1;i<=10;i++){
     const u=i*.1,t=1-u
     p.push(2*(t*t*x+2*t*u*a[0]+u*u*a[2]),2*(t*t*y+2*t*u*a[1]+u*u*a[3]))
    }
   }else p.push(2*a[0],2*a[1])
   x=a.at(-2);y=a.at(-1)
  }
  let y0=N,y1=0
  for(let i=1;i<p.length;i+=2){y0=min(y0,p[i]);y1=max(y1,p[i])}
  const hits=[]
  for(let row=max(0,ceil(y0-.5));row<min(N,y1);row++){
   hits.length=0
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    const a=p[i+1],b=p[j+1]
    if((a>row+.5)!==(b>row+.5))hits.push(p[i]+(p[j]-p[i])*(row+.5-a)/(b-a))
   }
   hits.sort((a,b)=>a-b)
   for(let k=0;k+1<hits.length;k+=2){
    const x0=max(0,ceil(hits[k]-.5)),x1=min(N,ceil(hits[k+1]-.5))
    if(x1>x0)map.fill(color,row*N+x0,row*N+x1)
   }
  }
 }
 function oval(c,x,y,rx,ry=rx,a=0){
  const points=[],s=sin(a),t=cos(a)
  for(let i=0;i<32;i++){
   const u=cos(PI*i/16)*rx,w=sin(PI*i/16)*ry
   points.push([x+u*t-w*s,y+u*s+w*t])
  }
  draw(c,...points.shift(),...points)
 }
 const warm=shade('#F5CC7B'),snow=shade('#FFF1D0'),pine=shade('#306749'),leaf=shade('#77A767')
 const shift=(v-7)*.35
 if(kind==='rose'){
  // Two-tone leaves, recurved outer petals and overlapping spiral centre.
  draw(pine,43,59,[56,70,51+shift,94],[56+shift,94],[61,72,50,58])
  draw(pine,46,79,[18,91,5,66],[33,59,46,79])
  draw(leaf,46,79,[18,91,5,66],[20,77,46,79])
  draw(pine,53,85,[55,65,87,63],[78,89,53,85])
  draw(leaf,53,85,[69,71,87,63],[78,89,53,85])
  draw(dark,48,5,[66,2,74,18],[91,23,83,42],[82,63,59,66],[42,79,27,64],[7,60,10,39],[3,16,23,15],[34,1,48,5])
  draw(main,14,25,[23,10,42,20],[19,29,33,48],[12,44,14,25])
  draw(light,23,16,[33,2,54,10],[70,11,74,28],[58,12,45,18],[36,13,23,16])
  draw(mid,54,56,[72,35,65,22],[87,15,81,42],[76,51,54,56])
  draw(main,32,32,[37,12,58+shift,19],[73,23,61,42],[42,59,32,32])
  draw(dark,36,33,[46,18,58,27],[64,44,48,42],[39,38,36,33])
  draw(light,39,32,[54,20,57,33],[52,29,47,34],[49,40,57,36],[44,46,39,32])
  draw(main,15,41,[27,52,47,51],[66,53,77,46],[65,73,38,65],[21,63,15,41])
  draw(light,15,41,[34,56,66,50],[29,64,15,41])
  draw(glint,19,20,[23,17],[22,28,17,33])
 }else if(kind==='heart'){
  const h=27+shift
  draw(dark,48,89,[3,58,4,33],[4,0,33,10],[42,13,48,h-4],[67,-7,89,22],[105,47,48,89])
  draw(main,48,82,[9,53,9,33],[12,1,39,21],[44,25,48,h+5],[68,-4,85,26],[96,47,48,82])
  draw(light,12,34,[16,11,32,18],[18,26,15,45])
  draw(mid,48,82,[78,51,85,28],[93,48,48,82])
 }else if(kind==='star'||kind==='diamond'||kind==='triangle'){
  const count=kind==='star'?10:kind==='diamond'?4:3
  const angle=kind==='star'?shift*.045:0
  const corners=Array.from({length:count},(_,j)=>{
   const u=j*PI*2/count+angle,r=count===10&&j%2?21+shift:45
   return [48+r*sin(u),48-r*cos(u)]
  })
  for(let i=0;i<count;i++)draw([main,mid,main,dark,light][i%5],48,48,corners[i],corners[(i+1)%count])
  if(count!==10){
   const inner=corners.map(([x,y])=>[48+(x-48)*.44,48+(y-48)*.44])
   draw(0,...inner.shift(),...inner)
  }
 }else if(kind==='daisy'){
  const petals=8+v%3
  for(let i=0;i<petals;i++){
   const a=2*PI/petals*i+shift*.08
   oval(i%2?main:light,48+cos(a)*26,48+sin(a)*26,19,9,a)
  }
  oval(shade('#AD5C22'),48,48,16)
  oval(warm,48,47,13)
  for(let i=0;i<9;i++)oval(i%2?snow:shade('#CF852C'),48+cos(i*2.4)*i,47+sin(i*2.4)*i,2)
 }else if(kind==='mountain'){
  oval(warm,67+shift,25,13)
  draw(dark,1,79,[36+shift,17],[51,40],[62,31],[95,79])
  draw(main,1,79,[36+shift,17],[40,51],[28,79])
  draw(light,39,79,[62,31],[57,59],[65,79])
  draw(snow,21,44,[36+shift,17],[48,36],[39,34],[35,42],[31,36])
  draw(snow,51,45,[62,31],[75,50],[63,43],[58,48],[57,42])
  draw(light,14,83,[78,83],[62,88],[29,88])
 }else if(kind==='moon'){
  draw(main,58,4,[-7,13,14,68],[39,110,87,69],[52,79,41,47],[34,19,58,4])
  draw(light,44,9,[5,34,25,71],[44,97,79,75],[34,91,20,56],[15,32,44,9])
  const x=70+shift
  draw(warm,x,17,[x+4,31],[84,35],[x+4,39],[x,53],[x-4,39],[56,35],[x-4,31])
 }else if(kind==='bird'){
  draw(mid,58,43,[78,9],[87,6],[75,43])
  draw(main,4,82,[32,50],[22,17,7,5],[44,11,53,42],[81,31,88,45],[95,47],[83,52],[61,75,37,64],[13,90],[20,70])
  draw(light,7,5,[42,14,53,42],[41,37],[19,14])
  draw(dark,23,57,[52,70,80,48],[60,75,36,64],[13,90])
  oval(snow,76,44+shift*.3,2.6)
 }else if(kind==='cat'){
  draw(main,10,39,[9,7],[34,21],[48,17,62,21],[87,7],[86,39],[105,82,48,88],[-9,82,10,39])
  for(const x of [28,68]){
   draw(mid,x-5,58,[x-3,44,x+9,45],[x+11,57,x-5,58])
   oval(snow,x,50+shift*.3,7,9)
   oval(shade('#1C2125'),x,51,2.8,7)
  }
  draw(light,15,17,[27,25],[16,32])
  draw(light,81,17,[69,25],[80,32])
  draw(dark,41,62,[55,62],[48,70])
  draw(dark,44,19,[48,37],[52,19])
  draw(snow,35,66,[2,61],[2,64])
  draw(snow,61,66,[94,61],[94,64])
 }else if(kind==='badge'){
  oval(mid,48,48,45)
  oval(0,48,48,39)
  oval(main,48,48,34)
  draw(glint,25,59,[48,26+shift],[71,59],[48,49])
  draw(dark,31,65,[48,56],[65,65],[48,70])
 }else if(kind==='text'){
  const u=89/(text.length*6-1),h=min(12,u*1.1)
  for(let i=0;i<text.length;i++){
   const letter=glyphs[text[i]]
   for(let y=0;y<7;y++)for(let x=0;x<5;x++){
    if(!(letter[y]&(16>>x)))continue
    const a=3.5+(6*i+x)*u,b=48+(y-3.5)*h
    draw(main,a,b,[a+u,b],[a+u,b+h],[a,b+h])
   }
  }
 }
 return stitch(map,thread,v)
}

// Small uppercase varsity lettering, rendered consistently on all devices.
const glyphs={
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],
 D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],
 G:[15,16,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],
 J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
 M:[17,27,21,21,17,17,17],N:[17,25,21,21,19,19,17],O:[14,17,17,17,17,17,14],
 P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],
 S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],
 V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],
 Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],0:[14,17,19,21,25,17,14],
 1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],
 4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],
 7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14]
}
function stitch(map,thread,variant){
 let left=N,top=N,right=0,bottom=0
 for(let i=0;i<map.length;i++)if(map[i]){
  const x=i%N,y=i/N|0
  left=min(left,x);right=max(right,x);top=min(top,y);bottom=max(bottom,y)
 }
 const width=ceil((right-left+1)/2),height=ceil((bottom-top+1)/2)
 if(width<=0||height<=0)return null
 const pixels=new Uint8Array(width*height*4)
 for(let y=0,out=0;y<height;y++)for(let x=0;x<width;x++,out+=4){
  let r=0,g=0,b=0,coverage=0
  for(let k=0;k<4;k++){
   const i=(top+y*2+(k>>1))*N+left+x*2+(k&1)
   const id=map[i]
   if(!id)continue
   const raised=map[i-N]!==id||map[i-1]!==id
   const low=map[i+N]!==id||map[i+1]!==id
   const satin=1+(((x+(id%2?y:2*y)+variant)%4)-1.5)*.06
   const gain=(low?.86:1)*satin
   const lift=raised?27:1
   const color=thread[id]
   r+=color[0]*gain+lift;g+=color[1]*gain+lift;b+=color[2]*gain+lift
   coverage++
  }
  if(coverage){
   pixels[out]=min(255,round(r/coverage));pixels[out+1]=min(255,round(g/coverage))
   pixels[out+2]=min(255,round(b/coverage));pixels[out+3]=round(coverage*255/4)
  }
 }
 return {pixels,width,height}
}

// Keep pixel identity stable between fit edits. Cached values must be
// treated as read-only, and never transferred by detaching their buffer.
const cache=new Map()
export function renderArtwork(recipe){
 if(!recipe)return null
 const {kind,ink,text,variant}=recipe
 if(!Number.isInteger(variant)||variant<0||variant>15||typeof ink!=='string'||!/^#[\dA-F]{6}$/i.test(ink))return null
 if(kind==='text'?typeof text!=='string'||!/^[A-Z0-9]{1,4}$/.test(text):
  text!==''||!subjects.some(([name])=>name===kind))return null
 const id=['stitch1',kind,ink,text,variant].join(':')
 const cached=cache.get(id)
 if(cached?.pixels.byteLength)return cached
 const output=paint(recipe)
 if(!output)return null
 const result={id,...output}
 if(cache.size>=24)cache.delete(cache.keys().next().value)
 cache.set(id,result)
 return result
}
export const designArtwork=d=>renderArtwork(motifRecipe(d))
