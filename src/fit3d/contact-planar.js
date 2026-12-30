// A vertex/edge contact inside a plane has an identically zero 3D
// orientation polynomial. Solve the three components of (P-A)×(B-A)
// instead. The component with the largest coefficients is best conditioned.
const {abs,min,max,sqrt}=Math
export function pointOnEdge(x,old,i,j,k,collapse=false){
 const p=3*i,q=3*j,r=3*k
 const ax=old[p]-old[q],ay=old[p+1]-old[q+1],az=old[p+2]-old[q+2]
 const bx=old[r]-old[q],by=old[r+1]-old[q+1],bz=old[r+2]-old[q+2]
 const dx=x[p]-x[q]-ax,dy=x[p+1]-x[q+1]-ay,dz=x[p+2]-x[q+2]-az
 const ex=x[r]-x[q]-bx,ey=x[r+1]-x[q+1]-by,ez=x[r+2]-x[q+2]-bz
 const c0=ay*bz-az*by,c1=az*bx-ax*bz,c2=ax*by-ay*bx
 const b0=dy*bz-dz*by+ay*ez-az*ey,b1=dz*bx-dx*bz+az*ex-ax*ez,b2=dx*by-dy*bx+ax*ey-ay*ex
 const a0=dy*ez-dz*ey,a1=dz*ex-dx*ez,a2=dx*ey-dy*ex
 const m0=max(abs(c0),abs(b0),abs(a0)),m1=max(abs(c1),abs(b1),abs(a1)),m2=max(abs(c2),abs(b2),abs(a2))
 const scale=max(m0,m1,m2)
 function test(t){
  if(!(t>0&&t<=1.000000001))return 2
  const vx=ax+dx*t,vy=ay+dy*t,vz=az+dz*t,ux=bx+ex*t,uy=by+ey*t,uz=bz+ez*t
  const den=ux*ux+uy*uy+uz*uz
  // Bound cancellation in relative coordinates. A fixed fraction of
  // squared edge length mislabels a slender but valid fold as a collapse.
  const error=128*Number.EPSILON*max(1,abs(old[p]),abs(old[p+1]),abs(old[p+2]),abs(ax),abs(ay),abs(az),
   abs(bx),abs(by),abs(bz),t*abs(dx),t*abs(dy),t*abs(dz),t*abs(ex),t*abs(ey),t*abs(ez))
  if(den<=error*error)return collapse||vx*vx+vy*vy+vz*vz<=error*error?min(1,t):2
  const d=(vx*ux+vy*uy+vz*uz)/den
  if(!collapse&&(d< -1e-8||d>1.00000001))return 2
  return (vx-d*ux)**2+(vy-d*uy)**2+(vz-d*uz)**2<=(error*(1+abs(d)))**2?min(1,t):2
 }
 // Rotating or translating a common line introduces subtraction error.
 // Unless its cross product is distinguishable from that error, entry
 // is determined by endpoint coincidence, not noisy polynomial roots.
 const extent=max(abs(ax),abs(ay),abs(az),abs(bx),abs(by),abs(bz),abs(dx),abs(dy),abs(dz),abs(ex),abs(ey),abs(ez))
 const roundoff=64*Number.EPSILON*extent*max(extent,abs(old[p]),abs(old[p+1]),abs(old[p+2]),abs(x[p]),abs(x[p+1]),abs(x[p+2]))
 if(scale===0||!collapse&&scale<=roundoff){
  if(collapse)return 2
  // Permanently collinear: entry must occur at a segment endpoint.
  function coincides(u,v,w,a,b,c){
   const den=a*a+b*b+c*c
   if(!den)return 2
   return test(-(u*a+v*b+w*c)/den)
  }
  const endpoint=min(coincides(ax,ay,az,dx,dy,dz),coincides(ax-bx,ay-by,az-bz,dx-ex,dy-ey,dz-ez))
  // The bound is deliberately conservative. If neither endpoint is
  // reached, still solve any residual motion across the line.
  if(scale===0||endpoint<=1)return endpoint
 }
 const a=scale===m0?a0:scale===m1?a1:a2,b=scale===m0?b0:scale===m1?b1:b2,c=scale===m0?c0:scale===m1?c1:c2
 if(abs(c)>abs(a)+abs(b)+scale*1e-10)return 2
 if(abs(a)<1e-13*scale)return abs(b)<1e-13*scale?2:test(-c/b)
 const d=b*b-4*a*c
 // When all three vertices coincide the quadratic has a repeated root.
 // Rounding can split that root by sqrt(eps), so even *both* computed
 // roots can fail the 3D distance check. Also test the stationary time,
 // validating the actual geometry to distinguish a near miss.
 const uncertain=abs(d)<=max(1e-13*scale,8*roundoff)*scale
 if(d<0&&!uncertain)return 2
 const numerator=-.5*(b+(b<0?-1:1)*sqrt(max(0,d)))
 const t=min(test(numerator/a),test(c/numerator))
 return uncertain&&t>1?test(-b/(2*a)):t
}
export function planarImpact(x,old,i,j,k,l,isEdge){
 return isEdge?min(pointOnEdge(x,old,i,k,l),pointOnEdge(x,old,j,k,l),pointOnEdge(x,old,k,i,j),pointOnEdge(x,old,l,i,j)):
  min(pointOnEdge(x,old,i,j,k),pointOnEdge(x,old,i,k,l),pointOnEdge(x,old,i,l,j))
}
