// Geometry is in the same centimetres as appearance.synthesize. The origin
// is the middle of the shoulder line (or the top of the waistband), not
// the middle of the canvas. A gallery batch can share a larger frame.
const {abs,min,max}=Math
const clamp=t=>max(0,min(1,t))
const mix=(a,b,t)=>a+(b-a)*clamp(t)
const side=(m,y)=>mix(m.shoulder/2,mix(m.chest/4,m.hem/4,(y/m.length-.4)/.56),y/(m.length*.33))
const sleeveEnd=(m,tee)=>tee?m.sleeve*.72+m.cuff*.82+4:m.sleeve+8.5
const sleeveSpan=(m,tee,t)=>tee?max(10,m.sleeve*.89):mix(18.5,m.cuff*1.8,t)
const hipY=m=>mix(m.band,m.rise,.52)
function trouser(m,y){
 const hip=hipY(m),k=(y-m.rise)/m.inseam
 const thigh=m.thigh*.5-.66*max(0,m.thigh*.5-m.hip*.25)
 const r=clamp((y-hip)/(m.rise-hip)),t=clamp(k/.48)
 const span=y<hip?mix(m.waist*.25,m.hip*.25,(y-m.band)/(hip-m.band)):
  y<m.rise?mix(m.hip*.25,thigh,r*(2-r)):
  k<.48?mix(thigh,m.knee*.5,t*t*(3-2*t)):mix(m.knee*.5,m.opening*.5,(k-.48)/.52)
 return {inner:4*clamp(k),span}
}

// One handle per visible measurement. Opposite sides separate the width
// of a cuff from the sleeve length, and the hem width from its rib height.
export function flatHandles(d,frame,back=false){
 const m=d.dims,tee=d.kind==='tee',hood=d.kind==='hoodie',points=[]
 const put=(field,x,y,dx,dy)=>points.push({field,x:.5+x/frame.width,y:(frame.up+y)/frame.height,dx,dy})
 if(d.kind==='pants'){
  const leg=(field,y,t,dx,dy)=>{
   const {inner,span}=trouser(m,y)
   put(field,Math.sign(t)*(inner+span*abs(t)),y,dx,dy)
  }
  const hem=m.rise+m.inseam
  put('waist',-.238*m.waist,m.band/2,-1,0)
  put('band',.12*m.waist,m.band,0,1)
  put('hip',.235*m.hip,hipY(m),1,0)
  put('rise',0,m.rise-1.4,0,1)
  leg('thigh',m.rise+.055*m.inseam,.93,1,0)
  leg('knee',m.rise+.48*m.inseam,.93,1,0)
  leg('opening',hem-2,.88,1,0)
  leg('inseam',hem-1.4,-.48,0,1)
  return points
 }
 const l=m.length,end=sleeveEnd(m,tee)
 const sleeve=(t,u)=>side(m,end*t)+u*sleeveSpan(m,tee,t)
 if(hood)put('hood',0,-.32*m.hood,0,-1)
 else put('neck',-.47*m.neck,m.neck*(back?.09:.17),-1,0)
 put('shoulder',.9*side(m,l*.12),l*.12,1,0)
 put('chest',-.89*side(m,l*.39),l*.39,-1,0)
 if(tee){
  put('sleeve',-sleeve(.64,.79),end*.64,-.8,.6)
  put('cuff',sleeve(.865,.25),end*.865,-.6,.8)
  put('band',.18*m.neck,.94*(m.neck*(back?.10:.42)+m.band),0,1)
 }else{
  put('sleeve',-sleeve(.975,.58),end*.975,0,1)
  put('cuff',sleeve(.944,.82),end*.944,1,0)
  put('band',-.145*m.hem,l-m.band,0,-1)
 }
 if(hood&&d.pocket&&!back)put('pocket',.45*m.pocket,l-m.band-.78-.16*m.pocket,1,0)
 put('hem',.225*m.hem,.96*l,1,0)
 put('length',0,l-1,0,1)
 return points
}

// A direct drag on the cloth uses the same measurement as the nearby
// handle. Local zones take precedence over proximity for the collar, pouch,
// waistband and crotch. The pointer can use either side of a symmetric part.
export function flatTarget(d,frame,back,x,y){
 if(!(x>=0&&x<=1&&y>=0&&y<=1))return null
 const m=d.dims,dx=(x-.5)*frame.width,h=y*frame.height-frame.up,a=abs(dx)
 const points=flatHandles(d,frame,back)
 function target(field){
  const p=points.find(v=>v.field===field)
  if(!p)return null
  return dx*(p.x-.5)<0?{...p,x:1-p.x,dx:p.dx?-p.dx:0}:p
 }
 let nearest=null,distance=2.2
 for(const p of points){
  const dist=Math.hypot((p.x-x)*frame.width,(p.y-y)*frame.height)
  if(dist<distance){nearest=p;distance=dist}
 }
 if(nearest)return nearest
 if(d.kind==='pants'){
  const k=(h-m.rise)/m.inseam,{inner,span}=trouser(m,h)
  if(h<0||k>1||a<inner||a>inner+span)return null
  if(h<=m.band+1)return target(a>m.waist*.16?'waist':'band')
  if(a<m.hip*.065&&h>hipY(m)*.65&&k<.06)return target('rise')
  if(h<hipY(m)*.65)return target('waist')
  if(h<m.rise*.86)return target('hip')
  if(k>0&&(a-inner<.3*span||k>.94&&a-inner<.66*span))return target('inseam')
  return target(k<.28?'thigh':k<.75?'knee':'opening')
 }
 const tee=d.kind==='tee',hood=d.kind==='hoodie',l=m.length
 const edge=side(m,h),end=sleeveEnd(m,tee),t=h/end
 if(hood&&h<=(back?.14:.08)*l&&h>=-.35*m.hood){
  const hoodSpan=(back?.75:.68)*Math.sqrt(1-clamp(-h/(.36*m.hood))**2)
  if(a<edge*hoodSpan)return target('hood')
 }
 if(h<0||h>max(l,end))return null
 if(!hood&&a<=m.neck*.5+(tee?m.band:2.45)+1&&h<m.neck*(back?.1:.42)+(tee?m.band:2.45)+1){
  return target(tee&&a<m.neck*.35?'band':'neck')
 }
 if(h<l*.095&&a>edge*((hood?.71:.4)+7*h/l))return null
 const u=(a-edge)/sleeveSpan(m,tee,t)
 if(u>0){
  if(t>1||u>1.01)return null
  if(tee){
   if(t<.16+.46*u||t>1.05-.34*u)return null
   return target(t>.89-.28*u?'cuff':'sleeve')
  }
  // The sleeve head widens rapidly just below the shoulder, then tapers
  // into an inset cuff. Ignore the space between the cuff and the body.
  const outline=t<.3?2.6*(t-.07):t<.75?.55+1.04*(t-.3):1.03-max(0,t-.86)
  if(u>outline||t>.89&&u<(t-.89)*2.1)return null
  return target(t>.85?'cuff':'sleeve')
 }
 if(h>l)return null
 if(h<.18*l&&a>edge*.44)return target('shoulder')
 if(hood&&d.pocket&&!back){
  const v=1+(h-l+m.band+.78)/(.57*m.pocket),f=clamp(v/.69)
  if(v>=0&&v<=1&&a<=m.pocket*.5*(.58+.42*f*(.42+.58*f)))return target('pocket')
 }
 if(h>.53*l&&a<edge*.32)return target('length')
 if(!tee&&h>=l-m.band-1&&a<edge*.84)return target('band')
 if(h>.7*l)return target('hem')
 return target('chest')
}
