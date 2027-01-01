import {fabricBase} from '../fabricLibrary.js'
import {panelMetric,panelResponse} from './panel-metric.js'
import {fabricResponse} from './calibration.js'
import {hoodSupport} from './hoodContact.js'
import {createContact,contactStats,sameTopology} from "./contact.js"
// Fitted garments, world cm, +Y up. Flat panels supply grain and stitch lengths.
// The fitted shape provides soft attachments and an initial arrangement.
// Each solver owns one persistent mesh, independent of Three.js.
const {min,max,sqrt,exp,imul,floor} = Math
const clamp = (x,a,b) => min(b,max(a,x))
const GRAVITY = 981
const KIND = {stretch:0,shear:1,bend:2,seam:3}

// Preview coefficients, not lab measurements. Stretch, diagonal shear and
// second-neighbour bending use XPBD compliance at a nominal 60 Hz. A stiffer
// fabric retains more shape. Weight changes areal mass and damping.
const materials = [
  // stretch shear bend    shape drag friction gap
  [ .036,   .49,   3.7,    545,  10,   .27,    .54 ], // heavy terry
  [ .112,  1.30,  12.9,    434,  8.1,  .18,    .43 ], // double knit
  [ .057,   .69,   6.1,    471,  12,   .38,    .64 ], // brushed fleece
  [ .083,  1.02,   8.7,    402,  9.2,  .31,    .55 ], // heather fleece
  [ .165,  1.49,  15.6,    368,  8.5,  .24,    .32 ], // cotton jersey
  [ .195,  1.63,  12.5,    337, 10.6,  .34,    .52 ], // merino blend
  [ .041,   .73,   6.4,    490,  9.7,  .30,    .41 ]  // stretch twill
]

function check(spec,n) {
  if (!Number.isInteger(n) || n<1 || spec.rest.length!==3*n ||
      (spec.pins && spec.pins.length!==n) || (spec.regions && spec.regions.length!==n))
    throw new RangeError('Cloth vertex layout changed. Rebuild the solver.')
  for(let i=0;i<3*n;i++){
    if(!Number.isFinite(spec.rest[i]))throw new RangeError('Invalid fit coordinate')
  }
}

function buffers(count) {
  return {
    start:new Uint32Array(count),end:new Uint32Array(count),
    compliance:new Float32Array(count),lambda:new Float32Array(count),
    current:new Float32Array(count),goal:new Float32Array(count)
  }
}

function distance(points,a,b) {
  const x=points[a]-points[b],y=points[a+1]-points[b+1],z=points[a+2]-points[b+2]
  return sqrt(x*x+y*y+z*z)
}

// Signed distance constraints. Zero-length stitches deliberately remain
// active. The multiplier is accumulated across sweeps within each substep.
function sweep(p,inv,edges,scale,reverse) {
  const {start,end,current,compliance,lambda}=edges
  const inc=reverse?-1:1, stop=reverse?-1:start.length
  for(let q=reverse?start.length-1:0;q!==stop;q+=inc){
    const a=start[q], b=end[q]
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
    const len=sqrt(x*x+y*y+z*z)
    if(len<1e-7)continue
    const wa=inv[a/3],wb=inv[b/3],alpha=compliance[q]*scale
    const dl=(len-current[q]-alpha*lambda[q])/(wa+wb+alpha)
    lambda[q]+=dl
    const ca=wa*dl/len,cb=wb*dl/len
    p[a]+=ca*x;p[a+1]+=ca*y;p[a+2]+=ca*z
    p[b]-=cb*x;p[b+1]-=cb*y;p[b+2]-=cb*z
  }
}

