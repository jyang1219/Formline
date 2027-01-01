import {seatHood} from './hoodContact.js'
import {yoke} from './hood.js'
// A presentation pass for checking the pattern on a stationary dress form.
// Work in centimetres on the sewn mesh. The pattern, pinned particles and
// solver state stay untouched, including all of the original cloth ease.
const {PI,sin,cos,sqrt,min,max,abs}=Math
const mix=(a,b,t)=>a+t*(b-a)
const clamp=x=>min(1,max(0,x))
const ease=x=>(x=clamp(x),x*x*(3-2*x))
// A smooth contact limit keeps small measurement changes visible even when
// there is barely any room between the pattern and the mannequin.
const support=(body,pattern)=>{
 const a=pattern-body
 return body+.5*(a+sqrt(a*a+.64))
}

// For rounded sections, isolate the centreline and first harmonic of each
// sewn ring. This removes authored flutes and pleats without shrinking a
// curved cross-section, even when the two arms are tilted or bent.
const bases=new Map()
function basis(n){
 if(!bases.has(n))bases.set(n,Array.from({length:n},(_,i)=>[cos(2*PI*i/n),sin(2*PI*i/n)]))
 return bases.get(n)
}
function pressRing(p,row,strength){
 const n=row.length,t=basis(n)
 for(let k=0;k<3;k++){
  let center=0,u=0,v=0
  for(let j=0;j<n;j++){
   const a=p[row[j]*3+k]
   center+=a;u+=t[j][0]*a;v+=t[j][1]*a
  }
  for(let j=0;j<n;j++){
   const i=row[j]*3+k
   p[i]=mix(p[i],(center+2*(u*t[j][0]+v*t[j][1]))/n,strength)
  }
 }
}

// Smooth a run of warp threads. Weight by distance between rows, since
// cuffs and bands sample the surface more densely than the body panel.
function pressLength(p,rows,first,passes){
 for(let pass=0;pass<passes;pass++)for(let j=0;j<rows[0].length;j++){
  let a=rows[first][j]*3,x=p[a],y=p[a+1],z=p[a+2]
  for(let r=first+1;r<rows.length-1;r++){
   const b=rows[r][j]*3,c=rows[r+1][j]*3
   if(b<0||c<0)continue
   const t=clamp((y-p[b+1])/max(.001,y-p[c+1]))
   const oldX=p[b],oldZ=p[b+2]
   p[b]=mix(oldX,mix(x,p[c],t),.62)
   p[b+2]=mix(oldZ,mix(z,p[c+2],t),.62)
   x=oldX;y=p[b+1];z=oldZ
  }
 }
}

function top(p,spec,form,d){
 const m=d.dims,tee=d.kind==='tee',rows=spec.torso,n=rows[0].length
 const chest=form.section(-19),hip=form.section(-61)
 const last=rows.length-1
 // The measured drop, neck, hood and armhole stay sewn to the initial
 // yoke. Below the chest, bridge the hollow at the waist and let the
 // selected chest and sweep independently change the front and side fit.
 for(let r=10;r<=last;r++){
  const row=rows[r]
  const t=clamp((r-10)/16)
  const girth=mix(m.chest,m.hem,ease((t-.1)/.85))
  const band=tee?0:ease((r-23)/4)
  if(r>11)pressRing(p,row,.98*ease((r-11)/3))
  for(let j=0;j<n;j++){
   const a=3*row[j],h=-p[a+1]
   const [x,z,center]=form.section(-h)
   const [c,s]=basis(n)[j]
   const body=ease((h-20)/41)
   const bridge=ease((h-20)/9)*ease((63-h)/10)
   const cx=mix(x,mix(chest[0],hip[0],body),bridge*.62)
   const cz=mix(z,mix(chest[1],hip[1],body),bridge*.62)
   const width=support(x+.66,mix(cx+.55,girth*.184,.52)-band*.77)
   const depth=support(z+.66,mix(cz+.55,girth*.132,.5)-band*.67)
   const arm=form.arm((h-5)/57)
   // With very large chest ease, the sleeve's inner fold reaches farther
   // into the side panel than the bare arm radius. Reserve room at the
   // elbow without tightening the measured hem or the sewn underarm.
   const fold=d.kind==='hoodie'?.84*ease((girth-form.chest-42)/28)*ease((h-27)/9)*ease((56-h)/10):0
   const limit=arm[0]-arm[3]-1.26-fold
   const targetX=s*min(width,limit)
   const targetZ=center+c*depth
   // At the armpit ease the turn from the shared rim to the lower shell.
   const blend=ease((r-9)/5)
   p[a]=mix(p[a],targetX,blend)
   p[a+2]=mix(p[a+2],targetZ,blend)
  }
 }
 pressLength(p,rows,10,3)
 for(const sleeve of spec.sleeves){
  for(let r=1;r<sleeve.length;r++){
   const row=sleeve[r],t=ease((r-1)/(tee?5:6))
   pressRing(p,row,.99*t)
   for(const id of row){
    const a=id*3,side=spec.regions[id]
    const [x,,z,rad]=form.arm((-p[a+1]-5)/57,side)
    const dx=p[a]-x,dz=p[a+2]-z
    const len=sqrt(dx*dx+dz*dz)
    const rim=rad+.78
    const clearance=support(rim,.6*len+.4*rim)
    const scale=mix(1,clearance/max(.1,len),t*.9)
    p[a]=x+dx*scale
    p[a+2]=z+dz*scale
   }
  }
  pressLength(p,sleeve,1,4)
 }
}

