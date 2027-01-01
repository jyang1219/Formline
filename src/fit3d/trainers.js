import * as T from '../native/three.module.js'

// Horizontal sections of a low-top sneaker, in centimetres. Each section
// has its own heel and toe limits so the upper bends over the instep.
const sections=[
 [140.2,-4.9,3.93,3.48],[140.5,-5.5,4.42,3.94],[141,-5.63,4.73,4.13],
 [141.36,-5.54,4.93,4.17],[142,-5.34,5.41,4.02],[142.59,-5.42,6.08,4.1],
 [143.4,-5.54,7.09,4.23],[144.4,-5.7,8.64,4.37],[145.21,-5.79,10.65,4.55],
 [145.86,-5.8,12.59,4.75],[146.2,-5.8,14.53,4.91],[146.55,-5.84,17.16,5.01],
 [147,-5.86,18.63,5.05],[147.33,-5.87,19.08,5.08],[147.48,-5.9,19.21,5.12],
 [147.62,-5.89,19.17,5.09],[147.77,-5.93,19.35,5.18],[148.5,-6,19.73,5.31],
 [149.5,-6,19.9,5.38],[150.42,-6.04,20.01,5.42],[150.6,-6.15,20.12,5.49],
 [150.81,-6.21,20.2,5.55],[151.17,-6.21,20.2,5.55],[151.32,-6.14,20.11,5.48],
 [151.48,-6.2,20.18,5.54],[153.25,-6.15,20.14,5.5],[153.4,-6.12,20.06,5.44],
 [153.77,-6.05,19.96,5.37],[154,-5.81,19.82,5.22]
]
const upper=new T.Color(0x353536),suede=new T.Color(0x2c2d2e),tread=new T.Color(0x212224)
const lace=new T.Color(0x525257),sole=new T.Color(0x48484a)
const {min,max,PI,sin,cos,sign,abs}=Math
const squircle=(x,p)=>sign(x)*abs(x)**p
export function trainers(shell,profile){
 const shoe=shell()
 const x=profile.leg?profile.leg(140)[0]:(profile.section(-140)[0]+1.8)/2
 const bone=profile.leg?profile.leg(136)[2]/3.13:x/10.3
 const length=min(1.12,max(.91,1+(bone-1)*.48))
 for(const side of [-1,1]){
  const offset=side===1?.161:.144
  function point([h,rear,front,r],a){
   const forward=cos(a),across=sin(a)
   const foot=(1+squircle(forward,.74))/2
   const z=length*(rear+(front-rear)*foot)
   const width=length+(bone-length)*max(0,min(1,(146-h)/5))
   const quarter=.9+.07*forward+.104*max(0,forward)*abs(across)
   const lateral=r*width*squircle(across,.72)*quarter
   const toeSpring=max(0,(foot-.8)*5)**2*max(0,min(1,(h-149)/5))
   return [x+offset*z+lateral,-h+.65*toeSpring,z-offset*lateral]
  }
  shoe.loft(sections,48,(row,j)=>{
   const a=j*2*PI,h=row[0]
   const edge=h===147.62||h===151.32
   const channel=cos(a)>.88&&h>=141.36&&h<146.55
   const color=h>153.25||h<140.5||channel?tread:h>=150.6?sole:h<141.36||h>147.62?suede:upper
   const shade=edge?.55:1
   return [...point(row,a),[color.r*shade,color.g*shade,color.b*shade]]
  },side)
  // The crossings conform to the instep and tuck into the eyestays.
  const path=[-.46,-.4,-.31,-.21,-.1,0,.1,.21,.31,.4,.46]
  for(const row of sections.slice(4,11)){
   shoe.loft(path,6,(a,j)=>{
    const [x,y,z]=point(row,a)
    const depth=.085-.27*(a/.46)**6
    return [x,y+depth+.135*sin(j*PI*2),z+depth+.145*cos(j*PI*2),[lace.r,lace.g,lace.b]]
   },side)
  }
 }
 return shoe.mesh('Low-top trainers',0xffffff,.84)
}
