import {isFT400} from './terry.js'
import {layout} from '../geometry.js'
import {fabricResponse} from './calibration.js'
import {cutTrousers} from './trouser-cut.js'

const {sin,cos,PI,max,min,sqrt,exp,abs,floor}=Math
const sides=[-1,1],faces=[1,-1]
const lerp=(a,b,t)=>a+(b-a)*t
const mix=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t))
const sat=t=>min(1,max(0,t))
const smooth=t=>sat(t)**2*(3-2*sat(t))
const bell=x=>exp(-x*x)
const roll=x=>bell(x)-.68*bell((x+1.15)*1.15)
const sample=(points,t)=>{
 const p=sat(t)*(points.length-1),i=min(points.length-2,floor(p))
 return mix(points[i],points[i+1],p-i)
}

// Rectangular material coordinates are just indices. The XY data actually
// used for rest metrics comes from the stitch contours of the export draft.
// XYZ supplies a supported arrangement for settling, in centimetres.
export function cutPanels(d){
 const {pieces}=layout(d),panels=[],seams=[],layers=[],anchors=[]
 function panel(name,X,Y,vertex){
  const id=panels.length,cols=X+1,rows=Y+1,n=cols*rows
  const xy=new Float32Array(n*2),xyz=new Float32Array(n*3)
  const pins=new Float32Array(n),tones=new Float32Array(n)
  const idx=(r,j)=>r*cols+j
  for(let r=0;r<=Y;r++)for(let j=0;j<=X;j++){
   const [a,b,x,y,z,f=0,t=1]=vertex(j/X,r/Y,j,r),k=idx(r,j)
   xy.set([a,b],2*k);xyz.set([x,y,z],3*k);pins[k]=f;tones[k]=t
  }
  function point(r,j){
   const s=min(Y-1,max(0,floor(r))),k=min(X-1,max(0,floor(j)))
   const at=i=>xyz.subarray(3*i,3*i+3)
   const row=i=>mix(at(idx(i,k)),at(idx(i,k+1)),sat(j-k))
   return mix(row(s),row(s+1),sat(r-s))
  }
  const p={id,X,Y,name,cols,rows,xy,xyz,pins,tones,idx,point,trim:[]}
  panels.push(p)
  return p
 }
 function join(a,r,j,b,s,k){seams.push([a.id,a.idx(r,j),b.id,b.idx(s,k)])}
 const kit={panel,join,layers,anchors}
 if(d.kind==='pants')cutTrousers(d,pieces,kit)
 else cutTop(d,pieces,kit)
 return {panels,seams,layers,anchors}
}

