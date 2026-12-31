// The photo atlas contains AI-generated, wrinkle-free material and trim samples.
// Work in garment centimetres, with a shared scale across the alternatives.
// The body, sleeves, rib, waistband and legs have separate measurement maps.
import {fabricWeave,threadFace} from '../fabricLibrary.js'
import {garmentHex} from '../fit3d/dye.js'
import {designAccent} from '../fit3d/designColors.js'
const {min,max,abs,floor,round,sin,cos}=Math
const clamp=x=>min(1,max(0,x)),blend=(a,b,u)=>a+(b-a)*clamp(u)
const rgb=hex=>hex.slice(1).match(/../g).map(h=>parseInt(h,16))
const tops={
 hoodie:{center:318,top:93,rib:524,bottom:577,side:178,outer:284,hand:602,level:110},
 tee:{center:938,top:26,rib:566,bottom:586,side:177,outer:301,hand:310,level:130},
 sweater:{center:316,top:630,rib:1173,bottom:1230,side:180,outer:292,hand:1244,level:102}
}
export function frameFor(list){
 let x=0,up=0,down=0
 for(const d of list){
  const m=d.dims,pants=d.kind==='pants',tee=d.kind==='tee'
  if(pants){
   x=max(x,m.hip*.32,m.opening*.62+5)
   down=max(down,m.rise+m.inseam)
  }else{
   const width=max(m.chest,m.hem)*.25
   x=max(x,width+(tee?m.sleeve*.96:m.cuff*1.95),m.shoulder/2+15)
   up=max(up,m.hood?m.hood*.35:0)
   down=max(down,m.length,m.sleeve+(tee?m.cuff:9))
  }
 }
 return {width:x*2+5,up:up+2,height:up+down+4}
}

function fabricTexture(mat,seed){
 const [scale,nap,knit,twill,fibre,heather]=threadFace(mat)
 const {plain=0,ridge=0,grid=0}=fabricWeave(mat)
 const table=new Float32Array(128*128)
 let state=(seed||1)*919
 const noise=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/2147483648-1)
 for(let y=0,i=0;y<128;y++){
  const slub=noise()
  for(let x=0;x<128;x++){
   const u=x*Math.PI/64,v=y*Math.PI/64
   table[i++]=knit*cos(32*v+sin(26*u))*.35+twill*cos((u+v)*35)*.35+
    plain*cos(u*40)*cos(v*40)*.6+ridge*cos(u*19)*.64+grid*(cos(u*9)+cos(v*9))*.6+
    fibre*noise()*.71+heather*(slub*.6+noise()*.4)
  }
 }
 return {table,freq:64/scale,nap}
}