// Conservative inter-panel particle repulsion. Bins are twice the contact
// radius, so a query covers eight cells at most. Skip neighbouring points
// in the tailored shape, including shared shoulder and underarm seams.
// This is a near-field safeguard, not triangle-level continuous collision.
function panelContacts(n) {
  const size=1<<Math.ceil(Math.log2(max(128,4*n))),mask=size-1
  const head=new Int32Array(size),next=new Int32Array(n)
  const hash=(x,y,z)=>(imul(x,73856093)^imul(y,19349663)^imul(z,83492791))&mask
  return function separate(p,inv,region,guide,radius){
    head.fill(-1)
    const s=.5/radius,cut=radius*radius
    for(let i=0,a=0;i<n;i++,a+=3){
      const x=p[a],y=p[a+1],z=p[a+2],type=region[i]
      const ix=floor(x*s-.5),iy=floor(y*s-.5),iz=floor(z*s-.5)
      for(let nb=0;nb<8;nb++){
        const h=hash(ix+(nb&1),iy+((nb>>1)&1),iz+(nb>>2))
        for(let j=head[h];j!==-1;j=next[j]){
          if(region[j]===type)continue
          const b=3*j,total=inv[i]+inv[j]
          if(total<1e-7)continue
          let dx=p[b]-p[a],dy=p[b+1]-p[a+1],dz=p[b+2]-p[a+2]
          const d2=dx*dx+dy*dy+dz*dz
          if(d2>=cut)continue
          const rx=guide[b]-guide[a],ry=guide[b+1]-guide[a+1],rz=guide[b+2]-guide[a+2]
          const r2=rx*rx+ry*ry+rz*rz
          if(r2<=cut*4)continue
          let len=sqrt(d2)
          if(len<1e-5){dx=rx;dy=ry;dz=rz;len=sqrt(r2)}
          const corr=.86*(radius-sqrt(d2))/(total*len)
          const ca=inv[i]*corr,cb=inv[j]*corr
          p[a]-=ca*dx;p[a+1]-=ca*dy;p[a+2]-=ca*dz
          p[b]+=cb*dx;p[b+1]+=cb*dy;p[b+2]+=cb*dz
        }
      }
      const h=hash(floor(p[a]*s),floor(p[a+1]*s),floor(p[a+2]*s))
      next[i]=head[h];head[h]=i
    }
  }
}

function edgeGoals(next,fabric,target,edges,density,measured){
  const n=target.length/3
  const [stretch,shear,bend]=materials[fabricBase(fabric.mat)]
  const alpha=[stretch*density,shear*density,bend*density*measured.compliance,.0018]
  const metric=panelMetric(next,fabric),edge={}
  for(let q=0;q<next.links.length;q++){
    const link=next.links[q],i=link[0],j=link[1],kind=KIND[link[2]]
    if(!(i>=0&&i<n&&j>=0&&j<n&&Number.isInteger(i)&&Number.isInteger(j)&&Number.isInteger(kind)))
      throw new RangeError('Invalid cloth link')
    const a=i*3,b=j*3
    let length=link[3]??distance(target,a,b)
    if(!Number.isFinite(length)||length<0)throw new RangeError('Invalid rest length')
    let value=alpha[kind]
    if(metric&&link[3]==null&&kind!==KIND.seam&&length>1e-5&&metric(i,j,edge)){
      length=panelResponse(edge,link[2],length,fabric.mat,measured.grain)
      value*=edge.compliance
    }else if(kind===KIND.bend&&measured.grain!==1&&length>1e-5){
      // Use the rest-space grain; this direction is never taken from a
      // rotated or folded frame. Bias the two axes with reciprocal gains.
      const vertical=min(1,((target[a+1]-target[b+1])/length)**2)
      value*=measured.grain**(.5-vertical)
    }
    edges.goal[q]=length
    edges.compliance[q]=value
  }
}

const metricKey=d=>JSON.stringify([d.kind,d.mat,d.weight,d.dims])
// Intrinsic edge lengths and compliance depend only on the immutable cut
// and material. Precompute these for the live editor's bounded fit cache.
// Simulation positions, evolving lengths and contact state remain private.
export function prepareFitMetric(next,fabric){
  const {links,rest}=next
  const metric={links,rest,key:metricKey(fabric),goal:new Float32Array(links.length),compliance:new Float32Array(links.length)}
  const density=clamp(Number(fabric.weight)||360,125,600)/360
  const target=rest instanceof Float32Array?rest:new Float32Array(rest)
  edgeGoals(next,fabric,target,metric,density,fabricResponse(fabric))
  return metric
}