function horizontal(points,y){
 let i=1
 while(i+1<points.length&&points[i][1]<y)i++
 const [a,b]=points[i-1],[x,v]=points[i]
 return [lerp(a,x,sat((y-b)/(v-b))),y]
}
const C=28,N=11,A=20,B=52 // half body, half neck, armhole and body intervals
function cutTop(d,pieces,kit){
 const {panel,join,layers}=kit,m=d.dims,tee=d.kind==='tee',heavy=d.kind==='hoodie'
 const {depth,softness,spacing,skew}=fabricResponse(d)
 const neck=pieces.front.coords[2][0],width=m.chest/4
 const under=pieces.front.coords[4][1],length=pieces.front.coords[5][1]
 const shoulder=m.shoulder/2,reach=length-under
 const gap=tee?.16:.32,terry=isFT400(d)
 const body=faces.map(f=>{
  const shape=f>0?pieces.front:pieces.back,e=shape.edges
  const p=panel(shape.id,2*C,B,(u,v,j,r)=>{
   const s=j<C?-1:1,k=abs(j-C),q=k/C
   const t=min(1,r/A),h=max(0,(r-A)/(B-A)),a=k<=N?k/N:(k-N)/(C-N)
   const top=sample(e[k<=N?1:2].pts,a)
   const side=r<A?horizontal(e[3].pts,lerp(shape.coords[3][1],under,t))
    :horizontal(e[4].pts,lerp(under,length,h))
   const l=lerp(top[0]/shoulder,q,smooth(t))
   const fanOut=1.56*bell((k-N)/4)*sin(PI*t)*bell(t/.55)
   const fx=s*(l*side[0]+fanOut),fy=r<A?lerp(top[1],under,t):side[1]
   const delta=s*(1+skew*s)*.36
   const taper=tee?0:smooth((h-.76)/.31)
   const high=sin(PI*t)
   const w=lerp(shoulder,width*.94,t)-high*1.62
   const span=lerp(w,m.hem/4*(tee?.98:.865),h)
   const ease=h*(1-h)*4
   const x=s*l*(span+ease*(tee?-.42:heavy?1.5:1.25)+(heavy?1.17*bell((h-.83+.028*s)/.144):.52*bell((h-.87)/.093)*(tee?.2:1)))
    +s*fanOut+.3*sin(7*v)*sin(PI*v)+delta*ease*.5
   const edge=lerp(top[1],under-1.5*q*q,t)+h*(reach+1.5*q*q)
   const y=-edge+.6*high*q-.84*bell((C-k)/3.1)*bell(r/3.3)-(1-q*q)*(.8*h+.2*sin(PI*t))
    +h*(.36*sin(.34*x+1)+.17*sin(.59*x+delta))+(tee?0:.78*taper)
   // Gravity flutes radiate from the armhole. Compression at a shorter
   // rib knit hem feeds both longer folds and smaller return creases.
   const dr=1-l,wave=sin(PI*v),dx=dr*width
   const z0=(tee?1.48:2.45)*sqrt(max(0,1-l**4))*(.68+.32*wave)
   const guide=high*.8+ease*1.6
   const pull=dx+guide+.64*sin(6*v+s)+s*(.35+.36*v)
   const fan=(fy-under+(.49+.14*s)*dx+.027*dx*dx+delta)/spacing
   const flute=roll((pull-6.6-1.4*h)/2.13)-.64*roll((pull-11+.6*s)/1.72)
    +.39*roll((pull-16.5-2.2*wave-s)/2.5)
   const upper=bell((fy-under+4)/9)*(.47*roll(fan/2.86)-.29*roll((fan-5+.12*dx)/2.3))
   const gather=roll((length-fy-4.1-.22*dx-1.65*sin(.19*x+delta))/2.15)
    +.48*roll((length-fy-10-.39*dx+1.5*s)/1.72)
   const folds=depth*(flute*(.28+.53*v+.24*ease)+upper+
    (tee?.17:1.06)*gather*softness)*smooth(l/.53)
   const line=x-.085*fy+.8*sin(v*5+1.23)
   const cascade=.63*bell((fy-42)/21)*roll((line+10.7)/3.2)
    -.46*roll((x-7.52-.12*(fy-32)-1.39*cos(v*7))/2.95)*bell((fy-39)/19)
   const diagonal=(tee?.45:.84)*roll((fy-26+.44*dx-2.01*s)/2.07)*bell((dx-5.54)/4.66)
    -(tee?.32:.48)*roll((fy-30-.34*dx-1.38*s)/2.52)*bell((dx-4.36)/3.93)
   const center=.24*sin(.3*x+3*v)+.16*sin(.46*x-3*v)
    +depth*((tee?1.23:.8)*cascade+diagonal*softness)
   // Heavy terry bridges the chest and pools where the hem rib draws
   // in the shell. Let the armpit tension fan fade into those long folds.
   const hem=length-fy,run=dx+.095*hem+.74*s+.35*sin(.19*fy)
   const underarm=bell((fy-under-1.1*s)/10)*bell((dx-6.8)/8.5)
   const weight=heavy?depth*(
    underarm*(1.03*roll((fan-.78*s)/3.1)-.56*roll((fan-5.6+.19*dx)/2.9))+
    smooth(l/.48)*smooth(v*2.34)*(
     1.07*roll((run-7.2-.6*s)/2.54)-.78*roll((run-11.8)/2.67)
     +.57*roll((run-15.7+s+1.3*wave)/3.7))+
    softness*(.94*roll((hem-5.5-.04*dx*dx+1.4*s)/2.75)*bell((dx-5)/7)+
     .76*roll((hem-3.9-.22*dx-1.6*sin(.18*x+delta))/2.9)*smooth(l/.65))
   )+.44*center+.2*cascade:folds+center
   const drape=heavy?depth*(
    // Short compressive return folds meet the side hem and pocket corners.
    .68*roll((hem-2.35-.56*dx+.027*dx*dx-.9*s)/1.76)*bell((dx-8)/6.9)
    -.56*roll((hem-10.1+.28*dx+.95*s)/2.3)*bell((dx-6)/6)
    +.32*roll((fy-38+1.7*s-.43*dx)/2.68)*bell((dx-7)/8.8)
    +.54*roll((x-.17*fy+16.7+sin(v*6))/4.21)*bell((fy-37)/14)
    -.3*roll((x+.16*fy-6.5)/3.16)*bell((fy-45)/17)):0
   // Resolve the drag between the armhole, the end of the pocket
   // opening and the contracted hem. Soften it on a very tapered cut.
   const allowance=Math.min(1,m.hem/m.chest)
   const lift=terry?depth*allowance*(
    .45*roll((hem-6.2-.54*dx+.014*dx*dx+.67*s)/2.25)*bell((dx-8.1)/7)
    +.49*roll((fy-under-4.6-.45*dx-.84*s)/2.6)*bell((dx-8.1)/8.2)
    +.54*roll((dx-8.6+.138*hem+1.5*s+.69*sin(hem*.21))/2.35)*bell((hem-16)/12)
    +.31*roll((fy-under-13.7+.29*x-.012*x*x)/3.24)*bell((x+11.2)/10)
    -.37*roll((fan-.78*s)/3.1)*underarm
    +.22*roll((fan-5.6+.19*dx)/2.9)*underarm):0
   const base=lerp(z0+weight+drape+lift,tee?1:1.08,taper**3)*smooth((1-l)*13)
   const z=f*(.8*high*l**5+max(.34*smooth((1-l)*24),base)*(.4+.6*smooth(t*2.7))+f*1.05*bell(k/10)*bell(r/9))
   const ao=1-.28*bell((C-k)/.88)-.13*bell((B-r)/1.05)-.15*bell((r-A)/5)*l**4
   const collar=.86*bell((k-N)/4.6)*bell(r/5)
   const cap=.74*bell((k-C)/3.7)*bell((r-5)/6)
   const gusset=max(.87*bell((r-A-5)/6)*bell((k-C)/4),.65*bell((r-A)/5.8)*smooth(l/.79),
    min(1,1.33*bell((r-A)/9)*bell((C-k)/9)))
   const pocket=d.pocket&&heavy&&f>0?smooth((h-.32)/.26)*(1-smooth((abs(x)-m.pocket*.42)/6)):0
   const hold=r===0?.94:max(r<A?.085:.025,collar,cap,gusset,.29*smooth((h-.67)/.23),.47*pocket)
   return [fx,fy,x,y,z,hold,ao*(f<0?.69:1)]
  })
  for(const j of [0,2*C]){
   p.trim.push([0,j,A,j,'seam'],[0,j?j-.44:.44,A,j?j-.44:.44,'stitch'])
   if(isFT400(d))p.trim.push([0,j?j-.84:.84,A,j?j-.84:.84,'stitch'])
   p.trim.push([0,j,0,j?C+N:C-N,'seam'])
  }
  if(tee)p.trim.push([B-1.48,0,B-1.48,2*C,'stitch'],[B-1.18,0,B-1.18,2*C,'stitch'],[B,0,B,2*C,'edge'])
  return p
 })
 const [front,back]=body
 layers.push([front.id,back.id,gap])
 for(let j=0;j<=2*C;j++)if(abs(j-C)>=N)join(front,0,j,back,0,j)
 for(const j of [0,2*C])for(let r=A;r<=B;r++)join(front,r,j,back,r,j)
 if(!tee){
  const bands=body.map((b,i)=>{
   const w=pieces.hem.coords[1][0]/2,band=m.band
   const p=panel(b.name+' hem',2*C,7,(u,v,j)=>{
    const [x,y,z]=b.point(B,j)
    return [w*u,band*v,x*(1-.024*sin(PI*v)-.01*v),y-band*v,
     z*(1-.38*v)+faces[i]*sin(PI*v)*.15,.22,.87-.21*bell(v*6)]
   })
   for(let j=0;j<=2*C;j++)join(b,B,j,p,0,j)
   p.rib=Math.round(w*2.5)
   if(isFT400(d))p.trim.push([1.04,0,1.04,2*C,'stitch'])
   p.trim.push([0,0,0,2*C,'seam'],[.55,0,.55,2*C,'stitch'],[7,0,7,2*C,'edge'])
   return p
  })
  for(const j of [0,2*C])for(let r=0;r<=7;r++)join(bands[0],r,j,bands[1],r,j)
  layers.push([bands[0].id,bands[1].id,gap])
 }
 for(const s of sides)cutArm(d,pieces,kit,body,s)
 if(pieces.hood){
  cutHood(pieces,kit,body,neck)
  if(pieces.pocket)cutPocket(pieces,kit,front,length,reach)
 }else cutCollar(pieces,kit,body)
}

