// CPU path for browsers without a WebGL2 context. The fitting camera is
// orthographic, so depth and shaded vertex colours vary linearly on screen.
import {filterThreads,shadeThread,textilePass,contact,backdropShadow} from './thread.js'
import {Matrix3, Matrix4, RGBAFormat, SRGBColorSpace, UnsignedByteType} from '../native/three.module.js'

const {abs,ceil,floor,max,min,round,sqrt}=Math
const gamma=new Float32Array(8193)
for(let i=0;i<gamma.length;i++){
 const v=i/8192
 gamma[i]=255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)
}
const encode=v=>gamma[min(8192,max(0,round(v*8192)))]

// Like the GPU sRGB sampler, filter neighbouring texels in linear light.
const linear=Float32Array.from({length:256},(_,i)=>{
 const v=i/255
 return v<=.04045?v/12.92:((v+.055)/1.055)**2.4
})
function mappedColor(image,pixels,o,x,y,red,green,blue){
 const {width,height,data}=image
 x=max(0,min(x,width-1))
 y=max(0,min(y,height-1))
 const left=floor(x),top=floor(y),u=x-left,v=y-top
 const a=4*(top*width+left),b=left+1<width?a+4:a
 const row=top+1<height?4*width:0
 const p=(1-u)*(1-v),q=u*(1-v),s=(1-u)*v,t=u*v
 for(let k=0;k<3;k++){
  const c=p*linear[data[a+k]]+q*linear[data[b+k]]+s*linear[data[a+row+k]]+t*linear[data[b+row+k]]
  pixels[o+k]=encode(c*(k===0?red:k===1?green:blue))
 }
}

// Depth map for the softbox, centred on the garment at shoulder height –25 cm.
// Its basis follows the view, keeping the front and rear equally readable.
const lightSize=448
const lightBasis=new Matrix4().set(
 .59,0,.807,0,
 .532,.752,-.389,0,
 .607,-.66,-.443,0,
 0,0,0,1
)
// A higher key keeps the cast shadow of the raised hood contiguous with
// the neck on the horizontal product surface.
const productLight=new Matrix4().set(
 .864,0,.503,0,
 .252,.866,-.432,0,
 .435,-.5,-.748,0,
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
 if(x<6||y<6||x>=lightSize-6||y>=lightSize-6)return 0
 const i=x+y*lightSize,z=verts[j+2]-.2
 // A soft light has a wider penumbra farther from the occluder. Spread
 // the samples and bias the outer rings to avoid self-shadowing a slope.
 // Use the same physical penumbra on the finer lighting mesh. The
 // outermost diagonal samples are over two cm away on the light plane.
 const near=z-.58/key,mid=z-1.32/key,far=z-3.15/key,d=lightSize
 const close=(map[i]<near)*2+(map[i-1]<mid)+(map[i+1]<mid)+(map[i-d]<mid)+(map[i+d]<mid)
 const middle=(map[i-3-d]<far)+(map[i+3+d]<far)+(map[i+1-3*d]<far)+(map[i-1+3*d]<far)
 const outer=(map[i-4+4*d]<far)+(map[i+4-4*d]<far)+(map[i+4+4*d]<far)+(map[i-4-4*d]<far)
 return (close*.075+middle*.075+outer*.0625)*min(1,(key-.07)*4)
}

// A larger emitter for print. A sloped surface should not cast a shadow
// on itself, so move each receiver along its slope by the tap radius.
// Feather the occlusion continuously across the penumbra of raised panels.
const taps=[]
let kernelWeight=0
for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){
 const dist=sqrt(x*x+y*y)
 if(dist>8||dist>2&&(x+y)%2)continue
 const weight=1/(1+.13*dist*dist)
 taps.push(y*lightSize+x,(dist+.55)*190/lightSize,weight)
 kernelWeight+=weight
}
function studioShadow(verts,j,map,key){
 if(key<.07)return 0
 const x=round(verts[j]),y=round(verts[j+1])
 if(x<8||y<8||x>=lightSize-8||y>=lightSize-8)return 0
 const i=x+y*lightSize,z=verts[j+2]-.2
 const slope=sqrt(max(0,1-key*key))/key
 let sum=0
 for(let k=0;k<taps.length;k+=3){
  const r=taps[k+1],delta=z-map[i+taps[k]]-r*slope
  if(delta>0)sum+=min(1,delta/(.47+1.05*r))*taps[k+2]
 }
 return sum*min(.76,(key-.07)*4)/kernelWeight
}

