import {fabricResponse} from './calibration.js'
import {heavyTerry} from './hoodie.js'
import {BufferGeometry,BufferAttribute,DynamicDrawUsage} from '../native/three.module.js'

const {abs,min,max,sqrt,cos,sin,PI,exp}=Math
const bell=x=>exp(-x*x)
const smooth=x=>(x=max(0,min(1,x)),x*x*(3-2*x))
// A narrow valley and an adjacent rolled lip, measured in pattern cells.
// Each relief is anchored in the cloth so it follows a pull or a resize.
const crease=x=>.54*bell(x+1.24)-bell(x)

function bodice(kind,u,v,fabric){
 const tee=kind==='tee',knit=kind==='sweater'
 const a=u*PI/24,side=sin(a),front=cos(a)
 const x=Math.asin(side)*24/PI,d=abs(x)
 // Fan from the armhole, then hang from the chest into the free hem.
 const axilla=crease((v-15.6+.93*d+.16*x*front-.05*(d-5)**2)/1.12)*bell((d-5.8)/2.42)
 const pull=crease((v-19.2+.92*d-.88*side)/1.16)*bell((d-6.7)/3)
 // The sample spacing sets the width of a free fold and measured
 // angular variation breaks the symmetry at left and right tension points.
 const {spacing,skew}=fabric
 const drift=(.32+skew)*sin(.31*v+front)+.44*front
 const fall=crease((x-3.44-drift-.103*(v-17))/(.86*spacing))*bell((v-20.5)/7.4)
           +.91*crease((x+4.65+.17*(v-19)-.74*front)/(1.04*spacing))*bell((v-19.6)/6.8)
 const waist=tee?
     .65*crease((x+1.1-.24*(v-21))/.85)*bell((v-25)/5)
   : crease((v-23.7+.30*x+.053*x*x-.67*front)/(knit?1.08:1.38))*bell((x-2.6)/4.8)
    +.87*crease((v-23.8-.17*x-.66*front)/.96)*bell((x+5.7)/3.7)
 const tuck=tee?
    .36*crease((x-1.03+.14*(v-18)+.3*front)/.77)*bell((v-20.3)/5.7)
   : .4*crease((v-21.6-.38*x+.09*x*x+skew*front)/(.86*spacing))*bell((x+2)/3.35)
 const shoulder=.27*crease((v-10.35+.6*d-.77*side)/(spacing*.92))*bell((d-4.7)/2.2)
 const sideFold=crease((v-19.6+1.26*front+.64*side)/1.34)*bell((d-9)/3)
 // A wide dropped armhole sends two unequal pulls into the side seam.
 // The lower one turns into a longer flute, then breaks above the rib.
 const loop=fabric.terry&&fabric.terry*(
     .49*crease((v-18.7+1.04*d-.047*(d-5)**2+.81*side)*1.23)*bell((d-5.6)/2.58)
    +.59*crease((d-6.8+.164*(v-17)+.7*side+.4*front)/(.78*spacing))*bell((v-18.1)/5.5)
    +.42*crease((x+2.38+.22*(v-16)-.19*front)/(.8*spacing))*bell((v-16)/3.65)
    +.58*crease((v-23.4+.29*x+.021*x*x+.57*front)/(.91*spacing))*bell((x+4.65)/3.67)
    +.56*crease((d-6.75-.34*(v-23)+.47*side)/.64)*bell((v-23)/2.65)
    +.73*crease((v-23.8-.6*side+.37*x+.054*x*x-.27*front)/.78)*bell((x+6.8)/2.5)
    +.79*crease((v-24.7+.83*side+.03*(x-5)**2-.41*front)/.69)*bell((x-6)/2.6)
    +.61*crease((v-19.1-.52*x-.63*side+.53*front)/.74)*bell((x-6.65)/2.2)
    +.31*crease((x-.98-.195*v-.011*(v-15)**2+.41*front)/.96)*bell((v-12.4)/4.82)
    +.31*crease((v-16.2-.73*x-.018*x*x+.35*front)/.79)*bell((x+4.22)/3.2)
    +.45*crease((v-24.3-.08*x+.39*front+.24*sin(.71*x))/.72)*bell((x-3.8)/4.2))
 return smooth((v-5)/3)*smooth(((tee?29:26)-v)/2.6)*
   ((shoulder+(.38+.078*side)*axilla+(.39-.098*side)*pull+(tee?.70:.64)*fall+.62*waist+tuck+loop)*smooth((12-d)/4.8)+.35*sideFold)
}
function arm(kind,u,v,side,fabric){
 const a=(u-5)*PI/16,c=cos(a),s=-sin(a)
 if(kind==='tee'){
  const fold=crease((v-4.65+2.64*c+.36*side+.4*s)/1.12)
  const hang=crease((c-.41+.079*v+.13*side)/.28)*bell((v-5.3)/3.5)
  return (.29*fold+.21*hang)*s*s*smooth(v/3)*smooth((9-v)/2.5)
 }
 const width=fabric.spacing
 const elbow=crease((v-9.85+1.84*c-.52*s+.48*side)/(1.01*width))
            +.69*crease((v-11.9-.92*c+.55*s+.27*side)/(.93*width))
 const wrist=crease((v-15.42-1.15*c+.61*s-.49*side)/(.93*width))
 const pinch=crease((v-13.6+1.49*c-.38*side)/(.87*width))*bell((c-.16)/.8)
 const fall=crease((c+.15-.074*v+.11*side)/.39)*bell((v-5.8)/3.5)
 // Keep the outer arm taut. The elbow hinge compresses the front,
 // and surplus length forms a rolling pair of tucks at the cuff.
 const loop=fabric.terry&&fabric.terry*(
     .44*crease((v-10.4+1.35*c-.25*s+.6*side)/(.76*width))*smooth((s+.51)/1.39)
    +.46*crease((c+.24-.046*v+.15*side)/.23)*bell((v-5.1)/3.2)*s*s
    +.39*crease((v-4.6+1.1*c-.37*side+.82*s)/.73)*smooth((.67-c)/1.31)
    +.47*crease((c-.27+.16*side+.06*(v-6))/.19)*bell((v-5)/2.6)*s*s
    +.57*crease((v-7.7+.25*side+(2.4+.92*side)*c+.8*s)/.82)*bell((c+.32)/.54)*s*s
    +.74*crease((v-13.7-(1.73-.35*side)*c+.36*s+.74*side)/(.72*width))*smooth((.95-c)/1.03)
    +.47*crease((v-15+1.47*c+.3*s-.54*side)/.74)*smooth((c+.4)/.67)*s*s
    +.85*crease((v-16.8+2.08*c+.67*s-.42*side)/(.67*width))*smooth((c+.7)/.97)
    +.61*crease((c-.34+.11*(v-16)-.11*side)/.21)*bell((v-16.6)/1.42)*s*s
    +.87*crease((c+.43-.09*(v-15)+.08*side)/.22)*bell((v-16.6)/1.8)*s*s)
 return smooth((v-1)/3)*smooth((18-v)/1.9)*
   ((.31+.15*s)*elbow+.51*wrist+.24*pinch+.32*fall*s*s+loop)
}
function seat(u,v){
 const a=u*PI/24,c=cos(a),x=sin(a)
 const pleat=crease((abs(x)-.57+.037*(v-7)+.05*x)/.134)
 const hip=crease((v-13.4+3.8*abs(x)-.47*x)/1.12)
 return smooth((v-3)/2.3)*smooth((16-v)/3)*(.26*pleat*bell((v-6.4)/3.6)+.27*hip*c*c)
}
function leg(u,v,side){
 const a=(u-12)*PI/18,c=cos(a),s=-sin(a)
 const seat=crease((v-3.2+1.48*c-.36*side)/1.03)*s*s
 const line=crease((c-.35+.12*sin(v*.39+side))/.26)*bell((v-15)/10)*s*s
 const knee=crease((v-13.75-2.06*c+.41*side)/1.18)
           +.6*crease((v-11.7+.83*c-.43*s+.52*side)/1.08)
 const ankle=crease((v-25.7+1.89*c-.31*side)/1.13)
            +.68*crease((v-23.4-1.54*c-.53*s)/1.34)
 return smooth(v/2.7)*smooth((29-v)/2.6)*
   (.36*seat+.47*line+(.41-.18*s)*knee+(.56+.15*s)*ankle)
}

