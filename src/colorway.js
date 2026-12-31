import {t} from './i18n.js'
import {changeStudioMode} from './studio.js'
import {garmentHex} from './fit3d/dye.js'

// Keep the original three swatch IDs for legacy projects and reference images.
const originals=[['Jet black','炭黑'],['Ivory','米白'],['Navy','藏蓝']]
const shades=[
 ['#95414E','Burgundy','酒红',/酒红|勃艮第|枣红|\b(?:burgundy|maroon|wine red)\b/i],
 ['#BC5440','Rust','铁锈红',/砖红|铁锈|\b(?:rust|brick red)\b/i],
 ['#B68757','Camel','驼色',/驼色|\bcamel\b/i],
 ['#59634D','Olive','橄榄绿',/军绿|橄榄绿|\b(?:olive|army green)\b/i],
 ['#92B2C9','Sky blue','天蓝',/天蓝|浅蓝|\b(?:sky|powder|light)[ -]blue\b/i],
 ['#B5A2C5','Lilac','丁香紫',/薰衣草|浅紫|丁香紫|\b(?:lilac|lavender)\b/i],
 ['#96979B','Grey','灰色',/灰色?|\bgr[ae]y\b/i],
 ['#2C584B','Forest green','墨绿',/墨绿|深绿|\b(?:forest|dark) green\b/i],
 ['#5E979A','Teal','青绿',/青绿|蓝绿|\bteal\b/i],
 ['#52885C','Green','绿色',/绿|\bgreen\b/i],
 ['#B82531','Red','红色',/大红|正红|(?<!粉)红色?|\bred\b/i],
 ['#F1C74A','Yellow','黄色',/黄色?|\byellow\b/i],
 ['#DE7940','Orange','橙色',/橙|橘色|\borange\b/i],
 ['#81578F','Purple','紫色',/紫色?|\bpurple\b/i],
 ['#EBB2C1','Pink','粉色',/粉红?|\bpink\b/i],
 ['#624337','Brown','棕色',/棕|褐|巧克力|咖啡色|\b(?:brown|chocolate)\b/i],
 ['#D4C1A4','Beige','米色',/米色|卡其|\b(?:beige|khaki)\b/i],
 ['#3355AB','Royal blue','宝蓝',/宝蓝|\broyal blue\b/i]
]
export function briefColor(text){
 const value=text.match(/#([a-f\d]{6}|[a-f\d]{3})(?![a-z\d])/i)?.[1]
 if(value)return '#'+(value.length===3?value.replace(/./g,'$&$&'):value).toUpperCase()
 return shades.find(([, , ,re])=>re.test(text))?.[0]
}
export function colorName(d){
 if(!d.colorHex)return t(...(originals[d.color]||originals[0]))
 const hex=garmentHex(d),match=shades.find(([h])=>h===hex)
 return match?t(match[1],match[2])+' '+hex:hex
}
export function palette(kind){
 return [...originals.map((pair,color)=>({hex:garmentHex({kind,color}),color,name:t(...pair)})),
  ...shades.slice(0,7).map(([hex,en,zh])=>({hex,name:t(en,zh)}))]
}
// Reference stills cannot represent an arbitrary dye or textile. Keep the
// equivalent camera view when switching a previously saved project to live 3D.
export function finishPatch(d,patch){
 return {...(d.studioMode==='reference'?changeStudioMode(d,'3d'):{}),
  ...('mat' in patch||'weight' in patch?{matchFabric:true}:{}),
  ...('color' in patch||'colorHex' in patch?{matchDye:true}:{}),...patch}
}
export function matchFinish(d,option){
 return {...option,...(d.matchFabric||d.fabricTemplate!=null?{mat:d.mat,weight:d.weight}:{}),
  ...(d.matchDye?{color:d.color,colorHex:d.colorHex}:{})}
}
