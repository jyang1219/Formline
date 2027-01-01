import {BufferAttribute} from '../native/three.module.js'
import {smooth} from './portraitShape.js'

// Registration and diffuse pigment shared by the baked portrait and the
// shaded torso. Work in the ungraded head frame, in centimetres.
export const chinY=5.15
export const neckRGB=[160,112,88]
export const headScale=chest=>{
 const t=chest/100-1
 return [1+.105*t,1+.028*t,1+.062*t]
}

export function napeWeight(y,z){
 const jaw=Math.max(0,z+.6)
 const taper=Math.max(0,-z-4)
 return smooth((13.4-y-.83*jaw-.28*taper)/1.94)*smooth((4.05-z)/2.1)
}

// In the region where the two surfaces meet, incident light depends on
// position, not on which of the two independently sampled normals won the
// depth test. Keep the darker under-jaw hollow and an asymmetric soft key.
export function skinLight(x,y,z){
 const below=smooth((11-y)/5.5)
 const front=smooth((z+1.2)/6.6)
 const lateral=x/5.7,side=Math.abs(lateral)
 const rear=smooth((-z-1)/3)
 const spine=(1-smooth(Math.abs(x)/1.4))*rear
 // Paired muscles frame the spine and fan out below the ears. Use
 // continuous coordinates across both meshes so the relief follows
 // the same path when an oblique view crosses their join.
 const cord=Math.exp(-((side-.38-.032*(y-6))**2)/.053)
 const sideBand=z-3.4+.54*(y-5)
 const tendon=side*(Math.exp(-(sideBand**2)/2.7)-.63*Math.exp(-((sideBand+1.8)**2)/3))
 const soft=.752-.138*lateral+.164*below-.061*side*side
 const shadow=front*(.21+.10*smooth((y-5)/4))
 const occlusion=smooth((y-9.8)/2.7)*smooth((-z+1)/3.5)
 return soft-shadow+.084*tendon-.081*spine+.052*cord*rear-.21*occlusion
}

const linear=b=>((b/255+.055)/1.055)**2.4
const pigment=neckRGB.map(linear)
export function blendNeck(mesh,chest){
 const [sx,sy,sz]=headScale(chest)
 const {position}=mesh.geometry.attributes
 const join=new Float32Array(position.count*4)
 for(let i=0;i<position.count;i++){
  const h=position.getY(i)
  if(h<=2.5)continue
  const x=position.getX(i)/sx,z=position.getZ(i)/sz,y=(h-chinY)/sy+chinY
  const intensity=skinLight(x,y,z)
  for(let k=0;k<3;k++)join[4*i+k]=pigment[k]*intensity
  join[4*i+3]=smooth((y-2.5)/4.5)*smooth((6.5-z)/3.3)
 }
 mesh.geometry.setAttribute('neckLight',new BufferAttribute(join,4))
 mesh.material.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec4 neckLight;varying vec4 vNeckLight;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvNeckLight=neckLight;')
  shader.fragmentShader='varying vec4 vNeckLight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,vNeckLight.rgb,vNeckLight.a);\n#include <opaque_fragment>')
 }
}