// Split each triangle for lighting only. All new samples are shared edge
// midpoints on the solved triangles, never offset into an adjacent layer.
// Keep the original topology for the solver, seam anchors and ray picking.
function samplingGrid(source,spec){
 const size=source.attributes.position.count,indices=source.index.array
 const g=new BufferGeometry(),map=new Map(),ends=[],tri=[],parents=[]
 // Keep flat trims, seam rings and the folded hood at native resolution.
 // In particular a compressed rib can be folded closer than the rounding
 // error of a new midpoint. Split only edges touching wrinkle samples.
 const active=new Uint8Array(size)
 const mark=(rows,from,end)=>{
  for(let r=from;r<end;r++)for(const id of rows[r])if(id>=0)active[id]=1
 }
 if(spec.kind==='pants'){
  mark(spec.seat,4,16)
  for(const rows of spec.legs)mark(rows,1,29)
 }else{
  mark(spec.torso,6,spec.kind==='tee'?29:26)
  for(const rows of spec.sleeves)mark(rows,1,spec.kind==='tee'?9:18)
 }
 function midpoint(a,b){
  if(!active[a]&&!active[b])return -1
  const key=min(a,b)*size+max(a,b)
  if(map.has(key))return map.get(key)
  const id=size+ends.length/2
  map.set(key,id)
  ends.push(a,b)
  return id
 }
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2]
  const x=midpoint(a,b),y=midpoint(b,c),z=midpoint(a,c)
  // A single active corner splits two edges. Share both midpoints
  // with its neighbours and triangulate the remaining trapezoid.
  if(x<0&&y<0&&z<0)tri.push(a,b,c)
  else if(x<0)tri.push(c,z,y,z,a,b,z,b,y)
  else if(y<0)tri.push(a,x,z,x,b,c,x,c,z)
  else if(z<0)tri.push(b,y,x,y,c,a,y,a,x)
  else tri.push(a,x,z,x,b,y,z,y,c,x,y,z)
  while(parents.length<tri.length/3)parents.push(i/3)
 }
 const count=size+ends.length/2
 g.setIndex(tri)
 g.userData.sourceFaces=new Uint32Array(parents)
 for(const [key,attr] of Object.entries(source.attributes)){
  const a=new BufferAttribute(new Float32Array(count*attr.itemSize),attr.itemSize)
  g.setAttribute(key,a.setUsage(DynamicDrawUsage))
 }
 const edges=new Uint32Array(ends)
 function interpolate(key){
  const attr=g.attributes[key],k=attr.itemSize,dst=attr.array,src=source.attributes[key].array
  dst.set(src)
  for(let i=0,j=src.length;i<edges.length;i+=2){
   const a=edges[i]*k,b=edges[i+1]*k
   for(let c=0;c<k;c++)dst[j++]=.5*(src[a+c]+src[b+c])
  }
  attr.needsUpdate=true
 }
 return {g,edges,interpolate,size,count}
}

