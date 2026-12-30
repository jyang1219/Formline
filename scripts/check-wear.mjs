// Physical reference: Veselá, Psikuta & Frijns (2018), CC BY 4.0
// https://doi.org/10.1007/s00484-018-1625-0
// https://creativecommons.org/licenses/by/4.0/
// https://static-content.springer.com/esm/art%3A10.1007%2Fs00484-018-1625-0/MediaObjects/484_2018_1625_MOESM1_ESM.pdf
// Tables 2–3 (ease in cm, James) and supplement Tables S2–S3
// (local clothing area / bare area, three redress scans). Our clipped
// regions are proxies. These numbers are not air gaps or wrinkle counts.
// Ease order is [thorax, pelvis] or [pelvis, thigh, calf]. Targets are
// [chest, back] or [upper leg, lower leg]. No pass threshold is inferred.
import {create,stylesFor,adjustSize} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'

const round=x=>Number(x.toFixed(5))
const frames=68
const cases=[
 {id:'tee-regular',kind:'tee',ease:[7,8],targets:[1.13,1.12]},
 {id:'tee-loose',kind:'tee',ease:[12,19],targets:[1.20,1.18]},
 {id:'sweater',kind:'sweater',ease:[13,22],targets:[1.17,1.12]},
 {id:'hoodie-sweater-proxy',kind:'hoodie',ease:[13,22],targets:[1.17,1.12],proxy:true},
 {id:'jeans-regular',kind:'pants',ease:[6,6,7.5],targets:[1.13,1.41]},
 {id:'jeans-loose',kind:'pants',ease:[9,10,12.5],targets:[1.20,1.56]},
 {id:'trousers',kind:'pants',ease:[14,12,15.5],targets:[1.28,1.56]}
]

// Clip at each plane before triangulating so no boundary triangle
// contributes its full area to both the upper and lower leg.
function area(a,b,c){
 const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2]
 const u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2]
 return .5*Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)
}
function clipped(poly,planes){
 for(const distance of planes){
  const out=[]
  let a=poly.at(-1),fa=distance(a)
  for(const b of poly){
   const fb=distance(b)
   if((fa<0)!==(fb<0))out.push(a.map((p,k)=>p+(b[k]-p)*fa/(fa-fb)))
   if(fb>=0)out.push(b)
   a=b;fa=fb
  }
  if(out.length<3)return 0
  poly=out
 }
 let sum=0
 for(let i=2;i<poly.length;i++)sum+=area(poly[0],poly[i-1],poly[i])
 return sum
}

// Matched angular sectors about the shoulder axis remove armholes and
// sleeves. Use closed rings for the two legs, independent of leg spacing.
function measure(profile,spec,p,{region,lo,hi,side=0},target){
 const radial=side?[([x,,z])=>side*z+x,([x,,z])=>side*z-x]:[]
 const planes=[([,h])=>h-lo,([,h])=>hi-h,...radial]
 const positions=Array.from(spec.pins,(_,i)=>[p[3*i],-p[3*i+1],p[3*i+2]])
 let garment=0,bare=0
 for(let i=0;i<spec.tri.length;i+=3){
  const a=spec.tri[i],b=spec.tri[i+1],c=spec.tri[i+2]
  if(side&&(spec.regions[a]||spec.regions[b]||spec.regions[c]))continue
  garment+=clipped([positions[a],positions[b],positions[c]],planes)
 }
 // Integrate the actual collision profile, sampled at its 0.25 cm stations.
 function ring(h){
  const [x,z,o]=profile.section(-h)
  const [cx,cz,rx,rz]=side?[0,o,x,z]:profile.leg(h)
  return Array.from({length:128},(_,j)=>{
   const theta=Math.PI*j/64
   return [cx+rx*Math.sin(theta),h,cz+rz*Math.cos(theta)]
  })
 }
 let a=ring(lo)
 for(let h=lo+.25;h<=hi;h+=.25){
  const b=ring(h)
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length
   bare+=clipped([a[i],b[i],a[j]],radial)+clipped([b[i],b[j],a[j]],radial)
  }
  a=b
 }
 if(!side)bare*=2
 const simulated=garment/bare
 if(!Number.isFinite(simulated)||simulated<=0)throw Error('Invalid area for '+region)
 return {region,target,simulated:round(simulated),error:round(simulated-target),garmentCm2:round(garment),bareCm2:round(bare)}
}

