import {lowerBody,oval,hipLevel} from './lower.js'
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

// Bake all parts of a finish into one indexed surface. Only two draw calls
// are needed for the complete mannequin, including the separate fingers.
function shell(){
  const pos=[],colors=[],index=[]
  function vertex(x,y,z,v){
    pos.push(x,y,z)
    colors.push(v,v,v)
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
      vertex(x/step,y/step,z/step,colors[ring*3])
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

function makeHands(skin,side,wrist,s){
  // Knuckles fan along the palm. Volar flexion curls the fingertips inward,
  // with independent lengths, widths and offsets for the four digits.
  const digits=[
    [-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],
    [.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]
  ]
  const rings=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1]
  for(const [spread,tip,width,curl] of digits){
    skin.loft(rings,12,(u,j)=>{
      const a=j*2*PI, h=mix(70.68,tip,u)
      const radius=width*s*(1.21-.36*u+.037*cos(u*PI*4))*sqrt(max(.003,1-bound((u-.887)/.113,0,1)**2))
      const dx=.07-.56*u-(2.49+curl)*u**1.75
      const z=6.37+s*spread*(.92+.095*u)+.63*u-.22*u*u
      const p=z+cos(a)*radius
      return [wrist+dx*s+sin(a)*radius*1.17-palmShift(h,p),-h,p,.79+.21*smooth(u/.53)]
    },side)
  }
  // The thumb leaves the palm toward the front and crosses it slightly.
  skin.loft(rings,14,(u,j)=>{
    const a=j*2*PI
    const r=s*(1.48-.64*u)*(.55+.45*smooth(u/.26))*sqrt(max(.003,1-bound((u-.878)/.122,0,1)**2))
    const x=wrist-s*(.18+2.28*sin(u*1.39)+.25*u)
    const z=6.25+s*(1.35+3.42*sin(u*1.79))
    const p=z+r*cos(a)*1.25,h=65.07+u*8.26
    return [x+r*sin(a)-palmShift(h,p),-h,p,.77+.23*smooth(u/.68)]
  },side)
}

function mannequin({profile,body,arms,data,wrist,wristSize,lower}){
  const skin=shell()
  const breaks=body.filter(([h])=>h<=(lower?hipLevel:48))
  const head=[...levels(breaks.filter(([h])=>h<=0),.56).slice(0,-1),...levels(breaks.filter(([h])=>h>=0),1.46)]
  skin.loft(head,48,(h,j)=>{
    const [rx,rz,z0]=profile.section(-h)
    const a=j*PI*2, c=cos(a), s=sin(a)
    // Broad forehead, narrower lower jaw, continuous neck and shoulders.
    const jaw=smooth((h+18)/9)*smooth((-h-6)/2)
    const temple=smooth((h+27)/6)*smooth((-h-10)/6)
    const x=rx*s*(1-.245*jaw*c*c*max(0,c))
    // Draw the jaw up towards the ears. Keep the chin on the central
    // section and within the ellipse used for hood contact.
    const hollow=jaw*max(0,c)*s*s
    const z=z0+rz*c*(1+.048*temple*s*s*max(0,c))-3.25*hollow
    const occlusion=smooth((h+8.2)/2.6)*smooth((2.5-h)/3)
    const tone=1-occlusion*(.12+.16*max(0,c))-.08*smooth((h+2)/5)
    return [x,-h,z,tone]
  })
  const armLevels=levels(arms.filter(([h])=>h<=73),2.08)
  armLevels[0]=2
  armLevels.splice(-1,0,71.75,72.4,72.8)
  for(const side of [-1,1]){
    skin.loft(armLevels,24,(h,j)=>{
      const u=(h-first)*resolution, i=Math.floor(u)*stride+3, f=u-Math.floor(u)
      const x=value(data,i,f),z=value(data,i+1,f)
      const rx=value(data,i+2,f),rz=value(data,i+3,f)
      const a=j*2*PI, c=cos(a),s=sin(a)
      const taper=h>71?sqrt(max(.04,1-((h-71)/2.08)**2)):1
      const p=z+rz*c*taper
      return [x+rx*s*taper-palmShift(h,p),-h,p,.86+.14*smooth((h-62)/6)]
    },side)
    makeHands(skin,side,wrist,wristSize)
  }
  if(lower){lower.build(skin);return skin.mesh('Full dress form',0xaca9a4,.68)}
  return skin.mesh('Ivory dress form',0xe1dcd4,.64)
}

function trousers(profile){
  const pants=shell()
  const layers=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45]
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
      const x=rx+r*(c-1)+c*(waistband+ripple)
      const z=z0-(rz+waistband+ripple)*s
      const inner=1-smooth((abs(x)-.2)/5)
      const shade=(1-.12*sideSeam-.27*inner*lower-.24*(h===47.46?1:0))*(.87+.13*smooth((h-59)/16))
      return [x,-h,z,shade]
    },side,false)
  }
  return pants.mesh('Charcoal trousers',0x414148,.9)
}

export function createBody(chestCm=100,waist,hip,kind){
  const spec=dimensions(chestCm,waist,hip,kind)
  const group=new T.Group()
  group.name='Formline dress form'
  group.add(mannequin(spec))
  if(!spec.lower)group.add(trousers(spec.profile))
  return {group,profile:spec.profile}
}
