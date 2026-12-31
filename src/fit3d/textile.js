import {chestPrint} from './artwork.js'
import {fabricFace,fabricWeave} from '../fabricLibrary.js'
import {Color,DataTexture,RepeatWrapping,LinearFilter,LinearMipmapLinearFilter,Vector2,Vector3,Vector4} from '../native/three.module.js'

// One periodic tile, with independent channels for knit loops, diagonal
// twill, fibre grain and heather. Filtering the mip chain in yarn space
// keeps distant threads from flickering as the user turns the garment.
function fibreTile(){
 const size=128,bytes=new Uint8Array(size*size*4)
 let seed=1709
 for(let i=0;i<bytes.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  bytes[i+2]=seed>>>24
 }
 const pack=x=>Math.round(127.5*(1+Math.max(-1,Math.min(1,x))))
 const tau=Math.PI*2
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=4*(y*size+x),u=(x+.5)/size,v=(y+.5)/size
  const wale=(16*u)%1-.5,course=20*v
  const loop=Math.cos(tau*(course-1.22*Math.abs(wale)))
  bytes[i]=pack(.60*loop-.24*Math.cos(2*tau*wale)+.16*Math.cos(tau*wale))
  bytes[i+1]=pack(.78*Math.cos(tau*32*(u+v))+.22*Math.cos(tau*32*(u-v)))
  let fleck=0
  for(let j=-3;j<=3;j++)fleck+=bytes[4*(y*size+(x+j+size)%size)+2]-127.5
  bytes[i+3]=pack(fleck/340)
 }
 const tile=new DataTexture(bytes,size,size)
 tile.wrapS=tile.wrapT=RepeatWrapping
 tile.magFilter=LinearFilter
 tile.minFilter=LinearMipmapLinearFilter
 tile.generateMipmaps=true
 tile.needsUpdate=true
 return tile
}

// Tile width in cm, nap sheen, and contrast of each channel. Material
// selection changes these values without recompiling the WebGL program.
const swatches=[
 [6.4,.016,.135,0,.217,.066], // French terry
 [5.1,.011,.080,0,.080,.012], // combed double knit
 [7.2,.021,.046,0,.132,.034], // brushed fleece
 [9.0,.019,.035,0,.150,.134], // heather fleece
 [4.8,.010,.088,0,.085,.023], // cotton jersey
 [11.6,.026,.217,0,.119,.056], // merino
 [8.6,.009,0,.119,.075,.016] // twill
]

// Distances in the cut follow the cloth through folds and turns. Use the
// screen-space footprint to suppress zipper teeth below pixel resolution.
const tailoring=`
 if (tailoringEnabled > .5) {
   vec3 tint = contrastYarn;
   #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    tint *= vColor.rgb;
   #endif
   float aa = clamp(.55*fwidth(finishAt.x),.045,.44);
   float dye = smoothstep(-aa,aa,finishAt.x);
   diffuseColor.rgb = mix(diffuseColor.rgb,tint,dye);
   float fx = finishAt.y, fy = finishAt.z;
   float seamAA = clamp(.6*fwidth(fx),.045,.45);
   float pitchAA = fwidth(fy);
   if (fx < 1.5 && min(fy,finishAt.w) >= -.002) {
     float placket = 1.-smoothstep(.81-seamAA,.81+seamAA,fx);
     float teeth = 1.-smoothstep(.29-seamAA,.29+seamAA,fx);
     float chain = .28 + .13*cos(fy*19.63)*(1.-smoothstep(.08,.24,pitchAA));
     float pull = (1.-smoothstep(.50-seamAA,.50+seamAA,fx))
         * (1.-smoothstep(1.13,1.36,abs(fy-1.62)));
     float glint = .32 + .21*cos(7.5*fx);
     diffuseColor.rgb = mix(diffuseColor.rgb*(1.-.74*placket),vec3(chain),teeth);
     diffuseColor.rgb = mix(diffuseColor.rgb,vec3(glint),pull);
   }
 }
`

