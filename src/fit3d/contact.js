// Moving triangle contact, centimetres. Adjacent pairs of triangles are
// batched into small tiles for traversal only. Every point and every
// undirected edge has one owner, regardless of the shape of the mesh.
import {boxTree} from './contact-tree.js'
import {sweepTest} from './contact-sweep.js'
import {incidentSides,collapseTime,impactZones} from './contact-fold.js'

const {min,max,sqrt,abs}=Math

function welded(link,xyz){
 if(link[2]!=='seam')return false
 const a=3*link[0],b=3*link[1]
 const d=link[3]??(xyz?Math.hypot(xyz[a]-xyz[b],xyz[a+1]-xyz[b+1],xyz[a+2]-xyz[b+2]):Infinity)
 return d<1e-5
}

// A size or measurement edit normally preserves all surface indices.
// Refresh ownership and adjacency if a cut or seam actually changes.
export function sameTopology(a,b){
 if(a.tri?.length!==b.tri?.length)return false
 if(!a.tri?.length)return true
 if(a.tri!==b.tri)for(let i=0;i<a.tri.length;i++)if(a.tri[i]!==b.tri[i])return false
 if(a.links.length!==b.links.length)return false
 for(let q=0;q<a.links.length;q++){
  const x=a.links[q],y=b.links[q]
  if(x[2]!=='seam'&&y[2]!=='seam')continue
  if(welded(x,a.rest)!==welded(y,b.rest)||x[0]!==y[0]||x[1]!==y[1])return false
 }
 return true
}

function topology(spec,n){
 const f=spec.tri
 if(f.length%3)throw new RangeError('Incomplete triangle')
 const faces=[],points=[],edges=[],seen=new Set()
 const group=Int32Array.from({length:n},(_,i)=>i)
 function root(i){while(group[i]!==i){group[i]=group[group[i]];i=group[i]}return i}
 // A stitched pair is one material point at the join. Exclude that
 // point, never a whole region, from the opposite incident triangles.
 for(const link of spec.links)if(welded(link,spec.rest))group[root(link[0])]=root(link[1])
 for(let i=0;i<n;i++)group[i]=root(i)
 const assigned=new Uint8Array(n)
 const tiles=[]
 for(let t=0;t<f.length;){
  const start=t
  if(t+5<f.length){
   let shared=0
   for(let i=3;i<6;i++)shared+=+(f[t+i]===f[t]||f[t+i]===f[t+1]||f[t+i]===f[t+2])
   if(shared===2)t+=3
  }
  t+=3
  const a=points.length,b=edges.length
  for(let k=start;k<t;k+=3){
   for(let h=0;h<3;h++){
    const i=f[k+h],j=f[k+(h+1)%3]
    if(!(Number.isInteger(i)&&i>=0&&i<n))throw new RangeError('Invalid triangle index')
    if(!assigned[i]){assigned[i]=1;points.push(i)}
    const key=min(i,j)*n+max(i,j)
    if(!seen.has(key)){seen.add(key);edges.push(i,j)}
    faces.push(i)
   }
  }
  tiles.push(start,t,a,points.length,b,edges.length)
 }
 // Isolated points can hit faces too.
 for(let i=0;i<n;i++)if(!assigned[i]){
  tiles.push(f.length,f.length,points.length,points.length+1,edges.length,edges.length)
  points.push(i)
 }
 return {faces:Int32Array.from(faces),points:Int32Array.from(points),edges:Int32Array.from(edges),tiles:Int32Array.from(tiles),group}
}

function candidateList(size){
 let data=new Int32Array(size),used=0
 return {
  clear(){used=0},
  add(a,b,c,d){
   if(used+4>data.length){
    const next=new Int32Array(data.length*2)
    next.set(data);data=next
   }
   data[used++]=a;data[used++]=b;data[used++]=c;data[used++]=d
  },
  get size(){return used},
  get ids(){return data}
 }
}