export function wrinkleSurface(spec,source){
 const {g,edges,interpolate,size,count}=samplingGrid(source,spec)
 const {kind}=spec,pants=kind==='pants'
 const panels=[],uv=[],deriv=new Float32Array(3*count)
 const neighbors=new Int32Array(size*4),directions=new Float32Array(6*size)
 const strengths=new Float32Array(count),weights=new Float32Array(count)
 const cavity=kind==='hoodie'?new Float32Array(size):null
 function register(rows,shape,start=0){
  const n=rows[0].length,panel=panels.length
  panels.push({shape,n})
  for(let r=start;r<rows.length;r++)for(let j=0;j<n;j++){
   const id=rows[r][j]
   if(id<0)continue
   uv[id]={u:j,v:r,panel}
   const store=(k,i)=>neighbors[id*4+k]=3*(i>=0?i:id)
   store(0,rows[r][(j+n-1)%n]);store(1,rows[r][(j+1)%n])
   store(2,rows[r-1]?.[j]);store(3,rows[r+1]?.[j])
  }
 }
 let response
 if(pants)register(spec.seat,seat)
 else register(spec.torso,(u,v)=>bodice(kind,u,v,response))
 for(const [idx,rows] of (pants?spec.legs:spec.sleeves).entries()){
  const side=idx*2-1
  register(rows,(u,v)=>pants?leg(u,v,side):arm(kind,u,v,side,response),1)
 }
 // Sample derivatives in cloth coordinates. Reuse across every pose,
 // including size edits. Only a change to the swatch requires resampling.
 function sample(fabric){
  if(response?.spacing===fabric.spacing&&response?.skew===fabric.skew&&response?.terry===fabric.terry)return
  response=fabric
  for(let id=0;id<count;id++){
   const i=2*(id-size),a=uv[i<0?id:edges[i]],b=uv[i<0?id:edges[i+1]]
   if(!a||!b||a.panel!==b.panel)continue
   const {shape,n}=panels[a.panel]
   const u=(a.u+b.u+(abs(a.u-b.u)>n/2?n:0))/2,v=(a.v+b.v)/2
   const k=3*id,step=.18
   deriv[k]=(shape(u+step,v)-shape(u-step,v))/(2*step)
   deriv[k+1]=(shape(u,v+step)-shape(u,v-step))/(2*step)
   deriv[k+2]=min(0,shape(u,v))
   // Cuffs and trouser openings use positive weights. Use the opposite
   // sign for the waistband so the two regions respond independently.
   weights[id]=pants&&a.panel&&v>20?smooth((v-20)/3):
               fabric.terry*(a.panel?smooth((v-11)/4):-smooth((v-17)/6))
  }
 }
 interpolate('ribs')
 const tone=new Float32Array(3*count)
 interpolate('color')
 tone.set(g.attributes.color.array)
 const rest=new Float32Array(2*size),compression=new Float32Array(size)
 function span(p,a,b){
  const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
  return sqrt(x*x+y*y+z*z)
 }
 function style(d,next,printed){
  if(printed&&!g.attributes.chestPanel){
   // Mark only the front panel, including its subdivision vertices.
   // The pocket, sleeves, back and hood can overlap it in rest space.
   const mask=new Float32Array(size)
   for(const row of spec.torso)for(let j=0;j<=8;j++){
    if(row[j]>=0)mask[row[j]]=1
   }
   source.setAttribute('chestPanel',new BufferAttribute(mask,1))
   g.setAttribute('chestPanel',new BufferAttribute(new Float32Array(count),1))
   interpolate('chestPanel')
  }
  if(g.attributes.tailoring&&g.userData.detailed)interpolate('tailoring')
  if(next){
   interpolate('flatPos')
   if(g.attributes.sewing)interpolate('sewing')
   for(let i=0;i<rest.length;i++)rest[i]=span(next.rest,neighbors[i*2],neighbors[i*2+1])
  }
  const m=d.dims
  const fabric=fabricResponse(d)
  fabric.terry=cavity?heavyTerry(d):0
  sample(fabric)
  const ease=pants?m.hip-d.bodyHip:m.chest-d.body
  const slack=.42+.68*smooth((ease+4)/(pants?16:25))
  const amplitude=slack*fabric.depth
  // A shorter sleeve or a wider cuff releases compression above the
  // wrist. Change only amplitudes while dragging a measurement handle.
  const stack=pants?smooth((m.inseam-73)/6):fabric.terry?
   .39+.94*smooth((m.sleeve-43)/16)*(1-smooth((m.cuff-10)/7)):0
  // A taut or cropped shell has less cloth to gather at the waist.
  const waist=fabric.terry?.44+.56*smooth((m.hem-d.body+2)/25)*smooth((m.length-m.band-41)/22):1
  for(let i=0;i<count;i++){
   const w=weights[i]
   strengths[i]=amplitude*(1-abs(w)*(1-(w<0?waist:stack)))
  }
 }
 // Transform pattern gradients by the live cloth tangents. Stretch irons
 // out relief along that axis, compression deepens it. Suppress the detail
 // where a tight fold collapses either span.
 function update(smoothFit=false){
  interpolate('position');interpolate('normal')
  const p=source.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array
  if(smoothFit){
   // Preserve knit grain, sewing and panel colours. The drape pass alone
   // supplies the large folds, compression shadows and puckered normals.
   for(let i=0;i<count;i++){
    const k=i*3
    c[k]=c[k+1]=c[k+2]=tone[k]
   }
   g.attributes.color.needsUpdate=true
   g.boundingSphere=source.boundingSphere
   return
  }
  const terry=response.terry
  const normals=source.attributes.normal.array
  for(let i=0;i<rest.length;i++){
   const a=neighbors[i*2],b=neighbors[i*2+1],len=span(p,a,b)
   if(terry){
    // A valley in the solved cloth sees less light as neighbouring
    // points rise above its tangent plane. Normalise by the local
    // span to avoid changes in brightness when grading.
    const k=3*(i>>1)
    const bend=normals[k]*(p[a]+p[b]-2*p[k])+
               normals[k+1]*(p[a+1]+p[b+1]-2*p[k+1])+
               normals[k+2]*(p[a+2]+p[b+2]-2*p[k+2])
    const recess=a===b||a===k||b===k?0:bend/max(1,len)
    if(i%2===0)cavity[i>>1]=recess
    else cavity[i>>1]=terry*min(.15,max(-.038,.62*(cavity[i>>1]+recess)))
   }
   const ratio=len/max(.001,rest[i])
   const factor=smooth((ratio-.28)/.5)*max(.08,min(1.55,1+4*(1-ratio)))
   if(i%2===0)compression[i/2]=.5*factor
   else compression[(i-1)/2]+=.5*factor
   const scale=2*factor/max(1,len*len)
   for(let j=0;j<3;j++)directions[i*3+j]=(p[b+j]-p[a+j])*scale
  }
  for(let i=0;i<count;i++){
   const k=i*3,e=2*(i-size)
   const l=e<0?i:edges[e],r=e<0?i:edges[e+1]
   const a=6*l,b=6*r
   const su=.5*strengths[i]*deriv[k],sv=.5*strengths[i]*deriv[k+1]
   let x=n[k],y=n[k+1],z=n[k+2]
   const dx=su*(directions[a]+directions[b])+sv*(directions[a+3]+directions[b+3])
   const dy=su*(directions[a+1]+directions[b+1])+sv*(directions[a+4]+directions[b+4])
   const dz=su*(directions[a+2]+directions[b+2])+sv*(directions[a+5]+directions[b+5])
   const projected=x*dx+y*dy+z*dz
   const limit=1/sqrt(1+2.6*(dx*dx+dy*dy+dz*dz))
   x-=(dx-x*projected)*limit;y-=(dy-y*projected)*limit;z-=(dz-z*projected)*limit
   const inv=1/sqrt(x*x+y*y+z*z+1e-16)
   n[k]=x*inv;n[k+1]=y*inv;n[k+2]=z*inv
   const shadow=(.19+.04*terry)*(compression[l]+compression[r])*strengths[i]*deriv[k+2]*limit
   const occlusion=terry?.5*(cavity[l]+cavity[r]):0
   c[k]=c[k+1]=c[k+2]=tone[k]*max(.56,1+shadow-occlusion)
  }
  g.attributes.color.needsUpdate=true
  g.boundingSphere=source.boundingSphere
 }
 return {g,style,update}
}
