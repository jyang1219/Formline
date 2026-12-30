import {fabricResponse} from './calibration.js'

const {PI,sin,cos,sqrt,exp,abs,max,min}=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=t=>max(0,min(1,t))
const smooth=t=>(t=clamp(t),t*t*(3-2*t))
const bell=t=>exp(-t*t)
const ridge=t=>(1-t*t)*bell(t*.7071)
const X=32,HIP=10,RISE=21,KNEE=50,ANKLE=81,BAND=7

// Sample both stitch lines at their corresponding notches. In particular,
// keep the longer rear rise and the different front/back crotch extensions.
function sample(points,t){
 const i=min(points.length-2,Math.floor(t))
 return points[i].map((a,j)=>mix(a,points[i+1][j],t-i))
}
function row(piece,r){
 const t=r<=HIP?r/HIP:r<=RISE?1+(r-HIP)/(RISE-HIP):
         r<=KNEE?2+(r-RISE)/(KNEE-RISE):3+(r-KNEE)/(ANKLE-KNEE)
 const outer=sample(piece.outer,32*t)
 const inner=r<=RISE?sample(piece.centerSeam,32*t):sample(piece.inner,32*(t-2))
 return {outer,inner}
}

export function cutTrousers(d,pieces,{panel,join,layers}){
 const {waist,hip,band,rise,inseam,thigh}=d.dims
 const cloth=fabricResponse(d)
 const full=clamp((hip-waist)/hip*4.4),w=waist*.238
 const ease=cloth.softness
 // A short rise leaves very few centimetres between the hip notch and
 // crotch. An unusually wide seat also gathers more fabric onto the
 // legs. Support these compressed areas during settling, then release
 // the guide below the inseam junction.
 const seatAllowance=rise-18
 const excess=smooth((1.1-2*thigh/hip)/.22)
 const support=max(excess,smooth((RISE-HIP-seatAllowance)/4))
 const panels=[[],[]],belts=[]
 // The elastic is shorter than the two shell strips. Gather the strip
 // about its folded midpoint and support the upper edge of the casing.
 function waistAt(a,front,v){
  const face=front?1:-1,k=abs(a),phase=PI*(13*a+.34*sin(PI*5*a)+face*.14+.16*v)
  const q=mix(k,sin(PI*k*.5),.24)
  const gather=full*(.2*sin(phase)+.145*sin(phase*1.57+v*.7))
  const x=Math.sign(a)*(w*q+.08*v*q)
  const h=v*band+(.66*face+.19)*(1-k*k)+.09*sin(8*a)+.08*gather
  const z=(4.2+.21*sin(v*PI)+gather)*sqrt(max(0,1-q*q))
  return [x,-h,z*face]
 }
 for(const front of [true,false]){
  const f=front?0:1,face=front?1:-1,name=front?'Front':'Back'
  const belt=panel('waistband'+name,2*X,BAND,(u,v,j,r)=>[
   u*pieces.waistband.coords[1][0],v*band,...waistAt(2*u-1,front,v),
   r===0?1:max(.47+.18*(1-v),.86*excess),r===BAND?.73:r===0?.9:.98
  ])
  belts.push(belt)
  belt.trim=[[0,0,0,2*X,'edge'],[.75,0,.75,2*X,'stitch'],
             [BAND-1.28,0,BAND-1.28,2*X,'stitch'],[BAND-.71,0,BAND-.71,2*X,'stitch'],
             [BAND,0,BAND,2*X,'seam']]
  const piece=front?pieces.pantFront:pieces.pantBack
  const chart=Array.from({length:ANKLE+1},(_,r)=>row(piece,r))
  const depth=piece.inner[0][1],length=piece.inner.at(-1)[1]-depth
  for(const side of [-1,1]){
   const s=side<0?0:1,hand=side*face
   const leg=panel('pant'+name+(s?'R':'L'),X,ANKLE,(u,v,j,r)=>{
    const {outer,inner}=chart[r]
    // Fan the interior grid around the crotch turn. The grain on the
    // outseam, inseam and centre seam still lands on the draft itself.
    const ax=mix(inner[0],outer[0],u)
    const ay=mix(inner[1],outer[1],u)+.55*j*(1-u)*exp(-j/6)*bell((r-RISE)/5)
    const hipT=smooth(r/HIP),seat=smooth((r-5+4*u)/(RISE-5+4*u))
    const t=clamp((outer[1]-depth)/length)
    const start=waistAt(side*u,front,1)
    // Arrange each half of the pelvis as a quarter oval. Over the
    // saddle it divides into separate, shallower arcs around the legs.
    const wrap=mix(u,sin(PI*u/2),.24)
    const around=mix(u,.5-.5*cos(PI*u),.52)
    const q=mix(wrap,around,seat)
    const circumference=2*(inner[0]-outer[0]+(front?1.6:-1.6))
    const breadth=mix(hip*.216,thigh*.38,.47)
    const width=r<RISE?mix(mix(w+.08,breadth,hipT),thigh*.38,seat):circumference*(.38+.022*smooth(t/.6))
    const space=r<RISE?0:max(0,thigh-circumference)*.131
    const gap=space+smooth(t/.19)*(.52+.64*t)
    const wobble=t*(1.13*sin(5*t+.95*hand)+hand*.74)
    const flutter=.52*bell((t-.44+.034*side)/.084)-.41*bell((t-.34+.034*side)/.064)
    const x=side*(gap+width*q+wobble+q*flutter)
    const sag=(.66*face+.19)*(1-u*u)+.09*sin(8*side*u)
    const centre=smooth((RISE-r)/10)*bell(u/.58)
    const h=(r<RISE?band+outer[1]*(rise-band)/depth:rise+inseam*t)
       +centre*Math.tanh(inner[1]-outer[1]+(front?0:3.1*(1-hipT)))
       +sag*(1-hipT)+.49*t*(sin(PI*u)+.43*hand*cos(5*u))+.57*t*t*sin(3*u+hand)
    const dome=mix(sqrt(max(0,1-wrap*wrap)),sqrt(max(0,4*around*(1-around))),seat)
    const radius=mix(mix(4.2,front?4.25:6.8,hipT),(r<RISE?thigh:circumference)*(front?.069:.10),seat)
    // The initial shape contains a few long creases opened out from
    // the waistband. Gravity, warp tension and bending settle each cut.
    const pleat=.39+.078*hand+.11*hipT-.15*seat+.14*t
    const gather=full*exp(-r*.22)*(start[2]*face-4.2*sqrt(max(0,1-wrap*wrap)))
    const fan=(1.45+.73*full)*ridge((u-pleat)/(.065+.045*hipT))*exp(-2.9*t)
             -1.09*ridge((u-.74-.08*seat+.061*hand*t)/.072)*exp(-1.75*t)
    const fall=1.84*ridge((u-.36-.15*t-.068*sin(6*t+hand))/.115)
              -1.08*ridge((u-.72+.075*hand*sin(5*t+.27*hand))/.086)
    const crease=t-.45+.042*hand+(.144*hand-.061)*(u-.5)+.029*bell((u-.6)/.35)
    const knee=(1.04*ridge(crease/.035)-.78*ridge((crease+.067-.054*u)/.029)
     +.65*ridge((t-.516-.19*(u-.43)*hand)/.031))*sin(PI*u)
    const pull=(.96*ridge((r-RISE+9*u+1.5*hand)/2.4)
      +.83*ridge((r-RISE+15*u-5.4+2.7*hand)/2.21))*sin(PI*u)
    const fold=ease*(fan*smooth(r/4)+pull+smooth(t/.25)*(fall+knee))
    const turn=(front?.72:1.4)*bell(j/4.5)*bell((r-RISE+2.3)/3.4)*smooth((RISE-r)/2.4)
    const low=1.36*ridge((u-.28+.096*hand*sin(t*7))/.076)*smooth((t-.61)/.24)
      +.88*ridge((t-.79-.23*(u-.5)*hand)/.048)*sin(PI*u)
    const z=face*((radius+fold+low*ease)*dome+gather+turn)
    const pin=r===0?.46:max(j===0&&r>=RISE?.26:.15,.92*support*smooth((RISE+7-r)/7),
       .73*bell(j/15)*bell((r-RISE+6)/12),.82*bell(j/9)*bell((r-RISE)/6))
    const shade=j===0||j===X?.79:r===ANKLE?.85:r===0?.76:.99
    return [ax,ay,...(r===0?start:[x,-h,z]),pin,shade]
   })
   panels[f][s]=leg
   leg.trim=[[0,X,ANKLE,X,'seam'],[RISE,0,ANKLE,0,'seam'],
             [ANKLE-1.42,0,ANKLE-1.42,X,'stitch'],[ANKLE-1.08,0,ANKLE-1.08,X,'stitch'],
             [ANKLE,0,ANKLE,X,'edge']]
   if(s)leg.trim.push([0,0,RISE,0,'seam'])
   leg.trim.push([0,.31,RISE,.31,'stitch'])
   for(let j=0;j<=X;j++)join(leg,0,j,belt,BAND,X+side*j)
  }
  for(let r=0;r<=RISE;r++)join(panels[f][0],r,0,panels[f][1],r,0)
 }
 for(const s of [0,1]){
  const a=panels[0][s],b=panels[1][s]
  for(let r=0;r<=ANKLE;r++){
   join(a,r,X,b,r,X)
   if(r>=RISE)join(a,r,0,b,r,0)
  }
  for(let r=0;r<=BAND;r++)join(belts[0],r,2*X*s,belts[1],r,2*X*s)
  layers.push([a.id,b.id,.25])
 }
 layers.push([belts[0].id,belts[1].id,.25])
}
