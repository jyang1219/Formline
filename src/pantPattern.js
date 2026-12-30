// Draft in centimetres on stitch lines. On both pieces the outseam is
// on the left. The front and back share that edge, and their inseams are
// translations, so changes to the knee and hem keep paired seams balanced.
const {max,min,hypot,sqrt}=Math
function arc(a,b,c,d){
  return Array.from({length:33},(_,i)=>{
    const t=i/32,s=1-t
    return [0,1].map(k=>a[k]*s*s*s+3*b[k]*t*s*s+3*c[k]*s*t*t+d[k]*t*t*t)
  })
}
function length(points) {
  let total=0
  for(let i=1;i<points.length;i++)total+=hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])
  return total
}
function solve(low,high,target,evaluate){
  for(let i=0;i<32;i++){
    const mid=(low+high)/2
    if(evaluate(mid)>target)high=mid
    else low=mid
  }
  return (low+high)/2
}
const joined=(...parts)=>parts.flatMap((p,i)=>i?p.slice(1):p)

export function pantPattern(m,seam){
  const hip=m.hip/4, thigh=m.thigh/2, knee=m.knee/2, ankle=m.opening/2
  const quarter=Math.max(m.waist,m.hip)/4
  const yHip=18-m.band, rise=m.rise-m.band
  // Reserve room in the front rise for a quarter-turn on short sizes.
  const frontExtension=min(max(3.4,hip*.15),.70*(rise-yHip))
  const balance=1.60
  const hipInner=thigh-balance-frontExtension, hipOuter=hipInner-hip
  const waistOuter=hipInner-quarter-.75, seat=[hipInner,yHip]
  const frontWaist=[waistOuter+quarter,0]
  const backLift=3.1
  const backWaist=[waistOuter+sqrt(quarter**2-backLift**2),-backLift]
  const cf=(waist,extension,y)=>joined(
    arc(waist,[waist[0],.32*yHip],[hipInner,.62*yHip],seat),
    arc(seat,[hipInner,yHip+(y-yHip)*.5523],[hipInner+extension*.4477,y],[hipInner+extension,y])
  )
  const depth=solve(yHip+.1,rise,rise,y=>length(cf(frontWaist,frontExtension,y)))
  const cFront=cf(frontWaist,frontExtension,depth)
  const cBack=cf(backWaist,frontExtension+2*balance,depth)

  const kneeOuter=(thigh-knee)/2,ankleOuter=(thigh-ankle)/2
  function leg(span,side,shift=0){
    const yKnee=depth+.48*span,yAnkle=depth+span
    const a=[side?0:thigh+shift,depth],b=[side?kneeOuter:kneeOuter+knee+shift,yKnee]
    const c=[side?ankleOuter:ankleOuter+ankle+shift,yAnkle]
    return joined(
      arc(a,[a[0]+.36*(b[0]-a[0]),depth+.13*span],[b[0],yKnee-.11*span],b),
      arc(b,[b[0],yKnee+.12*span],[c[0],yAnkle-.15*span],c)
    )
  }
  const span=solve(m.inseam*.1,m.inseam,m.inseam,s=>length(leg(s,false)))
  const yKnee=depth+.48*span,yAnkle=depth+span
  const outer=joined(
    arc([waistOuter,0],[waistOuter,.39*yHip],[hipOuter,.71*yHip],[hipOuter,yHip]),
    arc([hipOuter,yHip],[hipOuter,yHip+.34*(depth-yHip)],[0,depth-.28*(depth-yHip)],[0,depth]),
    leg(span,true)
  )
  const pieces={}
  for(const front of [true,false]){
    const id=front?'pantFront':'pantBack',shift=front?-balance:balance
    const inner=leg(span,false,shift),centerSeam=front?cFront:cBack
    const outline=[[waistOuter,0],...centerSeam,...inner.slice(1),...outer.slice(1).reverse()]
    const coords=[[waistOuter,0],centerSeam[0],seat,inner[0],inner[32],inner[64],outer[128],outer[96],outer[64],outer[32]]
    const marks=[]
    const notch=(x,y,side)=>marks.push([[x-side*(seam+.12),y],[x+side*.65,y]])
    notch(hipOuter,yHip,1)
    notch(kneeOuter,yKnee,1)
    notch(inner[32][0],yKnee,-1)
    if(!front){
      notch(kneeOuter,yKnee+1.1,1)
      notch(inner[32][0],yKnee+1.1,-1)
    }
    const center=thigh/2+shift*.5, labelY=depth+span*.27
    const at=inner.findIndex(([,y])=>y>=labelY)
    const labelWidth=inner[at][0]-outer[outer.length-inner.length+at][0]
    pieces[id]={
      id,coords,outline,marks,labelWidth,center:[center,labelY],
      grain:[[center,depth+1.8],[center,yAnkle-3]],
      centerSeam,inner,outer,
      guides:[[[hipOuter,yHip],seat],[inner[32],outer[96]]]
    }
  }
  // Two equal shell bands sewn at the side seams. The shell opens to the
  // hip circumference. Elastic is a relaxed-length target for sampling.
  const width=2*quarter,h=2*m.band
  const band=[[0,0],[width,0],[width,h],[0,h]]
  pieces.waistband={id:'waistband',coords:band,outline:band,
    marks:[[[width/2,-seam],[width/2,.65]],[[width/2,h+seam],[width/2,h-.65]]],
    grain:[[width*.05,h/2],[width*.95,h/2]],center:[width/2,h/2],
    guides:[[[0,h/2],[width,h/2]]]}
  const ew=m.waist,eh=max(1,m.band-.5),elastic=[[0,0],[ew,0],[ew,eh],[0,eh]]
  pieces.elastic={id:'elastic',coords:elastic,outline:elastic,marks:[],
    cut:[[-seam,0],[ew+seam,0],[ew+seam,eh],[-seam,eh]],
    grain:[[ew*.06,eh/2],[ew*.94,eh/2]],center:[ew/2,eh/2]}
  return pieces
}
