import {fabricResponse} from './calibration.js'
// The double-layer hood sweeps a non-crossing section around the collar.
// The underside returns above the yoke, outside the upper back. Both ends
// of the sweep share the same indices; the inner edge is the actual neck.
export function buildHood({d,m,profile,xyzAt,paths,torso,point,grid,neckX,neckZ,chestZ}){
 const {min,max,PI,sin,cos}=Math,n=torso[0].length,hood=[]
 const sat=x=>min(1,max(0,x))
 const smooth=x=>(x=sat(x),x*x*(3-2*x))
 const shade=[.52,.67,.92,1,.97,.94,.9,.94,1,.94,.86,.74,.64,.56]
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
 // Let a long hood bunch over the yoke before it meets a flared, cropped hem.
 const bunch=smooth((m.hood*.628-.46*m.length)/13)*smooth((m.hem-m.chest-28)/45)
 const short=smooth((33-m.hood)/11)
 const span=max(chestZ,profile.section(-19)[1]+1)
 // On a broad form or a short hood the lining has less space to turn
 // under. Progressively retain the open section to clear the collarbone.
 const slack=(1-short)*(1-smooth((profile.chest-114)/25))
 for(let i=0;i<n;i++){
  const a=i*2*PI/n-PI,s=sin(a),c=cos(a)
  const id=torso[0][(n-i)%n],[x,h,z]=xyzAt(id)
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
   const shift=frontTurn*(s+.11-.24*seam)
   const tuckFront=frontTurn*Math.exp(-2.8*Math.abs(shift))
   const ply=smooth(k/2.6)*smooth((14-k)/2.2)
   const opening=slack*smooth((11-k)/3)
   const binding=front**6*opening*smooth((k-2)/2)
   const creaseLine=binding*Math.exp(-89*shift*shift)
   const rollOver=binding*Math.exp(-38*(shift+.17)**2)
   const depth=r+opening*ply*(2.35*tuckFront+1.1*front**5)*smooth((10-k)/6)
               +.24*rollOver-.27*creaseLine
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
          -lower+lift+.13*rollOver-.16*creaseLine
   const sz=z-c*depth+lie+crease*ridge
   return point(sx,sy,sz,k===1||k>=12?.91:k<4?.54:.27,2,shade[k]*(1-.34*creaseLine))
  }))
 }
 hood.push(hood[0])
 grid(hood,2,()=> 'hood')
 paths.push({ids:hood.slice(0,-1).map(row=>row[3]),type:'edge',closed:true},{ids:hood[n/2],type:'seam',closed:true})
 return hood
}
