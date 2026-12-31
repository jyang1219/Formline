import {fabricBase,fabricFlex} from '../fabricLibrary.js'

// Real swatch measurements, rounded from the metadata and real Cusick
// columns only. See docs/calibration.md for provenance, fit and limitations.
// id, g/m², thickness mm, drape %, fold count, projected fold height mm,
// angular unevenness %. Same 30 cm test piece and 18 cm support throughout.
const family=[
 [['K-44',307,1.01,52.61,6.5,24.09,8.74],['K-30',389,1.13,56.66,6.5,19.55,47.79]],
 [['K-39',298,.95,48.21,8.4,23.94,23.53]],
 [['K-23',324,1.55,83.33,2,11.09,15.71]],
 [['K-25',397,1.64,84.61,2,17.08,1.57]],
 [['K-19',146,.51,40.1,8,24.9,25.54],['K-10',211,.52,40.15,7,26.66,30.95],['K-36',276,.67,52.92,7.29,21.08,30.64]],
 [['K-43',277,1.12,43.28,9.67,20.28,26.72]],
 [['W-18',255,.69,67.68,8,11.51,37.21]]
]
const bound=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))

// A reference stays a measurement at its actual mass. Blend between close
// samples in the same construction only. Outside their range retain the
// endpoint and apply a bounded mass response separately, never extrapolate DC.
export function swatch(mat,weight){
 const base=fabricBase(mat),rows=family[base]
 let a=rows[0],b=a
 for(const row of rows){
  b=row
  if(row[1]>=weight)break
  a=row
 }
 if(weight===b[1])a=b
 const t=a===b?0:(weight-a[1])/(b[1]-a[1])
 const at=i=>a[i]+(b[i]-a[i])*t
 return {proxy:base!==mat,ids:a===b?[a[0]]:[a[0],b[0]],gsm:at(1),mm:at(2),dc:at(3),folds:at(4),height:at(5),uneven:at(6)}
}

// Unitless response gains for this particular grid. DC describes the
// projected area, not a bending modulus. FH is measured in the projection,
// not a displacement to add to the surface. Neither is an XPBD constant.
export function fabricResponse(d){
 const gsm=bound(Number(d?.weight)||360,125,600)
 const s=swatch(d?.mat,gsm)
 // Keep the reference row intact. Relative flex only influences model outputs.
 const flex=fabricFlex(d?.mat)
 const mass=bound(gsm/s.gsm,.60,1.65)
 const collapse=Math.sqrt((100-s.dc)/50)
 const relief=s.height/22
 const softness=bound((.72*collapse+.28*relief)*mass**(-.32)*flex,.50,1.23)
 const spacing=bound((7.5/s.folds)**.6/Math.sqrt(flex),.81,1.42)
 // Orthotropic bending of the wool component. Take the geometric mean
 // of dry and wash-relaxed wale/course ratios, attenuated to a 60% blend.
 const grain=d?.mat===5?((3.08/1.44)*(1.31/1.09))**.3:1
 return {
  compliance:bound(collapse**2*flex/Math.sqrt(mass),.50,1.35),
  softness,spacing,grain,
  depth:bound((.65*relief+.35*collapse)*mass**(-.28)*flex,.49,1.3),
  skew:bound(s.uneven/100,.05,.42),
  // The old clearance includes a numerical safety margin independent of
  // physical thickness. Apply only half the thickness difference, in cm.
  skin:(s.mm*mass**.5-1)/20
 }
}