export function createSolver(spec,profile,fabric={}) {
  const n=spec.rest.length/3
  check(spec,n)
  const p=new Float32Array(spec.rest)
  const v=new Float32Array(3*n),frame=new Float32Array(3*n),previous=new Float32Array(3*n)
  const guide=p.slice(),target=p.slice()
  const inv=new Float32Array(n),spring=new Float32Array(n),regions=new Int8Array(n)
  const contact=new Uint8Array(n),separate=panelContacts(n)
  const from=p.slice(),emptyStats=contactStats()
  let collision=spec.tri?.length?createContact(spec,inv):null
  let edges=buffers(spec.links.length),multiple=false
  const savedGuide=guide.slice()
  let savedLengths=edges.current.slice()
  let drag=0,friction=0,gap=0,shaping=0,morphing=false
  let picked=-1,brush=[],pointer=[0,0,0]
  let hoodLoad=null

  function configure(next,first) {
    const mat=materials[fabricBase(fabric.mat)]
    const density=clamp(Number(fabric.weight)||360,125,600)/360
    const [,,,shape,air,mu,offset]=mat
    const measured=fabricResponse(fabric)
    gap=offset+.14*(density-1)+measured.skin
    drag=air/sqrt(density)
    friction=mu
    shaping=shape/sqrt(density)
    target.set(next.rest)
    multiple=false
    for(let i=0;i<n;i++){
      const pin=clamp(next.pins?.[i]||0,0,1)
      inv[i]=1-pin
      // pin=1 is kinematic. Other pins add a compliant attachment.
      spring[i]=3100*pin/max(.0001,1-pin)
      regions[i]=next.regions?.[i]??0
      if(regions[i]!==regions[0])multiple=true
    }
    const changed=edges.start.length!==next.links.length
    if(changed){
      edges=buffers(next.links.length)
      savedLengths=edges.current.slice()
    }
    const cache=next.fitMetric
    const cached=cache&&cache.rest===next.rest&&cache.links===next.links&&cache.key===metricKey(fabric)
    if(cached){
      edges.goal.set(cache.goal)
      edges.compliance.set(cache.compliance)
    }else{
      edgeGoals(next,fabric,target,edges,density,measured)
    }
    if(first||!cached||changed||spec.links!==next.links)for(let q=0;q<next.links.length;q++){
      const link=next.links[q],a=3*link[0],b=3*link[1]
      if(first)edges.current[q]=edges.goal[q]
      else if(changed||edges.start[q]!==a||edges.end[q]!==b)edges.current[q]=distance(guide,a,b)
      edges.start[q]=a;edges.end[q]=b
    }
    hoodLoad=hoodSupport(next,profile,fabric.dims)
    morphing=!first
  }

  function retarget(next,nextProfile=profile,nextFabric=fabric) {
    check(next,n)
    let bodyShift=0
    for(const key of ['chest','waist','hip']){
      const delta=nextProfile?.[key]-profile?.[key]
      if(Number.isFinite(delta))bodyShift=max(bodyShift,Math.abs(delta))
    }
    profile=nextProfile
    fabric=nextFabric
    configure(next,false)
    if(!sameTopology(spec,next))collision=next.tri?.length?createContact(next,inv):null
    spec=next
    // Abrupt waist and hip changes can move the crotch through a leg,
    // just as a wider chest can place a sleeve inside the other side
    // of its arm. Transport in the new fitted frame first, preserving
    // a bounded portion of its displacement and momentum. Ordinary garment
    // edits on the same body use the continuous transition below.
    if(bodyShift>3){
      const carry=min(.65,3/bodyShift)
      for(let a=0;a<p.length;a++){
        p[a]=target[a]+(p[a]-guide[a])*carry
        v[a]*=carry
      }
      guide.set(target)
      edges.current.set(edges.goal)
      morphing=false
      collide()
      // Sweeping from the old body would trace a path through a solid
      // mannequin. Test the carried deformation relative to the new fit.
      if(collision){
        collision.reset()
        if(collision.solve(p,target,contact,gap*.30,collide)===false){
          // The new body has no usable previous space. Fit its supports
          // before resuming, without carrying the rejected momentum.
          v.fill(0)
          collide()
        }
      }
    }
    if(picked>=0)brush=falloff(picked)
  }

  function falloff(id) {
    const points=[]
    for(let i=0;i<n;i++){
      if(!inv[i] || regions[i]!==regions[id])continue
      const d=distance(target,3*i,3*id)/10
      if(d<1)points.push(3*i,inv[i]*(1-d*d)**2)
    }
    return points
  }
  function grab(id,point){
    if(point==null){
      picked=-1;brush=[]
      return
    }
    if(!(Number.isInteger(id)&&id>=0&&id<n))throw new RangeError('Invalid grab point')
    if(!Number.isFinite(point[0])||!Number.isFinite(point[1])||!Number.isFinite(point[2]))return
    if(id!==picked)brush=falloff(id)
    picked=id
    pointer[0]=point[0];pointer[1]=point[1];pointer[2]=point[2]
  }
  function pull(h) {
    const a=3*picked
    // Drag a small patch of cloth, rather than pulling one spike through
    // its neighbours. Clamp very long mouse rays near the silhouette.
    let dx=pointer[0]-guide[a],dy=pointer[1]-guide[a+1],dz=pointer[2]-guide[a+2]
    const limit=min(1,15/(sqrt(dx*dx+dy*dy+dz*dz)||1))
    dx=guide[a]+limit*dx-p[a]
    dy=guide[a+1]+limit*dy-p[a+1]
    dz=guide[a+2]+limit*dz-p[a+2]
    const gain=min(1-exp(-47*h),130*h/(sqrt(dx*dx+dy*dy+dz*dz)||1))
    for(let q=0;q<brush.length;q+=2){
      const b=brush[q],w=brush[q+1]*gain
      p[b]+=w*dx;p[b+1]+=w*dy;p[b+2]+=w*dz
    }
  }
  const probe=new Float32Array(3)
  function occupied(x,y,z,r,pad){
    probe[0]=x;probe[1]=y;probe[2]=z
    return profile.project(probe,0,r,pad)
  }
  function collide(mask){
    if(!profile?.project)return
    for(let i=0,a=0;i<n;i++,a+=3){
      if(mask&&!mask[i])continue
      const x=p[a],y=p[a+1],z=p[a+2],r=regions[i]
      const top=profile.shoulder?clamp((y+11)*.25,0,1):0
      if(!top){
        if(profile.project(p,a,r,gap))contact[i]=1
        continue
      }
      const allowance=top*(r===2?.9:.74)
      const pad=gap+top*(r===2?.83:.75)
      p[a+1]=y-allowance
      const hit=profile.project(p,a,r,pad)
      p[a+1]=y
      if(!hit)continue
      contact[i]=1
      // A horizontal body slice is ill-conditioned at the shoulder. An
      // edge resting on top of the deltoid must not be flung sideways
      // through the upper arm. Test the upper support as well, keeping
      // the nearer exit and biasing toward it on the nearly flat yoke.
      if(y>3)continue
      const dx=p[a]-x,dz=p[a+2]-z
      const start=y-allowance
      let lo=0,hi=min(3.5-start,sqrt(dx*dx+dz*dz))
      // Search the shoulder profile for a short, continuous normal exit.
      // Horizontal projection at successive heights gives an upper bound
      // on distance. No point farther upward than the first bound can win.
      let best=dx*dx+dz*dz,bx=p[a],by=y,bz=p[a+2]
      const g=.61803398875
      let s=hi*(1-g),t=hi*g
      occupied(x,start+s,z,r,pad)
      let ds=(probe[0]-x)**2+s*s+(probe[2]-z)**2
      if(ds<best){best=ds;bx=probe[0];by=y+s;bz=probe[2]}
      occupied(x,start+t,z,r,pad)
      let dt=(probe[0]-x)**2+t*t+(probe[2]-z)**2
      if(dt<best){best=dt;bx=probe[0];by=y+t;bz=probe[2]}
      for(let k=0;k<22 && hi-lo>.00014;k++){
        const left=ds<dt
        if(left){hi=t;t=s;dt=ds;s=hi-g*(hi-lo)}
        else{lo=s;s=t;ds=dt;t=lo+g*(hi-lo)}
        const h=left?s:t
        occupied(x,start+h,z,r,pad)
        const d2=(probe[0]-x)**2+h*h+(probe[2]-z)**2
        if(d2<best){best=d2;bx=probe[0];by=y+h;bz=probe[2]}
        if(left)ds=d2
        else dt=d2
      }
      p[a]=bx;p[a+1]=by;p[a+2]=bz
    }
  }

  // Move the tailored coordinate frame and rest metrics together. Preserve
  // the dynamic state while allowing the fabric to lag behind a size change.
  function advanceFit(h){
    const blend=1-exp(-26*h)
    let worst=0
    for(let i=0,a=0;i<n;i++,a+=3){
      const dx=target[a]-guide[a],dy=target[a+1]-guide[a+1],dz=target[a+2]-guide[a+2]
      const span=dx*dx+dy*dy+dz*dz
      worst=max(worst,span)
      const carry=1-.31*inv[i]/(1+span/80)
      const move=span<1e-7?1:blend
      p[a]+=carry*move*dx;p[a+1]+=carry*move*dy;p[a+2]+=carry*move*dz
      guide[a]+=move*dx;guide[a+1]+=move*dy;guide[a+2]+=move*dz
    }
    for(let q=0;q<edges.current.length;q++){
      const d=edges.goal[q]-edges.current[q]
      worst=max(worst,d*d)
      edges.current[q]+=d*blend
    }
    if(worst<1e-6){
      guide.set(target);edges.current.set(edges.goal);morphing=false
    }
  }

  function integrate(h,split=false){
    if(collision)from.set(p)
    const transitioning=morphing&&collision
    if(transitioning){
      savedGuide.set(guide)
      savedLengths.set(edges.current)
    }
    if(morphing)advanceFit(h)
    previous.set(p)
    const hh=h*h,decay=exp(-drag*h),scale=1/(3600*hh)
    for(let i=0,a=0;i<n;i++,a+=3){
      if(!inv[i]){
        p[a]=guide[a];p[a+1]=guide[a+1];p[a+2]=guide[a+2]
        continue
      }
      // Semi-implicit gravity with implicit restoring force. The vertical
      // attachment represents support from the rest of the garment between
      // mesh samples. Lateral motion is softer, especially at the hem.
      const vertical=1/(1+hh*(spring[i]+shaping))
      const lateral=1/(1+hh*(spring[i]+.38*shaping))
      // A spring offset on the lining, applied before all length and
      // contact constraints. The user can still pull it clear of the back.
      if(hoodLoad){
        p[a]+=hh*(spring[i]+.38*shaping)*hoodLoad[a]
        p[a+1]+=hh*(spring[i]+shaping)*hoodLoad[a+1]
        p[a+2]+=hh*(spring[i]+.38*shaping)*hoodLoad[a+2]
      }
      p[a]=guide[a]+(p[a]-guide[a]+v[a]*h*decay)*lateral
      p[a+1]=guide[a+1]+(p[a+1]-guide[a+1]+v[a+1]*h*decay-GRAVITY*hh)*vertical
      p[a+2]=guide[a+2]+(p[a+2]-guide[a+2]+v[a+2]*h*decay)*lateral
    }

    contact.fill(0)
    edges.lambda.fill(0)
    if(picked>=0)pull(h)
    sweep(p,inv,edges,scale,false)
    sweep(p,inv,edges,scale,true)
    collide()
    if(multiple)separate(p,inv,regions,guide,2*gap)
    sweep(p,inv,edges,scale,false)
    collide()

    if(collision){
      // Fabric-to-fabric separation is smaller than the extra clearance
      // reserved for the interpolated mannequin surface.
      if(collision.solve(p,from,contact,gap*.30,collide)===false){
        // Contacts can cascade along a densely folded hem. Retry the
        // actual XPBD forces and fit change at a finer time scale instead
        // of interpolating a path whose body projection failed.
        if(transitioning){
          guide.set(savedGuide)
          edges.current.set(savedLengths)
          morphing=true
        }
        if(!split){
          integrate(h*.5,true)
          integrate(h*.5,true)
        }else{
          // Only a still-blocked substep loses its attempted travel.
          for(let a=0;a<v.length;a++)if(contact[(a/3)|0])v[a]*=.25
        }
        return
      }
    }

    for(let i=0,a=0;i<n;i++,a+=3){
      const dx=p[a]-previous[a],dy=p[a+1]-previous[a+1],dz=p[a+2]-previous[a+2]
      // Contact drag removes tangential energy. A speed limit bounds
      // impulses on abrupt mannequin changes and on a released grab.
      const speed=sqrt(dx*dx+dy*dy+dz*dz)
      const gain=inv[i]?(contact[i]?1-friction:1)*min(1/h,175/(speed||1)):0
      v[a]=dx*gain;v[a+1]=dy*gain;v[a+2]=dz*gain
    }
  }

  // Constant integration time avoids injecting energy when display frames
  // jitter around a substep boundary. Keep fractional time for high-refresh
  // displays. Cap catch-up after a stalled tab to two physics steps.
  let carryTime=.5
  function step(seconds=1/60){
    if(!Number.isFinite(seconds)||seconds<=0)return 0
    collision?.reset()
    carryTime+=min(2,seconds*60)
    const passes=floor(carryTime)
    carryTime-=passes
    if(!passes)return 0
    frame.set(p)
    for(let pass=0;pass<passes;pass++)integrate(1/60)
    let peak=0
    for(let i=0;i<p.length;i+=3){
      const dx=p[i]-frame[i],dy=p[i+1]-frame[i+1],dz=p[i+2]-frame[i+2]
      peak=max(peak,dx*dx+dy*dy+dz*dz)
    }
    return sqrt(peak)
  }

  configure(spec,true)
  collide()
  return {positions:p,step,retarget,grab,get contactStats(){return collision?.stats??emptyStats}}
}
