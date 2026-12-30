import * as T from '../native/three.module.js'

const {floor,sin,cos,PI,min,max,hypot}=Math
const tau=PI*2
const clothColors=['#303038','#e9e2d6','#26344d']
const indices=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const mesh=(geometry,material,name)=>{
 const o=new T.Mesh(geometry,material)
 o.name=name
 o.frustumCulled=false
 o.castShadow=o.receiveShadow=true
 return o
}
function buffer(size,ids,colors){
 const g=new T.BufferGeometry()
 const p=new T.BufferAttribute(new Float32Array(size*3),3)
 p.setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',p)
 if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(new T.Uint16BufferAttribute(ids,1))
 return g
}
function refresh(g){
 g.attributes.position.needsUpdate=true
 g.computeVertexNormals()
 g.computeBoundingSphere()
}
function textile(material,kind){
 material.customProgramCacheKey=()=>kind
 const sweater=kind==='sweater'
 const pants=kind==='pants'
 const knit=sweater?`
    vec3 panel = abs(cross(dFdx(yarn),dFdy(yarn)));
    float towardSide = smoothstep(.26,.74,panel.x/(panel.x+panel.z+0.0000001));
    vec2 needles = yarn.xz*1.39;
    vec2 arcs = abs(fract(needles)-.5);
    vec2 loops = cos((yarn.y*1.72-arcs*1.38)*6.283185);
    vec2 wales = cos(needles*6.283185);
    vec2 stitch = .155*loops+.098*wales+.052*loops*wales;
    float weave = mix(stitch.x,stitch.y,towardSide);
    diffuseColor.rgb *= 1.0 + (1.-smoothstep(.18,.48,scale))*weave*(1.-smoothstep(.05,.85,ribData.x));`:pants?`
    float twill=cos((yarn.x*.65+yarn.y*.71+yarn.z*.51)*29.8);
    diffuseColor.rgb*=1.+.07*(1.-smoothstep(.065,.185,scale))*twill;`:''

 // These coordinates live on the relaxed pattern, so the knit detail
 // moves with individual threads when the wearer pulls on the fabric.
 material.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec3 flatPos; attribute vec4 ribs; varying vec3 yarn; varying vec4 ribData;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n yarn=flatPos;ribData=ribs;')
  shader.fragmentShader='varying vec3 yarn; varying vec4 ribData;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float scale=max(length(dFdx(yarn)),length(dFdy(yarn)));
    float ribAngle=atan(ribData.z,ribData.y+0.0000001);
    float rib=cos(ribAngle*ribData.w)*smoothstep(.34,.90,ribData.x);
    float detail=fract(sin(dot(floor(yarn*14.0),vec3(12.9898,78.233,24.412)))*43758.545)-.5;
    diffuseColor.rgb *= 1.+.082*detail+.145*rib*(1.-smoothstep(.14,.54,scale));
    ${knit}`)
 }
 return material
}

// Low-profile welts travel with the stitch lines. They share one draw call.
function makePiping(spec){
 const tris=[],cols=[],segments=5
 let count=0
 const lines=spec.paths.map(path=>{
  const start=count,n=path.ids.length
  count+=n*segments
  for(let i=0;i<n;i++)for(let j=0;j<segments;j++){
   const intensity=j===0?1.18:j===1||j===4?.91:.72
   cols.push(intensity,intensity,intensity)
   if(!path.closed&&i===n-1)continue
   const a=start+i*segments, b=start+(i+1)%n*segments,k=(j+1)%segments
   tris.push(a+j,b+j,a+k,a+k,b+j,b+k)
  }
  return {...path,start,n,r:path.type==='seam'?.115:path.type==='rib'?.16:.19}
 })
 const g=buffer(count,tris,cols)
 const p=g.attributes.position.array
 function update(position,normals){
  for(const {start,ids,n,r,closed} of lines){
   for(let i=0;i<n;i++){
    const a=ids[closed?(i+n-1)%n:max(0,i-1)]*3,b=ids[closed?(i+1)%n:min(n-1,i+1)]*3,id=ids[i]*3
    const nx=normals[id],ny=normals[id+1],nz=normals[id+2]
    const x=position[b]-position[a],y=position[b+1]-position[a+1],z=position[b+2]-position[a+2]
    const dx=ny*z-nz*y,dy=nz*x-nx*z,dz=nx*y-ny*x
    const inv=1/max(.001,hypot(dx,dy,dz))
    for(let j=0;j<segments;j++){
     const k=(start+i*segments+j)*3,f=j*tau/segments
     const u=r*(cos(f)+.18),v=r*sin(f)*inv
     p[k]=position[id]+u*nx+v*dx
     p[k+1]=position[id+1]+u*ny+v*dy
     p[k+2]=position[id+2]+u*nz+v*dz
    }
   }
  }
  refresh(g)
 }
 return {g,update}
}

function makePocket(){
 const cols=24,rows=15,ids=[],colors=[]
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
  // Two topstitch rows along each slanted entry.
  const edge=min(i,rows-i,j,cols-j)
  const shade=edge===0?.66:edge===1?1.08:1
  colors.push(shade,shade,shade)
  if(j===cols||i===rows)continue
  const a=i*(cols+1)+j,b=a+cols+1
  ids.push(a,b,a+1,a+1,b,b+1)
 }
 return buffer((cols+1)*(rows+1),ids,colors)
}

export function garmentSurface(spec,d){
 const group=new T.Group()
 const kind=d.kind||'hoodie',pants=kind==='pants'
 const colors=spec.tone.flatMap(t=>[t,t,t])
 const fabric=textile(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.94}),kind)
 const border=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.94})
 const trim=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.65})
 const g=buffer(spec.pins.length,spec.tri,colors)
 g.setAttribute('flatPos',new T.BufferAttribute(spec.rest.slice(),3))
 const ribUV=new Float32Array(spec.pins.length*4)
 const ring=(arr,density)=>{
   for(let i=0;i<arr.length;i++){
    // Interpolate a unit circle across the closing seam. Interpolating a
    // scalar angle from 2π to 0 would compress every rib into one triangle.
    const id=arr[i],a=tau*i/arr.length
    ribUV[id*4]=spec.rib[id]
    ribUV[id*4+1]=cos(a)
    ribUV[id*4+2]=sin(a)
    ribUV[id*4+3]=density
   }
 }
 if(pants){
  for(const row of spec.seat.slice(0,5))ring(row,168)
 }else{
  for(const row of spec.torso.slice(24))ring(row,190)
  for(const arm of spec.sleeves)for(const row of arm.slice(16))ring(row,44)
  for(const row of spec.collar||[])ring(row,84)
 }
 g.setAttribute('ribs',new T.BufferAttribute(ribUV,4))
 const main=mesh(g,fabric,{tee:'T-shirt',hoodie:'Hoodie',sweater:'Sweater',pants:'Pants'}[kind])
 const piping=makePiping(spec)
 const seams=mesh(piping.g,border,'Stitching')
 const pocket=mesh(makePocket(),border,'Kangaroo pocket')
 const emblem=mesh(buffer(12,[0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11]),trim,'Embroidery')
 group.add(main,seams,pocket,emblem)
 let measurements=d.dims
 const fields=spec.fields
 const p=g.attributes.position.array
 const adj=indices(spec.pins.length,()=>[])
 for(let [a,b,type] of spec.links)if(type==='stretch'){
  adj[a].push(b*3);adj[b].push(a*3)
 }
 function style(data,next){
   const c=clothColors[data.color]
   fabric.color.set(c)
   border.color.set(c).multiplyScalar(.88)
   trim.color.set(c).multiplyScalar(data.color===1?.75:1.85)
   pocket.visible=kind==='hoodie'&&!!data.pocket
   emblem.visible=!pants&&!!data.embroidery
   if(next){
    measurements=data.dims
    g.attributes.flatPos.array.set(next.rest)
    g.attributes.flatPos.needsUpdate=true
   }
 }
 style(d)
 // Bilinear sampling on the *simulated* front panel. The pocket and
 // embroidery remain bound to their stitch coordinates during movement.
 function decal(dst,i,row,col,raise){
  const rows=spec.torso
  const y=min(24.999,max(4,row)),r=floor(y),v=y-r
  const x=col+48,j=floor(x)%48,k=(j+1)%48,u=x-floor(x)
  const a=rows[r][j]*3,b=rows[r][k]*3,c=rows[r+1][j]*3,e=rows[r+1][k]*3
  for(let n=0;n<3;n++){
   dst[i+n]=(p[a+n]*(1-u)+p[b+n]*u)*(1-v)+(p[c+n]*(1-u)+p[e+n]*u)*v
  }
  dst[i+2]+=raise
 }
 let shownWidth=d.dims.pocket,shownHeight=d.dims.length,shownHem=d.dims.hem
 // Smooth lighting, never positions. An average of two individually
 // safe contact points can cross a folded neighbour or the dress form.
 // Keep sharp creases when the adjacent normals point in opposite directions.
 const shading=new Float32Array(p.length)
 function shadeNormals(){
  const n=g.attributes.normal.array
  shading.set(n)
  for(let j=0;j<adj.length;j++){
   const a=j*3,ring=adj[j]
   const x=shading[a],y=shading[a+1],z=shading[a+2]
   let nx=x,ny=y,nz=z
   for(let t=0;t<ring.length;t++){
    const b=ring[t],u=shading[b],v=shading[b+1],w=shading[b+2]
    const f=.123*max(0,x*u+y*v+z*w)
    nx+=f*u;ny+=f*v;nz+=f*w
   }
   const inv=1/Math.sqrt(nx*nx+ny*ny+nz*nz+1e-20)
   n[a]=nx*inv;n[a+1]=ny*inv;n[a+2]=nz*inv
  }
  g.attributes.normal.needsUpdate=true
 }
 function update(input,profile,settled=false){
  p.set(input)
  refresh(g)
  shadeNormals()
  piping.update(p,g.attributes.normal.array)
  const m=measurements
  if(pocket.visible){
   const rate=settled?1:.31
   shownWidth+=(m.pocket-shownWidth)*rate
   shownHeight+=(m.length-shownHeight)*rate
   shownHem+=(m.hem-shownHem)*rate
   const v=pocket.geometry.attributes.position.array
   const halfAngle=min(1.35,shownWidth/(shownHem*.326))
   const span=min(14.8,16*.57*shownWidth/max(13,shownHeight-m.band-24))
   for(let r=0;r<=15;r++){
    const t=r/15, row=24.94-span*(1-t),f=min(1,t/.69)
    const w=.58+.42*powPocket(f)
    for(let j=0;j<=24;j++){
     const h=j/12-1, k=(r*25+j)*3
     const lift=.48+.78*sin(PI*t)*(.8+.2*cos(h*PI))+.23*sin(PI*t*1.4)*cos(h*7)
     decal(v,k,row+.12*sin(PI*t),w*h*halfAngle*48/tau,lift)
    }
   }
   refresh(pocket.geometry)
  }
  if(emblem.visible){
   const v=emblem.geometry.attributes.position.array
   for(let i=0;i<3;i++){
    const off=i*12,r=7.9+.4*i
    decal(v,off,r,2.68,.30)
    decal(v,off+3,r+.24,2.68,.30)
    decal(v,off+6,r+.24,3.75-i*.33,.30)
    decal(v,off+9,r,4-i*.33,.30)
   }
   refresh(emblem.geometry)
  }
 }
 return {group,main,pocket,fields,style,update}
}
function powPocket(t){return .42*t+.58*t*t}
