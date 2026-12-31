// Append only. Projects persist the numeric position. The code is a stable,
// language-independent way to request a material in a design brief.
// Nominal g/m², blends, CNY/kg prices and response factors are design
// estimates. Confirm a supplier's swatch, test report and quote before cutting.
// base refers to one of the seven existing solver and Cusick reference groups.
// flex is a unitless preview adjustment relative to that proxy.
// face = [repeat cm, sheen, loop, twill, fibre, heather] for both renderers.
const legacy=[
 {
  code:'FT-400',group:'Knit',kind:'hoodie',base:0,
  name:['Heavy French terry','重磅毛圈布'],price:55,composition:['100% cotton','100% 棉'],
  feel:['Structured · Dense','挺括 · 厚实'],desc:['A dense looped back holds the shape of dropped shoulders and a full hood.','反面保留细密的毛圈，撑起落肩和帽身的轮廓。']
 },
 {
  code:'DK-320',group:'Knit',kind:'hoodie',base:1,
  name:['Combed double knit','精梳双面布'],price:47,composition:['100% cotton','100% 棉'],
  feel:['Smooth · Soft','细腻 · 柔软'],desc:['Smooth on both sides, with a soft drape for everyday layering.','平整细密的表面，适合春秋的日常叠穿。']
 },
 {
  code:'BF-360',group:'Fleece',kind:'hoodie',base:2,
  name:['Brushed fleece','棉混纺拉绒布'],price:49,composition:['80% cotton, 20% polyester','80% 棉 20% 涤纶'],
  feel:['Warm · Lofty','保暖 · 蓬松'],desc:['A plush brushed interior adds warmth to a cropped, roomy silhouette.','细密绒面蓄热，适合做短款宽身的秋冬外层。']
 },
 {
  code:'ML-380',group:'Fleece',kind:'hoodie',base:3,
  name:['Heather fleece','混色抓绒布'],price:50,composition:['65% cotton, 35% polyester','65% 棉 35% 涤纶'],
  feel:['Flexible · Light','柔韧 · 轻暖'],desc:['A heathered face with a lofty back for casual sportswear.','表面带混色肌理，背面蓬松，适合休闲运动版型。']
 },
 {
  code:'JS-190',group:'Knit',kind:'tee',base:4,
  name:['Cotton jersey','纯棉平纹针织'],price:48,composition:['100% cotton','100% 棉'],
  feel:['Light · Supple','轻薄 · 柔软'],desc:['Fine jersey with gentle stretch and a soft drape for everyday tees.','手感柔软，轻微横向弹性，适合日常短袖。']
 },
 {
  code:'MK-330',group:'Sweater',kind:'sweater',base:5,
  name:['Merino blend','羊毛混纺针织'],price:138,composition:['60% merino, 40% acrylic','60% 美利奴羊毛 40% 腈纶'],
  feel:['Lofty · Elastic','蓬松 · 有弹性'],desc:['A soft knit with a pronounced stitch for cozy pullovers.','针脚清晰，蓬松回弹，适合套头毛衣。']
 },
 {
  code:'TW-280',group:'Woven',kind:'pants',base:6,
  name:['Stretch twill','弹力斜纹布'],price:59,composition:['97% cotton, 3% elastane','97% 棉 3% 氨纶'],
  feel:['Firm · Flexible','挺括 · 微弹'],desc:['A diagonal weave that holds a trouser crease with room for movement.','清晰斜纹，挺括微弹，适合长裤。']
 }
]
const additions=[
 {
  code:'LT-270',group:'Knit',kind:'hoodie',base:0,flex:1.12,face:[5.5,.014,.119,0,.157,.037],
  name:['Light French terry','轻薄毛圈布'],price:48,composition:['100% cotton','100% 棉'],
  feel:['Soft · Airy','柔软 · 轻盈'],desc:['Small back loops keep a lightweight hood and sleeves flexible.','背面小毛圈让帽身和袖子更轻软。'],
  alias:/轻(?:薄|量)毛圈|light(?:weight)? (?:french )?terry/i
 },
 {
  code:'HL-480',group:'Knit',kind:'hoodie',base:0,flex:.88,face:[7.8,.019,.163,0,.234,.052],
  name:['Heavy loopback','加厚毛圈布'],price:62,composition:['100% cotton','100% 棉'],
  feel:['Substantial · Firm','厚重 · 硬挺'],desc:['A weighty loopback knit gives volume to a boxy hood and wide sleeves.','加厚毛圈让宽大帽身和袖子更有体积感。'],
  alias:/加厚毛圈|超重磅毛圈|loopback|extra heavy (?:french )?terry/i
 },
 {
  code:'PF-280',group:'Fleece',kind:'hoodie',base:3,flex:1.09,face:[7.4,.032,.018,0,.251,.103],
  name:['Polar fleece','摇粒绒'],price:41,composition:['100% polyester','100% 涤纶'],
  feel:['Warm · Springy','温暖 · 回弹'],desc:['Short raised pile adds warmth to a light outer layer.','短绒表面适合轻便保暖的外层。'],
  alias:/摇粒绒|polar[ -]fleece/i
 },
 {
  code:'SH-410',group:'Fleece',kind:'hoodie',base:2,flex:.91,face:[12,.042,.072,0,.276,.145],
  name:['Sherpa fleece','羊羔绒'],price:52,composition:['100% polyester','100% 涤纶'],
  feel:['Plush · Bulky','绒厚 · 蓬松'],desc:['A curly pile adds bulk. Leave room at the armholes and neckline.','卷曲绒面较厚，袖窿和领口需预留松量。'],
  alias:/羊羔[绒毛]|泰迪绒|sherpa|teddy fleece/i
 },
 {
  code:'MJ-165',group:'Knit',kind:'tee',base:4,flex:1.12,face:[4.1,.013,.076,0,.071,.011],
  name:['Modal jersey','莫代尔汗布'],price:68,composition:['95% modal, 5% elastane','95% 莫代尔 5% 氨纶'],
  feel:['Silky · Fluid','丝滑 · 垂顺'],desc:['Fine stretchy jersey falls in narrow, soft folds.','轻薄弹力汗布容易形成细软垂褶。'],
  alias:/莫代尔|莫达尔|\bmodal\b/i
 },
 {
  code:'SJ-210',group:'Knit',kind:'tee',base:4,flex:1.04,face:[4.7,.011,.105,0,.114,.026],
  name:['Stretch jersey','弹力汗布'],price:54,composition:['95% cotton, 5% elastane','95% 棉 5% 氨纶'],
  feel:['Smooth · Stretchy','平滑 · 弹性好'],desc:['Elastane helps a close-fitting T-shirt recover its shape.','氨纶增加回弹，适合贴身短袖。'],
  alias:/弹力(?:棉|汗布|平纹)|氨纶汗布|stretch (?:cotton )?jersey|cotton (?:elastane|spandex)/i
 },
 {
  code:'PQ-225',group:'Knit',kind:'tee',base:1,flex:.94,face:[6.7,.013,.165,0,.121,.023],
  name:['Cotton piqué','纯棉珠地布'],price:57,composition:['100% cotton','100% 棉'],
  feel:['Textured · Dry','颗粒感 · 干爽'],desc:['A raised cellular knit gives the sleeves and hem a crisp outline.','凹凸小网格组织让袖口与下摆轮廓更分明。'],
  alias:/珠地|珠粒|\bpiqu[eé]/i
 },
 {
  code:'LJ-180',group:'Knit',kind:'tee',base:4,flex:1.08,face:[4.5,.015,.082,0,.068,.018],
  name:['Lyocell jersey','莱赛尔汗布'],price:74,composition:['70% lyocell, 30% cotton','70% 莱赛尔 30% 棉'],
  feel:['Cool · Drapey','凉爽 · 垂顺'],desc:['A smooth, fluid jersey for a loose summer T-shirt.','细滑垂坠，适合宽松夏季短袖。'],
  alias:/天丝|莱赛尔|莱赛尔纤维|lyocell|tencel/i
 },
 {
  code:'PM-150',group:'Knit',kind:'tee',base:4,flex:.95,face:[5.8,.016,.143,0,.092,.038],
  name:['Performance mesh','运动网眼布'],price:46,composition:['100% polyester','100% 涤纶'],
  feel:['Airy · Light','透气 · 轻薄'],desc:['An open knit for ventilated training tops. Check opacity on the body.','疏松网眼适合运动上衣，试穿时需确认透视度。'],
  alias:/网眼布?|网布|\bmesh\b/i
 },
 {
  code:'RK-260',group:'Knit',kind:'tee',base:1,flex:1.09,face:[6.9,.013,.176,0,.101,.032],ridge:.14,
  name:['Rib knit','罗纹针织布'],price:61,composition:['96% cotton, 4% elastane','96% 棉 4% 氨纶'],
  feel:['Ribbed · Elastic','纵向条纹 · 高弹'],desc:['Vertical ribs open across the body. Check width after relaxing the knit.','纵向罗纹可横向伸展，松布后需复核幅宽。'],
  alias:/[罗螺]纹(?:针织|布)(?!袖口|领口|下摆)|\brib(?:bed)?[ -]knit\b(?![ -](?:cuff|neck|hem|trim|band|collar))/i
 },
 {
  code:'WC-300',group:'Sweater',kind:'sweater',base:5,flex:1.11,face:[9.2,.031,.161,0,.145,.048],
  name:['Wool cashmere knit','羊毛羊绒混纺'],price:295,composition:['90% wool, 10% cashmere','90% 羊毛 10% 羊绒'],
  feel:['Soft · Lofty','柔糯 · 蓬松'],desc:['A soft halo and fine stitches suit relaxed crewneck sweaters.','细针组织带轻柔绒感，适合宽松圆领毛衣。'],
  alias:/羊绒|cashmere/i
 },
 {
  code:'CK-450',group:'Sweater',kind:'sweater',base:5,flex:.86,face:[15.2,.018,.286,0,.131,.062],
  name:['Chunky cotton knit','粗针棉织物'],price:85,composition:['100% cotton','100% 棉'],
  feel:['Chunky · Weighty','粗针 · 厚实'],desc:['Large stitches add weight. Check sweater length after hanging.','粗针线圈自重较大，悬挂后需复核衣长。'],
  alias:/粗针|粗棒针|chunky (?:cotton|knit)|heavy gauge/i
 },
 {
  code:'DM-385',group:'Woven',kind:'pants',base:6,flex:.81,face:[9.4,.008,0,.198,.123,.089],
  name:['Cotton denim','纯棉牛仔布'],price:54,composition:['100% cotton','100% 棉'],
  feel:['Firm · Structured','硬挺 · 有型'],desc:['A dense diagonal weave holds a wide leg. Check shrinkage after washing.','紧密斜纹可撑起阔腿廓形，需确认洗后缩水率。'],
  alias:/牛仔|\bdenim\b/i
 },
 {
  code:'CV-340',group:'Woven',kind:'pants',base:6,flex:.79,face:[8.2,.007,0,0,.177,.063],plain:.16,
  name:['Cotton canvas','纯棉帆布'],price:49,composition:['100% cotton','100% 棉'],
  feel:['Dense · Crisp','紧密 · 硬挺'],desc:['A firm plain weave for work pants with generous knee ease.','厚实平纹适合工装裤，膝部需留足活动量。'],
  alias:/帆布|\bcanvas\b/i
 },
 {
  code:'LC-215',group:'Woven',kind:'pants',base:6,flex:1.14,face:[8.1,.012,0,0,.145,.15],plain:.11,
  name:['Linen cotton','亚麻棉混纺'],price:86,composition:['55% linen, 45% cotton','55% 亚麻 45% 棉'],
  feel:['Dry · Breezy','干爽 · 透气'],desc:['Slub yarns give relaxed trousers a dry, irregular surface.','竹节纱带来自然不规则肌理，适合休闲长裤。'],
  alias:/亚麻|棉麻|麻棉|\blinen\b/i
 },
 {
  code:'RS-145',group:'Woven',kind:'pants',base:6,flex:1.06,face:[5.6,.018,0,0,.066,.023],plain:.065,grid:.09,
  name:['Nylon ripstop','尼龙防撕裂布'],price:73,composition:['100% nylon','100% 锦纶'],
  feel:['Light · Crisp','轻薄 · 挺爽'],desc:['A fine reinforcement grid gives lightweight travel pants a technical finish.','细密加固格纹，适合轻便户外长裤。'],
  alias:/防撕裂|格子尼龙|尼龙|锦纶|rip[ -]?stop|\bnylon\b/i
 },
 {
  code:'CD-330',group:'Woven',kind:'pants',base:6,flex:.93,face:[11.4,.027,0,.024,.197,.054],ridge:.22,
  name:['Corduroy','灯芯绒'],price:64,composition:['98% cotton, 2% elastane','98% 棉 2% 氨纶'],
  feel:['Velvety · Ribbed','绒感 · 条纹'],desc:['A soft raised wale catches the light. Cut all pieces with the same nap.','凸条绒面有方向性，裁剪需统一顺毛方向。'],
  alias:/灯[芯心]绒|corduroy/i
 }
]
const profiles=[...legacy,...additions]
const codes=new Map(profiles.map((f,i)=>[f.code,i]))
export const fabricBase=i=>profiles[i]?.base??0
export const fabricKind=i=>profiles[i]?.kind??'hoodie'
export const fabricGroup=i=>profiles[i]?.group??'Knit'
export const fabricFlex=i=>profiles[i]?.flex??1
export const fabricFace=i=>profiles[i]?.face
export const fabricWeave=i=>profiles[i]||legacy[0]

