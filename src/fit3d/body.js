import {lowerBody,oval,hipLevel} from './lower.js'
import {trainers} from './trainers.js'
import {attachPortrait} from './portrait.js'
import * as T from '../native/three.module.js'

// All coordinates in cm. The shoulder/neck join is the height datum, +Z is
// anterior. Curves are keyed by distance DOWN from that datum to let the
// collision solver and display mesh share exactly the same sizes.
const { abs, min, max, cos, sin, PI, sqrt } = Math
const bound = (v, lo, hi) => min(hi, max(lo, v))
const mix = (a,b,u) => a + (b-a)*u
const smooth = v => { const u=bound(v,0,1); return u*u*(3-2*u) }
const resolution=4
const first=-32, last=155, stride=8
const value=(data,i,u)=>data[i]+u*(data[i+stride]-data[i])

// Shape-preserving cubic interpolation avoids overshoots near the chin,
// collar and shoulder. Sampled at 2.5 mm intervals for O(1) contact queries.
function stations(data,rows,index,stride=8,first=-32,last=155) {
  for(let col=1;col<rows[0].length;col++){
    const slopes=rows.slice(1).map((r,i)=>(r[col]-rows[i][col])/(r[0]-rows[i][0]))
    const tangent=rows.map((_,i)=>{
      if(i===0)return slopes[0]
      if(i===rows.length-1)return slopes[i-1]
      const a=slopes[i-1], b=slopes[i]
      return a*b<=0?0:2*a*b/(a+b)
    })
    let k=0
    for(let n=0;n<=(last-first)*resolution;n++){
      const h=n/resolution+first
      while(k<rows.length-2 && rows[k+1][0]<h)k++
      const a=rows[k], b=rows[k+1], span=b[0]-a[0]
      const u=bound((h-a[0])/span,0,1), v=1-u
      data[n*stride+index+col-1]=a[col]*(1+2*u)*v*v+b[col]*(1+2*v)*u*u+
        span*u*v*(v*tangent[k]-u*tangent[k+1])
    }
  }
}

// Ramanujan perimeter approximation. Depth increases slightly on larger forms.
function chestRadii(chest){
  const ratio=.687 + (chest-100)*.00135
  const h=((1-ratio)/(1+ratio))**2
  const rx=chest/(PI*(1+ratio)*(1+3*h/(10+sqrt(4-3*h))))
  return [rx,rx*ratio]
}

function trouserArc(h){return (1+smooth((h-65)/14))*PI*.5}
function legGap(h){return 1.8*smooth((h-79)/30)}
// Slight pronation turns the fingers toward the thighs. Its inverse is
// used by the hand proxy so the cloth follows the same oblique section.
function palmShift(h,z){return .29*smooth((h-61)/8)*(z-6.25)}

