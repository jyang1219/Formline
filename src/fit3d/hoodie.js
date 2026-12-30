import {supportedTerryRise} from './terry.js'
import {fabricResponse} from './calibration.js'
import {buildHood} from './hood.js'
// Sewn, pre-arranged garment in cm. Vertex identities and seam connectivity
// stay fixed while garment measurements change. +Y up, +Z front.
const {PI,cos,sin,abs,max,min,hypot,pow}=Math
const TAU=PI*2
const lerp=(a,b,t)=>a+(b-a)*t
const sat=t=>min(1,max(t,0))
const smooth=t=>(t=sat(t),t*t*(3-2*t))
const sequence=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const N=48,S=32
// An outward roll with a shallow hollow on either side. Its cross-section
// has zero integral so a fold doesn't inflate the whole silhouette.
const roll=x=>(1-x*x)*Math.exp(-.5*x*x)

// Ramp the cut and its smaller folds together as the loop-back knit
// gets heavier. Colour and the selected grade have no effect on this.
export const heavyTerry=d=>d.kind==='hoodie'&&d.mat===0?smooth(((d.weight||360)-280)/115):0

// Guide offsets in cm from the yoke to the fourth sleeve row. The third
// pair lies on the sewn edge. The arm support lifts the preceding row
// during contact projection, so start it lower than the finished curve.
const droppedCap=[[2.69,-.31],[1.96,-2.02],[2.26,.76],[1.43,0],[1.1,0],[.84,0],[.65,0]]

