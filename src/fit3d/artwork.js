import {DataTexture,LinearFilter,LinearMipmapLinearFilter,SRGBColorSpace,Vector4} from '../native/three.module.js'

const valid=a=>a&&typeof a.id==='string'&&a.id.length>0
 &&Number.isInteger(a.width)&&a.width>0&&a.width<=96
 &&Number.isInteger(a.height)&&a.height>0&&a.height<=96
 &&a.pixels instanceof Uint8Array&&a.pixels.length===a.width*a.height*4

// Premultiply in linear light, then encode for an sRGB texture. Transparent
// texels stay colorless even after mip filtering. A clear gutter closes the
// edges of tightly cropped art without repeating its outside pixels.
const decode=Float32Array.from({length:256},(_,i)=>{
 const x=i/255
 return x<=.04045?x/12.92:((x+.055)/1.055)**2.4
})
const encode=x=>Math.round(255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))
function texture({pixels,width,height}){
 const w=width+2,h=height+2,data=new Uint8Array(4*w*h)
 for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++,i+=4){
  const j=4*((y+1)*w+x+1),alpha=pixels[i+3]/255
  for(let k=0;k<3;k++)data[j+k]=encode(decode[pixels[i+k]]*alpha)
  data[j+3]=pixels[i+3]
 }
 const tile=new DataTexture(data,w,h)
 tile.colorSpace=SRGBColorSpace
 tile.flipY=false
 tile.magFilter=LinearFilter
 tile.minFilter=LinearMipmapLinearFilter
 tile.generateMipmaps=true
 tile.needsUpdate=true
 return tile
}

const print=`
 vec2 markUV = (vec2(yarn.x,-yarn.y)-markPlacement.xy)*markPlacement.zw+.5;
 vec4 inkSample = texture2D(markMap,markUV);
 // Coarse mip levels include ink in the outer texels. Clamp-to-edge would
 // otherwise repeat a stripe across the torso in every direction.
 if (isChest > .99 && gl_FrontFacing && all(lessThan(abs(markUV-.5),vec2(.5)))) {
   #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    inkSample.rgb *= vColor.rgb;
   #endif
   diffuseColor.rgb = diffuseColor.rgb*(1.-inkSample.a)+inkSample.rgb;
 }
`

// One binding per garment material. Size and fit edits reuse the texture
// and update just the placement in relaxed garment centimetres.
export function chestPrint(material){
 const map={value:null},placement=new Vector4()
 let id,source
 function clear(){
  map.value?.dispose()
  map.value=null
  id=source=undefined
 }
 material.addEventListener('dispose',clear)
 function update(d){
  const a=d.artwork,enabled=d.kind!=='pants'&&!!valid(a)
  if(enabled!==!!map.value)material.needsUpdate=true
  if(!enabled){clear();return false}
  if(a.id!==id||a.pixels!==source||a.width+2!==map.value.image.width){
   clear()
   map.value=texture(a)
   id=a.id;source=a.pixels
  }
  const scale=Math.min(5/a.width,7/a.height)
  // Reserve the full printed height and 1.5 cm of clear ground above the
  // 6 cm chest band. Work in the relaxed pattern, before cloth drapes.
  const y=d.design?.panel==='stripe'?.33*d.dims.length-4.5-scale*a.height/2:.32*d.dims.length
  placement.set(.34*d.dims.chest/4,y,1/(scale*(a.width+2)),1/(scale*(a.height+2)))
  return true
 }
 function compile(shader){
  // Three may reuse either shader when the preview is switched off and
  // back on. Keep both uniform sets bound to the current texture.
  shader.uniforms.markMap=map
  shader.uniforms.markPlacement={value:placement}
  if(!map.value)return
  shader.vertexShader='attribute float chestPanel; varying float isChest;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\n isChest=chestPanel;')
  shader.fragmentShader='uniform sampler2D markMap; uniform vec4 markPlacement; varying float isChest;\n'+shader.fragmentShader
   .replace('#include <lights_physical_fragment>',print+'\n#include <lights_physical_fragment>')
 }
 return {map,placement,update,compile}
}

// Fallback for devices without a working WebGL context. The CPU pass
// samples the same premultiplied pixels as the live material.
export function sampleMark(print,x,y,result){
 const p=print.placement,{width,height,data}=print.map.value.image
 const u=((x-p.x)*p.z+.5)*width-.5,v=((-y-p.y)*p.w+.5)*height-.5
 if(u<0||v<0||u>=width-1||v>=height-1)return false
 const ix=Math.floor(u),iy=Math.floor(v),a=u-ix,b=v-iy
 result.fill(0)
 for(let j=0;j<2;j++)for(let i=0;i<2;i++){
  const k=4*((iy+j)*width+ix+i),f=(i?a:1-a)*(j?b:1-b)
  result[0]+=f*decode[data[k]]
  result[1]+=f*decode[data[k+1]]
  result[2]+=f*decode[data[k+2]]
  result[3]+=f*data[k+3]/255
 }
 return true
}