function dimensions(cm,bodyWaist,bodyHip,kind){
  const chest=Number.isFinite(cm)?bound(cm,66,165):100
  const [cx,cz]=chestRadii(chest)
  const size=chest/100, shoulder=20.5+(chest-100)*.175
  const skull=1+.065*(size-1), neck=1+.32*(size-1)
  const armSize=1+.49*(size-1), wristSize=1+.23*(size-1)
  const pants=kind==='pants',waist=bound(bodyWaist||chest*.825,48,182),hip=bound(bodyHip||chest+1,60,200)
  // Use the same measured trunk when moving between a top and trousers.
  // Chest-only callers retain their proportional waist and hip estimates.
  const [hipX,hipZ]=pants||Number.isFinite(bodyHip)?oval(hip,.763):[18.35+(size-1)*13.10,13.66+(size-1)*11.3]
  const [waistX,waistZ]=pants||Number.isFinite(bodyWaist)?oval(waist,.727):[15.4+(size-1)*(size>1?18.75:11.9),10.9+(size-1)*(size>1?15.3:8.9)]
  const lower=pants?lowerBody(hipX,hipZ,stations):null
  const data=new Float32Array((1+(last-first)*resolution)*stride)
  const head=[
    [-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],
    [-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],
    [-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.70],
    [-14.2,7.03,9.26,1.03],[-12,6.45,8.78,1.41],[-10.6,6.02,8.39,1.65],
    [-9.65,5.78,8.03,1.74],[-8.95,5.64,7.59,1.61],[-8.2,5.55,6.98,1.12]
  ].map(([h,w,d,z])=>[h,w*skull,d*skull,z])
  const body=[
    ...head,
    [-7,5.51*neck,6.23*neck,.26],[-5.35,5.49*neck,5.77*neck,-.36],
    [-2.5,5.7*neck,5.86*neck,-.48],[-.6,6.18*neck,6.17*neck,-.22],
    [0,6.7*neck,6.46*neck,-.2],[.75,9.56*neck,6.88*neck,-.25],
    [2.2,shoulder*.79,7.75*neck,-.51],
    [3.8,shoulder*.94,7.93*neck+.098*cz,-.65],
    [6,shoulder*.975,6.3*neck+.31*cz,-.68],
    [11,mix(shoulder*.93,cx,.42),cz*.93,-.31],
    [19,cx,cz,.54],[23,cx*.995,cz*.99,.71],
    [31,mix(cx,waistX,.47),mix(cz,waistZ,.63),.44],
    [38,mix(cx,waistX,.87),mix(cz,waistZ,.94),.21],
    [42,waistX,waistZ,.02],
    [44.5,waistX+.26,waistZ+.35,-.1],
    [45,waistX+.58,waistZ+.67,-.14],
    [48,waistX+.87,waistZ+.91,-.32],
    [52,mix(waistX+.8,hipX,.46),mix(waistZ+.85,hipZ,.43),-.52],
    [61,hipX,hipZ,-.9],[66,hipX+.47,hipZ-.05,-.94],
    [72,hipX+.9,hipZ*.945,-.70],[79,hipX+1.15,hipZ*.827,-.03],
    [88,hipX+1.38,hipZ*.76,.59],[102,hipX+1.07,hipZ*.687,1.47],
    [113,hipX+.48,hipZ*.633,1.65],[120,hipX+.56,hipZ*.644,1.04],
    [130,hipX+.71,hipZ*.642,-.03],[140,hipX+.59,hipZ*.617,-.63],
    [148,hipX+.62,hipZ*.62,-.64],[155,hipX+.68,hipZ*.65,-.25]
  ]
  if(pants)for(const row of body){
    if(row[0]===52)row[0]=50.8
    else if(row[0]>=61)row[0]-=61-hipLevel
  }
  stations(data,body,0)
  for(let n=(65-first)*resolution;n<data.length/stride;n++){
    const h=n/resolution+first, i=n*stride
    data[i+7]=data[i]-(data[i]-legGap(h))/(1-cos(trouserArc(h)))
  }
  const elbow=shoulder+8.5*armSize, naturalWrist=elbow+6*wristSize
  const spread=pants?max(0,hipX+7.2-naturalWrist):0
  const wrist=naturalWrist+spread
  const arms=[
    [1.75,.778*shoulder,-.21,0,0],[2.5,.855*shoulder,-.2,2.75*armSize,3.6*armSize],
    [3.75,.946*shoulder,-.12,4.97*armSize,5.18*armSize],
    [5,shoulder,0,5.68*armSize,5.96*armSize],
    [9.5,shoulder+1.31*armSize,.12,5.96*armSize,6.12*armSize],
    [14,shoulder+2.64*armSize,.23,5.72*armSize,5.91*armSize],
    [19,shoulder+3.92*armSize,.11,5.39*armSize,5.63*armSize],
    [24,shoulder+5.3*armSize,-.5,5.23*armSize,5.53*armSize],
    [30,shoulder+6.96*armSize,-.87,4.76*armSize,4.91*armSize],
    [36,elbow,-1,4.34*armSize,4.5*armSize],
    [40,elbow+1.17*wristSize,-.73,4.47*armSize,4.72*armSize],
    [44,elbow+2.28*wristSize,.03,4.35*armSize,4.53*armSize],
    [50,elbow+3.70*wristSize,1.67,3.81*armSize,3.96*armSize],
    [57,wrist-1.0*wristSize,3.68,3.01*wristSize,3.38*wristSize],
    [62,wrist,5,2.66*wristSize,3.24*wristSize],
    [64,wrist+.19,5.47,2.48*wristSize,3.62*wristSize],
    [68,wrist+.25,6.14,2.24*wristSize,4.13*wristSize],
    [71,wrist,6.4,1.96*wristSize,4.0*wristSize],
    [73,wrist-.42,6.47,1.68*wristSize,3.53*wristSize],
    [76,wrist-1.71*wristSize,6.68,1.88*wristSize,3.92*wristSize],
    [77,wrist-2.27*wristSize,6.72,1.78*wristSize,3.86*wristSize],
    [79,wrist-2.81*wristSize,7.19,1.17*wristSize,3.06*wristSize],
    [79.75,wrist-2.95*wristSize,7.46,.97*wristSize,2.53*wristSize],
    [80.75,wrist-3*wristSize,7.46,0,0]
  ]
  if(spread)for(const row of arms)if(row[0]<57)row[1]+=spread*smooth((row[0]-12)/45)
  stations(data,arms,3)
  function section(y){
    const h=bound(-y,-31,last-.01), u=(h-first)*resolution
    const i=Math.floor(u)*stride, f=u-Math.floor(u)
    return [value(data,i,f),value(data,i+1,f),value(data,i+2,f)]
  }
  function arm(t,side=1){
    const h=5+bound(t,0,1)*57, u=(h-first)*resolution
    const i=Math.floor(u)*stride+3, f=u-Math.floor(u)
    return [side*value(data,i,f),-h,value(data,i+1,f),value(data,i+3,f)]
  }
  // Common hot path: no temporaries allocated, no matrix inversions and no
  // trigonometry. The arm and trunk can overlap at the axilla. Resolve that
  // union rather than alternately projecting a point into the other solid.
  function project(p,index,region=0,gap=.35){
    const h=-p[index+1]
    const belowHip=lower&&h>=hipLevel
    const legHit=belowHip&&lower.project(p,index,region,gap)
    if(belowHip&&h>=80.75)return legHit
    if(h< -31 || h>=last || !Number.isFinite(h))return false
    const u=(h-first)*resolution, j=Math.floor(u), f=u-j, i=j*stride
    let x=p[index], z=p[index+2]
    const side=x<0?-1:x>0?1:region===-1?-1:1
    // The convex hull of two symmetric trouser legs is an ellipse swept
    // between their centres. It supports a long hem without a middle notch.
    const shift=value(data,i+7,f),extra=pants?0:smooth((h-42)/1.5)*(.36+.12*smooth((49.5-h)/1.5))
    const tx=value(data,i,f)+gap+extra-shift, tz=value(data,i+2,f)
    const trunkZ=value(data,i+1,f)+gap+extra
    const a=max(0,abs(x)-shift)/tx, b=(z-tz)/trunkZ
    let hit=!!legHit
    if(!belowHip&&a*a+b*b < .99998){
      const m=sqrt(a*a+b*b)
      if(m<1e-6) z=tz+trunkZ
      else {if(a>0)x=side*(shift+a*tx/m);z=tz+(z-tz)/m}
      hit=true
    }
    if(h>1.75 && h<80.75) {
      const hand=smooth((h-63)/5)*smooth((75.5-h)/2)*wristSize
      const ax=side*(value(data,i+3,f)-hand*1.01), az=value(data,i+4,f)+hand*.94
      if(abs(x-ax)<8.5*armSize+gap){
        // A mitten-shaped proxy over the grouped fingers and thumb.
        const fingers=smooth((h-72)/3)*smooth((80.75-h)/1.75)*wristSize
        const ar=value(data,i+5,f)+gap+hand*1.47+fingers*.28
        const ad=value(data,i+6,f)+gap+hand*1.86+fingers*.54
        const dx=(x+side*palmShift(h,z)-ax)/ar, dz=(z-az)/ad
        const r=dx*dx+dz*dz
        if(r<.99998){
          if(r<1e-12){z=az+ad;x=ax-side*palmShift(h,z)}
          else {const d=1/sqrt(r);z=az+dz*ad*d;x=ax+dx*ar*d-side*palmShift(h,z)}
          hit=true
          const q=(max(0,abs(x)-shift)/tx)**2
          if(!belowHip&&q<1 && q+((z-tz)/trunkZ)**2<.99998) {
            const armDepth=ad*sqrt(max(0,1-((x-ax)/ar)**2))
            const torsoDepth=trunkZ*sqrt(1-q)
            const front=max(az+armDepth,tz+torsoDepth), back=min(az-armDepth,tz-torsoDepth)
            z=front-z<z-back?front:back
          }
        }
      }
    }
    if(!hit)return false
    p[index]=x
    p[index+2]=z
    return true
  }
  return {profile:{chest,shoulder,arm,section,project,waist,hip,leg:lower?.leg},body,arms,data,wrist,wristSize,lower}
}

