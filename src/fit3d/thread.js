import {sampleMark} from './artwork.js'
import {threadFace,fabricWeave} from '../fabricLibrary.js'

// Still renderer. The repeat size is in centimetres in the unstretched cloth,
// so changing view, print size or mesh tessellation never moves the yarn.
const {abs,max,min,floor,sqrt,sin,cos,atan2}=Math
const tau=2*Math.PI
const tiles=[]
function threads(id){
 const [width,nap,knit,twill,lint,heather]=threadFace(id)
 const {plain=0,ridge=0,grid=0}=fabricWeave(id)
 const sizes=[]
 let seed=id+83143
 function noise(){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return seed/2147483648-1
 }
 const repeat=256,grain=new Float32Array(repeat*repeat)
 for(let i=0;i<grain.length;i++)grain[i]=noise()
 const value=(x,y)=>grain[(x&255)+((y&255)<<8)]
 const tile=new Float32Array(grain.length)
 // Independent sections of spun yarn interrupt the repeated run of
 // stitches. Keep each field periodic across the edge of the sample.
 for(let y=0,i=0;y<repeat;y++)for(let x=0;x<repeat;x++,i++){
  const u=x/repeat,v=y/repeat
  const a=u*32+.046*sin(9*tau*v)+.019*cos(27*tau*v)
  const b=v*40+.06*sin(4*tau*u)+.03*sin(14*tau*u)
  const wale=a-floor(a)-.5
  const loop=cos(tau*(b-1.23*abs(wale)))
  const stitch=.61*loop+.29*cos(tau*wale)-.25*cos(2*tau*wale)
  const bias=.81*cos(tau*64*(u+v))+.19*cos(tau*64*(u-v))
  let fleck=0
  for(let j=-7;j<=7;j++)fleck+=value(x+j,y)
  const fibre=.67*value(x,y)+.27*value(x+1,y)+.25*value(x,y-1)
  let tone=knit*stitch+twill*bias+lint*fibre+heather*fleck*.26
  if(plain)tone+=plain*cos(tau*48*u)*cos(tau*48*v)
  if(ridge)tone+=ridge*cos(tau*40*u)
  if(grid)tone+=grid*(cos(tau*16*u)+cos(tau*16*v))
  tile[i]=tone
 }
 // Pre-filter in linear light. Adjacent levels are chosen by the length of
 // one screen sample projected into the undeformed panel.
 let prev=tile
 for(let size=repeat;size>=2;size>>=1){
  sizes.push({tile:prev,mask:size-1,size,scale:size/(2*width)})
  const next=new Float32Array(size*size/4)
  for(let y=0,j=0;y<size;y+=2)for(let x=0;x<size;x+=2){
   const i=y*size+x
   next[j++]=(prev[i]+prev[i+1]+prev[i+size]+prev[i+size+1])*.25
  }
  prev=next
 }
 return {nap,sizes}
}
function sample(grid,x,y){
 const {tile,size,mask,scale}=grid
 const u=x*scale,v=y*scale,i=floor(u),j=floor(v),s=u-i,t=v-j
 const l=i&mask,r=(i+1)&mask,a=(j&mask)*size,b=((j+1)&mask)*size
 return (tile[a+l]*(1-s)+tile[a+r]*s)*(1-t)+(tile[b+l]*(1-s)+tile[b+r]*s)*t
}

export function textilePass(g,mat){
 const {color,flatPos,position,normal,ribs}=g.attributes
 const requested=g.userData.fabricIndex
 const id=Number.isInteger(requested)&&threadFace(requested)?requested:0
 const {nap,sizes}=tiles[id]??=threads(id)
 const c=mat.vertexColors&&color?.array,p=(flatPos||position).array,n=normal?.array
 const stride=flatPos?.itemSize||3
 const rgb=mat.color
 // Dark dyed yarn catches a broad, low-intensity reflection from the pile.
 // Tint this scattered light at the source to retain the dye hue.
 const scattering=1+.16*max(0,1-max(rgb.r,rgb.g,rgb.b)*4)
 const tailoring=g.userData.detailed?g.attributes.tailoring?.array:null
 const chest=g.attributes.chestPanel?.array
 const mark=chest&&mat.userData?.artwork?.map?.value?mat.userData.artwork:null
 return {mark,chest,ink:mark?new Float32Array(4):null,tailoring,secondary:mat.userData?.secondary,sizes,nap,terry:id===0,trim:g.userData.terryTrim,c,sewing:g.attributes.sewing?.array,step:color?.itemSize||3,p,stride,n,ribs:ribs?.array,flat:stride===2||g.userData.flatPanel,
  red:rgb.r*scattering,green:rgb.g*scattering,blue:rgb.b*scattering,grid:sizes[0],coarse:sizes[0],blend:0,ribFilter:0}
}