// The original seven software render profiles have slightly stronger contrast.
// Columns: repeat, nap, knit loop, bias twill, fibre and mottled yarn.
const threadSwatches=[
 [6.4,.019,.135,0,.248,.066],  // French terry
 [5.1,.012,.114,0,.130,.019],  // double knit
 [7.2,.022,.069,0,.197,.062],  // brushed fleece
 [9.0,.019,.050,0,.227,.184],  // heather
 [4.8,.011,.112,0,.185,.031],  // jersey
 [11.6,.026,.283,0,.142,.072], // merino
 [8.6,.009,0,.184,.114,.021]   // twill
]
export const threadFace=i=>fabricFace(i)||threadSwatches[i]

export function fabricCatalog(t){
 return profiles.map(({name,composition,code,feel,price,desc})=>({
  name:t(...name),composition:t(...composition),code,weight:Number(code.split('-')[1]),
  price,feel:t(...feel),desc:t(...desc),estimated:true
 }))
}
// Resolve codes first, then specific constructions before broader families.
// Keep the established interpretation of generic names in saved briefs.
const families=[
 ['TW-280',/斜纹|twill/i],
 ['MK-330',/毛线|羊毛|merino|wool/i],
 ['JS-190',/平纹|汗布|jersey/i],
 ['DK-320',/精梳|双面|combed|double knit/i],
 ['ML-380',/抓绒|混色|heather/i],
 ['BF-360',/拉绒|加绒|brushed|fleece/i],
 ['FT-400',/毛圈|terry/i],
 ['DM-385',/\bjeans\b/i]
]
export function matchFabric(s,kind){
 const code=s.match(/\b[A-Z]{2}-\d{3}\b/i)?.[0]
 if(code&&codes.has(code.toUpperCase()))return codes.get(code.toUpperCase())
 const found=additions.find(f=>f.alias.test(s))
 if(found)return codes.get(found.code)
 const generic=families.find(([,re])=>re.test(s))
 if(generic)return codes.get(generic[0])
 if(kind==='sweater'&&/纯棉|cotton/i.test(s))return codes.get('CK-450')
 return null
}
