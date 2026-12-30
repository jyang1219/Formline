// The double-layer hood sweeps a non-crossing section around the collar.
// The underside returns above the yoke, outside the upper back. Both ends
// of the sweep share the same indices; the inner edge is the actual neck.
export function buildHood({m,profile,xyzAt,paths,torso,point,grid,neckX,neckZ,chestZ}){
 const {min,max,PI,sin,cos}=Math,n=torso[0].length,hood=[]
 const sat=x=>min(1,max(0,x))
 const smooth=x=>(x=sat(x),x*x*(3-2*x))
 const shade=[.52,.67,.92,1,.97,.94,.9,.94,1,.94,.86,.74,.64,.56]
 const span=max(chestZ,profile.section(-19)[1]+1)
 for(let i=0;i<n;i++){
  const a=i*2*PI/n-PI,s=sin(a),c=cos(a)
  const id=torso[0][(n-i)%n],[x,h,z]=xyzAt(id)
  const shoulder=smooth((.93-Math.abs(c))/.64)
  const front=max(0,-c),back=smooth((c-.48)/.52),apron=smooth((c-.27)/.53)
  // Leave room for the inner turn at the throat while allowing the
  // rear edge to drop. Compressing this turn makes the layers chatter.
  const support=smooth((.36-c)/.78)
  const rise=max(4.3,5.65+(-.4+1.2*support)*shoulder+.08*(m.hood-38)-1.65*front**6+.23*sin(3*a))
  const height=m.hood*.628*back
  const width=5.4+.045*(m.hood-38)+front*1.15+(span-neckZ+2.8)*apron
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
   return point(x+s*r,h+y+offset+.45*smooth((k-1)/2)-.2*sin(k*.45)*back,z-c*r,k===1||k>=12?.91:k<4?.54:.27,2,shade[k])
  }))
 }
 hood.push(hood[0])
 grid(hood,2,()=> 'hood')
 paths.push({ids:hood.slice(0,-1).map(row=>row[3]),type:'edge',closed:true},{ids:hood[n/2],type:'seam',closed:true})
 return hood
}