const weave=`
 // Project the relaxed cloth in centimetres. Blend smoothly across the
 // side and shoulder turns rather than switching axes at triangle edges.
 vec3 fibreP = yarn / fibreParams.x;
 vec3 fibreN = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
 vec3 fibreW = fibreN*fibreN;
 vec4 threads = texture2D(fibreMap,fibreP.zy)*fibreW.x
              + texture2D(fibreMap,fibreP.xz)*fibreW.y
              + texture2D(fibreMap,fibreP.xy)*fibreW.z;
 float yarnTone = dot(threads*2.0-1.0, fibreContrast);
 // Extra plain weave, corduroy wales and ripstop reinforcement. Suppress
 // unresolved yarns before the pattern can shimmer at a distance.
 if (dot(weaveDetail,weaveDetail)>0.0) {
   vec2 uv = vec2(mix(fibreP.x,fibreP.z,fibreW.x),fibreP.y);
   vec2 rate = fwidth(uv);
   vec3 freq = vec3(24.,20.,8.)*6.283185;
   vec3 warp = cos(freq*uv.x);
   vec3 weft = cos(freq*uv.y);
   vec3 footprintUV = vec3(max(rate.x,rate.y)*24.,rate.x*20.,max(rate.x,rate.y)*8.);
   vec3 visible = 1.0 - smoothstep(vec3(.23),vec3(.48),footprintUV);
   yarnTone += dot(weaveDetail*visible,vec3(warp.x*weft.x,warp.y,warp.z+weft.z));
 }
 #ifdef HOODIE_FACE
   vec2 course = vec2(.287*fibreP.x + .014*fibreP.y,.41*fibreP.y - .002*fibreP.x);
   float slub = texture2D(fibreMap,course).a;
   yarnTone += .058*(slub*2.-1.);
 #endif

 // Estimate pixels per rib from the unit circle, never by taking a
 // derivative of atan across its branch cut. Suppress subpixel ribs.
 vec2 ribDir = ribData.yz;
 vec2 ribTangent = vec2(-ribDir.y,ribDir.x);
 vec2 ribArc = vec2(dot(dFdx(ribDir),ribTangent),dot(dFdy(ribDir),ribTangent));
 float ribSpan = length(ribArc)*ribData.w/(6.283185*max(dot(ribDir,ribDir),.01));
 float ribTone = cos(atan(ribDir.y,ribDir.x+1e-7)*ribData.w);
 float ribMask = smoothstep(.25,.88,ribData.x);
 float ribDetail = (.25*ribTone-.044*(2.*ribTone*ribTone-1.))*(1.-smoothstep(.23,.54,ribSpan));
 #ifdef HOODIE_FACE
   // Two face wales and one recessed return. Suppress the narrower
   // pair first so the rib cannot shimmer when zooming or grading.
   float doubleRib = .225*ribTone*(1.-smoothstep(.23,.54,ribSpan))
     -.154*(2.*ribTone*ribTone-1.)*(1.-smoothstep(.12,.27,ribSpan));
   ribDetail = mix(ribDetail,doubleRib,terryTrim);
   // Cloth-space relief, attenuated before a loop reaches the pixel limit.
   float relief = mix(yarnTone,ribDetail+.24*yarnTone,ribMask);
   vec2 slope = vec2(dFdx(relief),dFdy(relief));
   normal = normalize(normal - vec3(slope,0.)*.21);
 #endif
 diffuseColor.rgb *= 1.0 + mix(yarnTone,ribDetail+.22*yarnTone,ribMask);
 float footprint = max(.045, .62*fwidth(seamDistance));
 float ridge = abs(seamDistance-.34);
 float purl = 1.0-smoothstep(.0,footprint+.047,ridge);
 float groove = 1.0-smoothstep(.0,footprint+.11,abs(seamDistance-.42));
 float cord = 1.0-smoothstep(.0,footprint+.13,seamDistance);
 float twin = 1.-smoothstep(.0,footprint+.052,abs(seamDistance-.77));
 float indent = 1.-smoothstep(.0,footprint+.115,abs(seamDistance-.88));
 diffuseColor.rgb *= 1.0 + min(1.,.092/footprint)*(.51*purl-.36*groove-.41*cord+terryTrim*(.41*twin-.27*indent));
`

