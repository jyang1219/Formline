import * as T from '../native/three.module.js'

const {ceil,cos,floor,hypot,max,min,PI,sin}=Math
const sides=10,step=.38,samples=65
const lengths=[22,20] // exposed lengths in cm, including ferrules
const ring=[[.55,-.08,.48],[.55,.08,.51],[.50,.145,1.32],[.39,.145,.85],[.35,.095,.47],[.34,.015,.13],[.23,.015,.045]]
const ferrule=[[0,.31,.48],[.06,.335,1.3],[.17,.33,.75],[.24,.31,.42],[.32,.336,.9],[1.37,.328,.62],[1.45,.326,1.33],[1.5,.275,.48],[1.5,.03,.28]]

// The two 6 mm cords start on actual hood vertices. Sample the foremost
// panel along each drop in the garment frame, never in camera coordinates.
// Recompute only this 1D section while the wearer pulls or resizes the top.
function support(surface,x,y,z,hand){
 if(surface.visible===false)return
 const g=surface.geometry||surface,p=g.attributes.position.array,ids=g.index.array
 const left=min(...x),right=max(...x)
 for(let i=0;i<ids.length;i+=3){
  const a=ids[i]*3,b=ids[i+1]*3,c=ids[i+2]*3
  const ax=hand*p[a],bx=hand*p[b],cx=hand*p[c]
  const lo=min(ax,bx,cx),hi=max(ax,bx,cx)
  if(lo>right||hi<left)continue
  const ay=p[a+1],by=p[b+1],cy=p[c+1]
  const start=max(1,ceil((y-max(ay,by,cy))/step))
  const end=min(samples-1,floor((y-min(ay,by,cy))/step))
  if(start>end)continue
  const u=bx-ax,v=by-ay,w=cx-ax,h=cy-ay,det=u*h-v*w
  if(Math.abs(det)<1e-7)continue
  const dz=p[b+2]-p[a+2],ez=p[c+2]-p[a+2]
  const margin=min(.85,.39*hypot(1,(h*dz-v*ez)/det,(u*ez-w*dz)/det))
  for(let j=start;j<=end;j++){
   if(x[j]<lo||x[j]>hi)continue
   const dx=x[j]-ax,dy=y-j*step-ay
   const l=(dx*h-dy*w)/det,r=(dy*u-dx*v)/det
   if(l<-.0001||r<-.0001||l+r>1.0001)continue
   const top=hand*((1-l-r)*p[a+2]+l*p[b+2]+r*p[c+2])
   z[j]=max(z[j],top+margin)
  }
 }
}

