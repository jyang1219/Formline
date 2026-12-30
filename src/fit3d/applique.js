// Attached trims use the same triangles as the front panel. A regular
// rectangular overlay bridges a fold, even with accurate vertex samples.
// Cut the pocket in pattern space and map every subtriangle to one face.
const {min,max,sin,cos,PI,floor,sqrt,abs}=Math

// Half-cell lattice. Each crossing on a horizontal, vertical or diagonal
// edge has a stable slot, shared by both triangles across that edge.
export function pocketPattern() {
 const cols=45,rows=31,n=rows*cols
 const distance=new Float32Array(n),present=new Uint8Array(n)
 const edges=new Int32Array(3*n).fill(-1)
 const bell=k=>Math.exp(-k*k)
 const start=[],end=[]
 let count=n
 function cut(a,b,slot){
  edges[slot]=count++
  start.push(a);end.push(b)
 }
 for(let r=0;r<rows;r++)for(let j=0;j<cols;j++){
  const i=r*cols+j
  if(j+1<cols)cut(i,i+1,i*3)
  if(r+1<rows)cut(i,i+cols,i*3+1)
  if(j+1<cols&&r+1<rows)cut(i+1,i+cols,i*3+2)
 }
 const ratio=new Float32Array(count-n)
 const uv=new Float32Array(n*2),lift=new Float32Array(n)
 const colors=new Float32Array(count*3)
 const flat=new Float32Array(count*3),sewing=new Float32Array(count)
 const positive=[],ids=[]
 for(let i=0;i<n;i++){uv[2*i]=i%cols/2-11;uv[2*i+1]=10+floor(i/cols)/2}
 function triangle(a,b,c,ab,bc,ca){
  const x=present[a],y=present[b],z=present[c]
  if(x+y+z===3){ids.push(a,b,c);return}
  if(!x&&!y&&!z)return
  positive.length=0
  if(x)positive.push(a)
  if(x!==y)positive.push(edges[ab])
  if(y)positive.push(b)
  if(y!==z)positive.push(edges[bc])
  if(z)positive.push(c)
  if(z!==x)positive.push(edges[ca])
  ids.push(positive[0],positive[1],positive[2])
  if(positive.length===4)ids.push(positive[0],positive[2],positive[3])
 }
 let prevWidth,prevSpan,prevCM,prevHeavy
 function resize(width,span,cm=35,heavy=false){
  if(width===prevWidth&&span===prevSpan&&cm===prevCM&&heavy===prevHeavy)return false
  prevWidth=width;prevSpan=span;prevCM=cm;prevHeavy=heavy
  ids.length=0
  for(let i=0;i<n;i++){
   const y=uv[2*i+1],x=uv[2*i],t=max(0,min(1,1-(24.94-y)/span))
   const f=min(1,t/.69),half=width*(.58+.42*f*(.42+.58*f))
   const dist=min(y-(24.94-span),24.94-y,half-abs(x))
   // Keep pocket yarn in the cut even when the front panel is pulled.
   flat[3*i]=x*cm/(2*width)
   flat[3*i+1]=t*cm*.57
   sewing[i]=max(0,min(min(t,1-t)*cm*.57,(half-abs(x))*cm/(2*width)))
   distance[i]=dist
   present[i]=+(dist>0)
   const h=x/half
   lift[i]=.33+sin(PI*t)*(.53+.096*cos(h*PI)+.1*cos(h*7))
   // Fade the folded edge into the pocket continuously. A hard colour
   // threshold leaves a row of spots where the cut crosses the lattice.
   const shade=.79+.21*min(1,max(0,dist/.38))
   if(!heavy){colors.fill(shade,3*i,3*i+3);continue}
   // The turned-in facing runs only between the two bartacks. Its lip
   // stands off the front, then settles towards the top and side joins.
   // In the flat chart these distances stay fixed while the cloth moves.
   const edge=max(0,(half-abs(x))*cm/(2*width)),mouth=sin(PI*f)
   const lip=bell((edge-.66)/.91)*mouth
   const returnFold=bell((edge-2.1)/1.18)*mouth
   const strain=bell((t-.65+.047*edge-.023*h)/.084)*bell((edge-2)/3.6)
   const bag=sin(PI*t)*(.45+.21*min(1,edge/5))
   lift[i]=max(.31,.33+bag+.41*lip-.21*returnFold+.17*strain)
   const bartack=bell(edge/1.8)*(bell((t-.69)/.046)+bell(t/.052))
   colors.fill(.62+.39*min(1,max(0,dist/.49))+.15*lip-.16*returnFold-.18*bartack,3*i,3*i+3)
  }
  for(let i=0;i<start.length;i++){
   const a=start[i],b=end[i],d=distance[a],e=distance[b]
   // Leave a tiny inset when the cut lands on a lattice vertex to
   // avoid collapsing a triangle into a zero-area sliver.
   ratio[i]=present[a]===present[b]?.5:max(.003,min(.997,d/(d-e)))
   for(let k=0;k<2;k++)flat[(n+i)*3+k]=flat[3*a+k]*(1-ratio[i])+flat[3*b+k]*ratio[i]
   colors.fill(heavy?.62:.79,(n+i)*3,(n+i+1)*3)
  }
  for(let r=0;r+1<rows;r++)for(let j=0;j+1<cols;j++){
   const a=r*cols+j,b=a+1,c=a+cols
   triangle(a,c,b,3*a+1,3*a+2,3*a)
   triangle(b,c,c+1,3*a+2,3*c,3*b+1)
  }
  return true
 }
 function render(p,point){
  for(let i=0;i<n;i++)point(p,3*i,uv[i*2+1],uv[i*2],lift[i])
  for(let i=0;i<ratio.length;i++){
   const a=3*start[i],b=3*end[i],o=3*(n+i),u=ratio[i]
   p[o]=p[a]+u*(p[b]-p[a])
   p[o+1]=p[a+1]+u*(p[b+1]-p[a+1])
   p[o+2]=p[a+2]+u*(p[b+2]-p[a+2])
  }
 }
 return {ids,count,colors,render,resize,flat,sewing}
}

