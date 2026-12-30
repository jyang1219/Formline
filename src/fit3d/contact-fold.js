import {pointOnEdge} from './contact-planar.js'
const {min,max,abs}=Math

// Flat incidence lists let us ask which side of a contacting feature its
// material occupies. A touch at the start of a step is otherwise unsigned.
export function incidentSides(f,n){
 const head=new Int32Array(n).fill(-1),next=new Int32Array(f.length)
 for(let h=0;h<f.length;h++){
  const i=f[h]
  next[h]=head[i];head[i]=h
 }
 return function side(old,i,j,k,l,nx,ny,nz,edge){
  let lo=0,hi=0
  const eps=1e-9*max(abs(nx),abs(ny),abs(nz))
  for(let p=0;p<=+edge;p++){
   const a=p?k:i,b=p?l:j,o=3*a
   for(let h=head[a];h!==-1;h=next[h]){
    const r=h%3,u=f[h+(r===2?-2:1)],v=f[h+(r===0?2:-1)]
    if(edge&&u!==b&&v!==b)continue
    for(let t=0;t<(edge?1:2);t++){
     const q=3*(t||edge&&u===b?v:u)
     const d=((old[q]-old[o])*nx+(old[q+1]-old[o+1])*ny+(old[q+2]-old[o+2])*nz)*(p?-1:1)
     lo=min(lo,d);hi=max(hi,d)
    }
   }
  }
  // Conflicting signs or a flat common seam give no reliable side.
  return +(hi>eps)-+(lo< -eps)
 }
}

// A triangle can squash through its own opposite edge without meeting a
// non-incident feature. The swept area is a quadratic Bezier curve.
// If all three controls have positive dot product with its initial normal,
// it cannot pass through zero. Only ambiguous frames need the root solver.
export function collapseTime(x,old,i,j,k){
 const a=3*i,b=3*j,c=3*k
 const u=old[b]-old[a],v=old[b+1]-old[a+1],w=old[b+2]-old[a+2]
 const r=old[c]-old[a],s=old[c+1]-old[a+1],t=old[c+2]-old[a+2]
 const nx=v*t-w*s,ny=w*r-u*t,nz=u*s-v*r
 const p=x[b]-x[a],q=x[b+1]-x[a+1],h=x[b+2]-x[a+2]
 const l=x[c]-x[a],m=x[c+1]-x[a+1],z=x[c+2]-x[a+2]
 const mid=nx*(v*z-w*m+q*t-h*s)+ny*(w*l-u*z+h*r-p*t)+nz*(u*m-v*l+p*s-q*r)
 const end=nx*(q*z-h*m)+ny*(h*l-p*z)+nz*(p*m-q*l)
 if(mid>0&&end>0)return 2
 return pointOnEdge(x,old,i,j,k,true)
}

// Colliding constraints share a time of impact. Keep their common
// translation and damp relative displacement only. Holding individual
// points creates new, sharp folds around a moving contact patch.
export function impactZones(inv){
 const n=inv.length,parent=new Int32Array(n),time=new Float64Array(n)
 const velocity=new Float64Array(4*n)
 function root(i){
  while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}
  return i
 }
 function clear(){parent.fill(-1)}
 function include(i){
  if(parent[i]<0){parent[i]=i;time[i]=1}
  return root(i)
 }
 function limit(i,j,k,l,t){
  const a=include(i),b=include(j),c=include(k),d=include(l)
  parent[b]=parent[c]=parent[d]=a
  time[a]=min(t,time[a],time[b],time[c],time[d])
 }
 function apply(x,old,pass){
  velocity.fill(0)
  for(let i=0;i<n;i++)if(parent[i]>=0){
   const o=root(i)*4,a=3*i
   // A kinematic support prescribes the translation of its patch.
   if(!inv[i]){
    for(let k=0;k<3;k++)velocity[o+k]=x[a+k]-old[a+k]
    velocity[o+3]=-1
   }else if(velocity[o+3]>=0){
    const w=1/inv[i]
    for(let k=0;k<3;k++)velocity[o+k]+=(x[a+k]-old[a+k])*w
    velocity[o+3]+=w
   }
  }
  for(let i=0;i<n;i++)if(parent[i]>=0&&inv[i]){
   const r=root(i),o=4*r,a=3*i
   const dt=pass>=5?0:time[r]*.93
   const scale=velocity[o+3]<0?1:pass>=7?0:1/velocity[o+3]
   for(let k=0;k<3;k++){
    const move=x[a+k]-old[a+k]
    x[a+k]=old[a+k]+dt*move+(1-dt)*velocity[o+k]*scale
   }
  }
 }
 return {clear,limit,apply}
}
