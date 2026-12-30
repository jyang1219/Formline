// CPU path for browsers without a WebGL2 context. The fitting camera is
// orthographic, so depth and shaded vertex colours vary linearly on screen.
import {Matrix3, Matrix4} from '../native/three.module.js'

const {abs,ceil,floor,max,min,round,sqrt}=Math
const gamma=new Float32Array(8193)
for(let i=0;i<gamma.length;i++){
 const v=i/8192
 gamma[i]=255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)
}
const encode=v=>gamma[min(8192,max(0,round(v*8192)))]

// Depth map for the softbox, centred on the garment at shoulder height –25 cm.
// Its basis follows the view, keeping the front and rear equally readable.
const lightSize=304
const lightBasis=new Matrix4().set(
 .59,0,.807,0,
 .532,.752,-.389,0,
 .607,-.66,-.443,0,
 0,0,0,1
)
function projectLight(verts,position,transform){
 const p=position.array,q=transform.elements
 const k=lightSize/190,mid=lightSize*.5-.5
 for(let i=0,j=0;i<p.length;i+=3,j+=6){
  const x=p[i],y=p[i+1],z=p[i+2]
  verts[j]=mid+k*(q[0]*x+q[4]*y+q[8]*z+q[12])
  verts[j+1]=mid+k*(q[1]*x+q[5]*y+q[9]*z+q[13])
  verts[j+2]=q[2]*x+q[6]*y+q[10]*z+q[14]
 }
}
function shadow(verts,j,map,key){
 if(key<.07)return 0
 const x=round(verts[j]),y=round(verts[j+1])
 if(x<2||y<2||x>=lightSize-2||y>=lightSize-2)return 0
 const i=x+y*lightSize
 // Bias the sample towards the light on surfaces at a grazing angle.
 const z=verts[j+2]-.2
 const far=z-1.1/key
 const visibility=.45*(map[i]<z-.49/key)+.1375*((map[i-1]<far)+(map[i+1]<far)+(map[i-lightSize]<far)+(map[i+lightSize]<far))
 return visibility*min(1,(key-.07)*4)
}

// Interleaved screen positions, depth and RGB. Keep vertex shading out of
// the pixel loops, and reuse the same scratch array for every mesh.
function shade(out,geometry,material,clip,normalMatrix,width,height,lightVerts,lightMap){
 const {position,normal,color}=geometry.attributes
 const p=position.array,n=normal?.array,c=material.vertexColors&&color?.array
 const q=clip.elements,m=normalMatrix.elements
 const base=material.color, br=base.r,bg=base.g,bb=base.b
 const rough=material.roughness??.85
 const specular=.008+.034*(1-rough)
 const lit=!material.isMeshBasicMaterial
 const offset=material.polygonOffset?material.polygonOffsetUnits*1e-6:0
 const xs=(width-1)*.5,ys=(height-1)*.5
 for(let i=0,j=0,v=0;i<p.length;i+=3,j+=6,v+=color?.itemSize||3){
  const x=p[i],y=p[i+1],z=p[i+2]
  out[j]=xs+(q[0]*x+q[4]*y+q[8]*z+q[12])*width*.5
  out[j+1]=ys-(q[1]*x+q[5]*y+q[9]*z+q[13])*height*.5
  out[j+2]=q[2]*x+q[6]*y+q[10]*z+q[14]+offset
  let diffuse=1,sheen=0
  if(lit){
   let nx=0,ny=0,nz=1
   if(n){
    const a=n[i],b=n[i+1],d=n[i+2]
    nx=m[0]*a+m[3]*b+m[6]*d
    ny=m[1]*a+m[4]*b+m[7]*d
    nz=m[2]*a+m[5]*b+m[8]*d
    const inv=(nz<0?-1:1)/(sqrt(nx*nx+ny*ny+nz*nz)||1)
    nx*=inv;ny*=inv;nz*=inv
   }
   // Wide softbox on the left, fill on the right and two grazing lights.
   const main=max(0,-.607*nx+.66*ny+.443*nz)
   const fill=max(0,.83*nx+.12*ny+.544*nz)
   const rim=max(0,abs(nx)*.77+ny*.42-nz*.46)
   const occlusion=lightVerts?shadow(lightVerts,j,lightMap,main):0
   diffuse=(.27+.095*ny+.24*fill+.39*rim*rim)*(1-.19*occlusion)+.84*main*(1-.83*occlusion)
   const half=max(0,-.357*nx+.389*ny+.849*nz)
   const h2=half*half,h4=h2*h2
   sheen=(specular*h4*h4*h2+.017*rim*rim*rim)*(1-.65*occlusion)
  }
  out[j+3]=encode((br*diffuse+sheen)*(c?c[v]:1))
  out[j+4]=encode((bg*diffuse+sheen)*(c?c[v+1]:1))
  out[j+5]=encode((bb*diffuse+sheen)*(c?c[v+2]:1))
 }
}

