import {fabricResponse} from './calibration.js'
// Project the sewn yoke in the direction a folded hood settles, down
// onto the front chest or back against the shoulder blades. One frame
// per panel lets both plies approach the same actual supporting triangle.
export function yoke(xyz,tri,side,slope){
 const {max,min}=Math,faces=[]
 for(let i=0;i<tri.length;i+=3){
  const a=tri[i]*3,b=tri[i+1]*3,c=tri[i+2]*3
  if(max(xyz[a+1],xyz[b+1],xyz[c+1])< -45)continue
  const az=side*xyz[a+2],bz=side*xyz[b+2],cz=side*xyz[c+2]
  if(max(az,bz,cz)<2)continue
  const ax=xyz[a],bx=xyz[b],cx=xyz[c]
  const ay=xyz[a+1]-slope*az,by=xyz[b+1]-slope*bz,cy=xyz[c+1]-slope*cz
  const u=bx-ax,v=by-ay,w=cx-ax,h=cy-ay,det=u*h-v*w
  if(Math.abs(det)<1e-6)continue
  faces.push({ax,ay,az,dz:bz-az,ez:cz-az,u:u/det,v:v/det,w:w/det,h:h/det,
              left:min(ax,bx,cx),right:max(ax,bx,cx),lo:min(ay,by,cy),hi:max(ay,by,cy)})
 }
 return (x,y,z)=>{
  const t=y-side*z*slope
  let top=0
  for(const f of faces){
   if(x<f.left||x>f.right||t<f.lo||t>f.hi)continue
   const dx=x-f.ax,dy=t-f.ay
   const p=dx*f.h-dy*f.w,q=dy*f.u-dx*f.v
   if(p>=-1e-6&&q>=-1e-6&&p+q<=1.000001)top=max(top,f.az+p*f.dz+q*f.ez)
  }
  return top?max(0,side*z-top):0
 }
}
// The double-layer hood sweeps a non-crossing section around the collar.
// The underside returns above the yoke, outside the upper back. Both ends
// of the sweep share the same indices; the inner edge is the actual neck.
export function buildHood({d,m,profile,xyz,pins,tri,xyzAt,paths,torso,point,grid,neckX,neckZ,chestZ}){
 const {min,max,PI,sin,cos}=Math,n=torso[0].length,hood=[]
 const sat=x=>min(1,max(0,x))
 const smooth=x=>(x=sat(x),x*x*(3-2*x))
 // Bias the shared neckline toward the actual shoulder support. The
 // body projection otherwise lengthens its first link and pulls the
 // front yoke down, away from the lining.
 const ease=m.chest-profile.chest
 const reach=1-smooth((ease-70)/20)
 const extra=smooth((ease-24)/9)*reach*smooth((m.hood-32)/5)*(1-smooth((m.hood-41)/9))
 const seat=reach*(.35+.65*smooth((m.chest-106)/10))*smooth((m.hood-27)/8)*(1-smooth((m.hood-44)/10))
 const neckSupport=c=>smooth((c-.982)/.018)*seat
 const chestLift=2+1.45*smooth((28-ease)/3)*(1-smooth((profile.chest-84)/10))
 for(let i=0;i<n;i++){
  const w=neckSupport(cos(i*2*PI/n))
  if(!w)continue
  const a=3*torso[0][i],b=torso[1][i],e=torso[2][i]
  xyz[a+1]+=.98*w
  xyz[a+2]+=chestLift*w
  xyz[3*b+2]+=1.24*w
  xyz[3*e+2]+=(1.03+.36*smooth((124-m.chest)/8))*w
  pins[b]+=(.9-pins[b])*w*.98
  pins[e]+=(.84-pins[e])*w*.98
 }
 // Additional upper-back support beneath the folded lining. Transition
 // smoothly to the free cloth toward the sides and lower back.
 if(extra)for(let r=3;r<=12;r++)for(let j=-3;j<=3;j++){
  const id=torso[r][n/2+j]
  const weight=extra*smooth((r-2)/4)*smooth((13-r)/4)*smooth((4-Math.abs(j))/3)
  pins[id]+=(.55-pins[id])*weight
 }
 const shade=[.46,.55,.72,1,.98,.92,.81,.96,1,.91,.8,.67,.51,.48]
 const bell=x=>Math.exp(-x*x)
 const frontSlope=2.95,backSlope=.29
 const chestGap=yoke(xyz,tri,1,frontSlope),backGap=yoke(xyz,tri,-1,backSlope)
 // Two sewn layers bend less than the single shell of the sleeves.
 const fabric=fabricResponse(d)
 const softness=min(1.11,max(.85,1+(fabric.softness-1)*.62))
 // Inward offset in cm per cross-section sample. The two vertices
 // turning around the lower fold share a displacement to preserve the gap.
 const inward=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0]
 // Long hoods on oversized coats reach the widest part of the torso.
 // Ease off the taper there so the lining can pass over the chest.
 const clearance=smooth((m.hood-40)/10)*smooth((m.chest-profile.chest-38)/26)
 const settle=1-clearance
 const room=1-smooth((m.chest-profile.chest-38)/26)
 // Let a long hood bunch over the yoke before it meets a flared, cropped hem.
 const bunch=smooth((m.hood*.628-.46*m.length)/13)*smooth((m.hem-m.chest-28)/45)
 const short=smooth((33-m.hood)/11)
 // Extra room between the neckline and chest lets the centre of the
 // folded lining sit directly on the yoke. Preserve clearance at the sides.
 const contactRoom=room*smooth((ease-13)/10)*(1-smooth((profile.chest-109)/18))
 const supportRoom=room*(1-.42*smooth((4-ease)/21))*(1-.55*short)*(1-.4*smooth((profile.chest-119)/25))
 const scale=smooth((m.hood-24)/10)*(1-smooth((m.hood-41)/9))*reach
 const span=max(chestZ,profile.section(-19)[1]+1)
 // On a broad form or a short hood the lining has less space to turn
 // under. Progressively retain the open section to clear the collarbone.
 const slack=(1-short)*(1-smooth((profile.chest-114)/25))
 for(let i=0;i<n;i++){
  const a=i*2*PI/n-PI,s=sin(a),c=cos(a)
  const id=torso[0][(n-i)%n],[x,baseY,baseZ]=xyzAt(id)
  // Shape the free hood against the original neckline dimensions.
  const move=neckSupport(-c)
  const h=baseY-.98*move,z=baseZ-chestLift*move
  const shoulder=smooth((.93-Math.abs(c))/.64)
  const front=max(0,-c),back=smooth((c-.48)/.52),apron=smooth((c-.27)/.53)
  // Leave room for the inner turn at the throat while allowing the
  // rear edge to drop. Compressing this turn makes the layers chatter.
  const support=smooth((.36-c)/.78)
  // The folded binding narrows at the throat. The face edge turns
  // diagonally toward the centre, with the lining following underneath.
  const frontTurn=front**2
  const slump=smooth((.76-Math.abs(c))/.56)
  const rise=max(4.3,5.65+(-.4+1.2*support)*shoulder+.08*(m.hood-38)-1.65*front**6+.23*sin(3*a))
  const gather=settle*softness*smooth((c+.5)/1.09)
  const fall=1+settle*(.054*s-.53*s*s)
  const height=m.hood*.628*back*fall*(1-.36*bunch)
  const width=5.4+.045*(m.hood-38)+short*.82+front*1.15+(span-neckZ+2.8)*apron
  // The centre back rolls down over the yoke. Keep more radial room
  // at the flanks where the return surrounds the shoulder blades.
  const roll=back*back
  const drape=2.32*roll
  const fold=sin(6*a+.5)*.22
  // Offsets walk from the neckline over the outside, around the fold
  // and back along its lining.
  const path=[
   [0,0],[.34,rise*.58],[.74,rise*.88],[1.42,rise],[2.36,rise-.28],
   [width*.57,rise*.78+fold-.12*height],[width*.79,rise*.59+fold-.24*height],
   [width*.94,rise*.33-.43*height+fold],[width-.38*drape,rise*.07-.74*height],
   [width-.35-drape,-.55-height],[width-1.65-drape,-.74-height],
   [width-2.58-.61*drape,-.4-height*.56],[min(width-3.1,width*.68),.84-.19*height],[min(width-3.45,1.46+1.23*front),.82]
  ]
  hood.push(path.map(([r,y],k)=>{
   if(k===0)return id
   const offset=(1.1+(.60+1.3*support)*shoulder)*smooth((k-3)/5)*smooth((14-k)/2)
   // Carry the outer layer and lining together toward the upper back.
   // The rear drapes under its own weight while the throat stays open.
   const over=smooth((k-1)/3)*smooth((14-k)/3)
   const sink=over*gather*(.65+(1.23*back+1.18*shoulder)*smooth((8-k)/3))
   const lie=settle*back*min(.97,softness)*inward[k]
   // Follow height on both faces so the crease continues around the
   // turn. Flatten it where the long panel lies against the back.
   const contact=smooth((-y-8)/11)
   const crease=settle*back*softness*smooth((k-3)/3)*smooth((13-k)/4)*(1-.77*contact)
   const trace=9*a-.126*y-.36
   const ridge=1.01*cos(trace)+.38*cos(14*a+.071*y-.82)
   const tuck=.126*apron*smooth((k-3)/3)+.19*back*smooth((k-6)/3)
   // A shallow ridge follows the diagonal join. Keep the same continuous
   // mesh on either side so the two plies cannot split apart on a pull.
   const seam=smooth((k-1)/7)*smooth((14-k)/5)
   const shift=frontTurn*(s+.18-.32*seam)
   const tuckFront=frontTurn*Math.exp(-2.8*Math.abs(shift))
   const ply=smooth(k/2.6)*smooth((14-k)/2.2)
   const opening=slack*smooth((11-k)/3)
   const binding=front**6*opening*smooth((k-2)/2)
   const creaseLine=binding*bell(11.2*shift)
   const rollOver=binding*bell(7*(shift+.15))
   // The casing is fuller above a drawcord exit. Let one side stand
   // higher, then carry this slack diagonally onto each shoulder. Fade
   // both ridges out before the return turns under the collarbone.
   const channel=opening*frontTurn*smooth(k/3)*smooth((9-k)/3)
   const wing=bell((k-3.5)/2.52)*(1.35*bell((s+.38)/.36)+1.81*bell((s-.52)/.41))
   const gatherLine=bell((k-5.8+.93*s)/1.0)
   const indent=bell((Math.abs(s)-.259)/.14)*bell((k-7)/1.15)
   const depth=r+opening*ply*(2.35*tuckFront+1.1*front**5)*smooth((10-k)/6)
               +.37*rollOver-.37*creaseLine+channel*(.54*wing-.31*gatherLine-.18*indent)
   const sx=x+s*depth*(1-settle*tuck*smooth((13-k)/2))
   // Reserve room for both plies on the return at the throat.
   const lining=4*max(0,fabric.skin)*front*smooth((k-9)/3)
   const liningTurn=smooth((14-k)/3)*(1-smooth(front/.55)+smooth((front-.88)/.09))
   const relief=slack*max(liningTurn,smooth((11-k)/3))
   // Ease the return above the collarbone to prevent alternating contact
   // with the shoulder and the face edge, especially on smaller forms.
   const lift=.42*min(1,profile.chest/90)*slack*slack*smooth((front-.46)/.21)*smooth((.88-front)/.13)*smooth((k-9)/2)*smooth((13-k)/2)
   const lower=relief*((y+offset+.45*smooth((k-1)/2))*(.47*tuckFront+.21*slump)
                     +.1*tuckFront*r+.66*ply*smooth((.20-Math.abs(c))/.21))
   const sy=h+y+offset+lining+.45*smooth((k-1)/2)-.2*sin(k*.45)*back-sink+.86*short*front*smooth((k-3)/4)*smooth((14-k)/2)
          -lower+lift+.28*rollOver-.27*creaseLine+channel*(wing-.23*gatherLine)
   const sz=z-c*depth+lie+crease*ridge
   const frontDrop=room*smooth((front-.84)/.12)*front**2*slack*smooth((k-2)/5)*smooth((13-k)/3)*.84
   const fallAtFront=frontDrop?frontDrop*(1-.26*smooth((123-m.chest)/8))*min(1.0,max(0,chestGap(sx,sy,sz)-.17))*(1+.07*contactRoom*bell((k-9.1)/1.74)):0
   const rearDrop=supportRoom*smooth((c-.61)/.34)*smooth((6-sy)/10)
   const creaseBack=bell((k-6.7+2.1*s)/1.07)*bell((s-.3)/.42)
                   +.87*bell((k-7.1-3.1*s)/1.2)*bell((s+.46)/.35)
   const thickness=.39-.53*contactRoom*smooth((c-.91)/.08)*bell((k-10)/1.6)+.69*smooth((k-10)/2)+.48*smooth((19-m.chest+profile.chest)/13)+.41*smooth((10-k)/3)+.59*creaseBack
   const fallAtBack=rearDrop?rearDrop*(.66+.29*smooth((c-.876)/.106))*settle*(1-.51*smooth((m.hood-39)/12))*max(0,backGap(sx,sy,sz)-thickness):0
   const light=shade[k]*(1-.48*creaseLine-.22*channel*indent+.08*creaseBack)

   // Ease the folded back around the flanks of the yoke. The centre
   // back already lies against the spine. Only the free return follows
   // the slope below each shoulder, with room for both fabric layers.
   const shoulderRoll=.63*smooth((profile.chest-100)/7)*front*smooth((k-9)/2)*smooth((13-k)/2)
   const x0=sx,y0=sy+shoulderRoll-frontSlope*fallAtFront-backSlope*fallAtBack,z0=sz-fallAtFront+fallAtBack
   const shoulderWeight=(smooth((c-.579)/.17)+.12*bell((c-.606)/.028))*smooth((1.03-c)/.135)*scale
   const shoulderSpace=.56+.32*smooth((m.shoulder-64)/14)+.28*bell((k-11.5)/1.13)+.69*smooth((128-m.chest)/24)
   const napeFall=shoulderWeight&&k>8&&k<13?shoulderWeight*smooth((k-8)/2)*smooth((13-k)/2)*min(1.77+.6*bell((c-.605)/.061),max(0,backGap(x0,y0,z0)-shoulderSpace)):0
   // Spread the facing at the throat and lower it against the actual
   // chest. Keep the inner lip clear of the collarbone on broad forms.
   const wingDrop=smooth((front-.6)/.23)*smooth((1-front)/.10)*scale*slack
   const fullness=wingDrop*smooth((k-4)/5)*smooth((13-k)/3)
   const tail=extra*smooth((c-.82)/.12)*bell((k-9.92)/1.82)
   const xx=x0+Math.sign(s)*fullness*1.14
   const yy=y0+fullness*.21
   const zz=z0+fullness*.19
   const jawDrop=wingDrop&&k>6&&k<12?wingDrop*(1-.39*smooth(k-10))*smooth((k-6)/2)*smooth((12-k)/2)*max(0,chestGap(xx,yy,zz)-.27):0
   return point(xx,yy-backSlope*napeFall-frontSlope*jawDrop,zz+napeFall-jawDrop,
     k===1||k>=12?.91:k<4?.54:.27-.26*tail,2,light)
  }))
 }
 // Seat the folded facing on the actual yoke, allowing its outside and
 // inside plies to travel together. The hem arches gently at the spine,
 // with its bearing points either side where the shoulder blades lie.
 const steepSlope=2.4
 const shoulderLoad=scale*smooth((profile.chest-94)/15)
 const steep=shoulderLoad?yoke(xyz,tri,-1,steepSlope):null
 const narrow=1-smooth((profile.chest-90)/10)
 const spread=5+1.05*narrow**4*smooth((28-ease)/3)
 const hemSpace=.36+.23*smooth((23-ease)/7)
 const throat=.13-.64*smooth((profile.chest-100)/12)
 const settleFold=(row,k,move,slope,side=-1)=>{
  const id=row[k]*3
  xyz[id+1]-=move*slope
  xyz[id+2]-=side*move
 }
 const distance=(fn,row,k)=>fn(...xyzAt(row[k]))
 for(let i=0;i<n;i++){
  // Use the arc distance in 7.5-degree intervals around the opening.
  const row=hood[i],arc=Math.abs(i-n/2)*48/n,face=24-arc
  if(arc<=6){
   const weight=smooth((6-arc)/2)*scale
   for(let k=7;k<=12;k++){
    const w=scale*narrow*bell((arc-4)/1.43)*smooth((k-7)/2)*smooth((13-k)/2)
    xyz[row[k]*3]+=Math.sign(xyz[row[k]*3])*1.34*w
   }
   const turn=weight*(1.92*bell(arc/1.76)-.72*bell((arc-2)/1.2))
   for(const k of [8,9,10,11])xyz[row[k]*3+1]+=turn*(k===8?.53:k===11?.21:1)+(k===9?.32*weight:0)
   const tail=scale*smooth((spread-arc)/1.05)*min(2,max(0,distance(backGap,row,10)-hemSpace))
   const back=weight*smooth((arc-2)/2)*(1-smooth((profile.chest-92)/7))*min(1.45,max(0,distance(backGap,row,11)-.58))
   settleFold(row,10,tail,backSlope)
   settleFold(row,11,back,backSlope)
   settleFold(row,9,tail,backSlope)
   settleFold(row,8,.62*tail+.24*back,backSlope)
   settleFold(row,7,.45*back,backSlope)
  }
  // At the shoulder the supporting panel is nearly horizontal. Cast
  // down toward it instead of continuing inwards toward the spine.
  if(steep&&arc>=6&&arc<=9){
   const weight=shoulderLoad*bell((arc-7.4)/1.08)
   for(let k=8;k<=12;k++){
    const move=weight*min(.78,max(0,distance(steep,row,k)-.28))*(k===8?.38:k===12?.35:1)
    settleFold(row,k,move,steepSlope)
   }
  }
  // Spread the front roll across the collarbone, leaving room around
  // the throat. Keep both the drawcord exits and shared neck attached.
  if(face<=7){
   const wing=scale*bell((face-3.8)/1.63)
   for(let k=4;k<=12;k++){
    const w=wing*smooth((k-4)/4)*smooth((11.3-k)/2.88)
    xyz[row[k]*3]+=Math.sign(xyz[row[k]*3])*2.21*w
    xyz[row[k]*3+1]-=(.84+.5*smooth((profile.chest-115)/16))*w
    xyz[row[k]*3+1]+=throat*scale*bell(face/2.2)*smooth((k-5)/2)*smooth((11-k)/2)
   }
   const weight=scale*smooth((face-1)/2)*smooth((7-face)/2)*smooth((profile.chest-114)/22)
   for(let k=7;k<=11;k++){
    const move=weight*min(.65,max(0,distance(chestGap,row,k)-.31))*(k===7?.35:k===11?.3:1)
    settleFold(row,k,move,frontSlope,1)
   }
  }
 }
 hood.push(hood[0])
 grid(hood,2,()=> 'hood')
 paths.push({ids:hood.slice(0,-1).map(row=>row[3]),type:'edge',closed:true},{ids:hood[n/2],type:'edge',closed:true})
 // Turn the lower edge through the fold and finish the centre facing.
 // All seam paths are indexed into the solved hood and move with it.
 paths.push({ids:hood.slice(0,-1).map(row=>row[10]),type:'edge',closed:true})
 for(const i of [n/2-2,n/2+2])paths.push({ids:hood[i].slice(10),type:'edge',closed:false})
 return hood
}
