import {isFT400} from './terry.js'
import {attachDetails,fitDetails,pocketDetails,colorDetails,detailed} from './designDetails.js'
import {dyeFabric,dyeEmbroidery} from './dye.js'
import {drawcords} from './drawcord.js'
import {pocketPattern,stitchPattern,stitchSupport} from './applique.js'
import {wrinkleSurface} from './wrinkles.js'
import {textile} from './textile.js'
import * as T from '../native/three.module.js'

const {floor,sin,cos,PI,min,max,hypot}=Math
const tau=PI*2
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

export function garmentSurface(spec,d){
 const group=new T.Group()
 const kind=d.kind||'hoodie',pants=kind==='pants'
 const colors=spec.tone.flatMap(t=>[t,t,t])
 const fabric=textile(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.94}),kind)
 const border=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.94})
 const trim=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.65})
 const g=buffer(spec.pins.length,spec.tri,colors)
 g.setAttribute('flatPos',new T.BufferAttribute(spec.rest.slice(),3))
 const sewing=new Float32Array(spec.pins.length)
 g.setAttribute('sewing',new T.BufferAttribute(sewing,1))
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
 // The pick surface preserves simulation indices and face IDs. Render an
 // exact subdivision of it for finer light and shade between particles.
 g.setAttribute('normal',new T.BufferAttribute(new Float32Array(spec.rest.length),3))
 attachDetails(g)
 const detail=wrinkleSurface(spec,g)
 const cloth=mesh(detail.g,fabric,main.name)
 main.visible=false
 main.name+=' hit surface'
 const piping=makePiping(spec)
 const seams=mesh(piping.g,border,'Stitching')
 const pattern=kind==='hoodie'?pocketPattern():null,logo=stitchPattern()
 const support=kind==='hoodie'?stitchSupport(spec):null
 let supportNormals
 const pocket=mesh(buffer(pattern?.count||0,[],pattern?.colors),fabric,'Kangaroo pocket')
 if(pattern){
  const pg=pocket.geometry
  pg.setAttribute('flatPos',new T.BufferAttribute(pattern.flat,3))
  pg.setAttribute('sewing',new T.BufferAttribute(pattern.sewing,1))
  pg.setAttribute('ribs',new T.BufferAttribute(new Float32Array(pattern.count*4),4))
  attachDetails(pg)
  pg.userData.flatPanel=true
 }
 const emblem=mesh(buffer(logo.count,logo.ids),trim,'Embroidery')
 group.add(main,cloth,seams,pocket,emblem)
 // The hit surface has identical triangles before lighting subdivision.
 const cords=kind==='hoodie'?drawcords([2,spec.hood.length-3].map(i=>[g,spec.hood[i][7]]),[g,pocket]):null
 if(cords)group.add(cords.mesh)
 let measurements=d.dims,heavy=isFT400(d),design=d
 const fields=spec.fields
 const p=g.attributes.position.array
 const adj=indices(spec.pins.length,()=>[])
 for(let [a,b,type] of spec.links)if(type==='stretch'){
  adj[a].push(b*3);adj[b].push(a*3)
 }
 // Changing a uniform and the cord tints leaves the drape, vertex
 // positions, shadow map and compiled textile shader intact.
 function recolor(data){
   dyeFabric(fabric.color,data)
   colorDetails(fabric,data)
   cords?.style(fabric.color)
   border.color.copy(fabric.color).multiplyScalar(.88)
   dyeEmbroidery(trim.color,fabric.color)
 }
 function style(data,next){
   design=data
   recolor(data)
   if(cords)cords.mesh.visible=data.design?.cord!==false
   fitDetails(g,next||spec,data)
   detail.g.userData.detailed=detailed(data)
   if(pattern)pocketDetails(pocket.geometry,data)
   heavy=isFT400(data)
   detail.g.userData.fabricIndex=data.mat
   pocket.geometry.userData.fabricIndex=data.mat
   fabric.userData.setTextile(data.mat,heavy)
   detail.g.userData.terryTrim=pocket.geometry.userData.terryTrim=heavy
   pocket.visible=kind==='hoodie'&&!!data.pocket
   const printed=fabric.userData.artwork.update(data)
   if(printed&&pattern&&!pocket.geometry.attributes.chestPanel){
    pocket.geometry.setAttribute('chestPanel',new T.BufferAttribute(new Float32Array(pattern.count),1))
   }
   emblem.visible=!pants&&!printed&&!!data.embroidery
   if(next){
    // A millimetre-scale groove and thread next to the welt. Use the
    // original cloth lengths so they stretch with the sewn edge.
    sewing.fill(5)
    for(const {ids} of next.paths)for(const id of ids)sewing[id]=0
    for(let id=0;id<adj.length;id++){
     const a=id*3,x=next.rest
     if(!sewing[id])continue
     for(const b of adj[id])if(!sewing[b/3]){
      sewing[id]=min(sewing[id],hypot(x[a]-x[b],x[a+1]-x[b+1],x[a+2]-x[b+2]))
     }
    }
    measurements=data.dims
    g.attributes.flatPos.array.set(next.rest)
    g.attributes.flatPos.needsUpdate=true
   }
   detail.style(data,next,printed)
 }
 style(d,spec)
 // Evaluate the exact triangle supporting each stitch. The visible diagonal
 // runs from the upper right to the lower left throughout the front panel.
 // A bilinear quad cuts across that diagonal as soon as the panel folds.
 function decal(dst,i,row,col,raise){
  const rows=spec.torso
  const y=min(25,max(4,row)),r=floor(y),v=y-r
  const x=col+48,j=floor(x)%48,k=(j+1)%48,u=x-floor(x)
  const a=rows[r][j]*3,b=rows[r][k]*3,c=rows[r+1][j]*3,e=rows[r+1][k]*3
  const lower=u+v>1,t=lower?e:a,wt=lower?u+v-1:1-u-v,wb=lower?1-v:u,wc=lower?1-u:v
  const normal=supportNormals||g.attributes.normal.array
  for(let n=0;n<3;n++){
   const direction=normal[t+n]*wt+normal[b+n]*wb+normal[c+n]*wc
   dst[i+n]=p[t+n]*wt+p[b+n]*wb+p[c+n]*wc+direction*raise
  }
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
    const f=.225*max(0,x*u+y*v+z*w)**2
    nx+=f*u;ny+=f*v;nz+=f*w
   }
   const inv=1/Math.sqrt(nx*nx+ny*ny+nz*nz+1e-20)
   n[a]=nx*inv;n[a+1]=ny*inv;n[a+2]=nz*inv
  }
  g.attributes.normal.needsUpdate=true
 }
 function update(input,profile,settled=false,smoothFit=false){
  p.set(input)
  refresh(g)
  shadeNormals()
  if(smoothFit)shadeNormals()
  detail.update(smoothFit)
  piping.update(p,g.attributes.normal.array)
  const m=measurements
  if(support&&(pocket.visible||emblem.visible))supportNormals=support(p,g.attributes.normal.array)
  if(pocket.visible){
   const rate=settled?1:.31
   shownWidth+=(m.pocket-shownWidth)*rate
   shownHeight+=(m.length-shownHeight)*rate
   shownHem+=(m.hem-shownHem)*rate
   const width=min(1.35,shownWidth/(shownHem*.326))*48/tau
   const span=min(14.8,16*.57*shownWidth/max(13,shownHeight-m.band-24))
   const pg=pocket.geometry
   if(pattern.resize(width,span,shownWidth,heavy)){
    if(detailed(design))pocketDetails(pg,design)
    pg.attributes.flatPos.needsUpdate=pg.attributes.sewing.needsUpdate=true
    if(pg.index.count===pattern.ids.length){
     pg.index.array.set(pattern.ids)
     pg.index.needsUpdate=true
    }else{
     // Three.js cannot resize a GPU buffer in place.
     pg.dispose()
     pg.setIndex(new T.Uint16BufferAttribute(pattern.ids,1))
    }
    pg.attributes.color.array.set(pattern.colors)
    pg.attributes.color.needsUpdate=true
   }
   pattern.render(pg.attributes.position.array,decal)
   refresh(pg)
  }
  if(emblem.visible){
   logo.render(emblem.geometry.attributes.position.array,decal)
   refresh(emblem.geometry)
  }
  if(cords?.mesh.visible)cords.update()
 }
 return {group,main,cloth,pocket,fields,recolor,style,update}
}