// Each embroidered stroke is clipped against the grid edges and diagonals.
// Store its coordinates once. Only the supporting mesh moves thereafter.
export function stitchPattern(){
 const points=[],ids=[],map=new Map()
 function clip(poly,fn){
  const out=[]
  for(let i=0;i<poly.length;i++){
   const [x,y]=poly[i],[u,v]=poly[(i+1)%poly.length]
   const a=fn(x,y),b=fn(u,v)
   if(a>=0)out.push([x,y])
   if(a*b<0)out.push([x+(u-x)*a/(a-b),y+(v-y)*a/(a-b)])
  }
  return out
 }
 for(let s=0;s<3;s++){
  const y=7.9+.4*s
  for(let r=7;r<=8;r++)for(let j=2;j<=3;j++)for(const side of [1,-1]){
   let p=[[2.68,y],[2.68,y+.24],[3.75-s*.33,y+.24],[4-s*.33,y]]
   for(const fn of [x=>x-j,x=>j+1-x,(_,v)=>v-r,(_,v)=>r+1-v,(x,v)=>side*(r+j+1-v-x)])p=clip(p,fn)
   if(p.length<3)continue
   const indices=p.map(([x,v])=>{
    const key=Math.round(x*1e6)+'/'+Math.round(v*1e6)
    if(!map.has(key)){map.set(key,points.length/2);points.push(x,v)}
    return map.get(key)
   })
   for(let i=2;i<p.length;i++){
    const a=indices[0],b=indices[i-1],c=indices[i]
    if(a!==b&&a!==c&&b!==c)ids.push(a,b,c)
   }
  }
 }
 function render(p,point){
  for(let i=0;i<points.length;i+=2)point(p,3*i/2,points[i+1],points[i],.11)
 }
 return {ids,count:points.length/2,render}
}