function trousers(p,spec,form){
 // Preserve the shaped saddle and shared crotch bridge. Transition to two
 // separate pressed leg shapes above the thighs and follow each shin.
 for(let r=0;r<spec.seat.length;r++){
  const row=spec.seat[r],t=ease((spec.seat.length-1-r)/5)
  pressRing(p,row,.97*t)
  for(const id of row){
   const a=id*3,[rx,rz,z]=form.section(p[a+1])
   const u=p[a]/(rx+.68),v=(p[a+2]-z)/(rz+.68)
   const scale=1-.28*t*max(0,1-1/max(.1,sqrt(u*u+v*v)))
   p[a]*=scale
   p[a+2]=z+(p[a+2]-z)*scale
  }
 }
 pressLength(p,spec.seat,0,2)
 for(const leg of spec.legs){
  for(let r=1;r<leg.length;r++){
   const row=leg[r],t=ease(r/5)
   pressRing(p,row,.99*t)
   for(const id of row){
    const a=id*3,[x,z,rx,rz]=form.leg(-p[a+1])
    const side=p[a]<0?-1:1
    const u=(abs(p[a])-x)/(rx+.68),v=(p[a+2]-z)/(rz+.68)
    const scale=1-.4*t*max(0,1-1/max(.1,sqrt(u*u+v*v)))
    p[a]=side*max(.32,x+(abs(p[a])-x)*scale)
    p[a+2]=z+(p[a+2]-z)*scale
   }
  }
  pressLength(p,leg,0,4)
 }
}

// Relax the yoke and sleeve cap as one sewn surface. The shared vertices
// cross from the shoulder into a sleeve, so row smoothing alone would
// leave an abrupt step in the silhouette at the armhole.
function pressYoke(p,spec,profile){
 const scratch=new Float32Array(p.length),counts=new Uint8Array(p.length/3)
 const edges=[]
 for(const [a,b,type] of spec.links){
  if(type!=='stretch'||spec.regions[a]===2||spec.regions[b]===2)continue
  if(p[3*a+1]<-38&&p[3*b+1]<-38)continue
  edges.push(a*3,b*3);counts[a]++;counts[b]++
 }
 const weight=new Float32Array(counts.length)
 for(let i=0;i<counts.length;i++){
  const a=3*i,y=p[a+1]
  if(counts[i]<4||spec.pins[i]>.6)continue
  const collar=ease((abs(p[a])-9)/7)
  const chest=ease((-y-2)/8)
  const below=spec.kind==='hoodie'&&p[a+2]<0?ease((-y-22)/9):chest
  weight[i]=.74*max(collar,below)*ease((y+34)/9)
 }
 for(let k=0;k<12;k++){
  if(k===2||k===5||k===7)clearForm(p,spec.regions,profile)
  if(k===8)for(let i=0;i<weight.length;i++){
   const a=i*3
   weight[i]*=.66*ease((abs(p[a])-13)/9)*ease((p[a+1]+17)/9)
  }
  scratch.fill(0)
  for(let e=0;e<edges.length;e+=2){
   const a=edges[e],b=edges[e+1]
   for(let i=0;i<3;i++){
    scratch[a+i]+=p[b+i];scratch[b+i]+=p[a+i]
   }
  }
  for(let i=0;i<counts.length;i++)if(weight[i]){
   for(let a=i*3;a<i*3+3;a++)p[a]=mix(p[a],scratch[a]/counts[i],weight[i])
  }
 }
}

