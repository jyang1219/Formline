// Triangle intersection audit on the actual cloth surface, in centimetres.
import {boxTree} from '../src/fit3d/contact-tree.js'
// Broad phase is independent of the solver's time-step contact grid.
// Point or edge contact alone is not a crossing. Coplanar overlap of positive
// area counts, including an adjacent pair folded flat over the shared edge.
const {abs,min,max,sqrt}=Math
const EPS=1e-8
const dot=(x,i,a,b,c)=>x[3*i]*a+x[3*i+1]*b+x[3*i+2]*c
function normal(x,f,out){
 const i=f[0]*3,j=f[1]*3,k=f[2]*3
 const ax=x[j]-x[i],ay=x[j+1]-x[i+1],az=x[j+2]-x[i+2]
 const bx=x[k]-x[i],by=x[k+1]-x[i+1],bz=x[k+2]-x[i+2]
 const a=ay*bz-az*by,b=az*bx-ax*bz,c=ax*by-ay*bx,len=sqrt(a*a+b*b+c*c)
 if(!Number.isFinite(len)||len<1e-11)return false
 out[0]=a/len;out[1]=b/len;out[2]=c/len;out[3]=dot(x,f[0],out[0],out[1],out[2])
 return true
}
function section(x,f,n,dist){
 const a=dist[0]=dot(x,f[0],n[0],n[1],n[2])-n[3]
 const b=dist[1]=dot(x,f[1],n[0],n[1],n[2])-n[3]
 const c=dist[2]=dot(x,f[2],n[0],n[1],n[2])-n[3]
 if(min(a,b,c)<-EPS&&max(a,b,c)>EPS)return 1
 if(max(abs(a),abs(b),abs(c))<EPS)return 2
 if(abs(a)<EPS&&abs(b)<EPS)return 5
 if(abs(a)<EPS&&abs(c)<EPS)return 4
 if(abs(b)<EPS&&abs(c)<EPS)return 3
 return 0
}
function interval(x,f,dist,k,out){
 let lo=Infinity,hi=-Infinity
 for(let i=0;i<3;i++){
  const j=(i+1)%3,a=x[f[i]*3+k],b=x[f[j]*3+k]
  if(abs(dist[i])<EPS){lo=min(lo,a);hi=max(hi,a)}
  if(dist[i]*dist[j]<0){
   const q=a+(b-a)*dist[i]/(dist[i]-dist[j])
   lo=min(lo,q);hi=max(hi,q)
  }
 }
 out[0]=lo;out[1]=hi
}
function coplanar(x,a,b,n){
 for(let k=0;k<6;k++){
  const f=k<3?a:b,i=f[k%3]*3,j=f[(k+1)%3]*3
  const u=x[j]-x[i],v=x[j+1]-x[i+1],w=x[j+2]-x[i+2]
  const l=v*n[2]-w*n[1],m=w*n[0]-u*n[2],r=u*n[1]-v*n[0]
  const a0=dot(x,a[0],l,m,r),a1=dot(x,a[1],l,m,r),a2=dot(x,a[2],l,m,r)
  const b0=dot(x,b[0],l,m,r),b1=dot(x,b[1],l,m,r),b2=dot(x,b[2],l,m,r)
  // The separating axis is an unnormalised edge cross product. Use a
  // distance tolerance, not an area tolerance, on tiny or very long hems.
  if(min(max(a0,a1,a2),max(b0,b1,b2))-max(min(a0,a1,a2),min(b0,b1,b2))<=EPS*sqrt(l*l+m*m+r*r))return false
 }
 return true
}
function narrowPhase(faces,n){
 // Detect a cut that lies exactly on a tessellation edge. Both incident
 // triangles may only touch the opposing face individually. Require their
 // tips to be on opposite sides, so an open hem or a tangent fold is safe.
 const opposite=new Int32Array(3*faces.length).fill(-1),records=new Map()
 for(let f=0;f<faces.length;f++)for(let j=0;j<3;j++){
  const a=faces[f][(j+1)%3],b=faces[f][(j+2)%3],key=min(a,b)*n+max(a,b)
  const other=records.get(key)
  if(other!==undefined){
   opposite[3*f+j]=faces[Math.floor(other/3)][other%3]
   opposite[other]=faces[f][j]
  }else records.set(key,3*f+j)
 }
 function spans(x,id,kind,dist,plane){
  const k=kind-3,p=opposite[3*id+k]
  if(p<0)return false
  const v=dot(x,p,plane[0],plane[1],plane[2])-plane[3]
  return abs(v)>EPS&&v*dist[k]<0
 }
 const t=()=>new Float64Array(4),tmpA=t(),tmpB=t(),da=t(),db=t(),ia=t(),ib=t()
 function cross(x,a,b,ai,bi,planes){
  const na=planes?planes[ai]:tmpA,nb=planes?planes[bi]:tmpB
  if(planes?!Number.isFinite(na[0]):!normal(x,a,na))return false
  const kind=section(x,b,na,db)
  if(!kind||(planes?!Number.isFinite(nb[0]):!normal(x,b,nb)))return false
  if(kind===2)return coplanar(x,a,b,na)
  const other=section(x,a,nb,da)
  if(!other||other===2)return false
  if(kind>=3||other>=3){
   if(a.includes(b[0])&&a.includes(b[1])||a.includes(b[1])&&a.includes(b[2])||a.includes(b[2])&&a.includes(b[0]))return false
   if(kind>=3&&!spans(x,bi,kind,db,na))return false
   if(other>=3&&!spans(x,ai,other,da,nb))return false
  }
  const u=abs(na[1]*nb[2]-na[2]*nb[1]),v=abs(na[2]*nb[0]-na[0]*nb[2]),w=abs(na[0]*nb[1]-na[1]*nb[0])
  const k=u>=v&&u>=w?0:v>=w?1:2
  interval(x,a,da,k,ia);interval(x,b,db,k,ib)
  return min(ia[1],ib[1])-max(ia[0],ib[0])>EPS
 }
 cross.opposite=opposite
 return cross
}
// Search the face normals and all edge cross products for a low-cost
// separating plane. The one-dimensional split minimizes squared motion,
// with fixed vertices bounding its feasible interval. A shared vertex can
// stay on the separating plane. Never move a zero inverse mass.
function projector(mass){
 const f=new Int32Array(6),d=new Float64Array(6),n=new Float64Array(4),best=new Float64Array(6)
 let cost,axisX,axisY,axisZ,x,gap
 function axis(nx,ny,nz){
  const len=sqrt(nx*nx+ny*ny+nz*nz)
  if(len<1e-10)return
  nx/=len;ny/=len;nz/=len
  let low=-Infinity,high=Infinity,lo=Infinity,hi=-Infinity
  for(let k=0;k<6;k++){
   const i=f[k],margin=mass[i]?gap*.5:0
   const v=d[k]=dot(x,i,nx,ny,nz)+(k<3?-margin:margin)
   if(k<3){lo=min(lo,v);if(!mass[i])high=min(high,v)}
   else {hi=max(hi,v);if(!mass[i])low=max(low,v)}
  }
  if(low>high||lo>=hi)return
  let t=max(low,min(high,(lo+hi)*.5))
  for(let pass=0;pass<5;pass++){
   let sum=0,w=0
   for(let k=0;k<6;k++)if(mass[f[k]]&&(k<3?d[k]<t:d[k]>t)){
    const weight=1/mass[f[k]]
    w+=weight;sum+=weight*d[k]
   }
   if(!w)return
   const split=max(low,min(high,sum/w))
   if(abs(split-t)<1e-9)break
   t=split
  }
  let value=0
  for(let k=0;k<6;k++){
   const delta=k<3?max(0,t-d[k]):min(0,t-d[k])
   if(mass[f[k]])value+=delta*delta/mass[f[k]]
  }
  if(value>=cost||value<1e-18)return
  cost=value;axisX=nx;axisY=ny;axisZ=nz
  for(let k=0;k<6;k++)best[k]=k<3?max(0,t-d[k]):min(0,t-d[k])
 }
 function both(u,v,w){axis(u,v,w);axis(-u,-v,-w)}
 return (positions,a,b,margin,limit)=>{
  x=positions;cost=Infinity;gap=margin
  // Adjacent faces can be folded flat onto one another even with a
  // pinned hinge. Rotate the free tip about the common edge. Translating
  // the shared vertices apart is impossible and would stretch the seam.
  const hinge=a.filter(i=>b.includes(i))
  if(hinge.length===2){
   const p=3*hinge[0],q=3*hinge[1]
   const free=[...a,...b].filter(i=>!hinge.includes(i)&&mass[i])
   if(!free.length)return false
   const edge=Math.hypot(x[q]-x[p],x[q+1]-x[p+1],x[q+2]-x[p+2])
   if(edge<1e-9)return false
   const u=(x[q]-x[p])/edge,v=(x[q+1]-x[p+1])/edge,w=(x[q+2]-x[p+2])/edge
   for(const id of free){
    const i=3*id,dx=x[i]-x[p],dy=x[i+1]-x[p+1],dz=x[i+2]-x[p+2]
    const nx=v*dz-w*dy,ny=w*dx-u*dz,nz=u*dy-v*dx
    const radius=Math.hypot(nx,ny,nz)
    if(radius<1e-10)continue
    const sine=(a.includes(id)?1:-1)*min(.15,margin/(free.length*radius))
    const cos=sqrt(1-sine*sine)-1,t=u*dx+v*dy+w*dz
    x[i]+=(dx-t*u)*cos+nx*sine
    x[i+1]+=(dy-t*v)*cos+ny*sine
    x[i+2]+=(dz-t*w)*cos+nz*sine
   }
   return true
  }
  f.set(a);f.set(b,3)
  if(normal(x,a,n))both(n[0],n[1],n[2])
  if(normal(x,b,n))both(n[0],n[1],n[2])
  for(let i=0;i<3;i++){
   const p=a[i]*3,q=a[(i+1)%3]*3
   const ax=x[q]-x[p],ay=x[q+1]-x[p+1],az=x[q+2]-x[p+2]
   for(let j=0;j<3;j++){
    const r=b[j]*3,s=b[(j+1)%3]*3
    const bx=x[s]-x[r],by=x[s+1]-x[r+1],bz=x[s+2]-x[r+2]
    both(ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx)
   }
  }
  if(cost===Infinity)return false
  for(let k=0;k<6;k++)if(mass[f[k]]){
   const i=f[k]*3,delta=max(-limit,min(limit,best[k]))
   x[i]+=delta*axisX;x[i+1]+=delta*axisY;x[i+2]+=delta*axisZ
  }
  return true
 }
}
export function clothInspector(faces,mass,pitch=4,garmentFaces=faces.length){
 const n=faces.length,bounds=new Float64Array(n*6),tree=boxTree(bounds,n)
 const cross=narrowPhase(faces,mass.length),project=projector(mass)
 const planes=Array.from({length:n},()=>new Float64Array(4))
 const sort=(a,b)=>bounds[6*a]-bounds[6*b]||a-b
 const prev=new Float64Array(mass.length*3),moved=new Uint8Array(mass.length),dirty=new Uint8Array(n)
 let retained=null
 function inspect(x){
  const pairs=[],degenerate=[]
  let changed=0,tests=0,limited=false
  // A face section that lies along a shared edge also reads the opposite
  // tip (spans). Mark it dirty even if all three of its own vertices stayed.
  if(retained)for(let i=0;i<moved.length;i++){
   const k=3*i
   moved[i]=+(prev[k]!==x[k]||prev[k+1]!==x[k+1]||prev[k+2]!==x[k+2])
  }
  const opp=cross.opposite
  for(let i=0;i<n;i++){
   const f=faces[i],p=i*3
   if(!retained||moved[f[0]]||moved[f[1]]||moved[f[2]]||moved[opp[p]]||moved[opp[p+1]]||moved[opp[p+2]]){
    dirty[i]=1;changed++
    const a=3*f[0],b=3*f[1],c=3*f[2]
    if(!normal(x,f,planes[i]))planes[i][0]=NaN
    for(let j=0;j<3;j++){
     bounds[6*i+j]=min(x[a+j],x[b+j],x[c+j])
     bounds[6*i+j+3]=max(x[a+j],x[b+j],x[c+j])
    }
   }else dirty[i]=0
   if(!Number.isFinite(planes[i][0]))degenerate.push(i)
  }
  if(retained&&changed<n)for(const [i,j] of retained)if(!dirty[i]&&!dirty[j])pairs.push([i,j])
  function test(a,b){
   if(a>=garmentFaces&&b>=garmentFaces||dirty[b]&&a<=b)return
   if(++tests>25000000||pairs.length>=100000){limited=true;return false}
   // Preserve the original repair order and sidedness regardless of tree shape.
   const i=sort(a,b)<0?a:b,j=a===i?b:a
   if(cross(x,faces[i],faces[j],i,j,planes))pairs.push([i,j])
  }
  if(changed){
   tree.refit()
   for(let i=0;i<n&&!limited;i++)if(dirty[i])tree.visit(bounds,6*i,i,test,changed===n?i:n,EPS)
  }
  if(pairs.length>1)pairs.sort((a,b)=>sort(a[0],b[0])||sort(a[1],b[1]))
  if(limited||x.length!==prev.length)retained=null
  else{
   prev.set(x)
   retained=pairs.map(p=>p.slice())
  }
  return {pairs,count:pairs.length,limited,degenerate}
 }
 // Interlocking, disconnected swatches can be separated rigidly. Avoid
 // squeezing the triangle at each local cut into a tiny sliver. Only a
 // completely free component may translate, and the full mesh is rechecked.
 function separate(x,report,clearance=.025,protect){
  if(!report.count||report.limited)return report
  const group=Int32Array.from(mass,(_,i)=>i)
  function find(i){while(i!==group[i]){group[i]=group[group[i]];i=group[i]}return i}
  for(const f of faces){
   const a=find(f[0])
   group[find(f[1])]=a;group[find(f[2])]=a
  }
  const pieces=new Map()
  for(let i=0;i<group.length;i++){
   const root=find(i)
   if(!pieces.has(root))pieces.set(root,{nodes:[],fixed:false})
   const g=pieces.get(root);g.nodes.push(i)
   if(!mass[i])g.fixed=true
  }
  if(pieces.size<2)return report
  const norm=new Float64Array(4),candidate=x.slice()
  for(let pass=0;pass<8&&report.count;pass++){
   let shift=null,cost=Infinity
   const visited=new Set()
   for(const [i,j] of report.pairs){
    const a=find(faces[i][0]),b=find(faces[j][0])
    if(a===b)continue
    const key=min(a,b)*mass.length+max(a,b)
    if(visited.has(key))continue
    visited.add(key)
    const A=pieces.get(a),B=pieces.get(b)
    if(A.fixed&&B.fixed)continue
    for(const f of [faces[i],faces[j]]){
     if(!normal(x,f,norm))continue
     const [u,v,w]=norm
     let p=Infinity,q=-Infinity,r=Infinity,s=-Infinity
     for(const k of A.nodes){const h=dot(x,k,u,v,w);p=min(p,h);q=max(q,h)}
     for(const k of B.nodes){const h=dot(x,k,u,v,w);r=min(r,h);s=max(s,h)}
     const d=s-p<q-r?s-p+clearance:r-q-clearance
     if(abs(d)>=cost||abs(d)>pitch*2)continue
     const fraction=A.fixed?0:B.fixed?1:B.nodes.length/(A.nodes.length+B.nodes.length)
     cost=abs(d);shift={A,B,fraction,d,axis:[u,v,w]}
    }
   }
   if(!shift)break
   const {A,B,fraction,d,axis}=shift
   candidate.set(x)
   for(const [g,amount] of [[A,d*fraction],[B,d*(fraction-1)]]){
    if(g.fixed)continue
    for(const i of g.nodes)for(let k=0;k<3;k++)candidate[3*i+k]+=axis[k]*amount
   }
   protect?.(candidate)
   const check=inspect(candidate)
   if(check.limited||check.count>=report.count||check.degenerate.length>report.degenerate.length)break
   report=check;x.set(candidate)
  }
  return report
 }
 function repair(x,{passes=8,clearance=.025,protect,report=inspect(x)}={}){
  const before=report.count,original=x.slice(),best=x.slice()
  let bestReport=report,iterations=0,blocked=0
  if(passes>=6&&report.count){
   report=separate(x,report,clearance,protect)
   if(report!==bestReport){bestReport=report;best.set(x);iterations++}
  }
  for(let k=0;k<passes&&report.count&&!report.limited;k++){
   const margin=max(.001,clearance*Math.pow(.9,k))
   let changed=0
   for(let h=0;h<report.pairs.length;h++){
    const [i,j]=report.pairs[k%2?h:report.count-h-1],a=faces[i],b=faces[j]
    if(!cross(x,a,b,i,j))continue
    if(project(x,a,b,margin,pitch*.35))changed++
    else blocked++
   }
   if(!changed)break
   protect?.(x,k)
   iterations++;report=inspect(x)
   if(report.limited)break
   if(report.count<=bestReport.count&&report.degenerate.length<=bestReport.degenerate.length){
    best.set(x);bestReport=report
   }
  }
  x.set(best)
  let displacement=0
  for(let i=0;i<x.length;i+=3)displacement=max(displacement,Math.hypot(x[i]-original[i],x[i+1]-original[i+1],x[i+2]-original[i+2]))
  return {before,remaining:bestReport.count,limited:bestReport.limited||report.limited,iterations,blocked,displacement,report:bestReport}
 }
 return {inspect,repair,separate}
}