function legGirth(profile,h){
 const [,,a,b]=profile.leg(h),r=((a-b)/(a+b))**2
 return Math.PI*(a+b)*(1+3*r/(10+Math.sqrt(4-3*r)))
}
function evaluate({id,kind,ease,targets,proxy=false}){
 let d={...create(stylesFor(kind)[0].text),body:101,bodyWaist:74,bodyHip:94}
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,kind)
 const pants=kind==='pants'
 const calf=pants?legGirth(profile,112)+ease[2]:0
 const dims=pants?{waist:74,hip:94+ease[0],thigh:legGirth(profile,69)+ease[1],knee:calf,opening:calf}
                  :{chest:101+ease[0],hem:94+ease[1]}
 for(const [key,value] of Object.entries(dims))d=adjustSize(d,key,value)
 const spec=garmentSpec(d,profile),solver=createSolver(spec,profile,d)
 for(let frame=0;frame<frames;frame++)solver.step(1/60)
 const zones=pants?[{region:'upperLeg',lo:70,hi:101},{region:'lowerLeg',lo:101,hi:140}]
                   :[{region:'chest',lo:12,hi:40,side:1},{region:'back',lo:12,hi:40,side:-1}]
 const regions=zones.map((zone,i)=>measure(profile,spec,solver.positions,zone,targets[i]))
 return {id,kind,proxy,easeCm:ease,dims:d.dims,weight:d.weight,regions}
}

// Independent product-length check. Measure the chain of solved centre
// back edges, including the rib, not a straight neck-to-hem chord. The
// published length is a flat specification, NOT a measured worn drop.
function hoodieBack(){
 const inch=2.54,body=38*inch,chest=47*inch,length=27*inch
 let d={...create(stylesFor('hoodie')[0].text),body}
 d=adjustSize(adjustSize(d,'chest',chest),'length',length)
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,profile),solver=createSolver(spec,profile,d)
 for(let frame=0;frame<frames;frame++)solver.step(1/60)
 const p=solver.positions,back=spec.torso.map(row=>row[row.length/2]*3)
 let path=0
 for(let i=1;i<back.length;i++){
  const a=back[i-1],b=back[i]
  path+=Math.hypot(p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2])
 }
 const drop=p[back[0]+1]-p[back.at(-1)+1]
 if(!Number.isFinite(path)||!(drop>0&&path>=drop))throw Error('Invalid hoodie centre-back measurements')
 return {
  source:'https://dehen1920.com/products/heavy-duty-hoodie-black',
  size:'M',bodyChestCm:round(body),garmentChestCm:round(chest),easeCm:round(chest-body),
  inputDimsCm:d.dims,weight:d.weight,
  flatBackLengthCm:round(length),settledPathCm:round(path),pathMinusFlatCm:round(path-length),verticalDropCm:round(drop),
  note:'French-terry fit example, set-in sleeves. No published shoulder width or 3D scan. Formline retains its own shoulder, hem, sleeves and fabric weight. The settled path is a dimensional check against an input. Vertical drop is informational only.'
 }
}

const results=cases.map(evaluate)
const comparable=results.filter(r=>!r.proxy).flatMap(r=>r.regions)
console.log(JSON.stringify({
 source:'https://doi.org/10.1007/s00484-018-1625-0',frames,
 notes:[
  'Veselá, Psikuta & Frijns (2018), tables 2–3 and S2–S3, CC BY 4.0. Mean scan ratios compared against Formline.',
  'Ease order (cm): thorax, pelvis for tops or pelvis, thigh, calf for bottoms.',
  'Regional garment/bare surface ratios, dimensionless. Signed error = model minus scan mean.',
  'Standing Formline mannequin, 101 cm thorax, 74 cm waist and 94 cm hip inputs. Upper-body waist and hip contours derive from chest.',
  'Tops use published chest and free hip ease. Front/back sectors ±45 degrees, 12–40 cm below shoulder. Pocket, hood, sleeves and seams excluded.',
  'Pants use hip ease and leg girths at 69 and 112 cm plus measured ease. Straight from knee to opening. Both legs, 70–101 and 101–140 cm.',
  'Different mannequin, proxy region boundaries, default materials and unreported pattern details. Hoodie uses sweater targets, excluded from mean.',
  'Diagnostic only. No exact sample reproduction or wrinkle-location validation.'
 ],cases:results,meanAbsoluteRatioError:round(comparable.reduce((sum,r)=>sum+Math.abs(r.error),0)/comparable.length),
 hoodieBack:hoodieBack()
},null,2))
