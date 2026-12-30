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
  const rise=max(4.3,5.65+.8*shoulder+.08*(m.hood-38)-1.65*front**6+.23*sin(3*a))
  const height=m.hood*.628*back
  const width=5.4+(.045*(m.hood-38))+front*1.15+(span-neckZ+6.6)*apron
  const fold=sin(6*a+.5)*.22
  // Increasing radii on the outer layer and decreasing radii on the
  // return preserve the ordering through the front turn and the back fold.
  const path=[
   [0,0],[.34,rise*.58],[.74,rise*.88],[1.42,rise],[2.36,rise-.28],
   [width*.57,rise*.78+fold],[width*.79,rise*.59+fold],
   [width*.94,rise*.33-.17*height+fold],[width,rise*.07-.68*height],
   [width-.35,-.55-height],[width-1.65,-.74-height],
   [width-2.58,-.4-height*.55],[min(width-3.1,width*.68),.84-.055*height],[min(width-3.45,1.46+1.23*front),.82]
  ]
  hood.push(path.map(([r,y],k)=>{
   if(k===0)return id
   const offset=(1.1+1.9*shoulder)*smooth((k-3)/5)*smooth((14-k)/2)
   return point(x+s*r,h+y+offset+.45*smooth((k-1)/2)-.2*sin(k*.45)*back,z-c*r,k===1||k>=12?.91:k<4?.54:.27,2,shade[k])
  }))
 }
 hood.push(hood[0])
 grid(hood,2,()=> 'hood')
 paths.push({ids:hood.slice(0,-1).map(row=>row[3]),type:'edge',closed:true},{ids:hood[n/2],type:'seam',closed:true})
 return hood
}
