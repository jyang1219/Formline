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
    return pos.length/3-1
  }
  // A branch shares its parent ring. The palm, finger webs and thumb
  // therefore use the same vertex normals even as the pose changes.
  function loft(levels,n,point,side=1,closed=true,{root,openEnd,hole}={}){
    const rings=[],step=closed?n:n+1
    const face=side>0?(a,b,c)=>index.push(a,b,c):(a,b,c)=>index.push(a,c,b)
    for(const level of levels){
      const last=rings.at(-1)||root, ring=[]
      for(let j=0;j<step;j++){
        if(hole&&level>hole.top&&level<hole.bottom&&j>hole.left&&j<hole.right)continue
        const [x,y,z,v=1]=point(level,j/n)
        ring[j]=vertex(side*x,y,z,v)
      }
      if(last)for(let j=0;j<n;j++){
        if(hole&&level>hole.top&&level<=hole.bottom&&j>=hole.left&&j<hole.right)continue
        const next=(j+1)%step
        face(last[j],ring[j],last[next])
        face(last[next],ring[j],ring[next])
      }
      rings.push(ring)
    }
    for(const top of [true,false]){
      if(top?root:openEnd)continue
      const ring=top?rings[0]:rings.at(-1)
      let x=0,y=0,z=0
      for(const id of ring){
        const k=id*3
        x+=pos[k];y+=pos[k+1];z+=pos[k+2]
      }
      const center=pos.length/3
      vertex(x/step,y/step,z/step,colors.slice(ring[0]*3,ring[0]*3+3))
      for(let j=0;j<n;j++){
        const a=ring[j],b=ring[(j+1)%step]
        if(top)face(center,a,b)
        else face(center,b,a)
      }
    }
    return rings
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
  return {loft,mesh,vertex,pos,index}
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

// Four columns meet at the three webs. Measure from the radial (index)
// side to the little finger, with the middle knuckle furthest down.
const edges=[3.73,1.79,-.16,-1.96,-3.52]
const knuckles=[71.46,71.86,71.51,70.79]
function palmEnd(j){
  const k=min(j,40-j),i=bound(Math.floor((k-2)/4),0,3)
  const u=(k-2-4*i)/4
  const z=mix(edges[i],edges[i+1],bound(u,0,1))+.22*(max(0,-u)-max(0,u-1))
  const h=knuckles[i]+(u>.5&&i<3?(knuckles[i+1]-knuckles[i])*(u-.5):
    u<.5&&i>0?(knuckles[i-1]-knuckles[i])*(.5-u):0)
  const rounding=sin(min(k,20-k,2)*PI/4)
  const radius=(1.05-.021*z*z+.16*sin(u*PI))*rounding
  const x=-.23-.033*z*z+(j<=20?1:-1)*radius
  return [x,h,z]
}

// Round just the new junctions without softening joint folds or nails.
// Neighbours come from the welded mesh, never from the opposite fingers.
function roundWebs({pos,index},firstFace,start){
  const around=new Map()
  for(let i=firstFace;i<index.length;i+=3){
    for(let k=0;k<3;k++){
      const v=index[i+k],h=-pos[3*v+1]
      if(v<start||h>72.65||h<63.5)continue
      if(!around.has(v))around.set(v,[])
      around.get(v).push(index[i+(k+1)%3])
    }
  }
  const next=new Float64Array(around.size*3)
  for(let step=0;step<4;step++){
    let i=0
    for(const [v,near] of around){
      const h=-pos[3*v+1],weight=.63*smooth((72.65-h)/1.3)
      for(let k=0;k<3;k++){
        let sum=0
        for(const u of near)sum+=pos[3*u+k]
        next[i++]=mix(pos[3*v+k],sum/near.length,weight)
      }
    }
    i=0
    for(const v of around.keys())for(let k=0;k<3;k++)pos[3*v+k]=next[i++]
  }
}

function makeHands(skin,side,wrist,s,palm,thumb){
  const point=(x,h,z,color)=>{
    const p=6.43+z*s
    return [wrist+x*s-palmShift(h,p),-h,p,color]
  }
  const webs=[]
  for(let i=1;i<=3;i++){
    const j=2+4*i,[x,h,z]=palmEnd(j)
    const web=[palm[j]]
    for(let k=1;k<=3;k++){
      const t=k/4
      const [a,b,c,v]=point(mix(x,palmEnd(40-j)[0],t),h+.17*sin(PI*t),z,skinTone(.77,.4))
      web.push(skin.vertex(side*a,b,c,v))
    }
    web.push(palm[40-j])
    webs.push(web)
  }
  // Stagger the proximal and distal joints. Roll the cross-sections into
  // the bend so a flexed fingertip retains its thickness in profile.
  const rings=[.064,.14,.22,.32,.38,.415,.454,.49,.56,.64,.69,.72,.755,.78,.806,.838,.89,.928,.956,.98,.994,1]
  const tips=[79.1,79.79,78.95,76.89],curl=[2.71,3.14,3.28,3.49]
  for(let i=0;i<4;i++){
    // Each web is walked in opposite directions by its two digits.
    const root=Array.from({length:16},(_,k)=>{
      if(k<2&&i)return webs[i-1][2-k]
      if(k>14&&i)return webs[i-1][18-k]
      if(k>6&&k<10&&i<3)return webs[i][k-6]
      return palm[k<10?k+4*i:k+24-4*i]
    })
    const center=(edges[i]+edges[i+1])/2, width=(edges[i]-edges[i+1])/2
    const base=knuckles[i],span=tips[i]-base,start=-.23-.033*center*center
    skin.loft(rings,16,(u,j)=>{
      const a=j*2*PI, dorsal=sin(a), lateral=cos(a)
      const joint=gauss(u,.415,.061)+.83*gauss(u,.72,.048)
      const half=width*(.972-.24*u+.063*joint+.076*gauss(u,.88,.09))
      const radius=half*sqrt(max(.002,1-bound((u-.89)/.11,0,1)**2))
      const nail=smooth((dorsal-.61)/.25)*smooth((u-.785)/.043)*smooth((.98-u)/.034)
      const bend=curl[i]+start
      const arc=.31*u+.45*u*u+.24*u**4
      const angle=Math.atan(bend*(.31+.9*u+.96*u**3)/span)
      const depth=dorsal*radius*(1.04+.13*(1-u)**4-.095*nail)
      const x=start-bend*arc+cos(angle)*depth
      const rootHeight=u<.35?palmEnd(4+4*i-2*lateral)[1]:base
      const h=base+span*u+sin(angle)*depth+(rootHeight-base)*(1-smooth(u/.35))
      const z=center+.42*u+.034*center*sin(PI*u)+lateral*radius
      const crease=gauss(u,.45,.024)+.75*gauss(u,.755,.018)
      const light=1-.18*max(0,-dorsal)-(.22-.15*u)*lateral**2-.084*crease
      return point(x,h,z,skinTone(light,.82*joint+.31,.86*nail))
    },side,true,{root})
  }
  skin.loft(rings,16,(u,j)=>{
    const a=j*2*PI
    const joint=gauss(u,.64,.085)
    const width=(1.24-.42*u+.07*joint)*sqrt(max(.002,1-bound((u-.86)/.14,0,1)**2))
    const turn=1-smooth(u/.47)
    const x=-1.38-1.41*sin(1.98*u)+width*(sin(a)*(1-.33*turn)+.22*cos(a)*turn)
    const z=3.6+.84*sin(2.05*u)+width*(cos(a)*(1-.7*turn)+.66*sin(a)*turn)
    const h=66.62+6.68*u-width*cos(a)*turn
    const nail=smooth((cos(a-.4)-.65)/.22)*smooth((u-.735)/.06)*smooth((.968-u)/.041)
    return point(x,h,z,skinTone(.91+.075*cos(a),joint+.3,nail*.73))
  },side,true,{root:thumb})
}

function trunk(skin,{profile,body,lower}){
  const neck=bound(1+.285*(profile.chest/100-1),.9,1.13)
  const rows=body.filter(([h])=>h>=-7&&h<=(lower?hipLevel:48))
  // A thin ribbed crew neck on the fitted companion tee for pants.
  const trunkLevels=[-14,-12,-11,-10,-9.5,-9,-8.5,-8,-7.5,-7,-6.5,-6,-5.5,-5,-4,-3,-2,-1,0,.12,.24,1.20,1.34,1.5,1.9,2.45,3.3,4.4,6,8,10,...levels(rows.filter(([h])=>h>=11),1.6)]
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
    // Round the rear silhouette on the way up to the skull. Ease the
    // throat forward below the jaw, within the same contact envelope.
    z-=.95*max(-c,0)**3*smooth((-h-6.64)/4.35)
    z+=.81*front**4*smooth((-h-3.8)/3.2)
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
  const armLevels=levels(arms.filter(([h])=>h<=64),1.24)
  armLevels[0]=2
  armLevels.push(65,66,67,68,69,70,71,71.5)
  if(lower)armLevels.push(20.85,21.22,21.34,21.52,22.12)
  armLevels.sort((a,b)=>a-b)
  const end=Array.from({length:40},(_,j)=>palmEnd(j))
  for(const side of [-1,1]){
    const firstFace=skin.index.length
    const arm=skin.loft(armLevels,40,(h,j)=>{
      const u=(h-first)*resolution,i=Math.floor(u)*stride+3,f=u-Math.floor(u)
      const x=value(data,i,f),z=value(data,i+1,f)
      const rx=value(data,i+2,f),rz=value(data,i+3,f)
      const a=j*2*PI,c=cos(a),s=sin(a)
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
      const ridge=gauss(h,68.2,3.1)*outer*max(0,cos((z+rz*c-7.2)*3.38))**2
      const relief=.13*deltoid+.19*biceps+elbow*(.21*back-.31*front)+
        .24*extensor+.17*flexor+.063*tendon+.195*bone+.104*ridge-.25*inner*palm
      const wristCrease=gauss(h,62.55,.51)*inner
      const tone=1-.235*inner-.12*elbow*front-.08*wristCrease-.044*forearm*(1-extensor)
      const warm=elbow+.28*forearm+.21*ridge+.34*palm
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
      const blend=smooth((h-66)/5.5)
      const [dx,level,dz]=end[Math.round(j*40)]
      const p=mix(z+(rz+r)*c,6.43+dz*wristSize,blend)
      const shadow=gauss(h,22.1-.77*s,1.2)
      const color=shirt?tint(shirtColor,(1-.27*inner)*(h===21.34?.64:cuff?.93:1)):
        skinTone(tone*(lower?1-.15*shadow:1),warm)
      const height=h+blend*(level-71.5)
      return [mix(x+(rx+r)*s,wrist+dx*wristSize,blend)-palmShift(height,p),-height-drop,p,color]
    },side,true,{openEnd:true,hole:{top:64,bottom:68,left:36,right:40}})
    // Walk the 4-by-4 opening from the wrist side out to the thumb.
    const start=armLevels.indexOf(64)
    const [a,b,c,d,e]=arm.slice(start,start+5)
    const thumb=[a[38],a[39],a[0],b[0],c[0],d[0],e[0],e[39],e[38],e[37],e[36],d[36],c[36],b[36],a[36],a[37]]
    makeHands(skin,side,wrist,wristSize,arm.at(-1),thumb)
    roundWebs(skin,firstFace,a[0])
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
