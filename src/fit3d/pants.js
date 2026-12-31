import {fabricBase} from '../fabricLibrary.js'
import {fabricResponse} from './calibration.js'
import {bodyProfile} from './body.js'
import {oval,hipLevel} from './lower.js'
const {sin,cos,min,max,abs,PI}=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>max(0,min(1,x))
const smooth=x=>(x=clamp(x),x*x*(3-2*x))
// A smooth outer envelope keeps a garment larger than both the body and
// the pattern without a kink at the point where the cloth takes up slack.
const envelope=(a,b)=>max(a,b)+.35*max(0,1-abs(a-b)/1.4)**2
// A local crest borrows fabric from its flanks. In the continuous
// profile the positive and negative areas cancel.
const fold=x=>(1-x*x)*Math.exp(-.5*x*x)
const seq=(length,fn)=>Array.from({length},(_,i)=>fn(i))

// A continuous waist and seat. The two leg rings share the entire curved
// crotch seam. Each boundary edge of this surface belongs to the waistband
// or one of the two leg openings, never to a hinge disguised as a seam.
export function pantsSpec(d,form){
 const profile=form?.leg?form:bodyProfile(d.body,d.bodyWaist,d.bodyHip,'pants')
 const m=d.dims,xyz=[],pins=[],regions=[],links=[],tri=[],fields=[],paths=[],tone=[],rib=[]
 function pt(x,h,z,w,region,shade=1,knit=0){
  const i=pins.length
  xyz.push(x,-h,z);pins.push(w);regions.push(region);tone.push(shade);rib.push(knit)
  return i
 }
 function surface(rows,side,label){
  const n=rows[0].length
  for(let r=0;r<rows.length;r++)for(let j=0;j<n;j++){
   const k=(j+1)%n,a=rows[r][j],b=rows[r][k],c=rows[r+1]?.[j],e=rows[r+1]?.[k]
   if(!side||r>0){
    links.push([a,b,'stretch'],[a,rows[r][(j+2)%n],'bend'])
   }
   if(c!=null){
    links.push([a,c,'stretch'],[a,e,'shear'],[b,c,'shear'])
    if(side<0)tri.push(a,b,c,b,e,c)
    else tri.push(a,c,b,b,c,e)
    const key=label(r,j)
    fields.push(key,key)
   }
   if(rows[r+2])links.push([a,rows[r+2][j],'bend'])
  }
 }
 const N=48,K=36,B=3,H=10,C=16,L=29
 // Front rise follows a curve around the seat. Include the saddle's
 // horizontal run, then share extra rise between the waist and crotch.
 const riseArc=8.35
 // When the wearer stretches an undersized pair, the belt rides toward
 // the natural waist and the rise draws closer to the body. Both offsets
 // saturate smoothly instead of clipping several sizes to one silhouette.
 const beltPull=1.78*Math.tanh(max(0,profile.waist-m.waist)/30)
 const seatPull=1.53*Math.tanh(max(0,profile.hip+5-m.hip)/30)
 const top=max(40,68.8+riseArc-m.rise-.48*max(0,28-m.rise))-beltPull
 const crotch=68.8+.82*max(0,m.rise-36.4)-seatPull
 const hip=min(crotch-5.8,max(hipLevel+1.5,top+m.band+5.6))
 const desired=crotch+m.inseam
 const slack=max(0,desired-144)
 const bottom=desired-.82*slack
 // A long hem rides gently up the instep. Keep the inside seam length
 // at its full drop rather than expanding the entire cuff over the foot.
 const instep=1.65*Math.tanh(slack/4)*(1-.75*smooth((m.opening-40)/20))
 // Stretch of the elastic flattens its gathers. A larger relaxed waist
 // shows more gathering even while the garment still hugs the mannequin.
 const fullness=smooth((m.waist-profile.waist+4)/12)
 const yieldFactor=[.88,.96,.83,.91,1.11,1.16,1][fabricBase(d.mat)]
 const response=fabricResponse(d)
 const material=max(.64,min(1.36,(1-(d.weight-300)/670)*yieldFactor*(.45+.55*response.softness)))
 const hipEase=smooth((m.hip-profile.hip+2)/18)
 // A roomier front hangs lower before turning back along the saddle.
 const riseLift=3.65-.62*hipEase
 const cuffSlack=Math.tanh(slack/4.5)*(1-.45*smooth((m.opening-35)/25))
 // Blend the worn waist and hip contours over the full yoke. Starting
 // from the relaxed waist below the band and clipping to the form would
 // compress most of the flare into a couple of rows just above the hip.
 const [waistX,waistZ]=oval(m.waist,.727),[hipX,hipZ]=oval(m.hip,.763)
 const [topX,topZ]=profile.section(-top)
 const [seatX,seatZ]=profile.section(-hip)
 const startX=max(waistX,topX+.43),startZ=max(waistZ,topZ+.42)
 const endX=max(hipX,seatX+.74),endZ=max(hipZ,seatZ+.73)
 const seat=seq(C+1,r=>seq(N,j=>{
  const side=j<=N/2?1:-1,k=j<=N/2?j:N-j
  const u=(k-12)/12,s=r<=B?0:smooth((r-B)/(H-B))
  const t=clamp((r-H)/(C-H)),v=smooth(t)
  const a=u*PI*(.5+.22*v),c=cos(a),w=-sin(a)
  const h=r<=B?top+m.band*r/B:r<=H?mix(top+m.band,hip,(r-B)/(H-B)):mix(hip,crotch,t)-(u<0?riseLift:3.65)*v*u*u
  const fit=smooth((h-top-.32*m.band)/(hip-top-.32*m.band))
  const wx=mix(startX,endX,fit),wz=mix(startZ,endZ,fit)
  const [bx,bz,b0]=profile.section(-h)
  const [lx,lz,rx,rz]=profile.leg(h)
  const outside=max(lx+rx+.78,m.thigh*.304)
  const arc=PI*(.5+.22*v)
  const x=mix(envelope(wx,bx+.64),outside,v)*(c-cos(arc))/(1-cos(arc))
  const z=mix(envelope(wz,bz+.63),max(m.thigh*.173,rz+1),v)
  // Pleats open from the elastic band, slide toward the sides as they
  // descend and die away where the seat bears against the form.
  const off=abs(u),front=u<0
  const release=smooth((r-B+.5)/3)*(1-smooth((t-.12)/.88))
  const tuck=fold((off-.61+side*.026+.074*s-.025*t)/.126)
  const gathers=fullness*.62*(1-s)*smooth((r-1)/3)*sin(8*a+.28*side)
  const pleat=release*(.4+.77*hipEase)*(front?1:.52)*tuck
  const pull=fold((t+.66*off-.91+.046*side)/.24)*sin(PI*off)*s
  const ripple=material*(gathers+pleat+pull*(front?.47:.37)*(.38+.62*hipEase))
  // Keep the centre front supported until the seam turns under. A deep
  // hollow here would pinch the front above the point of bifurcation.
  const fly=front?u*u*(v*(1.5+.7*hipEase)-.75*s*(1-v)):0
  const shade=1-(r===B?.21:0)-.06*(1-s)-.12*v*u**4
  return pt(side*max(0,x+ripple*c*(1-u*u)),h+.06*s*sin(a*4),mix(b0,lz,v)+(z+ripple+fly)*w,r===0?1:r<=B?.54:r<6?.11:.028,3,shade,r<=B?1:0)
 }))
 surface(seat,0,(r,j)=>r<B?'band':r<B+3?'waist':r>C-4||j===0||j===N-1?'rise':'hip')
 const path=(ids,type='seam',closed=false)=>paths.push({ids,type,closed})
 path(seat[0],'edge',true);path(seat[B],'rib',true)
 for(const j of [0,24])path(seat.slice(B).map(row=>row[j]))
 const rear=seat[C][24],front=seat[C][0]
 const bridge=[rear,...seq(K-25,i=>{
  const f=(i+1)/(K-24),z=mix(xyz[rear*3+2],xyz[front*3+2],f)
  return pt(0,crotch-(f>.5?riseLift:3.65)*(1-2*f)**2,z,.085,3,.74)
 }),front]
 for(let i=1;i<bridge.length;i++){
  links.push([bridge[i-1],bridge[i],'seam'])
  if(i>1)links.push([bridge[i-2],bridge[i],'bend'])
 }
 const [kneeX]=profile.leg(101),[ankleX]=profile.leg(136)
 // Mert et al., 2015, doi:10.15221/15.114, table 2 and figure 4.
 // Cotton twill hung behind the upper leg and in front of the shin.
 // Fit offsets in cm to the *difference* between half-ring radial gaps.
 // The scans are a reference for asymmetry, not absolute clearances.
 const girth=h=>{
  const [,,x,z]=profile.leg(h)
  return PI*(3*(x+z)-Math.sqrt((3*x+z)*(x+3*z)))
 }
 const thighRoom=m.thigh-girth(74)
 const calfWidth=mix(m.knee,m.opening,.25)
 const calfRoom=calfWidth-girth(114)
 const seatFall=.25*smooth((thighRoom-3)/3)+.09*smooth((thighRoom-6)/4)
 const shinFall=.57*smooth((calfRoom-3.5)/4)+1.28*smooth((calfRoom-7.5)/5)
 // Fade near the crotch, knee and ankle, leaving the saddle, shoe
 // contact and pattern measurements intact. A cropped leg may miss the shin.
 const balance=h=>-seatFall*smooth((h-69)/10)*smooth((102-h)/10)
                  +shinFall*smooth((h-102)/12)*smooth((144-h)/13)*smooth((bottom-h)/9)
 const legs=[]
 for(const side of [-1,1]){
  const first=[...seq(25,i=>seat[C][(N+side*i)%N]),...bridge.slice(1,-1)]
  const rows=[first]
  for(let r=1;r<=L;r++){
   const t=r/L,fall=smooth((t-.05)/.37)
   const circle=r<=13?mix(m.thigh,m.knee,smooth(r/13)+.107*sin(PI*r/13)**2):mix(m.knee,m.opening,(r-13)/(L-13))
   rows.push(seq(K,j=>{
    const a=(j-12)*PI*2/K,c=cos(a),s=-sin(a)
    const phase=side*.34
    const kneeH=min(104,mix(crotch,bottom,.55))
    const height=r<=13?mix(crotch,kneeH,r/13):r<L?mix(kneeH,bottom-1.95,(r-13)/(L-14)):bottom
    const start=first[j]*3
    const f=smooth(r/5)
    const h=height+(-xyz[start+1]-crotch)*(1-f)+(.11*sin(3*a+side)+.04*cos(7*a))*t-instep*smooth((t-.80)/.20)*max(0,s)**2
    const [cx,cz,rx,rz]=profile.leg(h)
    const ease=clamp((circle-2*PI*(rx+rz)*.5+2)/18)
    const w=envelope(rx+.72,circle*.151),z=envelope(rz+.74,circle*.166)
    // Free panels fall more vertically than the leg. The ankle and
    // heel are contact limits, not control points for every loose cut.
    const hang=fall*ease*.72
    const axis=mix(cx,mix(kneeX,ankleX,smooth((h-92)/52)),hang)
    const depth=mix(cz,.62-.86*smooth((h-93)/42),hang*(1-smooth((h-136)/10)))
    const lateral=envelope(axis,w+.86+.32*fall)
    // Gravity draws the surplus below the seat into a few long folds.
    // Let the grain drift around the knee rather than mirroring the legs.
    const grain=c+.11*sin(5*t+phase)+side*.055
    const press=smooth((t-.02)/.27)*abs(s)**20
    const flute=fold((grain-.49)/.29)-.64*fold((grain+.48)/.32)
    const hangFold=(.35+.77*ease)*flute*(.54+.46*abs(s))*(1-.42*fall*(1-ease))
    // A free knee floats past the bend. Close trousers compress across
    // the hollow behind the joint and draw diagonally toward the seam.
    const knee=(h-104+c*4.6+side*1.8)/4.85
    const bend=(.33+.54*(1-ease))*(.56+.44*max(0,-s))*fold(knee)
    const thigh=fold((t-.14-.045*c+side*.021)/.071)*(.34+.45*ease)*abs(s)
    // Excess inseam stacks where the front hem meets the instep. Distance
    // from the actual hem keeps a cropped pair from pooling at mid-calf.
    const front=max(0,s)
    const stack=fold((bottom-h-8.7+3.95*c-side*1.3)/3.65)
    const gathering=cuffSlack*(.73+.9*front)*stack*smooth((t-.62)/.17)
    const wave=material*(.33*press+hangFold+thigh+bend+gathering)
    const dx=max(.68,lateral+(w+wave)*c)
    const dz=depth+balance(h)+(z+wave)*s
    const blend=1-(1-min(1,r/6))**2
    const light=(1-.2*max(0,-c)**3)*(1-(r===L-1?.14:0))*(1+.047*press)
    return pt(mix(xyz[start],side*dx,blend),h,mix(xyz[start+2],dz,blend),.009+.046*(1-f),4*side,light)
   }))
   // Pleats use a share of the cut circumference. Pay for that length
   // from the projected width instead of expanding both the panel and
   // the surface area. Leave the bridge and the foot contact intact.
   const row=rows[r]
   let perimeter=0,x=0,z=0
   for(let j=0;j<K;j++){
    const i=row[j]*3,b=row[(j+1)%K]*3
    x+=xyz[i];z+=xyz[i+2]
    perimeter+=Math.hypot(xyz[i]-xyz[b],xyz[i+2]-xyz[b+2])
   }
   const take=smooth(r/3)*smooth((L-r)/3)*min(.084,max(0,1-circle/perimeter))
   for(const id of row){
    const a=3*id
    xyz[a]+=take*(x/K-xyz[a])
    xyz[a+2]+=take*(z/K-xyz[a+2])
   }
  }
  surface(rows,side,r=>r<6?'thigh':r===6||r===7?'inseam':r<17?'knee':r<L-4?'inseam':'opening')
  path(rows[L-1],'seam',true);path(rows[L],'edge',true)
  path([...seat.slice(B).map(a=>a[side>0?12:36]),...rows.slice(1).map(row=>row[12])])
  path(rows.map(row=>row[30]))
  legs.push(rows)
 }
 const anchors={band:seat[2][0],waist:seat[0][3],hip:seat[10][5],rise:seat[14][0],thigh:legs[1][4][3],knee:legs[1][13][3],inseam:legs[1][20][34],opening:legs[1][L][3]}
 return {kind:'pants',rest:new Float32Array(xyz),pins:new Float32Array(pins),regions:new Int8Array(regions),links,tri:new Uint16Array(tri),fields,tone,rib,seat,legs,paths,anchors,sleeves:[],torso:seat,hood:[]}
}