// The interactive path stores front and back colours, while Studio carries
// the smooth normal and two soft shadow factors for per-pixel lighting.
function shade(out,geometry,material,clip,normalMatrix,width,height,lightVerts,lightMap,textile,lightDirection,softShadow,atlas){
 const {position,normal,color,uv,neckLight}=geometry.attributes
 const p=position.array,n=normal?.array,c=material.vertexColors&&color?.array
 const q=clip.elements,m=normalMatrix.elements
 const base=material.color, br=base.r,bg=base.g,bb=base.b
 const rough=material.roughness??.85
 const specular=.008+.034*(1-rough)
 const lit=!material.isMeshBasicMaterial
 const offset=material.polygonOffset?material.polygonOffsetUnits*1e-6:0
 const xs=(width-1)*.5,ys=(height-1)*.5
 for(let i=0,j=0,v=0;i<p.length;i+=3,j+=9,v+=color?.itemSize||3){
  const x=p[i],y=p[i+1],z=p[i+2]
  out[j]=xs+(q[0]*x+q[4]*y+q[8]*z+q[12])*width*.5
  out[j+1]=ys-(q[1]*x+q[5]*y+q[9]*z+q[13])*height*.5
  out[j+2]=q[2]*x+q[6]*y+q[10]*z+q[14]+offset
  if(atlas){
   // MeshBasicMaterial has a single linear tint. Use the back-lighting
   // slots for UVs in texel coordinates, with row zero at v=0.
   const k=i/3
   out[j+3]=br*(c?color.getX(k):1)
   out[j+4]=bg*(c?color.getY(k):1)
   out[j+5]=bb*(c?color.getZ(k):1)
   out[j+6]=uv.getX(k)*atlas.width-.5
   out[j+7]=uv.getY(k)*atlas.height-.5
   continue
  }
  let nx=0,ny=0,nz=1
  if(lit&&n){
   const a=n[i],b=n[i+1],d=n[i+2]
   nx=m[0]*a+m[3]*b+m[6]*d
   ny=m[1]*a+m[4]*b+m[7]*d
   nz=m[2]*a+m[5]*b+m[8]*d
   const inv=1/(sqrt(nx*nx+ny*ny+nz*nz)||1)
   nx*=inv;ny*=inv;nz*=inv
  }
  if(textile){
   const key=-(lightDirection[2]*nx+lightDirection[6]*ny+lightDirection[10]*nz)
   out[j+3]=nx;out[j+4]=ny;out[j+5]=nz
   out[j+6]=lightVerts?softShadow(lightVerts,i*2,lightMap,key):0
   out[j+7]=lightVerts?softShadow(lightVerts,i*2,lightMap,-key):0
   continue
  }
  // A smooth normal can point past the silhouette of a visible triangle.
  // Choose one face orientation for ALL three corners in raster(), as
  // gl_FrontFacing does in the live viewport. A per-vertex sign switch
  // draws a dark triangular spike on otherwise continuous fabric.
  for(let k=j+3;k<=j+6;k+=3){
   let diffuse=1,sheen=0
   if(lit){
    // Wide softbox on the left, fill on the right and two grazing lights.
    const main=max(0,-.607*nx+.66*ny+.443*nz)
    const fill=max(0,.83*nx+.12*ny+.544*nz)
    const rim=max(0,abs(nx)*.77+ny*.42-nz*.46)
    const occlusion=lightVerts?softShadow(lightVerts,i*2,lightMap,main):0
    diffuse=(.27+.095*ny+.24*fill+.39*rim*rim)*(1-.19*occlusion)+.84*main*(1-.83*occlusion)
    const half=max(0,-.357*nx+.389*ny+.849*nz)
    const h2=half*half,h4=h2*h2
    sheen=(specular*h4*h4*h2+.017*rim*rim*rim)*(1-.65*occlusion)
   }
   out[k]=encode((br*diffuse+sheen)*(c?c[v]:1))
   out[k+1]=encode((bg*diffuse+sheen)*(c?c[v+1]:1))
   out[k+2]=encode((bb*diffuse+sheen)*(c?c[v+2]:1))
   if(neckLight){
    const o=i/3*4,light=neckLight.array,a=light[o+3]
    if(a>0)for(let channel=0;channel<3;channel++){
     out[k+channel]=encode((1-a)*linear[round(out[k+channel])]+a*light[o+channel])
    }
   }
   nx=-nx;ny=-ny;nz=-nz
  }
 }
}