// Estimate the foreground fraction from the white studio surround. Samples are
// evaluated in atlas space before interpolation to keep edges free of white.
export function decodeSheet(data){
 const lum=new Uint8Array(1254*1254),alpha=new Uint8Array(lum.length)
 for(let i=0;i<lum.length;i++){
  const v=(data[i*4]+data[i*4+1]*2+data[i*4+2])/4
  alpha[i]=round(clamp((244-v)/83)*255)
  lum[i]=min(166,v)
 }
 return {lum,alpha}
}
function tap(channel,i,u,v){
 const a=channel[i],b=channel[i+1254]
 return (a+(channel[i+1]-a)*u)*(1-v)+(b+(channel[i+1255]-b)*u)*v
}
export function synthesize(sheet,d,back,frame,width){
 const m=d.dims,pants=d.kind==='pants',tee=d.kind==='tee',hood=d.kind==='hoodie'
 const {panel='plain',closure='pullover',cord=true,index=0,seed=1}=d.design||{}
 const p=tops[d.kind],color=rgb(garmentHex(d)),accent=rgb(designAccent(d))
 const {table,freq,nap}=fabricTexture(d.mat,seed+index)
 const {lum,alpha}=sheet
 const scale=width/frame.width,height=round(frame.height*scale)
 const data=new Uint8ClampedArray(width*height*4)
 const length=m.length||m.rise+m.inseam
 const zipEnd=back||closure==='pullover'?0:closure==='halfZip'?.40*length:length
 const zipStart=hood?6.7*m.hood/38:m.neck*.46
 const rib=tee?2:m.band
 const sleeveEnd=tee?m.sleeve*.72+m.cuff*.82+4:m.sleeve+8.5
 const base=pants?135:p.level
 const contrast=1.07+min(.25,d.weight/2000)
 for(let j=0,i=0;j<height;j++){
  const y=(j+.5)/scale-frame.up
  let side,bodyY,armY,outer,leg,inner
  if(pants){
   const k=(y-m.rise)/m.inseam
   bodyY=y<m.band?623+y/m.band*27:y<m.rise?650+(y-m.band)/(m.rise-m.band)*176:826+420*k
   inner=blend(0,4,k)
   leg=y<m.rise?blend(m.waist*.25,.25*m.hip,y/(m.rise*.72)):k<.48?
    blend(m.hip*.25,m.knee/2,k/.48):blend(m.knee/2,m.opening/2,(k-.48)/.52)
   outer=leg+inner
  }else{
   side=blend(m.chest*.25,m.hem*.25,(y-.4*length)/(.56*length))
   side=blend(m.shoulder*.5,side,y/(length*.33))
   bodyY=y<0?p.top+86*y/max(1,(m.hood||0)*.35):y<length-rib?
    p.top+(p.rib-p.top)*y/(length-rib):p.rib+(p.bottom-p.rib)*(y-length+rib)/rib
   armY=p.top+(p.hand-p.top)*y/sleeveEnd
   outer=tee?max(10,m.sleeve*.89):blend(18.5,m.cuff*1.80,y/sleeveEnd)
  }
  for(let k=0;k<width;k++,i+=4){
   const x=(k+.5-width*.5)/scale,ax=abs(x),sign=x<0?-1:1
   let sx,sy,accentWeight=0,trim=false,shade=1
   if(pants){
    if(bodyY<619||bodyY>1252)continue
    const sourceOuter=bodyY<826?blend(131,154,(bodyY-623)/160):blend(154,170,(bodyY-826)/420)
    const gap=blend(0,26,(bodyY-826)/420)
    const pos=ax<inner?ax*gap/max(.01,inner):gap+(ax-inner)/leg*(sourceOuter-gap)
    sx=938+sign*pos;sy=bodyY
    if(sx<694||sx>1190)continue
    if(panel==='stripe')accentWeight=clamp(2*(ax-outer+3.9)+.5)
    if(panel==='contrast')accentWeight=clamp((m.band-y)*3+.5)
   }else{
    const over=ax-side
    // The tee sleeve ends above the hem. Stop blending its shorter
    // texture map into the torso below the armhole.
    const armMix=clamp((over+1.35)/2.7)*clamp((y-4)/12)*(tee?clamp((sleeveEnd+2-y)/2):1)
    sx=p.center+sign*(over<0?p.side*ax/side:p.side+(p.outer-p.side)*over/outer)
    sy=blend(bodyY,armY,armMix)
    if(sy<p.top-(hood?91:6)||sy>max(p.bottom,p.hand)+5||abs(sx-p.center)>p.outer+5)continue
    const hoodMask=hood&&abs(sx-322)<121&&sy<=(back?174-abs(sx-320)*.27:145-abs(sx-320)*.21)
    const onCord=hood&&!back&&sy>111&&sy<311&&(abs(sx-296)<7||abs(sx-350)<7)
    if(onCord&&!cord)sx+=sx>320?13:-13
    if(hood&&!back&&sy>=345&&sy<523&&abs(sx-318)<151){
     // The patch pocket is cut independently. Fill the exposed ground with
     // clean self fabric taken at the same horizontal thread coordinate.
     const offset=(sx-318)*35/max(16,m.pocket)
     if(d.pocket&&abs(offset)<146)sx=318+offset
     else if(abs(sx-318)<146){sy=202+(sy-345)*.68;sx=175+(sx-167)*.27}
    }
    // The underarm V separates two different fabric panels at the same
    // height. Follow its inner edge down to the short-sleeve corner.
    const torsoOnly=tee&&sy>=289&&abs(sx-p.center)<blend(170,181,(sy-289)/20)
    if(!hoodMask&&!(onCord&&cord&&(abs(sx-296)<3.5||abs(sx-350)<3.5))){
     if(panel==='contrast'){
      const seam=tee?(sy<166?blend(174,156,(sy-85)/81):blend(156,173,(sy-166)/128)):hood?blend(158,178,(sy-191)/165):blend(155,180,(sy-748)/205)
      accentWeight=torsoOnly?0:clamp(.5+(abs(sx-p.center)-seam)*.75)
     }
     if(panel==='raglan')accentWeight=torsoOnly?0:tee&&sy>=289?1:clamp((ax-blend((m.neck||17)/2,side,y/24))*3+.5)
     if(panel==='stripe')accentWeight=clamp((3-abs(y-.33*length))*3+.5)*clamp(.5-over*3)
    }
    trim=zipEnd>0&&y>=zipStart&&y<=zipEnd&&ax<.67
   }
   if(sy<0||sy>=1253||sx<=0||sx>=1253)continue
   const ix=floor(sx),iy=floor(sy),id=iy*1254+ix
   const a=tap(alpha,id,sx-ix,sy-iy)
   if(a<1)continue
   const light=tap(lum,id,sx-ix,sy-iy)
   const weave=table[((floor(y*freq)&127)<<7)+(floor(x*freq)&127)]
   shade=(light/base-1)*contrast+weave*.57
   const dyeR=color[0]+(accent[0]-color[0])*accentWeight
   const dyeG=color[1]+(accent[1]-color[1])*accentWeight
   const dyeB=color[2]+(accent[2]-color[2])*accentWeight
   const pile=3+nap*110+max(0,shade)*3
   // Roll off highlights in pale fibres without losing rib shadows.
   const shadeLimit=shade<0?164:100
   data[i]=dyeR+(min(shadeLimit,dyeR)+21)*shade+pile*(1-dyeR/255)
   data[i+1]=dyeG+(min(shadeLimit,dyeG)+21)*shade+pile*(1-dyeG/255)
   data[i+2]=dyeB+(min(shadeLimit,dyeB)+21)*shade+pile*(1-dyeB/255)
   if(trim){
    const chain=ax<.23,puller=y<zipStart+2&&ax<.39
    const metal=puller?(ax<.16?68:166):chain?128+sin(y*27+x*5)*65:0
    for(let c=0;c<3;c++)data[i+c]=chain||puller?metal:data[i+c]*(ax<.37?.36:.73)
   }
   if(hood&&!back&&d.embroidery){
    const ex=x-side*.34,ey=y-.315*length+ex*.13
    if(ey>0&&ey<2.6&&ex>0&&ex<4-ey&&ey%.92<.56){
     for(let c=0;c<3;c++)data[i+c]=data[i+c]*.77+31
    }
   }
   data[i+3]=a
  }
 }
 return {data,width,height}
}