// UV derivatives and the angular footprint of a rib are constant on an
// orthographically projected triangle. Unwrap the unit circle locally to
// avoid a band of blurred threads at the closing seam.
export function filterThreads(pass,a,b,c,ux,vx,uy,vy){
 const {p,stride,ribs,sizes}=pass
 let area=0
 for(let k=0;k<(pass.flat?2:3);k++){
  const du=p[stride*b+k]-p[stride*a+k],dv=p[stride*c+k]-p[stride*a+k]
  const x=du*ux+dv*vx,y=du*uy+dv*vy
  area+=x*x+y*y
 }
 const span=sizes[0].scale*sqrt(.5*area)
 const mip=min(sizes.length-1,max(0,Math.log2(span)-.18)),level=floor(mip)
 if(pass.tailoring)pass.pitch=span/sizes[0].scale
 pass.grid=sizes[level]
 pass.coarse=sizes[min(sizes.length-1,level+1)]
 pass.blend=mip-level
 pass.ribFilter=pass.pairFilter=0
 if(!ribs)return
 a*=4;b*=4;c*=4
 const mask=max(ribs[a],ribs[b],ribs[c])
 if(mask<.15)return
 const x=ribs[a+1]+ribs[b+1]+ribs[c+1],y=ribs[a+2]+ribs[b+2]+ribs[c+2]
 const du=(ribs[b+2]-ribs[a+2])*x-(ribs[b+1]-ribs[a+1])*y
 const dv=(ribs[c+2]-ribs[a+2])*x-(ribs[c+1]-ribs[a+1])*y
 const dx=du*ux+dv*vx,dy=du*uy+dv*vy
 const count=max(ribs[a+3],ribs[b+3],ribs[c+3])
 const rate=sqrt(dx*dx+dy*dy)*count*3/(tau*max(.01,x*x+y*y))
 pass.ribFilter=min(1,max(0,(.31-rate)*6))
 pass.pairFilter=min(1,max(0,(.19-rate)*12))
}

// Compress the shoulder gently so that a fold on cream cloth still has
// bright yarn detail. Keep dark fabric away from the tone-mapping curve.
const clip=x=>x<.69?x:1-.0961/(x-.38)
const gamma=new Float32Array(16385)
for(let i=0;i<gamma.length;i++){
 const x=clip(i/8192)
 gamma[i]=255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055)
}
const encode=v=>gamma[max(0,min(16384,(v*8192+.5)|0))]

