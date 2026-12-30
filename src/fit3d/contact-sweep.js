// Continuous point/triangle and segment/segment collision, linear motion.
// Four moving points are coplanar at roots of a cubic. Split the cubic at
// stationary points so a fold that crosses twice within a step is not missed.
import {planarImpact} from './contact-planar.js'
const {abs,min,max,sqrt}=Math
function det(a,b,c,d,e,f,g,h,i){return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)}
// Project on the dominant plane. Inverting the Gram matrix subtracts two
// nearly equal fourth powers on a narrow fold, losing both coordinates.
function within(ux,uy,uz,vx,vy,vz,wx,wy,wz,nx,ny,nz,isEdge,weights){
 let beta,gamma
 if(abs(nx)>=abs(ny)&&abs(nx)>=abs(nz)){
  if(nx===0)return false
  beta=(uy*wz-uz*wy)/nx;gamma=(vy*uz-vz*uy)/nx
 }else if(abs(ny)>=abs(nz)){
  beta=(uz*wx-ux*wz)/ny;gamma=(vz*ux-vx*uz)/ny
 }else{
  beta=(ux*wy-uy*wx)/nz;gamma=(vx*uy-vy*ux)/nz
 }
 if(!(gamma>=-1e-7&&gamma<=1.0000001))return false
 if(isEdge){
  if(!(beta<=1e-7&&beta>=-1.0000001))return false
  weights[0]=1+beta;weights[1]=-beta;weights[2]=gamma-1;weights[3]=-gamma
 }else{
  if(!(beta>=-1e-7&&beta+gamma<=1.0000001))return false
  weights[0]=1;weights[1]=beta+gamma-1;weights[2]=-beta;weights[3]=-gamma
 }
 return true
}
export function sweepTest(initialSide){
 const links=new Int32Array(4),weights=new Float64Array(4),breaks=new Float64Array(4)
 function impulse(x,mass,i,j,k,l,gap,nx,ny,nz,sign){
  links[0]=i;links[1]=j;links[2]=k;links[3]=l
  const side=sign/sqrt(nx*nx+ny*ny+nz*nz)
  nx*=side;ny*=side;nz*=side
  let den=0,distance=0
  for(let v=0;v<4;v++){
   const id=links[v],o=3*id,w=weights[v]
   den+=w*w*mass[id]
   distance+=w*(x[o]*nx+x[o+1]*ny+x[o+2]*nz)
  }
  if(den<1e-10||distance>=gap)return false
  // A near-pinned impact may have almost no mobile support. Bound
  // amplification at a grazing barycentric weight to avoid launching
  // the opposite tip hundreds of centimetres through the garment.
  let gain=0
  for(let v=0;v<4;v++)gain=max(gain,abs(weights[v])*mass[links[v]])
  if(gain>4*den)den=gain/4
  // An inelastic normal impulse cancels inward velocity at impact.
  // Keep the tangential component, even for a glancing edge hit.
  for(let v=0;v<4;v++){
   const id=links[v],o=3*id,d=mass[id]*weights[v]*(gap-distance)/den
   x[o]+=nx*d;x[o+1]+=ny*d;x[o+2]+=nz*d
  }
  return true
 }
 function hit(x,old,mass,i,j,k,l,isEdge,gap,query=false){
  hit.initial=false
  const p=3*i,q=3*j,r=3*k,s=3*l
  // Relative vector A lies in span(B,C) at a candidate time.
  const a=isEdge?r:q,b=isEdge?q:r,c=isEdge?p:q
  const ax=old[p]-old[a],ay=old[p+1]-old[a+1],az=old[p+2]-old[a+2]
  const bx=old[b]-old[c],by=old[b+1]-old[c+1],bz=old[b+2]-old[c+2]
  const cx=old[s]-old[a],cy=old[s+1]-old[a+1],cz=old[s+2]-old[a+2]
  const dx=x[p]-x[a]-ax,dy=x[p+1]-x[a+1]-ay,dz=x[p+2]-x[a+2]-az
  const ex=x[b]-x[c]-bx,ey=x[b+1]-x[c+1]-by,ez=x[b+2]-x[c+2]-bz
  const fx=x[s]-x[a]-cx,fy=x[s+1]-x[a+1]-cy,fz=x[s+2]-x[a+2]-cz
  const v0=det(ax,ay,az,bx,by,bz,cx,cy,cz)
  const v1=det(dx,dy,dz,bx,by,bz,cx,cy,cz)+det(ax,ay,az,ex,ey,ez,cx,cy,cz)+det(ax,ay,az,bx,by,bz,fx,fy,fz)
  const v2=det(dx,dy,dz,ex,ey,ez,cx,cy,cz)+det(dx,dy,dz,bx,by,bz,fx,fy,fz)+det(ax,ay,az,ex,ey,ez,fx,fy,fz)
  const v3=det(dx,dy,dz,ex,ey,ez,fx,fy,fz)
  // The orientation has cubic units. Roundoff after subtracting a
  // large world origin grows with the origin and two edge scales.
  const extent=max(abs(ax),abs(ay),abs(az),abs(bx),abs(by),abs(bz),abs(cx),abs(cy),abs(cz),
   abs(dx),abs(dy),abs(dz),abs(ex),abs(ey),abs(ez),abs(fx),abs(fy),abs(fz),1e-8)
  const origin=max(extent,abs(old[p]),abs(old[p+1]),abs(old[p+2]),abs(x[p]),abs(x[p+1]),abs(x[p+2]))
  const tolerance=max(1e-17,96*Number.EPSILON*origin*extent*extent)
  if(abs(v0)>abs(v1)+abs(v2)+abs(v3)+tolerance)return false
  // The t=0 root alone cannot tell closing from opening. Recover the
  // incoming side from the incident panels when they provide one.
  if((query||initialSide)&&abs(v0)<=tolerance){
   const nx=by*cz-bz*cy,ny=bz*cx-bx*cz,nz=bx*cy-by*cx
   if(abs(v0)<=max(abs(nx),abs(ny),abs(nz))*32*Number.EPSILON*origin)
    hit.initial=within(ax,ay,az,bx,by,bz,cx,cy,cz,nx,ny,nz,isEdge,weights)
   if(hit.initial&&initialSide){
    const sign=initialSide(old,i,j,k,l,nx,ny,nz,isEdge)
    const outgoing=abs(v1)>tolerance?v1:abs(v2)>tolerance?v2:v3
    if(sign*outgoing<0){
     if(query)return 0
     if(impulse(x,mass,i,j,k,l,gap,nx,ny,nz,sign))return true
    }
   }
  }
  // A nearly planar slide can pass through the face interior *before*
  // reaching an edge. Use the earlier of both tests, even for tiny cubics.
  let planar=2
  if(max(abs(v0),abs(v1),abs(v2),abs(v3))<=tolerance){
   planar=planarImpact(x,old,i,j,k,l,isEdge)
   if(!(v0||v1||v2||v3)&&planar>1)return false
  }
  let count=1
  breaks[0]=0
  const disc=v2*v2-3*v3*v1
  if(v3===0){
   if(v2!==0){
    const z=-v1/(2*v2)
    if(z>0&&z<1)breaks[count++]=z
   }
  }else if(disc>0){
   // Stable quadratic roots even if a second impact lies very near zero.
   const q=-v2-(v2<0?-1:1)*sqrt(disc),a=q/(3*v3),b=v1/q
   if(min(a,b)>0&&min(a,b)<1)breaks[count++]=min(a,b)
   if(max(a,b)>0&&max(a,b)<1)breaks[count++]=max(a,b)
  }
  breaks[count++]=1
  let end=v0
  for(let h=1;h<count;h++){
   let lo=breaks[h-1],hi=breaks[h]
   const start=end
   end=((v3*hi+v2)*hi+v1)*hi+v0
   // At a tangency the two sides may have identical signs. Count an
   // interior stationary point whose value is within evaluation error.
   if(abs(end)<=16*Number.EPSILON*(((abs(v3)*hi+abs(v2))*hi+abs(v1))*hi+abs(v0)))end=0
   if(start===0)continue
   // The world-space inputs may already have lost low bits before
   // the cubic is formed. At an interior extremum, test a same-sign
   // near-zero minimum against the actual local contact plane below.
   const grazing=start>0&&end>0||start<0&&end<0
   if(grazing&&(h===count-1||abs(end)>tolerance||max(abs(v0),abs(v1),abs(v2),abs(v3))<=tolerance))continue
   // Preserve the signs at both ends. Interpolation in the final
   // bracket also resolves impacts far earlier than a bisection step.
   let left=start,right=grazing?0:end
   for(let t=0;right!==0&&t<(query?36:25);t++){
    const m=(lo+hi)*.5,val=((v3*m+v2)*m+v1)*m+v0
    if(val===0){lo=hi=m;break}
    if((val>0)===(start>0)){lo=m;left=val}
    else{hi=m;right=val}
   }
   const t=lo+(hi-lo)*(left/(left-right))
   if(!(t>0&&t<=1))continue
   if(t>=planar)break
   const ux=ax+t*dx,uy=ay+t*dy,uz=az+t*dz
   const vx=bx+t*ex,vy=by+t*ey,vz=bz+t*ez
   const wx=cx+t*fx,wy=cy+t*fy,wz=cz+t*fz
   let nx=vy*wz-vz*wy,ny=vz*wx-vx*wz,nz=vx*wy-vy*wx
   const len2=nx*nx+ny*ny+nz*nz
   if(!len2){
    if(isEdge)planar=min(planar,planarImpact(x,old,i,j,k,l,true))
    continue
   }
   if(grazing&&abs(ux*nx+uy*ny+uz*nz)>min(1e-8,32*Number.EPSILON*origin)*sqrt(len2))continue
   if(!within(ux,uy,uz,vx,vy,vz,wx,wy,wz,nx,ny,nz,isEdge,weights))continue
   // Parallel lines have zero oriented volume even with a gap. A noisy
   // projection can place both parameters on the segments. An actual
   // intersection must satisfy |U × V| = |gamma| |V × W|, |gamma| ≤ 1.
   if(isEdge&&len2<1e-18*(vx*vx+vy*vy+vz*vz)*(wx*wx+wy*wy+wz*wz)){
    const offset=max(abs(uy*vz-uz*vy),abs(uz*vx-ux*vz),abs(ux*vy-uy*vx))
    if(offset>1.000001*sqrt(len2)+128*Number.EPSILON*origin*sqrt(vx*vx+vy*vy+vz*vz))continue
   }
   if(query)return t
   if(impulse(x,mass,i,j,k,l,gap,nx,ny,nz,start<0?-1:1))return true
  }
  if(planar>1)return false
  if(query)return planar
  // An in-plane impact has no usable face normal. Retain fixed points
  // and move the affected features up to the last disjoint position.
  const fraction=planar*.975
  let moved=false
  for(const id of [i,j,k,l])if(mass[id])for(let d=3*id;d<3*id+3;d++){
   if(x[d]!==old[d])moved=true
   x[d]=old[d]+(x[d]-old[d])*fraction
  }
  return moved
 }
 return hit
}
