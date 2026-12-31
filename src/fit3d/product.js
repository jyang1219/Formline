import {isFT400} from './terry.js'
import {productDetails,colorDetails} from './designDetails.js'
import {dyeFabric,dyeEmbroidery} from './dye.js'
import {drawcords} from './drawcord.js'
import * as T from '../native/three.module.js'
import {cutPanels} from './cuts.js'
import {sew,triangulate} from './sew.js'
import {stitchPattern} from './applique.js'
import {chestPrint} from './artwork.js'
import {designArtwork} from '../design/motifs.js'

const {min,max,floor,ceil,sin,cos,hypot,PI}=Math

// Evaluate the same interpolant at the trim and surface samples. All the
// original stitch knots remain in the refined panel, including its corners.
function curve(t,end,edge=false){
 const x=min(end,max(0,t)),i=min(end-1,floor(x)),v=x-i,u=1-v
 if(edge)return [[i,i,i+1,i+1],[0,u,v,0]]
 const a=-v*u*u*.5,b=-v*v*u*.5
 return [[max(0,i-1),i,i+1,min(end,i+2)],[a,u-2*a+b,v+a-2*b,b]]
}
function refine(p,position){
 const {X,Y,xy,tones}=p,D=2,cols=X*D+1,rows=Y*D+1,n=cols*rows
 const g=new T.BufferGeometry(),flat=new Float32Array(n*3)
 const xyz=new Float32Array(n*3),colors=new Float32Array(n*3)
 const rib=p.rib?new Float32Array(n*4):null
 const rowsAt=Array.from({length:rows},(_,i)=>curve(i/D,Y))
 const colsAt=Array.from({length:cols},(_,i)=>curve(i/D,X))
 for(let r=0,i=0;r<rows;r++)for(let j=0;j<cols;j++,i++){
  // A seam can change its adjoining panel part-way along a border.
  // Restrict those spans to their two common knots so the two sides
  // cannot use different tangents and open a slit at a junction.
  const [rr,rw]=j===0||j===cols-1?curve(r/D,Y,true):rowsAt[r]
  const [jj,jw]=r===0||r===rows-1?curve(j/D,X,true):colsAt[j]
  let x=0,y=0,z=0,u=0,v=0,t=0
  for(let a=0;a<4;a++)for(let b=0;b<4;b++){
   const w=rw[a]*jw[b]
   if(!w)continue
   const k=p.idx(rr[a],jj[b])
   x+=w*position[k*3];y+=w*position[k*3+1];z+=w*position[k*3+2]
   u+=w*xy[k*2];v+=w*xy[k*2+1];t+=w*tones[k]
  }
  // Keep the first ring next to a stitched boundary on the source
  // triangles, especially where the sleeves fold back at an acute angle.
  if((r===1||j===1||r===rows-2||j===cols-2)&&r%2&&j%2){
   const a=p.idx(floor(r/2),floor(j/2)),flip=r===rows-2&&j===cols-2
   const l=(a+(flip?0:1))*3,h=(a+p.cols+(flip?1:0))*3
   x=(position[l]+position[h])/2;y=(position[l+1]+position[h+1])/2;z=(position[l+2]+position[h+2])/2
  }
  xyz[3*i]=x;xyz[3*i+1]=y;xyz[3*i+2]=z
  flat[3*i]=u;flat[3*i+1]=v
  colors.fill(t,i*3,i*3+3)
  if(rib){
   const angle=j*2*PI/(cols-1)
   rib[4*i]=1;rib[4*i+1]=cos(angle);rib[4*i+2]=sin(angle);rib[4*i+3]=p.rib
  }
 }
 const attr=(name,array,size)=>g.setAttribute(name,new T.BufferAttribute(array,size))
 attr('position',xyz,3);attr('flatPos',flat,3);attr('color',colors,3)
 if(rib)attr('ribs',rib,4)
 g.setIndex(new T.BufferAttribute(triangulate(cols,rows),1))
 g.computeVertexNormals()
 function point(r,j){
  const y=min(rows-1,max(0,r*D)),x=min(cols-1,max(0,j*D))
  const i=min(rows-2,floor(y)),k=min(cols-2,floor(x)),a=i*cols+k
  const u=x-k,v=y-i,b=u+v>1
  const root=b?a+1+cols:a
  return [0,1,2].map(c=>xyz[root*3+c]*(b?u+v-1:1-u-v)
   +xyz[(a+1)*3+c]*(b?1-v:u)+xyz[(a+cols)*3+c]*(b?1-u:v))
 }
 return {g,point}
}