// Refit a hierarchy of swept boxes. Keep a conservative displacement
// reserve on each side so small subsequent steps can reuse the list.
function broadPhase(spec,n){
 const {tiles,points,edges,faces:f,group}=topology(spec,n)
 const vb=new Float64Array(6*n),eb=new Float64Array(3*edges.length),fb=new Float64Array(2*f.length)
 const boxes=new Float64Array(tiles.length),tree=boxTree(boxes,tiles.length/6)
 const base=[candidateList(4*n),candidateList(16*n)]
 const extra=[candidateList(2*n),candidateList(8*n)]
 const moved=new Uint8Array(n),dirty=new Uint8Array(tiles.length/6),anchor=vb.slice()
 let vf,ee,partial=false
 let valid=false,pad=0
 function vertexFace(a,b){
  for(let o=tiles[a+2];o<tiles[a+3];o++){
   const i=points[o],v=6*i,gi=group[i]
   const lx=vb[v]-pad,ly=vb[v+1]-pad,lz=vb[v+2]-pad
   const hx=vb[v+3]+pad,hy=vb[v+4]+pad,hz=vb[v+5]+pad
   for(let k=tiles[b],end=tiles[b+1];k<end;k+=3){
    const p=2*k
    if(hx<fb[p]||lx>fb[p+3]||hy<fb[p+1]||ly>fb[p+4]||hz<fb[p+2]||lz>fb[p+5])continue
    const j=f[k],l=f[k+1],m=f[k+2]
    if(gi===group[j]||gi===group[l]||gi===group[m])continue
    vf.add(i,j,l,m)
   }
  }
 }
 function tilePair(x,y){
  if(partial&&x<y&&dirty[y])return
  const a=x*6,b=y*6
  vertexFace(a,b)
  if(a!==b)vertexFace(b,a)
  for(let k=tiles[a+4];k<tiles[a+5];k+=2){
   const i=edges[k],j=edges[k+1],p=3*k,gi=group[i],gj=group[j]
   const lx=eb[p]-pad,ly=eb[p+1]-pad,lz=eb[p+2]-pad
   const hx=eb[p+3]+pad,hy=eb[p+4]+pad,hz=eb[p+5]+pad
   for(let t=tiles[b+4],end=a===b?k:tiles[b+5];t<end;t+=2){
    const q=3*t
    if(eb[q]>hx||eb[q+3]<lx||eb[q+1]>hy||eb[q+4]<ly||eb[q+2]>hz||eb[q+5]<lz)continue
    const l=edges[t],m=edges[t+1]
    if(gi===group[l]||gi===group[m]||gj===group[l]||gj===group[m])continue
    ee.add(i,j,l,m)
   }
  }
 }
 function update(x,old,gap){
  // A local brush stroke or a secondary impulse invalidates only the
  // pairs incident to vertices that left their original swept boxes.
  // Retain the other pairs and query the hierarchy from dirty tiles.
  const limit=(pad-gap)*.5
  if(partial){
   let k=0
   for(;k<x.length;k++){
    const index=k+k-k%3,lo=min(x[k],old[k]),hi=max(x[k],old[k])
    if(lo<vb[index]-limit||hi>vb[index+3]+limit)break
    if(!moved[(k/3)|0]&&(lo<anchor[index]-limit||hi>anchor[index+3]+limit))break
   }
   if(k===x.length)return false
  }
  partial=false
  if(valid){
   let count=0
   for(let i=0;i<n;i++){
    const a=i*3,b=a*2
    let d=0
    for(;d<3;d++)if(max(x[a+d],old[a+d])>anchor[b+d+3]+limit||min(x[a+d],old[a+d])<anchor[b+d]-limit)break
    moved[i]=+(d<3);count+=moved[i]
    if(count>.21*n)break
   }
   if(!count)return false
   partial=count<=.21*n
  }
  valid=true
  if(!partial)pad=gap+.26
  const lists=partial?extra:base
  vf=lists[0];ee=lists[1]
  vf.clear();ee.clear()
  for(let k=0;k<x.length;k++){
   const off=k+k-k%3
   vb[off]=min(x[k],old[k]);vb[off+3]=max(x[k],old[k])
  }
  if(!partial)anchor.set(vb)
  // Each swept triangle is tested against many vertices. Compute its
  // bounds once per refit with the same precision and inclusive tests.
  for(let k=0;k<f.length;k+=3){
   const a=6*f[k],b=6*f[k+1],c=6*f[k+2],o=2*k
   for(let d=0;d<3;d++){
    fb[o+d]=min(vb[a+d],vb[b+d],vb[c+d])
    fb[o+d+3]=max(vb[a+d+3],vb[b+d+3],vb[c+d+3])
   }
  }
  for(let e=0;e<edges.length;e+=2){
   const a=6*edges[e],b=6*edges[e+1],o=3*e
   for(let d=0;d<3;d++){
    eb[o+d]=min(vb[a+d],vb[b+d])
    eb[o+d+3]=max(vb[a+3+d],vb[b+3+d])
   }
  }
  for(let i=0;i<tiles.length;i+=6){
   const a=tiles[i],end=tiles[i+1]
   if(partial){
    let flag=a===end?moved[points[tiles[i+2]]]:0
    for(let k=a;k<end;k++)flag|=moved[f[k]]
    dirty[i/6]=flag
   }
   for(let d=0;d<3;d++){
    let lo=Infinity,hi=-Infinity
    for(let k=a;k<end;k+=3){
     const t=2*k+d
     lo=min(lo,fb[t]);hi=max(hi,fb[t+3])
    }
    if(a===end){const p=6*points[tiles[i+2]]+d;lo=vb[p];hi=vb[p+3]}
    boxes[i+d]=lo
    boxes[i+3+d]=hi
   }
  }
  tree.refit()
  for(let i=0;i<tiles.length;i+=6){
   if(!partial||dirty[i/6])tree.visit(boxes,i,i/6,tilePair,partial?dirty.length:i/6+1,pad)
  }
  return true
 }
 return {update,base,extra,moved,get partial(){return partial}}
}

