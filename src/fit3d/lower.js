// Pelvis and two independent leg surfaces. Heights are cm below shoulder.
// A horizontal section is the union of two ellipses; at the saddle the
// common contour divides into left and right without a collision plane.
const {min,max,abs,sqrt,acos,cos,sin,PI,floor}=Math
const smooth=x=>x<0?0:x>1?1:x*x*(3-2*x)
const lerp=(a,b,t)=>a+(b-a)*t
export const hipLevel=54
const origin=hipLevel,res=4,end=154,width=4
export function oval(c,ratio){
 const h=((1-ratio)/(1+ratio))**2
 const rx=c/(PI*(1+ratio)*(1+3*h/(10+sqrt(4-3*h))))
 return [rx,rx*ratio]
}

export function lowerBody(hx,hz,stations){
 const size=max(.67,min(1.63,hx/18))
 const bone=1+(size-1)*.52,knee=9.2*bone,ankle=11.5*bone
 // h, centre X, centre Z, transverse radius, sagittal radius
 const rows=[
  [54,0,-.9,hx,hz],
  [56,hx*.07,-1.01,hx*.945,hz*.995],
  [59,hx*.21,-.86,hx*.815,hz*.968],
  [62,hx*.345,-.63,hx*.671,hz*.91],
  [64,hx*.429,-.31,hx*.562,hz*.828],
  [66,hx*.515,.02,hx*.46,hz*.755],
  [69,hx*.551,.31,hx*.452,hz*.717],
  [75,hx*.546,.57,hx*.43,hz*.677],
  [84,lerp(knee,hx*.515,.55),.92,7.05*(size*.78+.22),8.14*(size*.79+.21)],
  [94,knee+.33,1.53,5.59*bone,6.27*bone],
  [101,knee,1.98,5.27*bone,5.78*bone],
  [105,knee+.04,1.56,5.06*bone,5.67*bone],
  [112,knee+.21,-.03,5.39*bone,6.19*bone],
  [117,knee+.52,-.86,5.35*bone,6.05*bone],
  [124,knee+1.2,-.96,4.41*bone,5.05*bone],
  [131,ankle-.41,-.88,3.37*bone,3.96*bone],
  [136,ankle,-.69,3.13*bone,3.84*bone],
  [139,ankle+.06,-.56,3.55*bone,4.07*bone],
  [142,ankle+.07,-.26,3.38*bone,4.45*bone],
  [144,ankle+.34,.66,3.63*bone,5.52*bone],
  [146,ankle+.71,2.08,4.14*bone,7.33*bone],
  [148,ankle+1.3,5.74,4.48*bone,11.12*bone],
  [149.4,ankle+1.51,7.09,4.69*bone,12.41*bone],
  [151.2,ankle+1.57,7.21,4.66*bone,12.54*bone],
  [152.5,ankle+1.56,7.22,4.41*bone,12.03*bone],
  [153.1,ankle+1.47,7.08,3.78*bone,11.22*bone],
  [154,ankle+1.47,7.08,3.72*bone,11.19*bone]
 ]
 const data=new Float32Array((1+(end-origin)*res)*width)
 stations(data,rows,0,width,origin,end)
 const at=(i,f)=>lerp(data[i],data[i+width],f)
 function leg(h){
  const u=(max(origin,min(h,end-.001))-origin)*res,i=floor(u),f=u-i,j=i*width
  return [at(j,f),at(j+1,f),at(j+2,f),at(j+3,f)]
 }
 function project(p,idx,region,gap){
  const h=-p[idx+1]
  if(h>=end||h<origin)return false
  const u=(h-origin)*res,i=floor(u),f=u-i,j=i*width
  const cx=at(j,f),z=at(j+1,f)
  const x=abs(p[idx]),sgn=p[idx]<0?-1:1
  const rx=at(j+2,f)+gap,rz=at(j+3,f)+gap
  if(x>cx+rx)return false
  const a=(x-cx)/rx,b=(p[idx+2]-z)/rz,det=a*a+b*b
  if(det>=.99999)return false
  // Near the crotch, particles may lie inside both legs. The exit along
  // the centre plane is through the outer combined contour.
  const inv=1/sqrt(max(det,1e-12))
  if(det<1e-10){
   p[idx+2]=z+rz
  }else if(cx+a*rx*inv<0){
   const dz=rz*sqrt(max(0,1-((x-cx)/rx)**2))
   p[idx+2]=z+(b<0?-1:1)*dz
  }else{
   p[idx]=sgn*(cx+a*rx*inv)
   p[idx+2]=z+b*rz*inv
  }
  return true
 }
 function build(skin){
  const levels=[]
  for(let i=0;i<rows.length-1;i++){
   const a=rows[i][0],b=rows[i+1][0],n=Math.ceil((b-a)/(a<71?.75:2.1))
   for(let j=0;j<n;j++)levels.push(lerp(a,b,j/n))
  }
  levels.push(153.1)
  for(const side of [-1,1]){
   skin.loft(levels,32,(h,j)=>{
    const [cx,z,rx,rz]=leg(h)
    const arc=acos(-min(1,cx/rx))
    const a=(j*2-1)*arc,c=cos(a),s=sin(a)
    // Simplified solid last with a soft foot arch.
    const arch=1-.08*max(0,-c)*smooth((h-143)/4)
    const x=max(0,cx+rx*c*arch)
    const shade=(1-.27*(1-smooth(x/7)))*(1-.11*smooth((h-149)/4))
    return [x,-h,z-rz*s,shade]
   },side,false)
  }
 }
 return {leg,project,build}
}
