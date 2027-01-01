// Soft, closed-mouth smile on the resting fit model. Coordinates use the
// portrait sections (28.3 units/cm, Y down). Offset the surface before
// calculating normals and keep the original UVs attached to each vertex.
import {smooth} from './portraitShape.js'

const bell=(x,y)=>Math.exp(-x*x-y*y)
export function relaxFace(x,y,z){
 const a=Math.abs(x)
 if(z<=1410||y<=215||y>=680||a>=190)return [x,y,z]
 const pupil=bell((a-96)/22,(y-363)/13)
 const mask=(1-pupil)*smooth((z-1410)/90)*smooth((190-a)/38)*smooth((y-215)/54)*smooth((680-y)/64)
 // Match the slightly uneven pull of the cheek muscles, leaving the
 // philtrum and the centre of the lower lip almost still.
 const corner=bell((a-78)/46,(y-566)/40)*smooth(a/60)*(1+.12*x/78)
 const cheek=bell((a-116)/61,(y-449)/78)
 const upperLip=bell(x/64,(y-549)/19)
 const fold=bell((a-74-.42*(y-522))/19,(y-522)/36)
 const nostril=bell((a-45)/23,(y-484)/20)
 // A small lower lid lift accompanies the cheek lift. Raise the medial
 // brow ends to let the gaze relax without moving the pupils.
 const lid=bell((a-98)/47,(y-381)/14)
 const brow=bell((a-58)/57,(y-320)/27)*(1-.12*x/58)
 const lateral=Math.tanh(x/42)
 const out=6.8*corner+2.1*cheek+1.2*nostril+1.3*brow
 const up=13.3*corner+5.8*cheek+1.8*upperLip+1.5*nostril+2.8*lid+6.2*brow
 const depth=5.2*cheek-4.3*corner-1.7*fold+1.1*lid-.85*brow
 return [x+mask*lateral*out,y-mask*up,z+mask*depth]
}