export function bodyProfile(chestCm=100,waist,hip,kind){return dimensions(chestCm,waist,hip,kind).profile}

// Loft a set of closed cross sections into a single indexed surface.
// Per-vertex pigment lets the limbs share a draw call with the hands.
function shell(){
  const pos=[],colors=[],index=[]
  function vertex(x,y,z,v){
    pos.push(x,y,z)
    if(Array.isArray(v))colors.push(...v)
    else colors.push(v,v,v)
  }
  function loft(levels,n,point,side=1,closed=true){
    const start=pos.length/3
    const step=closed?n:n+1
    const face=side>0?(a,b,c)=>index.push(a,b,c):(a,b,c)=>index.push(a,c,b)
    for(let k=0;k<levels.length;k++){
      const at=start+k*step
      for(let j=0;j<step;j++){
        const [x,y,z,v=1]=point(levels[k],j/n)
        vertex(side*x,y,z,v)
        if(!k||j>=n)continue
        const a=at+j,b=at+(j+1)%step
        face(a-step,a,b-step)
        face(b-step,a,b)
      }
    }
    for(const top of [true,false]){
      const ring=top?start:start+step*(levels.length-1)
      let x=0,y=0,z=0
      for(let j=0;j<step;j++){
        const k=(ring+j)*3
        x+=pos[k];y+=pos[k+1];z+=pos[k+2]
      }
      const center=pos.length/3
      vertex(x/step,y/step,z/step,colors.slice(ring*3,ring*3+3))
      for(let j=0;j<n;j++){
        const a=ring+j,b=ring+(j+1)%step
        if(top)face(center,a,b)
        else face(center,b,a)
      }
    }
  }
  function mesh(name,color,roughness){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    geo.setIndex(index)
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
    const material=new T.MeshStandardMaterial({color,roughness,metalness:0,vertexColors:true})
    const part=new T.Mesh(geo,material)
    part.name=name
    part.castShadow=true
    part.receiveShadow=true
    return part
  }
  return {loft,mesh}
}