function cutArm(d,pieces,{panel,join,layers},body,s){
 const tee=d.kind==='tee',heavy=d.kind==='hoodie',m=d.dims,R=tee?15:42,side=s<0?0:2*C
 const {depth,spacing,softness}=fabricResponse(d),cap=pieces.sleeve
 const L=cap.coords[2][1],terry=isFT400(d)
 const reach=tee?.82*L:max(13,L*(heavy?.275:.31)+.64*s),drop=sqrt(max(1,L*L-reach*reach))
 const angle=tee?.9:heavy?.107+.028*s:.162+.052*s,dx=cos(angle),dy=sin(angle)
 const arms=body.map((b,i)=>{
  const f=faces[i]
  const [ox,oy]=b.point(0,side),[ix,iy]=b.point(A,side)
  const tx=max(abs(ix)+m.cuff*dx+(tee?4.35:5.3),abs(ox)+reach)
  const ty=oy-drop-(tee?0:2.4+s*.46)
  const p=panel((s<0?'left ':'right ')+b.name+' sleeve',A,R,(u,v,j,r)=>{
   const [fx,fy]=sample(cap.edges[i===0?4:0].pts,i===0?1-u:u)
   const flat=mix([fx,fy],mix([0,L],cap.coords[i===0?3:2],u),v)
   const [ax,ay,az]=b.point(j,side)
   // A folded sleeve shares the cap with the armhole and the grain line
   // with its other half. The inner and outer edges hang at different angles.
   const h=sin(PI*v),w=sin(PI*u)
   const cx=lerp(abs(ox),tx,v)+h*(tee?1.19:heavy?6.24:5.14)+1.42*(1-exp(-18*v))*(1-v)
   const cy=lerp(oy,ty,v)+h*(tee?.91:2.1)+.36*(1-exp(-16*v))*(1-v)
   const bx=lerp(abs(ix),tx-dx*m.cuff,v)+h*(tee?.47:heavy?1.03:1.72)
   const by=lerp(iy,ty-m.cuff*dy,v)-h*(tee?.43:.97)
   const slack=tee?.2:1,elbow=s<0?.59:.47
   const dist=(1-v)*L
   const tuck=roll((dist-4.5-2.6*u-.8*s)/2.2)
   const bend=(v-elbow+.13*(u-.47)*s)*L/spacing
   const ease=(1-2*u)*h*slack
   // The cuff gathers the excess width from the whole forearm. Keep
   // sharp compression folds on the shell, away from its silhouette.
   const gather=bell((dist-6.2-.71*s)/6.64)*smooth(dist/5.56)
   const fullness=heavy?ease*(1.22+.22*roll(bend/4))+
    (1-2*u)*(1.5*gather+.16*tuck*smooth(dist/4))+h*1.14*(1-v)
    +h*(.35*roll((bend-2)/4)-.33*roll((dist-19-s*5)/4.55))
    :ease*(.9+.48*roll(bend/3))+(1-2*u)*slack*(.75*tuck+.71*bell((dist-4)/4))
   const x=s*(lerp(cx,bx,u)+(abs(ax)-lerp(abs(ox),abs(ix),u))*(1-v)**3+fullness)
   const y=lerp(cy,by,u)+(ay-lerp(oy,iy,u))*(1-v)**3
    -.35*w*sin(v*PI*.5)+.16*h*s
   const crown=roll((u-.32-.12*v-.09*h)/.18)*.8-.7*roll((u-.7+.06*v)/.165)
   const folds=depth*(crown*(.78-.2*h)+slack*(1.17*roll(bend/2.44)
    -.63*roll((bend+5.8-4*u)/2.02)+1.16*tuck+.7*roll((dist-13+3*u+3*s)/2.54)))
   const compression=(.59*roll((dist-17+7*u-1.54*s)/2.52)-.54*roll((bend-5.9+4*u)/2.31))*slack
   const inner=dist-6.5-6.3*u-1.74*s
   const elbowRoll=bend+(u-.56)*(12-4*s)+1.96*cos(4*u+.42*s)
   const contour=heavy?depth*(.73*crown+1.06*roll(elbowRoll/3.25)-
    .6*roll((elbowRoll+6-3.2*u)/2.8)+.8*roll(inner/3.1)+
    .82*roll((dist-4.3+2.6*u-.73*s)/2.66)+
    .66*roll((dist-9.4-4.1*u-1.28*s)/2.69)*bell((u-.43)/.42)+
    .7*roll((dist-17+8.3*u+1.23*s)/3.23)) :folds+compression
   // Long ridges follow the cap, then fan around the narrower rib.
   const turn=terry?depth*(
    .68*roll((u-.24-.16*v+.07*sin(v*7+s))/.137)*bell((v-.48)/.27)
    -.49*roll((u-.71+.08*v-.042*s)/.138)*bell((v-.46)/.29)
    +.61*roll((dist-9.3+7.8*u+.7*s)/1.76)*bell((u-.53)/.34)
    -.52*roll((dist-13.1+2.5*u+.96*s)/2.24)*bell((u-.41)/.4)
    +.49*roll((bend+4.9*u+.65*s-3.1)/2.8)*bell((u-.34)/.37)):0
   const z=lerp(az,f*(sqrt(w)*(1.48+.94*h+(heavy?.57*h+.47*gather:0))+w*(contour+turn)*softness),smooth(v*3.9))
   return [...flat,x,y,z,max(.73,.985*bell((j-A)/5.85),min(1,1.28*bell(r/8)*bell((j-A)/8))),1-.28*bell(r/1.13)-.18*bell((R-r)/1.21)-.19*u**6]
  })
  for(let j=0;j<=A;j++)join(b,j,side,p,0,j)
  if(tee)p.trim.push([R-1.88,0,R-1.88,A,'stitch'],[R-1.48,0,R-1.48,A,'stitch'],[R,0,R,A,'edge'])
  return p
 })
 const stitchPair=pair=>{
  layers.push([pair[0].id,pair[1].id,tee?.18:.33])
  for(let r=0;r<=pair[0].Y;r++)for(const j of [0,A])join(pair[0],r,j,pair[1],r,j)
 }
 stitchPair(arms)
 if(tee)return
 stitchPair(arms.map((b,i)=>{
  const p=panel(b.name+' cuff',A,7,(u,v,j)=>{
   const [x,y,z]=b.point(R,j)
   const nip=.24*(1-cos(PI*v))*(u-.5)
   return [u*m.cuff,v*m.band,x+s*(dy*v*m.band+nip),y-dx*v*m.band,
    z*(1-.61*v)+.17*faces[i]*sin(PI*v),.31,.87-.21*bell(v*6)]
  })
  p.rib=Math.round(2.55*m.cuff)
  if(isFT400(d))p.trim.push([1.11,0,1.11,A,'stitch'])
  for(let j=0;j<=A;j++)join(b,R,j,p,0,j)
  p.trim.push([0,0,0,A,'seam'],[.62,0,.62,A,'stitch'],[7,0,7,A,'edge'])
  return p
 }))
}