// Scanline spans avoid testing entire bounding boxes for skinny seam triangles.
// Vertices are in pixel-centre space. Shared edges are included from both
// sides, avoiding cracks when a moving seam lands on an integer pixel.
function raster(s,index,start,end,depth,pixels,width,height,opacity,textile,atlas,contactMask,neck){
 const stride=pixels?9:6
 for(let t=start;t+2<end;t+=3){
  let a=(index?index[t]:t)*stride
  let b=(index?index[t+1]:t+1)*stride
  let c=(index?index[t+2]:t+2)*stride
  let flipped=false
  if(s[a+1]>s[b+1]){const k=a;a=b;b=k;flipped=!flipped}
  if(s[b+1]>s[c+1]){const k=b;b=c;c=k;flipped=!flipped}
  if(s[a+1]>s[b+1]){const k=a;a=b;b=k;flipped=!flipped}
  const x=s[a],y=s[a+1],ey=s[b+1],bottom=s[c+1]
  const first=max(0,ceil(y)),last=min(height-1,floor(bottom))
  if(first>last)continue
  const dx=s[b]-x,dy=ey-y,fx=s[c]-x,fy=bottom-y
  const det=dx*fy-fx*dy
  if(!(abs(det)>1e-7))continue
  const z=s[a+2],dz=s[b+2]-z,fz=s[c+2]-z
  // The canvas Y axis points down, so a front face has negative area
  // before the scanline sort. Light-map vertices only store coordinates.
  const back=pixels&&(det>0)!==flipped
  if(textile?.mark)textile.back=back
  const side=back&&!textile&&!atlas?6:3
  const r=s[a+side],g=s[a+side+1],bl=s[a+side+2]
  const dr=s[b+side]-r,dg=s[b+side+1]-g,db=s[b+side+2]-bl
  const fr=s[c+side]-r,fg=s[c+side+1]-g,fb=s[c+side+2]-bl
  const slope=fx/fy,upper=dy?dx/dy:0,lower=fy===dy?0:(fx-dx)/(fy-dy)
  const ux=fy/det,vx=-dy/det,uy=-fx/det,vy=dx/det
  const zx=dz*ux+fz*vx,zy=dz*uy+fz*vy
  const sa=a/9,sb=b/9,sc=c/9,sign=back?-1:1,sh=back?7:6
  if(textile)filterThreads(textile,sa,sb,sc,ux,vx,uy,vy)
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
    // Portrait lighting already includes occlusion. Do not darken the
    // same junction again in the final supersampled textile contact pass.
    if(contactMask&&!(py&1)&&!(i&1)){
     const blend=neck?(1-u-v)*neck[sa*4+3]+u*neck[sb*4+3]+v*neck[sc*4+3]:0
     contactMask[(py>>1)*(width>>1)+((i-py*width)>>1)]=atlas?255:round(255*blend)
    }
    const o=i*4
    if(textile){
     const occlusion=s[a+sh]*(1-u-v)+s[b+sh]*u+s[c+sh]*v
     shadeThread(textile,pixels,o,sa,sb,sc,u,v,sign*(r+u*dr+v*fr),
       sign*(g+u*dg+v*fg),sign*(bl+u*db+v*fb),occlusion)
     pixels[o+3]=opacity
     continue
    }
    if(atlas){
     const w=1-u-v
     mappedColor(atlas,pixels,o,w*s[a+6]+u*s[b+6]+v*s[c+6],w*s[a+7]+u*s[b+7]+v*s[c+7],
       r+u*dr+v*fr,g+u*dg+v*fg,bl+u*db+v*fb)
     pixels[o+3]=opacity
     continue
    }
    pixels[o]=r+u*dr+v*fr
    pixels[o+1]=g+u*dg+v*fg
    pixels[o+2]=bl+u*db+v*fb
    pixels[o+3]=opacity
   }
  }
 }
}