// Broad deltoids concentrate most of the cap turn in one row. Distribute
// that turn across the next two rings before the final clearance check.
function roundCap(p,spec){
 for(const sleeve of spec.sleeves){
  for(let j=1;j<10;j++){
   const ids=[0,1,2,3].map(i=>3*sleeve[i][j])
   const [a,b,c,d]=ids,side=Math.sign(p[a])
   const bend=ease((side*(2*p[b]-p[a]-p[c])-.4)/3.7)*ease((5-abs(j-5))/3)
   p[a]+=side*.67*bend
   p[a+1]+=.32*bend
   p[b]-=side*.49*bend
   p[b+1]-=.32*bend
   p[c]+=side*.73*bend
   p[d]+=side*.44*bend
  }
 }
}

function clearForm(p,regions,form,capFactor=1){
 const probe=new Float32Array(3)
 for(let a=0;a<p.length;a+=3){
  if(regions[a/3]===2)continue
  const region=regions[a/3],x=p[a],y=p[a+1],z=p[a+2]
  const shoulder=ease((y+12)/7)
  const cap=ease((abs(x)-15)/6)*shoulder*capFactor
  const gap=.43+.26*shoulder+.75*cap
  const supportY=y-.6*shoulder-.74*cap
  p[a+1]=supportY
  const hit=form.project(p,a,region,gap)
  p[a+1]=y
  if(!hit||!shoulder||y>1.5)continue
  // At the shoulder cap, horizontal projection alone sends an embedded
  // particle sideways. Keep the shortest exit above or outside the arm.
  let best=(p[a]-x)**2+(p[a+2]-z)**2
  const step=.125
  for(let dy=step;dy*dy<best&&dy<=5;dy+=step){
   probe[0]=x;probe[1]=supportY+dy;probe[2]=z
   form.project(probe,0,region,gap)
   const ds=(probe[0]-x)**2+dy*dy+(probe[2]-z)**2
   if(ds>=best)continue
   best=ds
   p[a]=probe[0];p[a+1]=y+dy;p[a+2]=probe[2]
  }
 }
}

export function fittedPositions(spec,profile,d,positions=spec.rest,out){
 const reuse=out instanceof Float32Array&&out.length===positions.length&&
  out.buffer!==spec.rest.buffer&&out.buffer!==positions.buffer
 const p=reuse?out:new Float32Array(positions.length)
 p.set(positions)
 if(d.kind==='pants')trousers(p,spec,profile)
 else {top(p,spec,profile,d);pressYoke(p,spec,profile);roundCap(p,spec)}
 clearForm(p,spec.regions,profile,.68)
 if(!spec.hood.length)return p
 // Carry both plies of each hood section together with the shared neck
 // point. Settle the forward roll down onto the *pressed* yoke, measured
 // along a sloping ray, preserving room for its inner facing to turn back.
 const tri=spec.tri.subarray(0,spec.fields.indexOf('hood')*3)
 const slope=2.5
 const gap=yoke(p,tri,1,slope)
 for(const row of spec.hood.slice(0,-1)){
  const i=3*row[0]
  const b=3*row[10]
  const lining=gap(p[b]+p[i]-positions[i],p[b+1]+p[i+1]-positions[i+1],p[b+2]+p[i+2]-positions[i+2])
  const settle=ease((positions[i+2]-3)/4)*ease((lining-.25)/.45)
  const drape=.74+.16*ease((lining-.65)/.4)
  for(let j=1;j<row.length;j++){
   const a=3*row[j]
   for(let k=0;k<3;k++)p[a+k]+=p[i+k]-positions[i+k]
   if(settle&&j>4){
    const reserve=gap(p[a],p[a+1],p[a+2])
    // A short facing rolls up at the exit. A broad shoulder leaves
    // more room to settle the outer return along the supporting panel.
    const casing=j===8?1-.25*ease((108-profile.chest)/8)*ease((14-abs(p[a]))/7):1
    const wing=ease((positions[i+2]-2.35)/4.6)*ease((profile.chest-120)/16)*ease((abs(p[a])-4)/3)*ease((13-j)/3)*ease((j-5)/3)
    const limit=casing*settle*ease((j-4)/4)*ease((14-j)/4)*min(1.33,drape*max(0,reserve-.21))
    const delta=mix(limit,min(1.35,max(0,reserve-.1)),wing)
    p[a+1]-=slope*delta
    p[a+2]-=delta
   }
   profile.project(p,a,2,.58)
  }
 }
 seatHood(p,spec,profile,d.dims)
 return p
}