// A shading normal can point into an incident face at a sharp crease.
// Resolve the cone of outward directions on the front panel only, and
// compress the trim as a fold closes relative to its local feature size.
export function stitchSupport({torso,tri}){
 const active=new Uint8Array(torso.length*48)
 for(let r=7;r<=25;r++)for(let j=-11;j<=11;j++){
  const i=torso[r][(j+48)%48]
  if(i>=0)active[i]=1
 }
 const faces=[],adjacent=Array.from(active,()=>[])
 for(let at=0;at<tri.length;at+=3){
  const a=tri[at],b=tri[at+1],c=tri[at+2]
  if(!active[a]&&!active[b]&&!active[c])continue
  const index=faces.length
  faces.push(3*a,3*b,3*c)
  adjacent[a]?.push(index);adjacent[b]?.push(index);adjacent[c]?.push(index)
 }
 const list=adjacent.map((ring,i)=>active[i]?{id:i*3,ring}:null).filter(Boolean)
 const planes=new Float32Array(faces.length),lengths=new Float32Array(faces.length)
 const offsets=new Float32Array(active.length*3)
 const clearance=new Float32Array(active.length*3),scratch=clearance.slice()
 function compress(from,to){
  for(const {id,ring} of list){
   let cap=from[id]
   for(const at of ring)for(let j=at;j<at+3;j++)if(active[faces[j]/3])
    cap=min(cap,from[faces[j]]*1.6+.02)
   to[id]=cap
  }
 }
 return function fit(p,n){
  for(let i=0;i<faces.length;i+=3){
   const a=faces[i],b=faces[i+1],c=faces[i+2]
   const u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[b+2]-p[a+2]
   const s=p[c]-p[a],t=p[c+1]-p[a+1],r=p[c+2]-p[a+2]
   const x=v*r-w*t,y=w*s-u*r,z=u*t-v*s
   const area=sqrt(x*x+y*y+z*z),inv=1/max(1e-12,area)
   planes[i]=x*inv;planes[i+1]=y*inv;planes[i+2]=z*inv
   lengths[i]=area/sqrt(max(1e-12,u*u+v*v+w*w,s*s+t*t+r*r,(u-s)**2+(v-t)**2+(w-r)**2))
  }
  for(const {id,ring} of list){
   let x=0,y=0,z=0,score=-Infinity,height=Infinity
   for(const i of ring)height=min(height,lengths[i])
   function consider(a,b,c){
    const inv=1/max(1e-12,sqrt(a*a+b*b+c*c))
    a*=inv;b*=inv;c*=inv
    let margin=1
    for(let j=0;j<ring.length;j++){
     const i=ring[j]
     margin=min(margin,planes[i]*a+planes[i+1]*b+planes[i+2]*c)
     if(margin<=score)return
    }
    x=a;y=b;z=c;score=margin
   }
   consider(n[id],n[id+1],n[id+2])
   // The minimum enclosing spherical cap is supported by two or three
   // face normals. Search its bisectors only when shading leaves the cone.
   if(score<.42)for(let u=0;u<ring.length;u++){
    const a=ring[u],ax=planes[a],ay=planes[a+1],az=planes[a+2]
    for(let v=0;v<u;v++){
     const b=ring[v],bx=planes[b],by=planes[b+1],bz=planes[b+2]
     consider(ax+bx,ay+by,az+bz)
     for(let w=0;w<v;w++){
      const c=ring[w],cx=planes[c]-ax,cy=planes[c+1]-ay,cz=planes[c+2]-az
      const dx=(by-ay)*cz-(bz-az)*cy
      const dy=(bz-az)*cx-(bx-ax)*cz
      const dz=(bx-ax)*cy-(by-ay)*cx
      const sign=dx*ax+dy*ay+dz*az<0?-1:1
      consider(dx*sign,dy*sign,dz*sign)
     }
    }
   }
   offsets[id]=x;offsets[id+1]=y;offsets[id+2]=z
   // With an almost closed fold, the residual clearance rounds away
   // in the Float32 positions. Seat this stitch directly on its anchor.
   clearance[id]=score<.015?0:min(1,.65*height*score*max(.12,score))
  }
  // Spread pressure across two neighbouring rings, limiting any bulge
  // just outside an acute crease. The solver positions remain untouched.
  compress(clearance,scratch)
  compress(scratch,clearance)
  for(const {id} of list){
   const h=clearance[id]
   offsets[id]*=h;offsets[id+1]*=h;offsets[id+2]*=h
  }
  return offsets
 }
}
