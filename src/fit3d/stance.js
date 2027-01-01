import {Matrix3,Matrix4,Quaternion,Euler,Vector3} from '../native/three.module.js'
import {smooth} from './portraitShape.js'

// A relaxed contrapposto in the fitting and lookbook cameras. The same
// continuous bone weights drive each garment, the dressed body and picking.
// Solver coordinates, flat patterns and graded measurements stay in cm in
// the original symmetric fitting pose.
const {abs,min,max,cos,sin}=Math
const look=new Quaternion().setFromEuler(new Euler(.018,-.079,.031,'YXZ'))
const pivot=new Vector3(0,9.1,0)
const headMatrix=new Matrix4().makeRotationFromQuaternion(look)
headMatrix.setPosition(pivot.clone().sub(pivot.clone().applyQuaternion(look)).add(new Vector3(.8,0,0)))
const head=headMatrix.elements

export function stance(profile){
 const shoulder=profile.shoulder
 const wrist=profile.arm(1)[0]
 const hip=profile.section(-59)[0]
 // A wide custom seat must still clear the relaxed thumb and the cuff.
 const relax=min(1,max(0,(wrist-hip-8.4)/7))

 function pose(p,i,x,y,z,neck=false){
  const h=-y,side=x>=0?1:-1
  if(neck&&y>1.4){
   const t=smooth((y-1.4)/4.2)
   const X=head[0]*x+head[4]*y+head[8]*z+head[12]
   const Y=head[1]*x+head[5]*y+head[9]*z+head[13]
   const Z=head[2]*x+head[6]*y+head[10]*z+head[14]
   if(t===1){p[i]=X;p[i+1]=Y;p[i+2]=Z;return}
   pose(p,i,x,y,z)
   p[i]+=(X-p[i])*t;p[i+1]+=(Y-p[i+1])*t;p[i+2]+=(Z-p[i+2])*t
   return
  }
  // Relax the shoulders before flexing the elbows. Ease to zero at the
  // shoulder seam shared by torso and sleeve particles.
  // Use a single continuous field through the armpit and side seam. A
  // particle crossing between sleeve and torso must never switch frames.
  const radial=smooth((abs(x)-shoulder*.78)/14.8)
  const armBlend=radial*smooth((h-15)/24)*smooth((96-h)/17)
  const spine=h
  const pelvis=smooth((spine-9)/48)
  const legs=smooth((spine-57)/85)
  const weight=pelvis-legs
  const knees=smooth((spine-73)/31)*smooth((139-spine)/34)
  const feet=smooth((spine-82)/50)
  const hipTurn=-.071*weight
  const roll=(-.032*(1-pelvis)+.038*weight)*(1-armBlend*.86)
  const lift=x*roll*smooth((abs(x)-10)/13)
  const shift=.8*(1-pelvis)+3.85*weight*(1-.24*armBlend)
  if(armBlend){
   const swing=side>0?.101:.059
   const inward=-side*swing*armBlend*relax
   const dx=x-side*shoulder,dy=y+6
   x=side*shoulder+dx*cos(inward)-dy*sin(inward)
   y=-6+dx*sin(inward)+dy*cos(inward)
   const flex=armBlend*smooth((h-27)/16)*(side>0?-.159:.051)
   const dz=z+1,bend=y+35
   z=-1+dz*cos(flex)+bend*sin(flex)
   y=-35+bend*cos(flex)-dz*sin(flex)
   const turn=armBlend*(side>0?.16:-.17)*smooth((h-49)/18)
   const axis=side*(wrist-(side>0?5.1:4.1)*relax)
   const ax=x-axis,az=z-(side>0?10:4)
   x=axis+ax*cos(turn)+az*sin(turn)
   z=(side>0?10:4)-ax*sin(turn)+az*cos(turn)
  }
  // The free knee follows the forward shoe, the load-bearing leg stays
  // straighter. Both outsoles remain flat at y = -154 cm.
  const loaded=smooth((x+1.8)/3.6)
  const leg=feet*(2.75*loaded-2.1)+knees*(1.29*loaded-1.05)
  const step=feet*(6.4-7.85*loaded)+knees*(4.05-3.82*loaded)
  p[i]=x*cos(hipTurn)+z*sin(hipTurn)+shift+leg
  p[i+1]=y+lift
  p[i+2]=z*cos(hipTurn)-x*sin(hipTurn)+step
 }

 function dress(group){
  group.traverse(part=>{
   if(part.name==='Head')part.applyMatrix4(headMatrix)
   if(!part.isMesh||part.userData.portrait)return
   const g=part.geometry,p=g.attributes.position.array
   for(let i=0;i<p.length;i+=3){
    pose(p,i,p[i],p[i+1],p[i+2],true)
   }
   g.attributes.position.needsUpdate=true
   g.computeVertexNormals()
   g.computeBoundingSphere()
  })
 }
 let posed=new Float32Array()
 function cloth(input){
  if(posed.length!==input.length)posed=new Float32Array(input.length)
  for(let i=0;i<input.length;i+=3){
   pose(posed,i,input[i],input[i+1],input[i+2])
  }
  return posed
 }
 // The ray hits a posed vertex, while a grab target belongs to the
 // simulation. Iterate only on that single point, never on the entire mesh.
 function solverTarget({x,y,z}){
  const q=[x,y,z],mapped=[0,0,0],nearby=[0,0,0]
  const jacobian=new Matrix3(),correction=new Vector3()
  const step=.01
  let best=q.slice(),distance=Infinity
  for(let pass=0;pass<9;pass++){
   pose(mapped,0,...q)
   correction.set(x-mapped[0],y-mapped[1],z-mapped[2])
   const error=correction.lengthSq()
   if(error<distance){best=q.slice();distance=error}
   if(error<1e-8)break
   for(let axis=0;axis<3;axis++){
    q[axis]+=step
    pose(nearby,0,...q)
    q[axis]-=step
    for(let k=0;k<3;k++)jacobian.elements[3*axis+k]=(nearby[k]-mapped[k])/step
   }
   if(jacobian.determinant()>.04)correction.applyMatrix3(jacobian.invert())
   correction.clampLength(0,8)
   q[0]+=correction.x;q[1]+=correction.y;q[2]+=correction.z
  }
  return best
 }
 return {dress,cloth,solverTarget}
}