export function hoodieSpec(d,profile){
 const m=d.dims,tee=d.kind==='tee',crew=tee||d.kind==='sweater'
 const trim=tee?2:m.band
 const xyz=[],pins=[],regions=[],links=[],tri=[],fields=[],tone=[],rib=[],paths=[]
 function point(x,y,z,fix,area,light=1,knit=0){
  const i=pins.length
  xyz.push(x,y,z)
  pins.push(fix);regions.push(area);tone.push(light);rib.push(knit)
  return i
 }
 const xyzAt=i=>xyz.slice(i*3,i*3+3)
 const grid=(rows,reg,part)=>{
  const n=rows[0].length
  for(let r=0;r<rows.length;r++)for(let j=0;j<n;j++){
   const i=rows[r][j],k=(j+1)%n,l=(j+2)%n
   if(i<0)continue
   const b=rows[r][k],c=rows[r+1]?.[j],e=rows[r+1]?.[k]
   if(b>=0&&!(reg===2?r===rows.length-1:r===0&&reg))links.push([i,b,'stretch'])
   if(c>=0)links.push([i,c,'stretch'])
   if(b>=0&&c>=0&&e>=0){
    links.push([i,e,'shear'],[b,c,'shear'])
    if(reg===-1)tri.push(i,b,c,b,e,c)
    // Follow the convex deltoid with mirror-symmetric diagonals. The
    // opposite chord cuts across the arm on wide dropped shoulders.
    else if(!reg&&r===top-1&&j%24>=8&&j%24<12)tri.push(i,c,e,i,e,b)
    else tri.push(i,c,b,b,c,e)
    const f=part(r,j)
    fields.push(f,f)
   }
   if(b>=0&&rows[r][l]>=0)links.push([i,rows[r][l],'bend'])
   if(c>=0&&rows[r+2]?.[j]>=0)links.push([i,rows[r+2][j],'bend'])
  }
 }
 // Turn the shell into its rib over a finite bend radius. Average
 // the bend along each wale, weighted by the actual row spacing.
 // On the arm silhouette relax width only to preserve elbow depth.
 function smoothBends(rows,begin,end,gain,flanks=false){
  if(!gain)return
  for(let j=0;j<rows[0].length;j++){
   const weight=flanks?gain*cos((j-5)*TAU/S)**4:gain
   let a=3*rows[begin][j],b=3*rows[begin+1][j]
   let x=xyz[a],z=xyz[a+2]
   for(let r=begin+2;r<=end;r++){
    const c=3*rows[r][j]
    const t=sat((xyz[a+1]-xyz[b+1])/max(.01,xyz[a+1]-xyz[c+1]))
    const px=xyz[b],pz=xyz[b+2]
    xyz[b]=lerp(px,lerp(x,xyz[c],t),weight)
    if(!flanks)xyz[b+2]=lerp(pz,lerp(z,xyz[c+2],t),weight)
    a=b;b=c;x=px;z=pz
   }
  }
 }
 const ease=m.chest-profile.chest
 const looseness=sat((ease+4)/31)
 // A free T-shirt hem can draw tension diagonally up to the armhole,
 // even on a wide chest. A gathered rib band absorbs the taper locally.
 const panelEase=tee?min(m.chest,m.hem)-profile.chest:ease
 const sideTension=looseness*(1-smooth((panelEase-(tee?35:28))/22))
 const fabric=fabricResponse(d)
 const soft=fabric.softness
 // The dense loop-back knit falls from the dropped shoulder to an
 // elastic cuff. Keep the yoke shaping on fitted blocks and let the
 // extra width develop only where there is ease over the form.
 const terry=heavyTerry(d)
 // Extra width makes hanging flutes, extra length pools on the waist rib.
 // A stretched panel has very little surplus to buckle out of plane.
 // A short panel or a heavily flared side has less hanging length in
 // the grain direction. Avoid tucking fabric into the armhole on crops.
 const free=smooth((panelEase+3)/23)*smooth((m.length-trim-42)/18)
           *(1-smooth((abs(m.chest-m.hem)-15)/57))
 const pool=terry*free
 const tie=pool*smooth((m.hem-profile.chest)/19)
 const hang=soft*free
 const stack=tee?0:soft*(.33+.67*free)*smooth((m.length-m.band-32)/27)
 const chestZ=max(13.9,m.chest*.133,profile.section(-19)[1]+1.68)
 const shoulderEnd=max(profile.shoulder+2.6,min(m.shoulder*.5,profile.shoulder+10))
 const extra=max(0,m.shoulder*.5-shoulderEnd)
 const drop=3.9+max(-1.5,(m.shoulder*.5-profile.shoulder-4)*.38)+.22*extra
 const under=max(drop+8,24.4,min(m.length*.43,24+(m.chest-120)*.106,tee?drop+m.sleeve*.82:Infinity))
 const armZ=max(profile.arm(.17,1)[3]+.7,min(chestZ*.72,14.2))
 const pit=profile.arm(sat((under-5)/57),1)
 const inner=pit[0]-pit[3]-.88
 const clearance=y=>{
  const a=profile.arm(sat((-y-5)/57),1)
  return a[0]-a[3]-.95-1.6*smooth((-y-25)/12)
 }
 const ribHeight=tee?m.band:2.45
 const neckX=crew?max(7.2,.5*m.neck)+ribHeight*.72:max(8.75,profile.section(0)[0]+1.25)
 const neckZ=crew?max(8,.43*m.neck)+ribHeight*.57:max(8.4,profile.section(0)[1]+1.1)
 // The rib tape lies almost flat over each shoulder and stands up
 // progressively around the front. Fit the first frame as well as the
 // settled one, before the asynchronous solver delivers its first pose.
 function supportNeck(p){
  const [x,z,o]=profile.section(p[1]-.38)
  const f=hypot(p[0]/(x+.61),(p[2]-o)/(z+.61))
  if(f<1){
   p[0]/=f
   p[2]=o+(p[2]-o)/f
  }
  return p
 }
 const top=4,bottom=10,waist=26,last=29
 // Both armholes have 32 vertices. Each sleeve starts with these actual
 // indices, so a moving shoulder cannot split away from the body panel.
 function rim(a,side){
  const c=cos(a),s=sin(a)
  const x=lerp(inner,shoulderEnd,(c+1)*.5)-s*s*2.35
  return [side*x,lerp(-under,-drop,(c+1)*.5),-armZ*s+.15]
 }
 // Standing torso fit from the measured chest/back area ratios in
 // Veselá et al., Tables S2/S3. The back takes up more slack than the
 // front. The ribbed hem also tensions the lower torso on a pullover.
 const relaxed=tee?smooth((ease-7)/5):0
 const onForm=smooth((ease+7)/13)*(1-smooth((ease-25)/23))
 const frontTakeUp=tee?lerp(.68,.16,relaxed):.77
 const backTakeUp=tee?lerp(1.39,1.06,relaxed):2.25
 // A standing French-terry fit (38 in model, 47 in body) exposed
 // excess drop from applying gravity to a block already at full length.
 // Take up part of the measured 4.74 cm overrun. Retain the neckline
 // allowance because our shoulder datum differs from centre back.
 const terryEase=(47-38)*2.54
 const bandSupport=smooth((m.length-trim-under-14)/21)*onForm
 const rise=bandSupport*(tee?.62:crew?1.68:2.05+1.36*smooth(ease/terryEase)+pool*supportedTerryRise)
 const torso=sequence(last+1,r=>sequence(N,j=>{
  const th=TAU*j/N,st=sin(th),ct=cos(th)
  const nearSide=j<=24?j-12:36-j,off=abs(nearSide),sgn=j<=24?1:-1
  if(r>top&&r<bottom&&off<5)return -1
  const neckY=crew?.37-5.95*max(0,ct)**1.5-1.7*min(0,ct)**2:1.15-max(0,ct)*6.1+min(ct,0)*.22
  const collar=[st*neckX,neckY,ct*neckZ-.15]
  if(crew)supportNeck(collar)
  let p,fix=.01,ao=1,knit=0
  function chestRow(row){
   const t=(row-top)/(bottom-top)
   if(off<=5){
    const k=off===5?Math.sign(nearSide)*(5+row-top):row===top?nearSide:(nearSide>=0?16-nearSide:-16-nearSide)
    return rim(k*TAU/S,sgn)
   }
   const [ex,ey,ez]=rim(Math.sign(nearSide)*(5+row-top)*TAU/S,sgn)
   const f=(12-off)/7
   const depth=chestZ*(.84+.16*smooth(t))+.4
   return [ex*sin(f*1.11)/sin(1.11),lerp(lerp(-10.4,-under,t),ey,f*f),lerp(ct>0?depth:-depth+.9,ez,f*f)]
  }
  if(r<=top){
   const t=r/top,v=chestRow(top)
   p=collar.map((z,i)=>lerp(z,v[i],t))
   p[1]+=sin(t*PI)*(crew?.79+.23*abs(st):1.25+abs(st)*.6)
   p[2]+=sin(t*PI)*ct*2.0
   // Follow the slope above the shoulder cap, including clearance
   // for chordal interpolation between contact particles.
   if(r>0){
    const bridge=q=>{
     const u=abs(q[0])/profile.shoulder
     return .89-1.80*max(0,u-.48)-.087*q[2]**2-12.0*max(0,u-1.09)
    }
    p[1]=max(p[1],bridge(p))
    // A wide shoulder over a narrow back can raise the armhole above
    // the previous row. Carry that lift into the yoke before it folds over.
    if(!crew&&r===top-1&&ct<0&&off>=5)p[1]=max(p[1],bridge(v)+1.56)
   }
   fix=r===0?1:r===1?.58:r===2?.24:r===3?.14:.07
   ao=.76+.24*t
  }else if(r<=bottom){
   p=chestRow(r)
   fix=.035
   ao=1-.21*pow(abs(st),5)
  }else{
   const t=min(1,(r-bottom)/(waist-bottom)), rb=max(0,(r-waist)/(last-waist))
   const circ=lerp(m.chest,m.hem,smooth((t-.1)/.86))
   // Keep folds continuous around the pattern. On the 16-row torso the
   // longest folds hang almost vertically. Small crosswise folds gather
   // gradually into a rib band, but a jersey hem is free to hang straight.
   const shape=1-.026*sin(t*PI)+.007*sin(t*PI*3)
   // A deep rib takes the shell in along a short seam. Preserve more
   // of the full shell until close to that seam, keeping the side
   // silhouette straighter on the way down.
   const tilt=.027*st+.017*sin(3*th+.58)
   const gather=lerp(smooth((t-.77+rb*.13)/.31),smooth((t-.78+rb*.105+tilt)/.258),pool)
   const scale=tee?shape:shape*(1-(.128+.025*tie)*gather)
   const rx=circ*.182*scale,rz=circ*.133*scale
   const flare=(.17+.95*looseness)*soft
   const crease=flare*(.44*sin(5*th+1.2*t)+.31*cos(7*th-.5+2.5*t)+.14*sin(9*th+3.3*t))
   const ripple=.38*sin(th*3+t*10+.76*sin(th*3))+.29*sin(th*2-t*14)
   const hemFade=tee?.18:.76
   // A broad diagonal tension fold grows from each armhole, fading
   // towards the centre. Very wide cuts hang free of underarm tension.
   const bias=(t+.61*abs(st)-.72+.024*st)*7.4
   const tension=sideTension*soft*st*st*(1-bias*bias)*Math.exp(-.61*bias*bias)
   // The cloth bridges the hollow below the ribs. The two hanging
   // flutes drift off grain near the hem and die into the waistband.
   const grain=st+(.044+.14*fabric.skew)*sin(4.4*t+ct)+.032*ct
   const drape=hang*smooth((t-.03)/.56)*(.89*roll((grain-.58+.13*t)/(.203*fabric.spacing))
                      +1.07*roll((grain+.41+.22*t)/(.218*fabric.spacing))-.38*roll((grain-.05)/.19))
   const bow=t-.84+.086*st+.113*st*st+.044*ct
   const blousing=stack*(.65+.38*st*st)*roll(bow/(.113*max(1,fabric.spacing)))
   const fade=1-hemFade*smooth((t-.82+rb*.08)/.23)
   const sideGuide=1-pool*(.58*st**4+.38*ct**8*smooth((t-.57)/.26))
   // In a loose, heavy shell the two sides share the load unequally.
   // Carry a pull beneath the arm into the longer, nearly vertical
   // fold. Across the front it turns up as it meets the pocket seam.
   const cross=(t+.94*abs(st)-.94+.067*st)/(.151*fabric.spacing)
   const flareLine=st-.048*sin(4*t+.35)-.074*ct
   const sweep=pool&&pool*soft*ct*ct*smooth(t/.22)*(
      -.72*roll(cross)*smooth((abs(st)-.22)/.33)
      +.58*roll((flareLine-.52+.23*t)/.23)*smooth(t/.5)
      -.64*roll((flareLine+.48-.13*t)/.18)*smooth(t/.49))
   // The rib catches one side of the shell before the other.
   // Let the crest hang lower across the front.
   const ribLine=t-.82+.087*st+.055*st*st-.035*ct
   const poolRoll=pool&&pool*(.46+.68*st*st)*roll(ribLine/.126)
   // Vary the depth and height of gathers along the elastic seam,
   // fading the flutes out before they reach the rib itself.
   const pleat=tie&&tie*smooth((t-.54)/.32)*(1-smooth((t-.91)/.09))*
      (.41*sin(9*th-2.9*t+.81*cos(3*th))+.15*sin(14*th+5.1*t))*(1-.52*st**4)
   const fold=pleat+(crease*(1.05-.25*t-free*(.34-.03*t))+ripple*(.24+.72*t*t-free*(.07+.17*t*t))*soft+(.74+.38*free)*tension
              +drape*(.67+.33*ct*ct)*(1-.64*pool)+blousing*(1-.74*pool)+poolRoll+sweep)*fade*sideGuide
   const h=lerp(-under,-m.length+trim+rise,t)-rb*trim
   const breakLine=tie&&tie*smooth((t-.55)/.4)*(.31*sin(5*th-.39)+.67*cos(3*th+1.8*t)-.33*st)*(1-.59*rb)
   const fall=breakLine-.54*poolRoll-.34*sweep+(.15*cos(2*th)+.42*sin(3*th+.8)+.23*sin(6*th+t*4))*(1-.63*rb)
             +(.51-1.02*ct*ct+.26*st)*t*(tee?hang:.84*stack)
   const [bodyX,bodyZ]=profile.section(h)
   const confined=min(max(bodyX+.37,rx+fold),clearance(h)+.13*fold)
   const excess=max(0,rx+fold-confined)
   const pt=[confined*st,h+fall,.32+(max(bodyZ+.37,rz+fold)+excess*(.18+.2*sin(th*2)**2))*ct]
   const a=chestRow(bottom)
   p=pt.map((z,i)=>lerp(a[i],z,i===1?min(1,t*5):smooth(t*4.5)))
   fix=.009+rb*.026
   ao=1-.17*pow(abs(st),4)*(1-t)+.02*cos(4*th)
   if(r>=waist){ao=r===waist?(tee?.87:.70):(tee?.97:.87);knit=tee?0:1}
  }
  if(r>top&&r<22&&onForm>0){
   const [x,z,origin]=profile.section(p[1])
   const wall=z*Math.sqrt(max(0,1-(p[0]/(x+.54))**2))+.56
   const air=max(0,Math.sign(ct)*(p[2]-origin)-wall)
   const shoulder=smooth((r-top)/5)*smooth((off-5+max(0,r-bottom))/2)
   const amount=(ct>0?frontTakeUp:backTakeUp)*onForm
   p[2]-=ct*shoulder*smooth((22-r)/7)*min(amount,air*(tee?.72:.83))
  }
  return point(...p,fix,0,ao,knit)
 }))
 smoothBends(torso,waist-5,waist+1,.69*tie)
 grid(torso,0,(r,j)=>r<4?'shoulder':r<13?'chest':r>=waist&&!tee?'band':r>=waist-3?'hem':'length')
 paths.push({ids:torso[waist],type:tee?'seam':'rib',closed:true},{ids:torso[last],type:'edge',closed:true})
 const sleeves=[]
 for(const side of [-1,1]){
  const seam=sequence(S,i=>{
   const a=i-5
   let r,j
   if(a<=5){r=top;j=a}
   else if(a<=11){r=top+(a-5);j=5}
   else if(a<=21){r=bottom;j=16-a}
   else {r=bottom-(a-21);j=-5}
   return torso[r][side===1?12+j:36-j]
  })
  const wrist=tee?9:18,edge=tee?11:21
  const arm=[seam]
  // The wrist arrests an elastic cuff. Surplus sleeve length stacks
  // above it, then crosses the hand for intentionally long sleeves.
  const slack=max(0,min(8,(drop+m.sleeve)-64.7))
  const finish=drop+m.sleeve-(tee?1.11:3.2)-.62*slack
  // A cropped sleeve still has to turn below the axilla. Limit the slope
  // of the interpolation so adjacent rows do not reverse on that turn.
  const tilt=max(tee?4.45:.82,under+trim+(tee?6:12)-finish)
  const slope=max(1,min(2.55,(finish-trim-drop-12)/max(1,under-drop-tilt)))
  const sleeveR=max(6.4,min(10.8,m.chest*.036+3.7))
  const looseArm=terry*smooth((ease-2)/21)*smooth((m.sleeve-trim-27)/21)
  // Resting arms bend inward at the elbow. Use the actual sleeve
  // reach to keep that fold on the joint during a length edit.
  const elbowRoom=looseArm*soft*smooth((finish-trim-34)/15)
  const wristStop=looseArm*smooth((drop+m.sleeve-51)/13)*(1-smooth((m.cuff-11)/6))
  const stackHeight=smooth((drop+m.sleeve-50)/14)
  for(let r=1;r<=edge;r++){
   const t=min(1,r/wrist), rb=max(0,(r-wrist)/(edge-wrist))
   const bunch=smooth((t-.76)/.24)
   const load=elbowRoom*smooth((t-.17)/.19)*(1-smooth((t-.72)/.19))
   const sideLoad=looseArm*smooth((t+.04)/.22)*(1-smooth((t-.825)/.193))
   const fall=sideLoad*smooth((t-.11)/.27)*(1-smooth((t-.59)/.27))
   const armWidth=sideLoad*(.79+1.52*sin(PI*(t+.08)))
   const rollWidth=wristStop&&wristStop*(1-smooth((t-.85)/.15))*roll((t-.80+.035*side)/.22)
   const close=lerp(smooth((r-wrist+2.7)/4.1),smooth((r-wrist+1.79)/2.47),wristStop)
   const grip=wristStop*smooth((t-.905)/.095)*(1-.45*rb)*.22
   arm.push(sequence(S,j=>{
    const a=(j-5)*TAU/S,c=cos(a),s=sin(a), start=xyzAt(seam[j])
    const y=tee?
     lerp(start[1],-finish+trim-(1-c)*.5*tilt,t)-trim*rb:
     lerp(-drop,-finish+trim,t)-trim*rb-(1-c)*lerp((under-drop)/2,tilt*.5,1-pow(1-t,slope))
    const armT=sat((-y-5)/57)
    const [ax,,az,rad]=profile.arm(armT,side)
    const fabricWidth=lerp(sleeveR,tee?m.cuff/PI+.37:m.cuff*.54+.8,smooth(t*.96))
    const palm=smooth((-y-62)/6)
    const rr=tee?max(rad+.71,fabricWidth):lerp(max(rad+.85,fabricWidth),max(rad+.55+palm*1.1,m.cuff/PI+.43)+.06*(m.cuff-10),sat(close))
    // Use whole angular periods at the join. Let each fold span several
    // rows even on the nine-row short sleeve. Ease the short sleeve into
    // its hem without a last abrupt change of radius.
    const ripple=(.28+.18*t)*sin((tee?5:12)*t+2*a+.45*sin(2*a))+.13*sin((tee?7:16)*t+3*a)
    const elbow=(t-.56+.059*c+.038*s)*8
    // The sleeve folds over the inside elbow and gathers diagonally
    // behind the cuff. A free short sleeve carries a single lengthwise tuck.
    const hollow=.5-.5*s
    const compression=tee?0:.66*hollow*roll((elbow+.34*side)/fabric.spacing)
    const cuffFold=(.59+.16*side*s+.035*slack)*stackHeight*roll((t-.824+.076*c-.046*s-.024*side)/.105)
    const tuck=tee?.44*free*smooth((m.sleeve-13)/9)*s*s*roll((c-.26+.24*t+.13*side)/.43):0
    // The inner panel compresses opposite the taut elbow point. The
    // fold fans out from a pinch and ends before the underarm seam.
    const front=smooth((.41-s)/1.17)
    const node=(-y-36.1+(4.1+1.9*side)*c+.65*s+1.54*side)/(4.35*fabric.spacing)
    const hinge=load&&load*front*smooth((c+.93)/.61)*(
         .79*roll(node+1.24)-.41*roll(node)+(.41-.11*side)*roll(node-1.56))
    const grain=load&&-load*s*s*roll((c-.18+.37*t+.21*side)/.45)*.44
    const detail=soft*((tee?.32-.05*free:.88)*(.32*sin(3*a+t*4)+.23*cos(5*a-3*t)+ripple)
               +tuck+(compression*(1-.87*looseArm)+cuffFold)*smooth((c+1)/.68))
    const width=rr+hinge+grain+(detail*(1-bunch*(tee?.55:.85))+.24*sin(PI*t))*(1-smooth(rb))
    // The inside sleeve is compressed at the armpit. Its spare cloth
    // is displaced to front/back instead of moving the entire sleeve.
    const relax=smooth((t-.41)/.4)
    const squeeze=smooth((.28-c)/1.22)*(1-relax)
    const room=lerp(width,min(width,rad+.55),squeeze)
    const cx=abs(ax)+.55+.36*(1-relax)-palm*1.22
    // The front and back of an ample sleeve flatten as they clear the
    // arm. Transfer volume to its outer flank instead of inflating the
    // axilla. At the cuff carry surplus length into a soft inclined roll.
    const turn=(t-.905+(.075+.031*side)*c+.023*s+.035*side)/.085
    const welt=wristStop&&wristStop*(1-smooth((t-.91)/.09))*smooth((c+.44)/.88)
              *(.72+.24*soft)*roll(turn)*(1-.89*c*c)
    const pleat=wristStop&&wristStop*smooth((t-.65)/.22)*(1-smooth((t-.912)/.088))
               *(.27*sin(6*a-3*t+.4*side)+.19*sin(4*a+8*t+.6*side))
    // Let the fabric drop behind the forearm. The outside of the
    // elbow remains broad while the front collapses toward the wrist.
    const sweep=rollWidth*(.53+.21*c)*c
    const lateral=sweep+fall*(.38+.14*side)*c**4+(pleat-grip)*c+armWidth*(.5+.5*c)**2+welt*c
    const depth=width+.5*squeeze-.38*sideLoad+welt+pleat-grip+fall*(.69+.33*s)
    const edgeFall=wristStop&&wristStop*smooth((t-.71)/.23)*
     (.34*sin(2*a-.5*side)+.18*cos(3*a+.76)+.43*s*side-.53*side)*(1-.64*rb)
    const goal=[side*(cx+room*c+lateral-.38*sideLoad*c**4*(width-rr)),
                y+edgeFall+.32*hinge+(tee?.11:.34)*sin(3*a+t*9)*(1-rb),az-depth*s+.16+palm*.95]
    const fade=1-pow(1-min(1,t*2.95),1.8)
    const p=goal.map((n,k)=>k===1?lerp(start[k],n,min(1,.58+fade)):lerp(start[k],n,tee?smooth(t*1.23):fade))
    // Allocate the compressed side panel and the inner sleeve distinct
    // slots between the arm and torso. The gap opens gradually from their
    // common seam. Surplus cloth is carried in the front and back folds.
    const limit=clearance(p[1])+1.28*min(1,r/2)+.75*(1+c)
    const margin=smooth((.22-c)/.61)*min(1,r/1.4)
    p[0]=side*lerp(abs(p[0]),max(limit,abs(p[0])),margin)
    const occlude=1-.17*pow(max(0,-c),2)*(1-t*.5)
    return point(...p,.012+.045*bunch,side,occlude*(r===wrist?(tee?.9:.69):r>wrist?(tee?.96:.86):1),r>=wrist&&!tee?1:0)
   }))
  }
  // Shape the crown across the shared seam before measuring constraints.
  // Unequal row lengths need an arc-length weighted midpoint. Moving
  // both panels together preserves the sewn edge and leaves the pit alone.
  for(let j=1;j<=9;j++){
   const column=side===1?12+j-5:36-(j-5)
   const line=[...torso.slice(2,4).map(row=>row[column]),...arm.slice(0,5).map(row=>row[j])]
   const weight=smooth((5-abs(j-5))/4)
   const q=line.map(xyzAt)
   for(let pass=0;pass<3;pass++){
    const a=q.map(p=>p.slice())
    const dist=(i,k)=>hypot(a[i][0]-a[k][0],a[i][1]-a[k][1],a[i][2]-a[k][2])
    for(let i=1;i<line.length-1;i++){
     const left=dist(i,i-1),right=dist(i,i+1)
     const ratio=left/max(.001,left+right)
     const f=weight*(i===2?.77:i<=3?.59:.31)
     for(let k=0;k<3;k++)q[i][k]=lerp(a[i][k],lerp(a[i-1][k],a[i+1][k],ratio),f)
    }
   }
   // Rebalance the sample spacing around the shoulder cap so the two
   // edges spanning the tightest curve are shorter than the yoke edges.
   const cap=smooth((profile.shoulder+8.6-abs(q[2][0]))/3.5)
   q[1][0]+=side*weight*(.19+cap*1.26)
   q[1][1]+=.38*weight
   q[2][0]+=side*weight*cap*.75
   q[2][1]-=weight*cap*.5
   for(let i=3;i<=5;i++)q[i][0]+=side*weight*(i===3?1.38:i===4?1.16:.63)
   // Spread the shoulder turn over the yoke and cap. Narrow blocks
   // still need the full allowance to clear the deltoid.
   const rounded=terry*weight*smooth((shoulderEnd-profile.shoulder-4)/4)
   if(rounded)for(let i=0;i<line.length;i++){
    q[i][0]+=droppedCap[i][0]*rounded*side
    q[i][1]+=droppedCap[i][1]*rounded
   }
   for(let i=0;i<line.length;i++)for(let k=0;k<3;k++)xyz[3*line[i]+k]=q[i][k]
  }
  smoothBends(arm,1,wrist-3,.76*looseArm,true)
  smoothBends(arm,wrist-5,wrist+1,.67*wristStop)
  // Distribute the wrist turn up the forearm, pinning the rib edge.
  for(let i=0;i<2;i++)smoothBends(arm,wrist-8,wrist,.76*wristStop,true)
  grid(arm,side,r=>r>=wrist?'cuff':'sleeve')
  sleeves.push(arm)
  for(const [r,type] of [[0,'seam'],[wrist,tee?'seam':'rib'],[edge,'edge']])paths.push({ids:arm[r],closed:true,type})
 }
 const collar=[]
 if(crew){
  // The rib trim has a shared neckline and its own raised folded edge.
  const rows=sequence(3,q=>sequence(N,j=>{
   const u=1-q/3,[x,y,z]=xyzAt(torso[0][j])
   const v=cos(j*TAU/N)
   const dz=ribHeight*(.75-.5*max(0,v))
   const ix=x*(1-u*ribHeight*.72/neckX),iz=z*(1-u*dz/neckZ)
   const iy=y+u*ribHeight*(.14+.69*max(0,v)**1.25-.15*min(0,v))
   return point(...supportNeck([ix,iy,iz]),.81,0,q===0?.93:q===1?1:.91,1)
  }))
  collar.push(...rows,torso[0])
  grid(collar,2,r=>tee&&r>0?'band':'neck')
  paths.push({ids:collar[0],type:'edge',closed:true},{ids:torso[0],type:'rib',closed:true})
 }
 const hood=crew?[]:buildHood({d,m,profile,xyz,xyzAt,pins,regions,links,tri,fields,tone,rib,paths,torso,sleeves,point,grid,neckX,neckZ,chestZ})
 return {rest:new Float32Array(xyz),pins:new Float32Array(pins),regions:new Int8Array(regions),links,tri:new Uint16Array(tri),fields,tone,rib,torso,sleeves,hood,paths,collar,kind:d.kind||'hoodie'}
}