export function contactStats(){
 return {candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}
}

export function createContact(spec,inv){
 const broad=broadPhase(spec,inv.length),sweep=sweepTest(incidentSides(spec.tri,inv.length))
 const stats=contactStats()
 const affected=[new Uint8Array(inv.length),new Uint8Array(inv.length)]
 const zones=impactZones(inv)
 let marked=affected[0]
 function reset(){
  stats.candidatePairs=stats.faceContacts=stats.edgeContacts=stats.swept=stats.refits=stats.limited=stats.rejected=0
 }
 let worst=0
 function project(x,old,contact,gap,i,j,k,l,edge,guard){
  const a=i*3,b=j*3,c=k*3,d=l*3
  const u=edge?a:c
  let overlapping=true
  // A separating coordinate rules out exact impacts; retain a narrow
  // margin for frictional contact even without an impact.
  for(let h=0;h<3;h++){
   const lo=edge?min(x[a+h],x[b+h],old[a+h],old[b+h]):min(x[a+h],old[a+h])
   const hi=edge?max(x[a+h],x[b+h],old[a+h],old[b+h]):max(x[a+h],old[a+h])
   const l2=edge?min(x[c+h],x[d+h],old[c+h],old[d+h]):min(x[b+h],x[c+h],x[d+h],old[b+h],old[c+h],old[d+h])
   const h2=edge?max(x[c+h],x[d+h],old[c+h],old[d+h]):max(x[b+h],x[c+h],x[d+h],old[b+h],old[c+h],old[d+h])
   if(lo>h2+gap||l2>hi+gap)return
   if(lo>h2||l2>hi)overlapping=false
  }
  if(guard){
   if(!overlapping)return
   const t=sweep(x,old,inv,i,j,k,l,edge,gap,true)
   if(t===false||!(inv[i]||inv[j]||inv[k]||inv[l]))return
   zones.limit(i,j,k,l,t)
   worst=max(worst,gap)
   stats.limited++
  }else if(overlapping&&sweep(x,old,inv,i,j,k,l,edge,gap)){
   stats.swept++
   worst=max(worst,gap)
  }else{
   const ux=x[b]-x[u],uy=x[b+1]-x[u+1],uz=x[b+2]-x[u+2]
   const vx=x[d]-x[c],vy=x[d+1]-x[c+1],vz=x[d+2]-x[c+2]
   const wx=x[a]-x[c],wy=x[a+1]-x[c+1],wz=x[a+2]-x[c+2]
   const uu=ux*ux+uy*uy+uz*uz,vv=vx*vx+vy*vy+vz*vz
   const uv=ux*vx+uy*vy+uz*vz,wu=wx*ux+wy*uy+wz*uz,wv=wx*vx+wy*vy+wz*vz
   const det=uu*vv-uv*uv
   let wi,wj,wk,wl
   if(edge){
    if(min(uu,vv)<1e-12)return
    let s=det>1e-12?min(1,max(0,(uv*wv-vv*wu)/det)):0
    const t=min(1,max(0,(wv+s*uv)/vv))
    s=min(1,max(0,(uv*t-wu)/uu))
    wi=1-s;wj=s;wk=t-1;wl=-t
   }else{
    // Triangle coordinates relative to its second corner.
    if(det<1e-12)return
    wj=(wv*uv-vv*wu)/det
    wl=(wu*uv-uu*wv)/det
    wi=1;wk=-1-wj-wl
    if(max(wj,wk,wl)>1e-6)return
   }
   let nx=x[a]*wi+x[b]*wj+x[c]*wk+x[d]*wl
   let ny=x[a+1]*wi+x[b+1]*wj+x[c+1]*wk+x[d+1]*wl
   let nz=x[a+2]*wi+x[b+2]*wj+x[c+2]*wk+x[d+2]*wl
   const d2=nx*nx+ny*ny+nz*nz
   if(d2>=gap*gap)return
   const dist=sqrt(d2)
   if(dist<1e-8){
    nx=old[a]*wi+old[b]*wj+old[c]*wk+old[d]*wl
    ny=old[a+1]*wi+old[b+1]*wj+old[c+1]*wk+old[d+1]*wl
    nz=old[a+2]*wi+old[b+2]*wj+old[c+2]*wk+old[d+2]*wl
    let len=sqrt(nx*nx+ny*ny+nz*nz)
    if(len<1e-8){
     nx=uy*vz-uz*vy;ny=uz*vx-ux*vz;nz=ux*vy-uy*vx
     len=sqrt(nx*nx+ny*ny+nz*nz)
     if(len<1e-8)return
    }
    nx/=len;ny/=len;nz/=len
   }else{nx/=dist;ny/=dist;nz/=dist}
   const den=wi*wi*inv[i]+wj*wj*inv[j]+wk*wk*inv[k]+wl*wl*inv[l]
   if(den<1e-9)return
   const stable=max(den,.25*max(abs(wi)*inv[i],abs(wj)*inv[j],abs(wk)*inv[k],abs(wl)*inv[l]))
   const amount=(gap-dist)/stable
   const di=amount*wi*inv[i],dj=amount*wj*inv[j],dk=amount*wk*inv[k],dl=amount*wl*inv[l]
   x[a]+=nx*di;x[a+1]+=ny*di;x[a+2]+=nz*di
   x[b]+=nx*dj;x[b+1]+=ny*dj;x[b+2]+=nz*dj
   x[c]+=nx*dk;x[c+1]+=ny*dk;x[c+2]+=nz*dk
   x[d]+=nx*dl;x[d+1]+=ny*dl;x[d+2]+=nz*dl
   worst=max(worst,gap-dist)
  }
  marked[i]=marked[j]=marked[k]=marked[l]=1
  contact[i]=contact[j]=contact[k]=contact[l]=1
  if(edge)stats.edgeContacts++
  else stats.faceContacts++
 }
 // An impulse can create a secondary impact elsewhere on a triangle.
 // Recheck all features incident to the changed vertices, including newly
 // overlapping bounds. Keep the remaining tangential displacement where
 // possible. For persistent impacts reduce only the affected trajectories.
 function solve(x,old,contact,gap,body){
  let peak=0
  for(let pass=0;pass<18;pass++){
   if(broad.update(x,old,gap))stats.refits++
   const {base,extra,moved,partial}=broad
   stats.candidatePairs=(base[0].size+base[1].size+(partial?extra[0].size+extra[1].size:0))/4
   const guard=pass>=2?pass:0,last=affected[1-(pass%2)]
   marked=affected[pass%2]
   marked.fill(0)
   zones.clear()
   worst=0
   for(let type=0;type<2;type++)for(let local=0;local<=+partial;local++){
    const list=(local?extra:base)[type],ids=list.ids,size=list.size
    for(let q=0;q<size;q+=4){
     const i=ids[q],j=ids[q+1],k=ids[q+2],l=ids[q+3]
     if(pass&&!(last[i]|last[j]|last[k]|last[l]))continue
     if(partial&&local!==(moved[i]|moved[j]|moved[k]|moved[l]))continue
     project(x,old,contact,gap,i,j,k,l,!!type,guard)
    }
   }
   const f=spec.tri
   let collapsed=false
   for(let h=0;h<f.length;h+=3){
    const i=f[h],j=f[h+1],k=f[h+2]
    if(pass&&!(last[i]|last[j]|last[k]|marked[i]|marked[j]|marked[k]))continue
    if(!(inv[i]||inv[j]||inv[k]))continue
    const t=collapseTime(x,old,i,j,k)
    if(t>1)continue
    zones.limit(i,j,k,k,t)
    marked[i]=marked[j]=marked[k]=1
    contact[i]=contact[j]=contact[k]=1
    stats.limited++
    collapsed=true
    worst=max(worst,gap)
   }
   if(!worst)return peak
   if(guard||collapsed)zones.apply(x,old,pass)
   if(body)body(marked)
   peak=max(peak,worst)
  }
  // Another contact might have appeared in the very last correction.
  // Never publish an unchecked trajectory. Signal the integrator to
  // subdivide this step, including the size and pattern transition.
  stats.rejected++
  x.set(old)
  return false
 }
 return {solve,stats,reset}
}
