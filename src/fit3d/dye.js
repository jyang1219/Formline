// sRGB outer yarn. Both the live material and the photo pass take this
// as their albedo, before fibre reflections, light or contact shading.
const palette=['#303038','#e9e2d6','#26344d']
export function clothDye(d){
 return d.kind==='hoodie'&&d.color===0?'#212225':palette[d.color]
}