// Scanline spans avoid testing entire bounding boxes for skinny seam triangles.
// Vertices are in pixel-centre space. Shared edges are included from both
// sides, avoiding cracks when a moving seam lands on an integer pixel.
function raster(s,index,start,end,depth,pixels,width,height,opacity){
 for(let t=start;t+2<end;t+=3){
  let a=index?index[t]*6:t*6
  let b=index?index[t+1]*6:a+6
  let c=index?index[t+2]*6:a+12
  if(s[a+1]>s[b+1]){const k=a;a=b;b=k}
  if(s[b+1]>s[c+1]){const k=b;b=c;c=k}
  if(s[a+1]>s[b+1]){const k=a;a=b;b=k}
  const x=s[a],y=s[a+1],ey=s[b+1],bottom=s[c+1]
  const first=max(0,ceil(y)),last=min(height-1,floor(bottom))
  if(first>last)continue
  const dx=s[b]-x,dy=ey-y,fx=s[c]-x,fy=bottom-y
  const det=dx*fy-fx*dy
  if(!(abs(det)>1e-7))continue
  const z=s[a+2],dz=s[b+2]-z,fz=s[c+2]-z
  const r=s[a+3],g=s[a+4],bl=s[a+5]
  const dr=s[b+3]-r,dg=s[b+4]-g,db=s[b+5]-bl
  const fr=s[c+3]-r,fg=s[c+4]-g,fb=s[c+5]-bl
  const slope=fx/fy,upper=dy?dx/dy:0,lower=fy===dy?0:(fx-dx)/(fy-dy)
  const ux=fy/det,vx=-dy/det,uy=-fx/det,vy=dx/det
  const zx=dz*ux+fz*vx,zy=dz*uy+fz*vy
  for(let py=first;py<=last;py++){
   const ry=py-y,one=x+ry*slope
   const two=(py<ey||ey===bottom)?x+ry*upper:s[b]+(py-ey)*lower
   const left=max(0,ceil(min(one,two)-1e-6)),right=min(width-1,floor(max(one,two)+1e-6))
   if(left>right)continue
   const startX=left-x
   let current=z+startX*zx+ry*zy
   if(!pixels){
    for(let i=py*width+left,finish=py*width+right;i<=finish;i++,current+=zx){
     if(current<depth[i])depth[i]=current
    }
    continue
   }
   let u=startX*ux+ry*uy,v=startX*vx+ry*vy
   for(let i=py*width+left,finish=py*width+right;i<=finish;i++,current+=zx,u+=ux,v+=vx){
    if(current>depth[i]||current< -1||current>1)continue
    depth[i]=current
    const o=i*4
    pixels[o]=r+u*dr+v*fr
    pixels[o+1]=g+u*dg+v*fg
    pixels[o+2]=bl+u*db+v*fb
    pixels[o+3]=opacity
   }
  }
 }
}