function cutCollar(pieces,{panel,join,layers},body){
 const band=pieces.neckband.coords[2][1]/2
 const widths=body.map(b=>pieces[b.name].edges[0].length)
 const pair=body.map((b,i)=>{
  const w=widths[i]/(widths[0]+widths[1])*pieces.neckband.coords[1][0]
  const p=panel(b.name+' collar',2*N,5,(u,v,j)=>{
   const [x,y,z]=b.point(0,C-N+j),t=2*u-1
   const amount=band*v
   return [w*u,amount,x-amount*t,y+amount*(i?.56*(1-t*t):sqrt(max(0,1-t*t))),
     z+faces[i]*sin(PI*v)*.21,.94,i?.66:.95-.24*bell(6*v)]
  })
  for(let j=0;j<=2*N;j++)join(p,0,j,b,0,C-N+j)
  p.rib=Math.round(w*2.62)
  p.trim.push([0,0,0,2*N,'seam'],[5,0,5,2*N,'edge'])
  b.trim.push([.36,C-N,.36,C+N,'stitch'],[.65,C-N,.65,C+N,'stitch'])
  return p
 })
 for(const j of [0,2*N])for(let r=0;r<=5;r++)join(pair[0],r,j,pair[1],r,j)
 layers.push([pair[0].id,pair[1].id,.19])
}