const nap=`
 // Soft grazing response from fine fibres. Scale by the local incident
 // light so a fold in shadow does not grow an artificial bright outline.
 float graze = 1.0 - clamp(abs(dot(normal,geometryViewDir)),0.0,1.0);
 vec3 incident = min(vec3(1.45),totalDiffuse/max(diffuseColor.rgb,vec3(.012)));
 vec3 lint = incident * fibreParams.y;
 #ifdef HOODIE_FACE
   // Broad reflection from the pile on faces turned towards the key.
   // Keep the grazing response subtler in unlit recesses and under the hood.
   float facing = max(0.,dot(normal,normalize(vec3(-.39,.412,.822))));
   float lobe = facing*facing*facing;
   outgoingLight += lint*(.044+1.19*graze*graze+.39*lobe*lobe)*(1.+.6*yarnTone);
 #else
   outgoingLight += lint * (graze*graze*(.9+.3*sqrt(diffuseColor.rgb))+.18);
 #endif
`

export function textile(material,kind){
 const secondary=material.userData.secondary=new Color()
 const enabled=material.userData.tailoringEnabled={value:0}
 const params=new Vector2(),contrast=new Vector4(),detail=new Vector3(),trim={value:0}
 if(kind==='hoodie')material.defines={...material.defines,HOODIE_FACE:1}
 const fallback={tee:4,sweater:5,pants:6}[kind]??0
 material.userData.setTextile=(mat,heavy=false)=>{
  trim.value=heavy?1:0
  const row=fabricFace(mat)||swatches[mat]||swatches[fallback]
  const {plain=0,ridge=0,grid=0}=fabricWeave(mat)
  detail.set(plain,ridge,grid)
  params.fromArray(row)
  contrast.fromArray(row,2)
 }
 material.userData.setTextile(fallback)
 const artwork=material.userData.artwork=chestPrint(material)
 material.customProgramCacheKey=()=>artwork.map.value?kind+'-print':kind
 let texture
 material.addEventListener('dispose',()=>{texture?.dispose();texture=null})
 material.onBeforeCompile=shader=>{
  texture??=fibreTile()
  shader.uniforms.contrastYarn={value:secondary}
  shader.uniforms.tailoringEnabled=enabled
  shader.uniforms.fibreMap={value:texture}
  shader.uniforms.terryTrim=trim
  shader.uniforms.fibreParams={value:params}
  shader.uniforms.fibreContrast={value:contrast}
  shader.uniforms.weaveDetail={value:detail}
  const varying='varying vec4 finishAt; varying vec3 yarn; varying vec4 ribData; varying float seamDistance;\n'
  shader.vertexShader='attribute vec4 tailoring; attribute vec3 flatPos; attribute vec4 ribs; attribute float sewing; '+varying
   +shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n finishAt=tailoring;yarn=flatPos;ribData=ribs;seamDistance=sewing;')
  shader.fragmentShader='uniform vec3 contrastYarn; uniform float tailoringEnabled; uniform float terryTrim; uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; uniform vec3 weaveDetail; '+varying
   +shader.fragmentShader.replace('#include <lights_physical_fragment>',tailoring+weave+'\n#include <lights_physical_fragment>')
    .replace('#include <opaque_fragment>',nap+'\n#include <opaque_fragment>')
  // Apply the chest graphic above any contrast yarn.
  artwork.compile(shader)
 }
 return material
}