function levels(rows,maxStep=2){
  const a=[]
  for(let i=0;i<rows.length-1;i++){
    const lo=rows[i][0],hi=rows[i+1][0]
    const count=Math.max(1,Math.ceil((hi-lo)/maxStep))
    for(let j=0;j<count;j++)a.push(mix(lo,hi,j/count))
  }
  a.push(rows.at(-1)[0])
  return a
}

// Anatomical landmarks affect the silhouette and shading without changing
// the contact curves used for sizing and simulation.
const skinColor=new T.Color(0xb47b5f)
const shirtColor=new T.Color(0x46464a)
const nailColor=new T.Color(0xce9c84)
const sockColor=new T.Color(0x29292d)
const gauss=(v,mid,width)=>Math.exp(-(((v-mid)/width)**2))
function tint({r,g,b},light){
  return [r*light,g*light,b*light]
}
function skinTone(light,warm=0,nail=0){
  const {r,g,b}=skinColor
  return [mix(r*(1+warm*.08),nailColor.r,nail)*light,
    mix(g*(1-warm*.105),nailColor.g,nail)*light,
    mix(b*(1-warm*.04),nailColor.b,nail)*light]
}

function makeHands(skin,side,wrist,s){
  // Each finger follows its own metacarpal. The proximal and distal
  // joints flex toward the thigh and the pinky curls furthest.
  const digits=[
    [-2.59,77.17,.73,.40],[-.95,79.12,.84,.16],
    [.79,79.94,.87,-.02],[2.51,79.34,.84,-.28]
  ]
  const rings=[0,.10,.17,.23,.32,.41,.46,.5,.56,.64,.71,.75,.79,.83,.88,.92,.95,.976,.993,1]
  for(const [spread,tip,width,curl] of digits){
    skin.loft(rings,16,(u,j)=>{
      const a=j*2*PI, h=mix(69.8,tip,u)
      const knuckles=gauss(u,.21,.09)+gauss(u,.48,.055)+gauss(u,.75,.04)
      const radius=width*s*(1.18-.18*u+.047*knuckles)*sqrt(max(.002,1-bound((u-.887)/.113,0,1)**2))
      const dx=.11-.26*u-1.58*u**1.79-(1.26+curl)*u**3.8
      const z=6.34+s*spread*(.92+.06*u)+.68*u-.22*u*u
      const p=z+cos(a)*radius
      const nail=smooth((sin(a)-.64)/.23)*smooth((u-.806)/.05)*smooth((.974-u)/.037)
      const light=(.94+.06*smooth(u/.48))*(1-.32*(1-abs(sin(a))))
      return [wrist+dx*s+sin(a)*radius*1.13-palmShift(h,p),-h,p,skinTone(light,knuckles,nail)]
    },side)
  }
  skin.loft(rings,16,(u,j)=>{
    const a=j*2*PI
    const r=s*(1.66-.83*u)*(.65+.35*smooth(u/.26))*sqrt(max(.003,1-bound((u-.89)/.11,0,1)**2))
    const x=wrist-s*(.18+2.21*sin(u*1.39)+.19*u*u)
    const z=6.25+s*(1.35+3.22*sin(u*1.79))
    const p=z+r*cos(a)*1.19,h=64.55+u*8.55
    const nail=smooth((cos(a-.36)-.64)/.24)*smooth((u-.79)/.06)*smooth((.977-u)/.045)
    return [x+r*sin(a)-palmShift(h,p),-h,p,skinTone(.78+.22*smooth(u/.68),gauss(u,.64,.11),nail)]
  },side)
}

