import {t} from './i18n.js'

export const kinds=['tee','hoodie','pants','sweater']
export const names={
 tee:['T-shirt','T 恤'],hoodie:['Hoodie','连帽卫衣'],pants:['Pants','裤子'],sweater:['Sweater','毛衣']
}
export const kindName=kind=>t(...(names[kind]||names.hoodie))
export const detectKind=s=>/\b(?:trousers?|pants?|sweatpants|slacks|joggers?|jeans)\b|裤/iu.test(s)?'pants':
 /hood(?:ie|ed|y)|连帽|卫衣/i.test(s)?'hoodie':
 /\b(?:sweaters?|pullover|jumper|knitwear)\b|毛衣|针织衫/i.test(s)?'sweater':
 /\b(?:t[ -]?shirts?|tees?|t)\b|短袖|T\s*[恤衫]|体恤|汗衫|短T/i.test(s)?'tee':null

export const blocks={
 tee:[
  ['Relaxed T-shirt','宽松短袖 T 恤','A relaxed black cotton jersey T-shirt with a ribbed crew neck and wide short sleeves.','黑色宽松纯棉短袖 T 恤，小圆领罗纹，宽袖口。',{length:71,chest:116,hem:115,shoulder:54,sleeve:23,cuff:19,neck:19,band:2}],
  ['Classic T-shirt','经典直身 T 恤','A classic straight ivory cotton T-shirt with a fine crew neck.','米白色经典直身纯棉 T 恤，细罗纹圆领。',{length:69,chest:108,hem:107,shoulder:48,sleeve:21,cuff:17.5,neck:18.5,band:1.8}],
  ['Boxy T-shirt','短款廓形 T 恤','A cropped boxy navy cotton T-shirt with dropped shoulders.','藏蓝色短款落肩纯棉 T 恤，宽身廓形。',{length:62,chest:122,hem:122,shoulder:58,sleeve:24,cuff:21,neck:20,band:2.4}]
 ],
 sweater:[
  ['Relaxed sweater','宽松落肩毛衣','A relaxed black merino-blend sweater with dropped shoulders and ribbed cuffs.','炭黑色宽松落肩毛衣，美利奴羊毛混纺，罗纹袖口。',{length:69,chest:120,hem:112,shoulder:56,sleeve:59,cuff:9.5,neck:19,band:6}],
  ['Classic sweater','经典直身毛衣','A classic ivory crewneck sweater in a soft merino blend with ribbed trim.','米白色经典直身圆领毛衣，美利奴羊毛混纺，细罗纹收边。',{length:67,chest:111,hem:105,shoulder:48,sleeve:62,cuff:9,neck:18.5,band:5.5}],
  ['Boxy sweater','短款廓形毛衣','A cropped navy sweater in a textured knit with a deep ribbed hem.','藏蓝色短款廓形毛衣，宽罗纹下摆。',{length:59,chest:124,hem:116,shoulder:58,sleeve:56,cuff:10,neck:20.5,band:7}]
 ],
 pants:[
  ['Relaxed pants','宽松长裤','Relaxed black stretch twill pants with an elastic waist and a roomy straight leg.','黑色弹力斜纹宽松长裤，松紧腰，裤腿宽松。',{waist:86,hip:108,rise:30,inseam:78,thigh:64,knee:46,opening:42,band:4}],
  ['Tapered pants','锥形长裤','Ivory tapered stretch twill pants with a mid-rise elastic waist.','米白色弹力斜纹锥形长裤，中腰，松紧腰头。',{waist:85,hip:105,rise:28,inseam:75,thigh:61,knee:42,opening:34,band:4}],
  ['Wide-leg pants','阔腿长裤','Navy wide-leg pants in stretch twill with a high elastic waist.','藏蓝色高腰弹力斜纹阔腿长裤，松紧腰。',{waist:87,hip:116,rise:33,inseam:80,thigh:70,knee:60,opening:55,band:5}]
 ]
}
export function variantBlocks(kind,fallback){
 return blocks[kind]?.map(([en,zh,s,q,dims],i)=>({title:t(en,zh),text:t(s,q),dims,desc:t(['Relaxed fit','Classic fit','Statement fit'][i],['宽松','经典','廓形'][i])}))||fallback
}
export const defaultMat={tee:4,sweater:5,pants:6}
export function newFabrics(){
 return [
 {name:t('Cotton jersey','纯棉平纹针织'),composition:t('100% cotton','100% 棉'),weight:190,code:'JS-190',price:48,feel:t('Light · Supple','轻薄 · 柔软'),desc:t('Fine jersey with gentle stretch and a soft drape for everyday tees.','手感柔软，轻微横向弹性，适合日常短袖。')},
 {name:t('Merino blend','羊毛混纺针织'),composition:t('60% merino, 40% acrylic','60% 美利奴羊毛 40% 腈纶'),weight:330,code:'MK-330',price:138,feel:t('Lofty · Elastic','蓬松 · 有弹性'),desc:t('A soft knit with a pronounced stitch for cozy pullovers.','针脚清晰，蓬松回弹，适合套头毛衣。')},
 {name:t('Stretch twill','弹力斜纹布'),composition:t('97% cotton, 3% elastane','97% 棉 3% 氨纶'),weight:280,code:'TW-280',price:59,feel:t('Firm · Flexible','挺括 · 微弹'),desc:t('A diagonal weave that holds a trouser crease with room for movement.','清晰斜纹，挺括微弹，适合长裤。')}
 ]
}
export function measurementSets(m){
 const neck=[t('Neck width','领宽'),14,28,t('Inside neck, flat','领口内侧平量'),.5,.5]
 const common={length:m.length,chest:m.chest,hem:m.hem,shoulder:m.shoulder,neck}
 return {
 hoodie:m,
 tee:{...common,hem:[t('Hem circumference','下摆围'),70,210,t('At hem, flat × 2','下摆平量乘二'),4,2],sleeve:[t('Sleeve length','袖长'),12,40,t('Shoulder to edge','肩点至袖边'),.7,1],cuff:[t('Sleeve opening','袖口宽'),13,29,t('Sleeve hem, flat','袖口平量'),.7,.7],band:[t('Neck rib height','领罗纹高'),.8,4,t('Finished rib at neck','成品领罗纹高'),0,.2]},
 sweater:{...common,sleeve:[m.sleeve[0],38,85,m.sleeve[3],1,1],cuff:[m.cuff[0],6,19,m.cuff[3],.4,.5],band:m.band},
 pants:{
  waist:[t('Waist','腰围'),54,160,t('Relaxed, flat × 2','松紧腰自然平量乘二'),4,1.5],
  hip:[t('Hip','臀围'),74,180,t('At hip, flat × 2','臀部最宽处平量乘二'),4,2],
  rise:[t('Front rise','前浪'),22,43,t('Waist top to crotch','腰头顶至裆底'),.8,1],
  inseam:[t('Inseam','内长'),52,95,t('Crotch to leg hem','裆底沿内缝至裤脚'),1,1],
  thigh:[t('Thigh','大腿围'),44,98,t('Near crotch, flat × 2','裆下大腿平量乘二'),3,1.5],
  knee:[t('Knee','膝围'),30,87,t('At knee, flat × 2','膝部平量乘二'),1.8,1],
  opening:[t('Leg opening','脚口围'),22,83,t('At leg hem, flat × 2','裤脚平量乘二'),1.2,1],
  band:[t('Waistband height','腰头高'),2,7,t('Finished waistband','成品腰头高度'),0,.3]
 }
 }
}
