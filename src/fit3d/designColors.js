import {garmentHex} from './dye.js'

// Keep auto contrast responsive to re-dyeing, but preserve an explicitly
// chosen secondary yarn. This module is also used by the 2D renderer.
export function designAccent(d){
 const accent=d.design?.accent
 if(typeof accent==='string'&&/^#[a-f0-9]{6}$/i.test(accent))return accent.toUpperCase()
 const c=parseInt(garmentHex(d).slice(1),16)
 const light=.299*(c>>16)+.587*((c>>8)&255)+.114*(c&255)
 return light>136?'#28354A':'#EAE2D2'
}

export const designKey=d=>[d.design?.closure||'pullover',d.design?.panel||'plain',d.design?.cord!==false]