function trunk(skin,{profile,body,lower}){
  const neck=bound(1+.285*(profile.chest/100-1),.9,1.13)
  const rows=body.filter(([h])=>h>=-7&&h<=(lower?hipLevel:48))
  // A thin ribbed crew neck on the fitted companion tee for pants.
  const trunkLevels=[-14,-12,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,.12,.24,1.20,1.34,1.5,1.9,2.45,3.3,4.4,6,8,10,...levels(rows.filter(([h])=>h>=11),1.6)]
  skin.loft(trunkLevels,64,(v,j)=>{
    const a=j*2*PI,c=cos(a),s=sin(a),front=max(c,0),lateral=abs(s)
    const collar=lower?-.45+3.68*front**2+.93*s*s:0
    const h=v+collar*smooth((v+6)/6)*smooth((10-v)/10)
    const [hullX,hullZ,hullCenter]=profile.section(-h)
    let rx=hullX,rz=hullZ,z0=hullCenter
    if(lower&&v<8){
      // Keep the band width constant around the round neckline while
      // lowering its front. Ease into a sloping trapezius at each side.
      const along=v-.93*bound(v/1.34,0,1)*smooth((8-v)/6.6)
      rx=profile.section(-along)[0]
    }
    const throat=smooth((-h-3)/5)
    const anchor=neck*(1-.11*smooth((-h-10.5)/3.5))
    rx=mix(rx,anchor*(5.04+.4*smooth((-h-5)/6)),throat)
    rz=mix(rz,anchor*(5.33+.22*smooth((-h-4)/5)),throat)
    z0=mix(z0,-.7+.54*front,throat)
    // Sternomastoid ridges run from the clavicles to behind the ears.
    const cord=gauss(lateral,.27+.65*smooth((2-h)/12),.135)*front
    const larynx=gauss(h,-4.4,1.35)*front**18
    const neckBand=smooth((h+12)/4)*smooth((3-h)/3)
    const collarBone=gauss(h,3.12-.41*lateral,.64)*s*s*front
    const notch=gauss(h,2.84,1.33)*front**28
    const recess=(.105-.42*cord-.43*larynx)*neckBand+.21*notch-.36*collarBone
    const chest=gauss(h,16,6.2)*front
    let relief=chest*(.18*gauss(s,0,.14)-.055*gauss(lateral,.4,.34))
    const cloth=lower&&v>=.12
    const rib=cloth&&v<=1.34
    let lift=rib?.09:0
    let drop=0
    const base=1-.26*smooth((-h-4.5)/5.2)-.15*neckBand*front-.14*notch
    const skinShade=base*(1+neckBand*(.1*cord-.12*gauss(lateral,.66,.19)-.115*gauss(h,-3,1.21)*front**12))
    let color=skinTone(skinShade,.2*neckBand)
    if(cloth){
      const seam=rib?.84:(v===1.5?.61:1)
      const ao=1-.26*smooth((h-34)/8)-.11*gauss(lateral,.99,.13)*gauss(h,18,5)
      color=tint(shirtColor,seam*ao)
      drop=1.2*smooth((v-1)/3)*smooth((15-v)/8)*s*s
      // Above the waistband the trousers' companion tee is independent
      // of the collision hull. Shape its chest and soft waistband folds.
      const ease=smooth((v-1.5)/6)*smooth((42-h)/6)
      const pectoral=gauss(h,16.8,5.7)*gauss(lateral,.5,.36)*front
      const fold=gauss(h,36.5,3.6)*sin(h*1.5+5*c+s)*(.2+.1*s*s)
      lift+=ease*(.32+gauss(h,13,10)*.91*s*s+fold)
      relief-=1.28*pectoral+.7*gauss(h,10,6)*front*s*s
    }
    let x=(rx-recess+lift)*s,z=z0+(rz-recess-relief+lift)*c
    // Ease into the occiput instead of inheriting the sharp change of
    // centre between the jaw support and the first collar station.
    const depth=5.51+2.48*(neck-.9)+.036*(h+7.3)**2
    if(z< -depth)z=mix(z,-depth,smooth((-h-1.6)/3)*smooth((-c-.42)/.51))
    if(h< -3){
      // At the nape the anatomical neck and the jaw have different
      // centres. Keep the neck inside the graded collar contact margin.
      const reach=Math.hypot(x/(hullX+.12),(z-hullCenter)/(hullZ+.12))
      if(reach>1){x/=reach;z=hullCenter+(z-hullCenter)/reach}
    }
    return [x,-h-drop,z,color]
  })
}