export function shadeThread(pass,pixels,o,a,b,c,u,v,nx,ny,nz,shadow){
 const {p,stride,n,ribs,grid,coarse,blend}=pass,w=1-u-v
 const ia=a*stride,ib=b*stride,ic=c*stride
 const x=p[ia]*w+p[ib]*u+p[ic]*v,y=p[ia+1]*w+p[ib+1]*u+p[ic+1]*v
 let yarn=sample(grid,x,y)
 if(blend>.015)yarn+=(sample(coarse,x,y)-yarn)*blend
 if(!pass.flat&&n){
  // Smooth triplanar projection in object coordinates for worn garments.
  const wx=n[ia]*w+n[ib]*u+n[ic]*v,wy=n[ia+1]*w+n[ib+1]*u+n[ic+1]*v
  const z=p[ia+2]*w+p[ib+2]*u+p[ic+2]*v
  if(abs(wx)>.12)yarn+=(sample(grid,z,y)-yarn)*wx*wx
  if(abs(wy)>.12)yarn+=(sample(grid,x,z)-yarn)*wy*wy
 }
 // Yarn thickness varies along the course. Use a longer repeat for
 // these small differences so there is detail even when individual loops
 // disappear at screen resolution. Coordinates are in the cloth, not pixels.
 if(pass.terry)yarn+=.29*sample(pass.sizes[1],.287*x+.014*y,.41*y-.002*x)
 if(pass.ribFilter>0){
  const i=4*a,j=4*b,k=4*c
  const mask=ribs[i]*w+ribs[j]*u+ribs[k]*v
  if(mask>.22){
   const co=ribs[i+1]*w+ribs[j+1]*u+ribs[k+1]*v
   const si=ribs[i+2]*w+ribs[j+2]*u+ribs[k+2]*v
   const frequency=max(ribs[i+3],ribs[j+3],ribs[k+3])
   const t=cos(atan2(si,co)*frequency-.4)
   const wale=pass.trim?.238*t-.164*(2*t*t-1)*pass.pairFilter:.305*t-.072*(2*t*t-1)
   yarn+=pass.ribFilter*min(1,(mask-.22)*1.55)*(wale-.44*yarn)
  }
 }
 const inv=1/sqrt(max(.0001,nx*nx+ny*ny+nz*nz))
 nx*=inv;ny*=inv;nz*=inv
 const key=-.607*nx+.66*ny+.443*nz,fill=max(0,.83*nx+.12*ny+.544*nz)
 const rim=max(0,abs(nx)*.77+ny*.42-nz*.46)
 const wrap=max(0,key+.12)/1.12
 const diffuse=(.188+.076*ny+.217*fill+.396*rim*rim)*(1-.31*shadow)+1.19*wrap*(1-.89*shadow)
 const graze=1-min(1,abs(nz))
 const facing=max(0,-.39*nx+.412*ny+.822*nz)
 const lobe=facing*facing*facing
 const pile=pass.terry?.038+1.36*graze*graze+.47*lobe*lobe*(1+.4*yarn):.06+1.2*graze*graze+.33*lobe*lobe
 const nap=pass.nap*pile*(.25+.75*diffuse)*(1-.57*shadow)
 if(pass.sewing){
  const s=pass.sewing,dist=w*s[a]+u*s[b]+v*s[c]
  if(pass.trim&&dist<1.11){
   yarn+=.41*max(0,1-abs(dist-.77)/.123)-.27*max(0,1-abs(dist-.88)/.18)
  }
  if(dist<.65){
   const ridge=max(0,1-abs(dist-.34)/.124)
   const groove=max(0,1-abs(dist-.42)/.18)
   yarn+=.53*ridge-.37*groove-.39*max(0,1-dist/.2)
  }
 }
 const tone=1+yarn
 let dr=pass.red,dg=pass.green,db=pass.blue
 // Match the live dye, zipper tape and slider in product and on-body
 // photographs. Coordinates are affine over the visible triangle.
 const f=pass.tailoring
 if(f){
  const i=4*a,j=4*b,k=4*c
  const s=f[i]*w+f[j]*u+f[k]*v
  const aa=min(.42,max(.055,.59*pass.pitch))
  if(s>-aa){
   const mix=min(1,.5+.5*s/aa),accent=pass.secondary
   dr+=(accent.r-dr)*mix;dg+=(accent.g-dg)*mix;db+=(accent.b-db)*mix
  }
  const x=f[i+1]*w+f[j+1]*u+f[k+1]*v
  if(x<1.5){
   const y=f[i+2]*w+f[j+2]*u+f[k+2]*v
   const remaining=f[i+3]*w+f[j+3]*u+f[k+3]*v
   if(min(y,remaining)>=-.002){
    const tape=1-.74*min(1,max(0,.5+(.81-x)*.5/aa))
    const teeth=min(1,max(0,.5+(.29-x)*.5/aa))
    const chain=.28+.13*cos(y*19.63)*min(1,max(0,(.24-pass.pitch)/.16))
    const pull=min(1,max(0,.5+(.50-x)*.5/aa))*min(1,max(0,(1.36-abs(y-1.62))/.23))
    const metal=chain*teeth*(1-pull)+(.32+.21*cos(7.5*x))*pull
    const shell=tape*(1-teeth)*(1-pull)
    dr=dr*shell+metal;dg=dg*shell+metal;db=db*shell+metal
   }
  }
 }
 if(pass.mark&&!pass.back){
  const {chest,ink,mark}=pass
  // The laid-out pattern measures down from the shoulder, whereas the
  // on-body rest mesh uses positive Y up.
  if(chest[a]*w+chest[b]*u+chest[c]*v>.99&&sampleMark(mark,x,pass.flat?-y:y,ink)){
   dr=dr*(1-ink[3])+ink[0]
   dg=dg*(1-ink[3])+ink[1]
   db=db*(1-ink[3])+ink[2]
  }
 }
 let red=tone*(dr*diffuse+nap),green=tone*(dg*diffuse+nap),blue=tone*(db*diffuse+nap)
 const color=pass.c
 if(color){
  a*=pass.step;b*=pass.step;c*=pass.step
  red*=color[a]*w+color[b]*u+color[c]*v
  green*=color[a+1]*w+color[b+1]*u+color[c+1]*v
  blue*=color[a+2]*w+color[b+2]*u+color[c+2]*v
 }
 pixels[o]=encode(red)
 pixels[o+1]=encode(green)
 pixels[o+2]=encode(blue)
}