// Four hood cuts, joined at the centre back, the face turn and the neck.
// A vertical cross section runs from the crown seam through the hollow
// lining, around the loose side fold and over the turned-back opening.
function cutHood({hood},{panel,join},body,neck){
 const R=27,J=2*N,H=hood.coords[0][1],scale=H/38
 const outline=hood.outline
 const arc=(i,t)=>sample([...outline.slice(i*32,(i+1)*32),outline[(i+1)*32%128]],t)
 const pair=sides.map(s=>[0,1].map(lining=>{
  const p=panel('hood '+s+' '+lining,J,R,(u,v,j,r)=>{
   const back=j<=N,b=body[back?1:0],col=C+s*(back?j:J-j)
   const base=b.point(0,col)
   const a=arc(0,v),c=arc(2,1-v)
   const bottom=arc(3,1-u),top=arc(1,u)
   const flat=mix(bottom,top,v).map((x,k)=>x+(1-u)*(a[k]-lerp(hood.coords[0][k],hood.coords[1][k],v))
    +u*(c[k]-lerp(hood.coords[3][k],hood.coords[2][k],v)))
   const sweep=sin(PI*v),rise=smooth(v/.49)
   // Collapse the opening across the crown and roll the double edge
   // around the shoulder, without changing the 2D cutting outline.
   const wing=bell((v-.57-.08*s)/.29)
   const angle=u*(PI-(.43+.18*v+.06*s+.93*v**6-.14*wing)*(1-exp(-4*v)))
   const facet=roll((v-.22-.48*(1-u)+.028*s)/.104)*smooth(u/.65)
   const brim=roll((1-u-.071)/.067)
   const flute=roll((v-.43+.31*(u-.91)+.054*s)/.135)*rise
   const crown=roll((v-.8-.41*(u-.8)-.027*s)/.124)*rise
   const w=neck+(3.5*sweep+2.45*v-3.5*v**4)*scale+.55*facet+.58*sin(10*v+s)*sweep
    +(.45*flute+.56*crown)*smooth(u/.75)
   const side=sin(angle)*w
   const x=lerp(base[0],s*side,rise)+.98*v**2-.58*sweep+1.14*rise*sin(4.3*v-.87)
     -.72*smooth(v/.24)*smooth((u-.79)/.21)*bell((v-.38)/.4)
   const y=lerp(base[1],H*.32-(3.8+s*1.1)*u*u,v)+sweep*(.22*facet+1.02*sin(PI*u))-.48*s*sin(PI*u)*v
     +v**3*(1.19*bell((u-.45)/.19)+.58*bell((u-.76)/.16)-1.14*bell(u/.22))
     -.9*wing*sweep*smooth((u-.65)/.35)
   const depth=scale*(6.7+3.1*sweep)
   const z=lerp(base[2],-depth*cos(angle)+1.7*u+sin(PI*u)*(.17*facet+.53*sin(v*9+u*11))
    +1.24*brim+1.48*facet*smooth((u-.59)/.4)+.45*sin(v*12+u*3)*u,1-exp(-9*v))
     +smooth((u-.52)/.31)*(.89*flute-.61*crown)
     +.63*rise*bell((u-.13)/.11)*sin(v*7-.2)
   const tone=lerp(.27,1.04,smooth((u-.32)/.45))*(1-.22*bell((J-j)/.84)-.19*bell(j/.73)-.17*bell((J-j-1.6)/.73))
   return [...flat,x,y,z,.93,tone]
  })
  for(let j=0;j<=J;j++)join(p,0,j,body[j<=N?1:0],0,C+s*(j<=N?j:J-j))
  if(!lining)p.trim.push([0,J,R,J,'edge'],[R,0,R,J,'edge'],[0,J-.48,R,J-.48,'stitch'],[0,J-.76,R,J-.76,'stitch'],[R-1,0,R-1,J-1,'stitch'])
  else p.trim.push([0,0,R,0,'seam'],[0,.48,R,.48,'stitch'])
  return p
 }))
 for(const [a,b] of pair){
  // The lining follows the local surface normal across the side fold.
  for(let r=1;r<R;r++)for(let j=0;j<J;j++){
   const delta=(x,y)=>x.map((v,i)=>v-y[i])
   const [x,y,z]=delta(a.point(r,j+1),a.point(r,j-1))
   const [u,v,w]=delta(a.point(r+1,j),a.point(r-1,j))
   const n=[y*w-z*v,z*u-x*w,x*v-y*u]
   const sign=a.point(R,N)[0]<0?-1:1
   const factor=sign*.094*min(1,r/3,(R-r)/2,(J-j)/2)/max(.001,Math.hypot(...n))
   for(let k=0;k<3;k++){
    const h=a.idx(r,j)*3+k
    a.xyz[h]-=factor*n[k]
    b.xyz[h]+=factor*n[k]
   }
  }
  for(let r=0;r<=R;r++)join(a,r,J,b,r,J)
  for(let j=0;j<=J;j++)join(a,R,j,b,R,j)
 }
 for(let i=0;i<2;i++)for(let r=0;r<=R;r++)join(pair[0][i],r,0,pair[1][i],r,0)
}