function armsAndHands(skin,{arms,data,wrist,wristSize,lower}){
  const armLevels=levels(arms.filter(([h])=>h<=73),1.24)
  armLevels[0]=2
  armLevels.splice(-1,0,72.6,72.89)
  if(lower)armLevels.push(20.85,21.22,21.34,21.52,22.12)
  armLevels.sort((a,b)=>a-b)
  for(const side of [-1,1]){
    skin.loft(armLevels,36,(h,j)=>{
      const u=(h-first)*resolution,i=Math.floor(u)*stride+3,f=u-Math.floor(u)
      const x=value(data,i,f),z=value(data,i+1,f)
      const rx=value(data,i+2,f),rz=value(data,i+3,f)
      const a=j*2*PI,c=cos(a),s=sin(a)
      const taper=h>71.05?sqrt(max(.036,1-((h-71.05)/1.96)**2)):1
      const front=max(0,c),back=max(0,-c),outer=max(0,s),inner=max(0,-s)
      // Muscle volumes turn gradually around the forearm as it pronates.
      const biceps=gauss(h,22.6,6.2)*front**4
      const deltoid=gauss(h,9,4.5)*outer**3
      const elbow=gauss(h,35.3,1.6)
      const forearm=gauss(h,43,7.4)
      const extensor=forearm*max(0,sin(a+.7-.055*(h-41)))**5
      const flexor=forearm*front**3
      const tendon=gauss(h,55,5.6)*max(0,sin(3*a-h*.107))**4
      const bone=gauss(h,60.6,1.17)*outer**4
      const palm=gauss(h,67.5,3.1)
      const ridge=gauss(h,70.8,1.65)*outer*max(0,cos((z+rz*c-7.15)*3.88))
      const relief=.13*deltoid+.19*biceps+elbow*(.21*back-.31*front)+
        .24*extensor+.17*flexor+.063*tendon+.195*bone+.14*ridge-.25*inner*palm
      const wristCrease=gauss(h,62.55,.51)*inner
      const tone=1-.235*inner-.12*elbow*front-.08*wristCrease-.044*forearm*(1-extensor)
      const warm=elbow+.28*forearm+.47*ridge+.34*palm
      const shirt=lower&&h<=22
      const cuff=shirt&&h>=21.34
      const shoulder=gauss(h,10.2,5.4)
      const upper=gauss(h,21,9)
      let r=relief-.089+(shirt?cuff?.205:.105:0)
      let drop=0
      if(lower){
        r+=.88*shoulder+.42*upper+.46*biceps+.49*back*upper
        drop=(1.15+2.85*smooth((rx*s+5.1)/11.7))*smooth((20-h)/13)
        drop-=.77*s*gauss(h,22,3)
      }
      const palmDepth=1-.47*smooth((h-68.5)/3.6)
      const p=z+(rz+r)*c*taper
      const shadow=gauss(h,22.1-.77*s,1.2)
      const color=shirt?tint(shirtColor,(1-.27*inner)*(h===21.34?.64:cuff?.93:1)):
        skinTone(tone*(lower?1-.15*shadow:1),warm)
      return [x+(rx+r)*s*taper*palmDepth-palmShift(h,p),-h-drop,p,color]
    },side)
    makeHands(skin,side,wrist,wristSize)
  }
}