export function softwareRenderer(canvas){
 const ctx=canvas.getContext('2d',{alpha:true})
 if(!ctx)throw new Error('Canvas 2D unavailable')
 let image,depth,width,height,screen=new Float32Array(0)
 const modelView=new Matrix4(),clip=new Matrix4(),normals=new Matrix3()
 const toLight=new Matrix4(),lightTransform=new Matrix4(),origin=new Matrix4().makeTranslation(0,25,0)
 const lightVerts=new WeakMap()
 const lightMap=new Float32Array(lightSize*lightSize)
 function setSize(w,h,moving=false){
  w=max(1,w);h=max(1,h)
  // Bound fill rate on retina displays. Modest supersampling reduces jaggies
  // in the narrow split-view and phone layouts.
  const scale=moving?min(1,sqrt(270000/(w*h))):min(max(1.2,globalThis.devicePixelRatio||1),1.7,sqrt(590000/(w*h)))
  const nextW=max(1,round(w*scale)),nextH=max(1,round(h*scale))
  if(image&&width===nextW&&height===nextH)return
  canvas.width=width=nextW
  canvas.height=height=nextH
  image=ctx.createImageData(width,height)
  depth=new Float32Array(width*height)
 }
 function draw(g,mat,start,end,light){
  if(!mat?.visible||!mat.color||mat.isShadowMaterial||mat.opacity<=0||end<=start)return
  const required=g.attributes.position.count*6
  if(required>screen.length)screen=new Float32Array(required)
  shade(screen,g,mat,clip,normals,width,height,light,lightMap)
  const opacity=mat.transparent?round(255*mat.opacity):255
  raster(screen,g.index?.array,start,end,depth,image.data,width,height,opacity)
 }
 function render(scene,camera){
  if(!image)return
  image.data.fill(0)
  depth.fill(Infinity)
  scene.updateMatrixWorld()
  camera.updateMatrixWorld()
  lightMap.fill(Infinity)
  toLight.copy(camera.matrixWorldInverse).setPosition(0,0,0).multiply(origin).premultiply(lightBasis)
  scene.traverseVisible(obj=>{
   if(!obj.isMesh||obj.userData.skipSoftware||!obj.layers.test(camera.layers)||!(obj.castShadow||obj.receiveShadow))return
   const g=obj.geometry,p=g.attributes.position
   if(!p||obj.material?.visible===false||obj.material?.isShadowMaterial)return
   let verts=lightVerts.get(obj)
   if(!verts||verts.length<p.count*6){
    verts=new Float32Array(p.count*6)
    lightVerts.set(obj,verts)
   }
   projectLight(verts,p,lightTransform.multiplyMatrices(toLight,obj.matrixWorld))
   if(obj.castShadow){
    const start=g.drawRange.start,end=min(start+g.drawRange.count,g.index?.count??p.count)
    raster(verts,g.index?.array,start,end,lightMap,null,lightSize,lightSize,255)
   }
  })
  scene.traverseVisible(obj=>{
   if(!obj.isMesh||obj.userData.skipSoftware||!obj.layers.test(camera.layers))return
   const g=obj.geometry,mat=obj.material
   if(!g.attributes.position)return
   modelView.multiplyMatrices(camera.matrixWorldInverse,obj.matrixWorld)
   clip.multiplyMatrices(camera.projectionMatrix,modelView)
   normals.getNormalMatrix(modelView)
   const start=g.drawRange.start
   const end=min(start+g.drawRange.count,g.index?.count??g.attributes.position.count)
   const light=obj.receiveShadow?lightVerts.get(obj):null
   if(Array.isArray(mat)){
    for(const group of g.groups)draw(g,mat[group.materialIndex],max(start,group.start),min(end,group.start+group.count),light)
   }else draw(g,mat,start,end,light)
  })
  ctx.putImageData(image,0,0)
 }
 function dispose(){
  image=depth=null
  screen=new Float32Array(0)
  canvas.width=canvas.height=1
 }
 return {setSize,render,dispose}
}