function cutPocket({pocket},{panel,anchors},front,length,reach){
 const [w,h]=pocket.coords[3],X=32,Y=22,opening=15
 const curve=pocket.outline.slice(1,34),targets=[]
 const p=panel('pocket',X,Y,(u,v,j,r)=>{
  const [a,b]=r<opening?sample(curve,r/opening):mix(pocket.coords[2],pocket.coords[3],(r-opening)/(Y-opening))
  const x=(2*u-1)*(a-w/2)
  const y=length-h-.78+b,row=B-(length-y)*(B-A)/reach
  const rw=min(B,max(A,row)),k=floor(rw)
  const at=i=>front.xy[2*front.idx(i,2*C)]
  const half=lerp(at(k),at(min(k+1,B)),rw-k)
  const col=C+C*x/max(half,w*.54)
  const [px,py,pz]=front.point(row,col)
  const side=min(j,X-j),turn=bell((side-.56)/.87)*sin(PI*min(1,r/opening))
  const fixed=!r||r===Y||(!side&&r>=opening)
  targets.push([front.id,row,col,fixed?.26:.31,fixed?'lock':'limit'])
  // The two short returns at the pocket mouth are turned under.
   // Pull a shallow ridge away from the bartacks at each end.
   const tension=sin(PI*v)*bell((side-2.8)/3)*roll((v-.65+side*.056)/.15)
   const lift=sin(PI*v)*(.41+.71*sin(u*PI))+.74*turn+.29*tension
   return [x,b,px,py,pz+.29+lift,.54,
   1.015-.28*bell(side/.68)-.15*bell((Y-r)/1.12)-.15*bell(r/.76)+.074*bell((side-1.12)/.65)]
 })
 targets.forEach((a,i)=>anchors.push([p.id,i,...a]))
 p.trim.push([0,0,0,X,'edge'],[.59,0,.59,X,'stitch'],[Y,0,Y,X,'seam'],[Y-.53,0,Y-.53,X,'stitch'])
 for(const j of [0,X]){
  const dir=j?-1:1
  p.trim.push([0,j,opening,j,'edge'],[opening,j,Y,j,'seam'],[0,j+.52*dir,Y,j+.52*dir,'stitch'],
   [0,j+1.25*dir,opening,j+1.25*dir,'stitch'])
 }
}