// Resolve four subpixels for product shots and print exports. Keep the
// interactive canvas on its original single-sample, bounded-cost path.
function resolve(source,target,w,h,occlude,mask){
 const row=w*8
 for(let y=0,k=0;y<h;y++){
  for(let x=0,i=y*2*row;x<w;x++,i+=8,k+=4){
   const a=source[i+3],b=source[i+7],c=source[i+row+3],d=source[i+row+7]
   const sum=a+b+c+d
   if(sum===0)continue
   const shade=occlude&&sum===1020?1-(1-occlude(i/4,x,y))*(1-mask[k/4]/255):1
   for(let j=0;j<3;j++){
    const q=i+j
    target[k+j]=shade*(a*source[q]+b*source[q+4]+c*source[q+row]+d*source[q+row+4])/sum
   }
   target[k+3]=sum/4
  }
 }
}
export function softwareRenderer(canvas,{antialias=false,backdrop=false}={}){
 const ctx=canvas.getContext('2d',{alpha:true})
 if(!ctx)throw new Error('Canvas 2D unavailable')
 let image,pixels,depth,contactMask,width,height,fabric,screen=new Float32Array(0)
 const modelView=new Matrix4(),clip=new Matrix4(),normals=new Matrix3()
 const toLight=new Matrix4(),lightTransform=new Matrix4(),origin=new Matrix4().makeTranslation(0,25,0)
 const basis=backdrop&&antialias?productLight:lightBasis
 const lightVerts=new WeakMap()
 const lightMap=new Float32Array(lightSize*lightSize)
 function setSize(w,h,moving=false){
  w=max(1,w);h=max(1,h)
  // Stills already resolve four samples per pixel. Preserve the requested
  // print dimensions independently of display density, capped at 1.45 MP.
  const scale=antialias?min(1,sqrt(1450000/(w*h)))
   :moving?min(1,sqrt(270000/(w*h)))
   :min(max(1.2,globalThis.devicePixelRatio||1),1.7,sqrt(590000/(w*h)))
  const nextW=max(1,round(w*scale)),nextH=max(1,round(h*scale))
  if(image&&canvas.width===nextW&&canvas.height===nextH)return
  canvas.width=nextW
  canvas.height=nextH
  image=ctx.createImageData(nextW,nextH)
  width=antialias?2*nextW:nextW
  height=antialias?2*nextH:nextH
  pixels=antialias?new Uint8ClampedArray(width*height*4):image.data
  contactMask=antialias?new Uint8Array(nextW*nextH):null
  depth=new Float32Array(width*height)
 }
 function draw(g,mat,start,end,light){
  if(!mat?.visible||!mat.color||mat.isShadowMaterial||mat.opacity<=0||end<=start)return
  const required=g.attributes.position.count*9
  if(required>screen.length)screen=new Float32Array(required)
  const print=mat.userData?.artwork?.map?.value&&g.attributes.chestPanel
  const textile=(antialias||g.userData.detailed||print)&&!mat.isMeshBasicMaterial&&(g.attributes.flatPos||Number.isInteger(g.userData.fabricIndex))
   ?textilePass(g,mat):null
  if(textile)fabric=true
  const map=mat.map
  const atlas=mat.isMeshBasicMaterial&&g.attributes.uv&&map?.isDataTexture&&!map.flipY&&
   map.type===UnsignedByteType&&map.format===RGBAFormat&&map.colorSpace===SRGBColorSpace&&map.image?.data?map.image:null
  shade(screen,g,mat,clip,normals,width,height,light,lightMap,textile,basis.elements,antialias?studioShadow:shadow,atlas)
  const opacity=mat.transparent?round(255*mat.opacity):255
  raster(screen,g.index?.array,start,end,depth,pixels,width,height,opacity,textile,atlas,contactMask,g.attributes.neckLight?.array)
 }
 function render(scene,camera){
  if(!image)return
  fabric=false
  pixels.fill(0)
  depth.fill(Infinity)
  scene.updateMatrixWorld()
  camera.updateMatrixWorld()
  lightMap.fill(Infinity)
  toLight.copy(camera.matrixWorldInverse).setPosition(0,0,0).multiply(origin).premultiply(basis)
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
  if(antialias){
   image.data.fill(0)
   const pitch=camera.isOrthographicCamera?(camera.top-camera.bottom)/camera.zoom/height:0
   const ao=fabric&&pitch>0?contact(depth,width,height,(camera.far-camera.near)/2,pitch):null
   resolve(pixels,image.data,canvas.width,canvas.height,ao,contactMask)
   if(backdrop&&ao)backdropShadow(image.data,canvas.width,canvas.height,2*pitch)
  }
  ctx.putImageData(image,0,0)
 }
 function dispose(){
  pixels=image=depth=contactMask=null
  screen=new Float32Array(0)
  canvas.width=canvas.height=1
 }
 return {setSize,render,dispose}
}
