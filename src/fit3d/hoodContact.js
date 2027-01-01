const {min,max,abs}=Math
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const loadFactor=(profile,dims)=>ease((51-(dims.chest-profile.chest))/16)

// The sewn return has a weak preference to rest against the upper back.
// Estimate that support once per cut, leaving the real edge lengths,
// contacts and moving solver positions intact. The doubled seam at the
// base of the throat also props up the two central facing stitches.
export function hoodSupport(spec,profile,dims){
 if(!spec.hood?.length||!dims)return null
 const factor=loadFactor(profile,dims)
 if(!factor)return null
 const offset=spec.rest.slice()
 seatHood(offset,spec,profile,dims)
 for(let i=0;i<offset.length;i+=3){
  const weight=spec.rest[i+2]<0?.28:0
  for(let j=i;j<i+3;j++)offset[j]=(offset[j]-spec.rest[j])*weight
 }
 for(const row of [1,2]){
  const a=3*spec.torso[row][0]
  offset[a+1]=.33*factor
  offset[a+2]=.26*factor
 }
 return offset
}

// Fold clearance along the direction normal to the body. For a pair of
// planar triangles the smallest signed depth is at a projected vertex
// or an intersection of their projected edges.
function separation(p,a,b,side){
 let gap=Infinity
 function points(t,u,sign){
  const [i,j,k]=u
  const x=p[i],y=p[i+1],z=p[i+2]
  const dx=p[j]-x,dy=p[j+1]-y,ex=p[k]-x,ey=p[k+1]-y
  const det=dx*ey-dy*ex
  if(abs(det)<1e-8)return
  for(const q of t){
   const vx=p[q]-x,vy=p[q+1]-y
   const r=(vx*ey-vy*ex)/det,s=(dx*vy-dy*vx)/det
   if(r>=0&&s>=0&&r+s<=1)gap=min(gap,sign*(p[q+2]-z-r*(p[j+2]-z)-s*(p[k+2]-z)))
  }
 }
 points(a,b,side)
 points(b,a,-side)
 for(let i=0;i<3;i++){
  const j=a[i],k=a[(i+1)%3],x=p[j],y=p[j+1],z=p[j+2]
  const dx=p[k]-x,dy=p[k+1]-y
  for(let l=0;l<3;l++){
   const m=b[l],n=b[(l+1)%3]
   const ex=p[n]-p[m],ey=p[n+1]-p[m+1]
   const det=dx*ey-dy*ex
   if(abs(det)<1e-8)continue
   const vx=p[m]-x,vy=p[m+1]-y
   const r=(vx*ey-vy*ex)/det,s=(vx*dy-vy*dx)/det
   if(r>=0&&s>=0&&r<=1&&s<=1)gap=min(gap,side*(z+r*(p[k+2]-z)-p[m+2]-s*(p[n+2]-p[m+2])))
  }
 }
 return gap
}
export function seatHood(p,spec,profile,dims){
 // A much wider chest needs room for the collar to roll outward. Let
 // the original wide-pattern binding take over as the yoke flares.
 const support=loadFactor(profile,dims)
 if(!support)return
 const closeFit=ease((14-dims.chest+profile.chest)/9)
 const {hood,tri}=spec,n=hood.length-1
 const cutoff=spec.fields.indexOf('hood')*3
 // The hood is sewn in 48 radial sections. Walk round each section
 // from its top over the face edge (8), fold (9,10) and return (11,12).
 // Spread the load across the shoulder blades and collarbones. Leave
 // the shared neckline and the top half of the hood undisturbed.
 const mate=new Int32Array(p.length)
 for(let i=0;i<n;i++){
  const row=hood[i],arc=min(i,n-i),rear=arc>n/4
  for(let k=5;k<=12;k++){
   const q=3*row[k]
   if(rear){
    const w=support*ease((arc-15)/5)*ease((k-6)/2)*ease((13-k)/2)
    p[q+2]+=(.38+.32*ease((n/2-arc)/3))*w
    p[q]+=Math.sign(p[q])*w*ease((n/2-arc)/3)*1.35
   }else{
    const w=support*ease((8-arc)/3)*ease((k-5)/3)*ease((12-k)/3)
    p[q+2]-=1.14*w*ease(arc/2)
    p[q+1]-=(.34+1.15*ease(arc/3)*ease((120-profile.chest)/15))*w*(k===9?1:k===10?.65:0)
    p[q]+=Math.sign(p[q])*w*ease(arc/2)*1.35
   }
   mate[q]=k<10?q:row[19-k]*3
  }
  if(!rear&&arc<7){
   const w=support*ease((7-arc)/2)
   for(let k=8;k>=6;k--){
    const a=row[k]*3,b=row[k+1]*3
    p[a+1]+=w*max(0,p[b+1]+.35-p[a+1])
   }
  }
 }
 // Intersections can lie halfway along an edge even when every vertex
 // has cleared the garment. Accumulate the largest required displacement
 // per vertex before moving either ply. This keeps the result independent
 // of triangle order. The 1.1 mm allowance is in the viewing mesh only.
 // Sort supporting faces by side and height once per edit. Even a long
 // hood only needs the few strips below its currently sampled triangle.
 const front=[],back=[],lift=new Float32Array(p.length)
 for(let i=0;i<tri.length;i+=3){
  const a=tri[i]*3,b=tri[i+1]*3,c=tri[i+2]*3
  if(i>=cutoff&&(!mate[a]||!mate[b]||!mate[c]))continue
  const y=min(p[a+1],p[b+1],p[c+1]),Y=max(p[a+1],p[b+1],p[c+1])
  if(Y< -41||y>0)continue
  const x=min(p[a],p[b],p[c]),X=max(p[a],p[b],p[c])
  if(x>19||X< -19)continue
  const z=(p[a+2]+p[b+2]+p[c+2])/3
  if(abs(z)<6)continue
  const side=Math.sign(z),panel=side>0?front:back,ids=[a,b,c]
  const za=side*p[a+2],zb=side*p[b+2],zc=side*p[c+2]
  const first=max(0,Math.floor(-Y/4)),last=Math.floor(-y/4)
  if(i<cutoff){
   const face={x,X,y,Y,top:max(za,zb,zc),ids,first}
   for(let j=first;j<=last;j++)(panel[j]??=[]).push(face)
   continue
  }
  const underside=min(za,zb,zc)
  let gap=Infinity
  for(let j=first;j<=last;j++){
   if(!panel[j])continue
   for(const f of panel[j]){
    if(j>first&&f.first<j)continue
    if(underside-f.top>.11||x>f.X||X<f.x||y>f.Y||Y<f.y)continue
    gap=min(gap,separation(p,ids,f.ids,side))
   }
  }
  if(gap>.11)continue
  const push=min(1.2*support,.11-gap)
  for(const q of ids){
   lift[q]=max(lift[q],push)
   lift[mate[q]]=max(lift[mate[q]],push)
  }
 }
 for(let q=0;q<p.length;q+=3)if(lift[q])p[q+2]+=Math.sign(p[q+2])*lift[q]

 // Round the outside of the binding where the two plies turn.
 for(let i=0;i<n;i++){
  const r=hood[i],arc=min(i,n-i),a=r[9]*3
  if(arc>15)p[3*r[8]+2]-=.32*support*ease((arc-15)/3)*max(closeFit,ease((23-arc)/3))
  if(arc<4){
   for(let k=7;k<=8;k++){
    const b=r[k]*3
    p[b+2]+=support*ease((4-arc)/2)*max(0,p[a+2]+.32-p[b+2])
   }
  }
 }
}
