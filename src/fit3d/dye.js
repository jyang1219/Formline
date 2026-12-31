// sRGB outer yarn. Both the live material and the photo pass take this
// as their albedo, before fibre reflections, light or contact shading.
const palette=['#303038','#e9e2d6','#26344d']
export function garmentHex(d){
 if(typeof d.colorHex==='string'&&/^#[0-9a-f]{6}$/i.test(d.colorHex))return d.colorHex.toUpperCase()
 const i=Number.isInteger(d.color)&&palette[d.color]?d.color:0
 return d.kind==='hoodie'&&i===0?'#212225':palette[i]
}
export const clothDye=garmentHex

// The picker and exports retain the exact sRGB value. On lit cloth allow
// a little reflected light even at black, and headroom for fibre detail on
// white. Scale the brightest colours together to preserve their hue.
export function dyeFabric(target,d){
 target.set(garmentHex(d))
 const peak=Math.max(target.r,target.g,target.b)
 if(peak<.012)target.addScalar(.006-.5*peak)
 if(peak>.82)target.multiplyScalar((.82+.36*(peak-.82))/peak)
 return target
}

// Stitch contrast follows the dyed fabric, independent of the last preset.
export function dyeEmbroidery(target,fabric,product=false){
 const peak=Math.max(fabric.r,fabric.g,fabric.b)
 // Blend through midtones so the thread does not flash as the picker moves.
 const t=Math.max(0,Math.min(1,(peak-.08)/.5))
 const dark=product?1.98:1.85,light=product?.76:.75
 return target.copy(fabric).multiplyScalar(dark+(light-dark)*t*t*(3-2*t))
}