// Estimate the angle subtended by the two horizons on opposite sides of a
// point. A constant slope cancels out, but cloth above a pocket or in the
// crease of a fold occludes ambient light. Distances are in cm, including
// when the camera is zoomed for a detail crop.
function horizon(z,d,r,scale){
 const dz=(z-d)*scale
 return dz/sqrt(dz*dz+r*r)*max(0,1-abs(dz)*.105)
}
export function contact(depth,width,height,scale,pitch){
 const pairs=[]
 function pair(x,y,weight){
  const dx=Math.round(x/pitch),dy=Math.round(y/pitch)
  if(!dx&&!dy)return
  const r=sqrt(dx*dx+dy*dy)*pitch
  pairs.push({dx:abs(dx),dy:abs(dy),offset:dy*width+dx,r,weight})
 }
 pair(.2,0,.13);pair(0,.2,.13)
 pair(.36,.36,.096);pair(-.36,.36,.096)
 pair(1.12,.25,.089);pair(-.25,1.12,.089)
 pair(1.75,2.12,.081);pair(-2.12,1.75,.081)
 return (i,x,y)=>{
  const z=depth[i],w=min(x*2,width-1-x*2),h=min(y*2,height-1-y*2)
  let blocked=0
  for(let j=0;j<pairs.length;j++){
   const {dx,dy,offset,r,weight}=pairs[j]
   if(w<dx||h<dy)continue
   if(!Number.isFinite(depth[i+offset])||!Number.isFinite(depth[i-offset]))continue
   const angle=horizon(z,depth[i+offset],r,scale)+horizon(z,depth[i-offset],r,scale)
   blocked+=weight*max(0,angle-.095)
  }
  return 1-min(.48,blocked)
 }
}

// A product laid out on a neutral surface has a close contact shadow and a
// wider penumbra from the left softbox. Filter only coverage, at half
// resolution. Each pass transposes so that both axes use a sliding sum.
function box(src,out,w,h,r){
 const inv=1/(2*r+1)
 for(let y=0;y<h;y++){
  const first=y*w
  let sum=0
  for(let x=0;x<min(w,r);x++)sum+=src[first+x]
  for(let x=0;x<w;x++){
   if(x+r<w)sum+=src[first+x+r]
   if(x>r)sum-=src[first+x-r-1]
   out[x*h+y]=sum*inv
  }
 }
}
function blur(mask,w,h,r,scratch){
 const field=mask.slice()
 for(let i=0;i<3;i++){
  box(field,scratch,w,h,r)
  box(scratch,field,h,w,r)
 }
 return field
}
function shadowAt(field,w,h,x,y){
 const a=floor(x),b=floor(y),t=x-a,u=y-b,i=b*w+a
 if(a<0||b<0||a>=w-1||b>=h-1)return 0
 return (field[i]*(1-t)+field[i+1]*t)*(1-u)+(field[i+w]*(1-t)+field[i+w+1]*t)*u
}
export function backdropShadow(data,width,height,pitch){
 const w=Math.ceil(width/2),h=Math.ceil(height/2)
 const mask=new Float32Array(w*h),scratch=new Float32Array(w*h)
 for(let y=0,i=3;y<height;y++)for(let x=0;x<width;x++,i+=4){
  mask[(y>>1)*w+(x>>1)]+=data[i]/1020
 }
 const scale=min(1/(2*pitch),w/32,h/32)
 const close=blur(mask,w,h,max(1,Math.round(.35*scale)),scratch)
 const soft=blur(mask,w,h,max(1,Math.round(1.31*scale)),scratch)
 for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++,i+=4){
  const a=data[i+3]/255
  if(a===1)continue
  const u=x*.5-.25,v=y*.5-.25
  const opacity=.265*shadowAt(close,w,h,u-.21*scale,v-.28*scale)
   +.178*shadowAt(soft,w,h,u-.79*scale,v-.94*scale)
  const shadow=opacity*(1-a)
  if(shadow<.00196)continue
  const sum=a+shadow
  data[i]=(data[i]*a+33*shadow)/sum
  data[i+1]=(data[i+1]*a+29*shadow)/sum
  data[i+2]=(data[i+2]*a+33*shadow)/sum
  data[i+3]=sum*255
 }
}