// Low rolled edges, seam welts and intermittent topstitches. Construct
// their cross sections in the tangent plane of each path, in centimetres.
function finishes(){
 const pos=[],tone=[],index=[]
 function line(point,[r,j,s,k,kind]){
  const thread=kind==='stitch',edge=kind==='edge'
  const radius=thread?.039:edge?.119:.081
  const n=ceil(2*hypot(r-s,j-k))
  const path=Array.from({length:n+1},(_,i)=>point(r+(s-r)*i/n,j+(k-j)*i/n))
  let run=0
  for(let i=1;i<=n;i++){
   const [x,y,z]=path[i-1],a=path[i][0]-x,b=path[i][1]-y,c=path[i][2]-z
   const length=hypot(a,b,c),h=radius/(hypot(a,b)||1)
   if(length<.001)continue
   const count=thread?max(1,Math.round(length/.32)):1
   for(let t=0;t<count;t++){
    const id=pos.length/3
    for(const e of [0,1]){
     const f=(t+(thread?.09+.82*e:e))/count
     for(let q=0;q<5;q++){
      const w=PI*q*.25
      pos.push(x+a*f-b*h*cos(w),y+b*f+a*h*cos(w),z+c*f+radius*(sin(w)+.29))
      const l=thread?1.37+.27*sin(run*23):edge?.87:.61
      tone.push(l,l,l)
      if(!e&&q!==4)index.push(id+q,id+q+5,id+q+1,id+q+1,id+q+5,id+q+6)
     }
    }
    run+=length/count
   }
  }
 }
 function geometry(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(tone,3))
  g.setIndex(index);g.computeVertexNormals()
  return g
 }
 return {line,geometry}
}
function embroidery(point,p){
 const logo=stitchPattern(),xyz=new Float32Array(logo.count*3)
 logo.render(xyz,(dst,i,row,col,lift)=>{
  const [x,y,z]=point((row-1.9)*p.Y/21,p.X*(.5+col/17))
  dst.set([x,y,z+lift],i)
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(xyz,3));g.setIndex(logo.ids);g.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.66})
 return new T.Mesh(g,mat)
}
// Resolve before sending the design to a render worker. A null mark is
// already resolved, so workers never need a copy of the original brief.
export const withArtwork=d=>d.artwork===undefined?{...d,artwork:designArtwork(d)}:d

export function productPose(input){
 const d=withArtwork(input)
 const parts=cutPanels(d),positions=sew(d,parts.panels,parts.seams,parts)
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94})
 let printed=false
 if(d.artwork){
  mat.userData.artwork=chestPrint(mat)
  printed=mat.userData.artwork.update(d)
 }
 const scene=new T.Scene(),trim=finishes()
 let cords,emblem
 function recolor(data){
  dyeFabric(mat.color,data)
  colorDetails(mat,data)
  if(emblem)dyeEmbroidery(emblem.material.color,mat.color,true)
  cords?.style(mat.color)
 }
 function add(name,mesh){
  mesh.castShadow=mesh.receiveShadow=true;mesh.name=name;scene.add(mesh)
 }
 for(const p of parts.panels){
  const {g,point}=refine(p,positions[p.id])
  g.userData.fabricIndex=d.mat
  g.userData.terryTrim=isFT400(d)
  g.userData.flatPanel=true
  productDetails(g,p,d)
  add(p.name,new T.Mesh(g,mat))
  for(const line of p.trim)trim.line(point,line)
  if(p.name==='front'&&printed){
   g.setAttribute('chestPanel',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(1),1))
  }else if(p.name==='front'&&d.embroidery){
   emblem=embroidery(point,p)
   add('Embroidery',emblem)
  }
 }
 if(d.kind==='hoodie'&&d.design?.cord!==false){
  const eyes=[-1,1].map(side=>{
   const name='hood '+side+' 0',panel=parts.panels.find(p=>p.name===name)
   const cols=panel.X*2+1
   return [scene.getObjectByName(name).geometry,Math.round(.56*panel.Y)*cols+cols-4]
  })
  const surfaces=scene.children.filter(o=>o.name==='front'||o.name==='pocket'||o.name.startsWith('hood '))
  cords=drawcords(eyes,surfaces,true)
  cords.update()
  add(cords.mesh.name,cords.mesh)
 }
 add('Topstitching',new T.Mesh(trim.geometry(),mat))
 recolor(d)
 return {scene,box:new T.Box3().setFromObject(scene,true),recolor}
}
