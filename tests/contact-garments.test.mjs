import {test} from 'node:test'
import assert from 'node:assert/strict'
import {create,forSize,usSizes} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'
import {boxTree} from '../src/fit3d/contact-tree.js'

// Audit completed positions with a fresh triangle tree and the original
// Formline surface intersection predicate, independent of the simulation's
// point/face and edge/edge trajectory tests. Check neighbouring faces too.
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
 return cross
}

function audit(spec,x){
 const n=spec.tri.length/3
 const faces=Array.from({length:n},(_,i)=>Array.from(spec.tri.subarray(3*i,3*i+3)))
 const planes=Array.from({length:n},()=>new Float64Array(4))
 const bounds=new Float64Array(n*6),tree=boxTree(bounds,n)
 const cross=narrowPhase(faces,x.length/3)
 let frame=0
 function pair(i,j){
  if(cross(x,faces[i],faces[j],i,j,planes))
   assert.fail('Intersection at frame '+frame+' between '+spec.fields[i]+' '+i+' and '+spec.fields[j]+' '+j)
 }
 return ()=>{
  frame++
  for(let i=0;i<n;i++){
   const f=faces[i],a=3*f[0],b=3*f[1],c=3*f[2]
   if(!normal(x,f,planes[i]))assert.fail('Degenerate face '+i+' at frame '+frame)
   for(let d=0;d<3;d++){
    bounds[6*i+d]=min(x[a+d],x[b+d],x[c+d])
    bounds[6*i+d+3]=max(x[a+d],x[b+d],x[c+d])
   }
  }
  tree.refit()
  for(let i=0;i<n;i++)tree.visit(bounds,6*i,i,pair,i,EPS)
 }
}

// FORMLINE_CONTACT_STRESS=1 runs a longer, 1,300-frame pressure test.
const full=process.env.FORMLINE_CONTACT_STRESS==='1'
for(const text of ['hoodie','sweater','pants','t-shirt']){
 test(text+' keeps its layers separated during rapid resizing, grabs and releases',()=>{
  const d=create(text),profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
  const spec=garmentSpec(d,profile),s=createSolver(spec,profile,d)
  const inspect=audit(spec,s.positions)
  function run(n){
   for(let i=0;i<n;i++){
    assert.ok(Number.isFinite(s.step(1/60)))
    inspect()
   }
  }
  function pull(id,dx,dy,dz,frames,release){
   const [x,y,z]=s.positions.slice(3*id,3*id+3)
   s.grab(id,[x+dx,y+dy,z+dz])
   run(frames)
   s.grab(id,null)
   run(release)
  }
  run(full?30:4)
  for(const size of ['XXS','XXXL','S','XXL','M']){
   const e=forSize(d,size)
   s.retarget(garmentSpec(e,profile),profile,e)
   run(full?6:1)
  }
  run(full?36:4)
  const lower=d.kind==='pants'
  pull(lower?spec.legs[1][17][4]:spec.sleeves[0].at(-2)[0],-9,14,-9,full?27:10,full?54:6)
  if(full)for(let i=0;i<4;i++){
   const side=i%2?1:-1
   let id
   if(lower)id=spec.legs[i%2][16+4*i][4*i]
   else if(i===2&&spec.hood?.length)id=spec.hood[8][10]
   else if(i===3)id=spec.torso[22][5]
   else id=spec.sleeves[i%2].at(-3)[3+4*i]
   pull(id,-side*18,18,-side*12,20,17)
  }
 })
}

test('Waist and hip changes on a fixed chest place trousers clear of both legs immediately',()=>{
 const d=create('pants')
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,profile),s=createSolver(spec,profile,d)
 const inspect=audit(spec,s.positions)
 for(let i=0;i<10;i++)s.step()
 for(const size of ['XXS','XXXL','M']){
  const {waist,hip}=usSizes[size]
  const p=bodyProfile(d.body,waist,hip,d.kind)
  const e={...d,bodyWaist:waist,bodyHip:hip}
  const next=garmentSpec(e,p)
  s.retarget(next,p,e)
  for(let i=0;i<9;i++){
   if(i)s.step()
   inspect()
   const x=s.positions.slice()
   for(let j=0;j<x.length;j+=3){
    if(p.project(x,j,next.regions[j/3],0))assert.fail('Inside '+size+' mannequin at frame '+i+' vertex '+j/3)
   }
  }
 }
})