function mannequin(spec){
  const skin=shell()
  trunk(skin,spec)
  armsAndHands(skin,spec)
  if(spec.lower)spec.lower.build(skin,(h,v)=>h>135?tint(sockColor,v):skinTone(v))
  const mesh=skin.mesh('Fitting model',0xffffff,.75)
  mesh.add(trainers(shell,spec.profile))
  attachPortrait(mesh,spec.profile)
  return mesh
}

function trousers(profile){
  const pants=shell()
  const layers=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,135,137,138.7,140.1,141.6,142.7,143.1,143.6,143.9]
  for(const side of [-1,1]){
    pants.loft(layers,48,(h,j)=>{
      const [rx,rz,z0]=profile.section(-h)
      // Open half-ellipses meet at the fly. Their inner angle progressively
      // closes at the crotch and continues as two separate trouser legs.
      const lower=smooth((h-65)/14)
      const arc=trouserArc(h)
      const gap=legGap(h)
      const r=(rx-gap)/(1-cos(arc))
      const a=(2*j-1)*arc
      const c=cos(a), s=sin(a)
      const edge=smooth((h-47)/4)*smooth((148-h)/3)
      const waistband=h<47.46?.31-.09*cos((h-44)*1.89):0
      const crease=(.137*sin(7*a+side*.19*sin(j*PI)+h*.022)+.088*cos(12*a-h*.065)+
        .068*cos(16*a+sin(h*.16)))*edge
      const sideSeam=Math.exp(-a*a*24)
      // Suppress ripples at the two open boundaries so the fly remains
      // closed on the centre line while the legs separate below it.
      const ripple=crease*smooth((1-abs(2*j-1))/.2)
      // Ease narrows below the thigh. Shape the break above the shoe and
      // angle the cuff locally over the instep, keeping the crotch fixed.
      const taper=.105*smooth((h-82)/25)+.104*smooth((h-110)/29)
      const knee=.049*gauss(h,102+1.2*c,4),calf=.04*gauss(h,115,6)
      const stack=gauss(h,140,3.95)
      const fold=stack*.28*sin(h*1.84+2*a+.41*side)
      const hem=h>143.1?.11:0
      const x=rx-r+c*(r*(1-taper+knee+calf)+waistband+ripple+fold+hem)
      const z=z0-(rz*(1-taper+knee+calf)+waistband+ripple+fold+hem)*s
      const inner=1-smooth((abs(x)-.2)/5)
      const shade=(1-.12*sideSeam-.27*inner*lower-.24*(h===47.46?1:0))*(.87+.13*smooth((h-59)/16))
      return [x,-h+max(-s,0)*smooth((h-132)/12),z,shade*(h===143.1?.66:1)]
    },side,false)
  }
  return pants.mesh('Charcoal trousers',0x414148,.9)
}

export function createBody(chestCm=100,waist,hip,kind){
  const spec=dimensions(chestCm,waist,hip,kind)
  const group=new T.Group()
  group.name='Formline fit model'
  group.add(mannequin(spec))
  if(!spec.lower)group.add(trousers(spec.profile))
  return {group,profile:spec.profile}
}
