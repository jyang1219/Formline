import {relaxFace} from './expression.js'
import {blendNeck,headScale,chinY,skinLight,napeWeight} from './neck.js'
import * as T from '../native/three.module.js'
import {unzlibSync} from 'fflate'
import {width,height,earW,earH,pixels} from './portraitAtlas.js'
import {scan,scanY,contour,auricle,smooth} from './portraitShape.js'

// The same unflipped, sRGB colour maps are sampled by WebGL, the CPU
// viewport, and the Studio renderer. No image decode races on first paint.
const clamp=v=>Math.min(255,Math.max(0,Math.round(v)))
const signed=v=>v>127?v-256:v
function maps(){
 const data=unzlibSync(Uint8Array.from(atob(pixels),c=>c.charCodeAt(0)))
 for(let i=3;i<data.length;i++)data[i]+=data[i-3]
 let i=0
 function texture(w,h){
  const rgba=new Uint8Array(w*h*4)
  for(let j=0;j<rgba.length;j+=4){
   const l=data[i++]*2,r=signed(data[i++])*4,b=signed(data[i++])*4,g=l-(r+b)/4
   rgba[j]=clamp(r+g);rgba[j+1]=clamp(g);rgba[j+2]=clamp(b+g);rgba[j+3]=255
  }
  const map=new T.DataTexture(rgba,w,h)
  map.colorSpace=T.SRGBColorSpace
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.anisotropy=4
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
 }
 return [texture(width,height),texture(earW,earH)]
}

// Mesh and atlas share the exact same section parameterization. The two
// generated views give surface colour only. Depth, rotation and occlusion all
// come from the indexed mesh, including the nose, jaw, ears and cranium.
const scale=1/28.3
function patch(name,cols,rows,map,point,reverse=false){
 const pos=[],uv=[],indices=[]
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const [x,y,z,u,v]=point(i/cols,j/rows,j,i)
  pos.push(x*scale,(715-y)*scale,(z-1323)*scale)
  uv.push((.5+u*(map.image.width-1))/map.image.width,(.5+v*(map.image.height-1))/map.image.height)
  if(!i||!j)continue
  const a=j*(cols+1)+i,b=a-1,c=b-cols-1,d=c+1
  if(reverse)indices.push(c,d,b,b,d,a)
  else indices.push(c,b,d,b,a,d)
 }
 // Close the two small polar cross sections and the centre of each ear.
 for(let i=1;i<cols-1;i++){
  const bottom=rows*(cols+1)
  if(reverse)indices.push(0,i+1,i)
  else indices.push(0,i,i+1)
  if(name==='Head')indices.push(bottom,bottom+i+1,bottom+i)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 g.computeVertexNormals()
 const colors=[],normals=g.attributes.normal.array
 for(let j=0;j<pos.length;j+=3){
  const nx=normals[j],ny=normals[j+1],nz=normals[j+2]
  // Diffuse portrait light is in the colour scan. Add a gentle key and
  // the chin's local occlusion, so turning the camera doesn't relight it.
  const chin=(1-smooth(pos[j+1]/3.6))*Math.max(0,-ny)
  const jaw=smooth((6-pos[j+1])/2.5)*smooth((1-pos[j+2])/4)
  const value=.86+.105*ny-.107*nx+.026*nz-.24*chin-.138*jaw
  const h=pos[j+1]+chinY,z=pos[j+2]
  const mix=name==='Head'?napeWeight(h,z):0,common=mix*skinLight(pos[j],h,z)
  const portrait=value*(1-mix)
  colors.push(portrait+common,portrait*.91+common,portrait*.85+common)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeBoundingSphere()
 const material=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,toneMapped:false})
 const m=new T.Mesh(g,material)
 m.name=name
 m.castShadow=true
 return m
}
// Short curved locks break up the silhouette, especially at the temples.
// Seeded once in model space so the hair stays still on orbit and resize.
function crown(){
 let seed=421
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const pos=[],colors=[],indices=[]
 for(let i=0;i<420;i++){
  const u=random(),y=33+103*random(),bend=random()-.46
  const length=24+random()*33,lift=2.5+random()*6
  const root=.003+random()**2*.017
  const width=1.35+random()*2.05
  for(let j=0;j<=6;j++){
   const t=j/6,wave=Math.sin(t*Math.PI)
   const v=u+(.044*bend+.022)*(t-.5)+.004*wave
   const [x,h,z,theta]=contour(scan(y+t*length),v)
   const lean=Math.max(.05,Math.min(1,(h-23)/99))
   const displacement=wave*(lift+3)-3
   const tone=root*(1+.55*wave)
   const a=pos.length/3
   for(const edge of [-1,1]){
    const offset=edge*width*(.14+.86*wave)+bend*8*wave
    pos.push((x+Math.sin(theta)*displacement*lean+Math.cos(theta)*offset)*scale,
      (715-h+displacement*(1.1-.88*lean))*scale,
      (z-1323+Math.cos(theta)*displacement*lean-Math.sin(theta)*offset)*scale)
    colors.push(tone,tone*.778,tone*.725)
   }
   if(j)indices.push(a-2,a-1,a,a,a-1,a+1)
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 geometry.computeBoundingSphere()
 const hair=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,toneMapped:false}))
 hair.name='Hair'
 return hair
}
function portrait(){
 const [skin,ear]=maps()
 let section
 const skull=patch('Head',128,112,skin,(u,v,j,i)=>{
  if(i===0)section=scan(scanY(v))
  const [x,y,z]=contour(section,u)
  return [...relaxFace(x,y,z),u,v]
 })
 for(const side of [-1,1]){
  const pinna=patch('Ear',40,18,ear,(u,v)=>{
   const r=Math.min(.999,.004+v*1.22)
   const [x,y,z]=auricle(u,r)
   const roll=smooth((v-.75)/.25)
   const back=roll*.43
   return [side*(x-57*roll),y+10,z,((z-1217)*(1-back)+64*back)/119,((y-342)*(1-back)+84*back)/177]
  },side<0)
  skull.add(pinna)
 }
 skull.add(crown())
 skull.traverse(node=>{node.userData.portrait=true})
 return skull
}
let master
export function attachPortrait(mesh,profile){
 master??=portrait()
 const head=master.clone()
 head.scale.set(...headScale(profile.chest))
 head.position.y=chinY
 blendNeck(mesh,profile.chest)
 mesh.add(head)
}