export function drawcords(eyes,surfaces,flat=false){
 const g=new T.BufferGeometry(),ids=[]
 const count=44,perEnd=ring.length+count+ferrule.length,total=2*perEnd*sides
 const xyz=new Float32Array(total*3),colors=new Float32Array(total*3)
 const position=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage)
 const color=new T.BufferAttribute(colors,3)
 for(let i=0;i<2;i++)for(let k=0;k<perEnd-1;k++){
  if(k===ring.length-1)continue
  for(let j=0;j<sides;j++){
   const a=(i*perEnd+k)*sides,b=a+j,c=a+(j+1)%sides
   ids.push(b,c,b+sides,b+sides,c,c+sides)
  }
 }
 g.setAttribute('position',position);g.setAttribute('color',color)
 g.setIndex(new T.Uint16BufferAttribute(ids,1))
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.65}))
 mesh.name='Hood drawcords'
 mesh.castShadow=mesh.receiveShadow=true
 mesh.frustumCulled=false
 function style(c){
  const steel=new T.Color(0x78787a),cotton=c.clone().multiplyScalar(c.g>.45?.82:1.7)
  for(let i=0;i<2;i++)for(let k=0;k<perEnd;k++){
   const metal=k<ring.length?ring[k]:ferrule[k-ring.length-count]
   const tint=metal?steel:cotton
   for(let j=0;j<sides;j++){
    const shade=metal?metal[2]:.95+.14*sin(j*PI*4/sides-k*2.1)
    color.setXYZ((i*perEnd+k)*sides+j,tint.r*shade,tint.g*shade,tint.b*shade)
   }
  }
  color.needsUpdate=true
 }
 const anchor=new T.Vector3(),normal=new T.Vector3(),across=new T.Vector3(),axis=new T.Vector3()
 const u=new T.Vector3(),v=new T.Vector3(),center=new T.Vector3()
 const cs=Array.from({length:sides},(_,i)=>cos(2*PI*i/sides))
 const sn=Array.from({length:sides},(_,i)=>sin(2*PI*i/sides))
 const xs=new Float32Array(samples),zs=xs.slice(),depth=xs.slice(),arc=xs.slice()
 const strand=Array.from({length:count+1},()=>new T.Vector3())
 function circle(offset,point,dir,r){
  // Orthogonal to the tangent. The cord lies in the downward hemisphere,
  // so its radial frame stays continuous across vertical sections.
  u.set(1,0,0).addScaledVector(dir,-dir.x).normalize()
  v.crossVectors(dir,u)
  for(let j=0;j<sides;j++){
   const k=(offset*sides+j)*3,x=cs[j]*r,y=sn[j]*r
   xyz[k]=point.x+x*u.x+y*v.x
   xyz[k+1]=point.y+x*u.y+y*v.y
   xyz[k+2]=point.z+x*u.z+y*v.z
  }
 }
 function update(){
  const hand=eyes[1][0].attributes.position.getX(eyes[1][1])>=eyes[0][0].attributes.position.getX(eyes[0][1])?1:-1
  for(let i=0;i<2;i++){
   const [fabric,id]=eyes[i],side=i?1:-1
   anchor.fromBufferAttribute(fabric.attributes.position,id)
   normal.fromBufferAttribute(fabric.attributes.normal,id)
   if(normal.z*hand<0)normal.negate()
   normal.z=hand*max(.41,hand*normal.z)
   normal.normalize()
   let offset=i*perEnd
   for(const [radius,lift] of ring){
    center.copy(anchor).addScaledVector(normal,lift)
    circle(offset++,center,normal,radius)
   }
   // Roll around the eyelet with a finite bend radius. A single sharp
   // corner would fold the inside of the cord through itself.
   const slope=flat?1.78:.13
   axis.set(0,-1,-hand*slope).normalize()
   const projection=max(-1,min(1,axis.dot(normal)))
   const bend=Math.acos(projection),radius=.71
   axis.addScaledVector(normal,-projection).normalize()
   strand[0].copy(anchor)
   for(let k=1;k<=5;k++){
    const a=bend*(k-1)/4
    strand[k].copy(anchor).addScaledVector(normal,.38+radius*sin(a)).addScaledVector(axis,radius*(1-cos(a)))
   }
   center.copy(strand[5])
   const x=hand*center.x,y=center.y,z=hand*center.z
   for(let j=0;j<samples;j++){
    const t=j*step/lengths[i]
    xs[j]=x+side*t*((flat?2.25:1.35)+.64*sin(t*4.8+side*.54))+.38*sin(3.1*t)
    depth[j]=z-slope*j*step
   }
   for(const part of surfaces)support(part,xs,y,depth,hand)
   // A short fairing solve bridges small wrinkles instead of tracing
   // every depression. Keep each sample outside the measured envelope.
   zs.set(depth)
   for(let pass=0;pass<13;pass++)for(let j=1;j<samples-1;j++){
    zs[j]=max(depth[j],.5*(zs[j-1]+zs[j+1]))
   }
   // Parameterize by arc length so a deeper hood cannot lengthen the cord.
   arc[0]=.38+8*radius*sin(bend/8)
   for(let j=1;j<samples;j++)arc[j]=arc[j-1]+hypot(xs[j]-xs[j-1],step,zs[j]-zs[j-1])
   for(let k=6,j=1;k<=count;k++){
    const distance=arc[0]+(lengths[i]-1.5-arc[0])*(k-5)/(count-5)
    while(j<samples-1&&arc[j]<distance)j++
    const a=(distance-arc[j-1])/(arc[j]-arc[j-1])
    strand[k].set(hand*(xs[j-1]+a*(xs[j]-xs[j-1])),y-step*(j-1+a),hand*(zs[j-1]+a*(zs[j]-zs[j-1])))
   }
   across.copy(strand[count])
   for(let k=0;k<count;k++){
    axis.subVectors(strand[k+1],strand[max(0,k-1)]).normalize()
    circle(offset++,strand[k],axis,.3)
   }
   axis.subVectors(across,strand[count-2]).normalize()
   for(const [distance,radius] of ferrule){
    center.copy(across).addScaledVector(axis,distance)
    circle(offset++,center,axis,radius)
   }
  }
  position.needsUpdate=true
  g.computeVertexNormals()
 }
 return {mesh,update,style}
}
