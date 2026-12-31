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
   x=max(x,m.hip*.25,m.waist*.25,m.thigh*.5,m.knee*.5+2,m.opening*.5+4)
   down=max(down,m.rise+m.inseam)
  }else{
   const width=max(m.chest,m.hem)*.25
   x=max(x,width+(tee?m.sleeve*.96:max(18.5,m.cuff*1.80)),m.shoulder/2+15)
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
const linear=Float32Array.from({length:256},(_,i)=>{
 const c=i/255
 return c<=.04045?c/12.92:((c+.055)/1.055)**2.4
})
const srgb=c=>255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055)
// The 3D material uses a 5 cm mark (7 cm height limit) on the left
// breast. Sample the very same straight-alpha pixels here, integrating
// over the output footprint when a gallery thumbnail is small.
function printPlacement(d,scale){
 const a=d.artwork
 if(!a||d.kind==='pants'||typeof a.id!=='string'||!a.id||!(a.pixels instanceof Uint8Array)||
  !Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<1||a.width>96||
  a.height<1||a.height>96||a.pixels.length!==a.width*a.height*4)return null
 const cm=min(5/a.width,7/a.height),w=a.width*cm,h=a.height*cm
 const cy=d.design?.panel==='stripe'?.33*d.dims.length-4.5-h/2:.32*d.dims.length
 const left=.34*d.dims.chest/4-w*.5,top=cy-h*.5
 const radius=.5/(scale*cm)
 return (data,i,x,y)=>{
  const u=(x-left)/cm,v=(y-top)/cm
  if(u< -radius||u>a.width+radius||v< -radius||v>a.height+radius)return
  let red=0,green=0,blue=0,alpha=0
  for(let j=max(0,floor(v-radius));j<min(a.height,v+radius);j++){
   const vertical=min(j+1,v+radius)-max(j,v-radius)
   for(let k=max(0,floor(u-radius));k<min(a.width,u+radius);k++){
    const t=(j*a.width+k)*4
    const weight=vertical*(min(k+1,u+radius)-max(k,u-radius))*a.pixels[t+3]
    alpha+=weight
    red+=weight*linear[a.pixels[t]];green+=weight*linear[a.pixels[t+1]];blue+=weight*linear[a.pixels[t+2]]
   }
  }
  if(!alpha)return
  const inv=1/(4*radius*radius*255),under=1-alpha*inv
  data[i]=srgb(linear[data[i]]*under+red*inv)
  data[i+1]=srgb(linear[data[i+1]]*under+green*inv)
  data[i+2]=srgb(linear[data[i+2]]*under+blue*inv)
 }
}

// Identify the source sleeve seam independently of any attached trim.
// Thus reshaping a patch pocket cannot turn the cloth behind it into
// a continuation of the contrast sleeve.
function sleeveWeight(sx,sy,p,tee,hood){
 const dx=abs(sx-p.center)
 if(tee){
  if(sy>=289)return dx<blend(170,181,(sy-289)/20)?0:1
  const seam=sy<166?blend(174,156,(sy-85)/81):blend(156,173,(sy-166)/128)
  return clamp(.5+(dx-seam)*.75)
 }
 const seam=hood?blend(158,178,(sy-191)/165):blend(155,180,(sy-748)/205)
 return clamp(.5+(dx-seam)*.75)
}

// Continue the neckline seams under the photographed cords. The upper
// hood edge runs diagonally while the double topstitch curves to level.
// Interpolate both sides along that grain, then add the requested cords.
function underCord(lum,sx,sy){
 const center=sx<322?297:350
 const slope=(sx<322?1:-1)*.42*clamp((145-sy)/11)
 const left=center-10,right=center+10,t=(sx-left)/20
 const a=sy+(left-sx)*slope,b=sy+(right-sx)*slope
 const l=tap(lum,floor(a)*1254+left,0,a-floor(a))
 const r=tap(lum,floor(b)*1254+right,0,b-floor(b))
 return blend(l,r,t)
}

// The collar has its own flat measurements. The width is measured inside
// the rib. Two concentric ellipses in garment space identify the opening
// and the outside seam, which have separate landmarks on each atlas face.
// Move the rib outwards when making it wider, leaving the opening intact.
function crewMap(m,p,tee,back,rib){
 const x=m.neck*.5,y=m.neck*(back?.10:.42),band=tee?m.band:2.45
 const top=p.top-(back?(tee?4:2):0)
 const openX=tee?61:60,openY=(tee?(back?38:91):(back?638:688))-top
 const trimX=tee?20:22,trimY=tee?(back?23:20):(back?24:22)
 const endY=max(y+band+4,m.length*.29)
 const slope=(p.rib-p.top)/(m.length-rib)
 return {x,y,band,top,openX,openY,trimX,trimY,endY,slope}
}

function drawCord(data,i,x,y,top,scale,color){
 // Match the separate 22 and 20 cm lengths and 6 mm diameter of the
 // actual cord meshes. Their 15 mm ferrules stay metallic after a dye edit.
 const drop=y-top,length=x<0?22:20
 if(drop< -1||drop>length+1)return
 const dx=abs(x)-4.25-clamp(drop/length)*.8
 if(abs(dx)>1.1)return
 const ring=Math.hypot(dx,drop)
 const tip=drop>=length-1.5
 const r=tip?.33:.30
 const strand=clamp(.5+(r-abs(dx))*scale)*clamp(.5+min(drop,length-drop)*scale)
 const eye=clamp(.5+(.55-ring)*scale)
 const shadow=clamp(.5+(.63-abs(dx+.15))*scale)*clamp(.5+min(drop,length+.14-drop)*scale)
 const relief=clamp(1-(dx/r)**2)
 const metal=tip?72+105*relief:44+87*clamp(1-abs(ring-.46)*10)
 for(let c=0;c<3;c++){
  const cotton=color[c]*(.67+.35*relief)+relief*22
  const cloth=data[i+c]*(1-.35*shadow)
  data[i+c]=blend(blend(cloth,metal,eye),tip?metal:cotton,strand)
 }
}

export function synthesize(sheet,d,back,frame,width,texture=fabricTexture){
 const m=d.dims,pants=d.kind==='pants',tee=d.kind==='tee',hood=d.kind==='hoodie'
 const {panel='plain',closure='pullover',cord=true,index=0,seed=1}=d.design||{}
 const p=tops[d.kind],color=rgb(garmentHex(d)),accent=rgb(designAccent(d))
 const {table,freq,nap}=texture(d.mat,seed+index)
 const {lum,alpha}=sheet
 const scale=width/frame.width,height=round(frame.height*scale)
 const data=new Uint8ClampedArray(width*height*4)
 const length=m.length||m.rise+m.inseam
 const zipEnd=back||tee||pants?0:closure==='halfZip'?.40*length:closure==='zip'?length:0
 const zipStart=hood?6.7*m.hood/38:m.neck*.46
 const rib=tee?2:m.band
 const crew=tee||d.kind==='sweater'?crewMap(m,p,tee,back,rib):null
 const sleeveEnd=tee?m.sleeve*.72+m.cuff*.82+4:m.sleeve+8.5
 const base=pants?135:p.level
 const contrast=1.07+min(.25,d.weight/2000)
 const frontHood=hood&&!back
 const artwork=back?null:printPlacement(d,scale)
 const pocketEnd=length-rib-.78
 const pocketHeight=.57*m.pocket
 const eyeY=22*(length-rib)/(hood?p.rib-p.top:1)
 for(let j=0,i=0;j<height;j++){
  const y=(j+.5)/scale-frame.up
  let side,bodyY,armY,outer,leg,inner,endX,join
  if(pants){
   const k=(y-m.rise)/m.inseam
   bodyY=y<m.band?623+y/m.band*27:y<m.rise?650+(y-m.band)/(m.rise-m.band)*176:826+420*k
   inner=blend(0,4,k)
   // Ease into the thigh and knee tangentially. Straight segments at
   // those two notches gave the outseam obvious projecting corners.
   const hipY=m.band+(m.rise-m.band)*.52
   // The crotch extensions fold inside the rise in a closed pair.
   // Their full pattern width is not part of the frontal silhouette.
   const thigh=.5*m.thigh-.66*max(0,.5*m.thigh-.25*m.hip)
   const riseT=clamp((y-hipY)/(m.rise-hipY)),kneeT=clamp(k/.48)
   leg=y<hipY?blend(m.waist*.25,.25*m.hip,(y-m.band)/(hipY-m.band)):
    y<m.rise?blend(m.hip*.25,thigh,riseT*(2-riseT)):
    k<.48?blend(thigh,m.knee/2,kneeT*kneeT*(3-2*kneeT)):
    blend(m.knee/2,m.opening/2,(k-.48)/.52)
   outer=leg+inner
  }else{
   side=blend(m.chest*.25,m.hem*.25,(y-.4*length)/(.56*length))
   side=blend(m.shoulder*.5,side,y/(length*.33))
   bodyY=y<0&&hood?p.top+86*y/max(1,m.hood*.35):y<length-rib?
    p.top+(p.rib-p.top)*y/(length-rib):p.rib+(p.bottom-p.rib)*(y-length+rib)/rib
   if(crew)endX=max(crew.x+crew.band+1.5,side*.86)
   armY=p.top+(p.hand-p.top)*y/sleeveEnd
   outer=tee?max(10,m.sleeve*.89):blend(18.5,m.cuff*1.80,y/sleeveEnd)
   // Blend only within the joined shoulder and upper sleeve. A long
   // body and short sleeves (or vice versa) must end independently.
   join=1.35*clamp(((tee?.85:.78)-max(y/length,y/sleeveEnd))*5)
  }
  for(let k=0;k<width;k++,i+=4){
   const x=(k+.5-width*.5)/scale,ax=abs(x),sign=x<0?-1:1
   let sx,sy,accentWeight=0,trim=false,shade=1,lightOffset=0,edge=1,transition=0
   if(pants){
    if(bodyY<619||bodyY>1252||ax>outer+.5/scale)continue
    const sourceOuter=(bodyY<735?blend(131,146.5,(bodyY-623)/112):
     bodyY<826?blend(146.5,152.5,(bodyY-735)/91):blend(152.5,169.5,(bodyY-826)/420))+(back?1.5:0)
    const gap=blend(0,26,(bodyY-826)/420)
    if(inner>0){
     // The photographed inseams are not perfectly symmetric. Use the
     // graded gap so a thin strip of cloth cannot bridge the two legs.
     edge=clamp((ax-inner)*scale+.5)
     if(!edge)continue
    }
    const pos=gap+max(0,ax-inner)/leg*(sourceOuter-gap)
    sx=938+sign*pos;sy=bodyY
    if(sx<694||sx>1190)continue
    if(bodyY<804){
     // The tailored sample contains belt loops, button, fly and welt
     // pockets. The actual pattern has a plain elastic casing. Take
     // clean twill from the leg, then add the two casing stitch lines.
     edge=clamp((outer-ax)*scale+.5)*clamp(y*scale+.5)
     transition=clamp((bodyY-756)/48)
     if(transition>0){
      const ix=floor(sx),iy=floor(sy)
      lightOffset=tap(lum,iy*1254+ix,sx-ix,sy-iy)*transition
     }
     sx=938+sign*(25+ax/outer*112)
     sy=853+bodyY-623
     const join=y-m.band
     if(join<0){
      const wave=sin(4.7*x+.36*sin(3*x)+.2*y)+.52*sin(7.3*x-.3*y)
      lightOffset=6*wave-13*clamp(1-abs(min(y,-join)-.35)*6)
     }else{
      lightOffset-=21*clamp(1-ax*5)*clamp((m.rise-y)/4)*(1-transition)
     }
     lightOffset-=28*clamp(1-abs(join)*4)+10*clamp(1-y*3)
    }
    // A 4 cm tape straddles the outseam. Show 2 cm per face and stop
    // at the bottom edge of the separately sewn waistband.
    if(panel==='stripe')accentWeight=clamp((ax-outer+2)*scale+.5)*clamp((y-m.band)*scale+.5)
    if(panel==='contrast')accentWeight=clamp((m.band-y)*3+.5)
   }else{
    const over=ax-side
    if(over>0?armY>p.hand+2:bodyY>p.bottom+2)continue
    const armMix=join>0?clamp((over+join)/(2*join))*clamp((y-4)/12):Number(over>0)
    sx=p.center+sign*(over<0?p.side*ax/side:p.side+(p.outer-p.side)*over/outer)
    sy=blend(bodyY,armY,armMix)
    // The atlas is slightly asymmetric. Register its underarm notches
    // separately on the sleeve and body side to avoid sampling a thin
    // sliver of the opposite piece after a length or cuff adjustment.
    if(abs(over)<4){
     const amount=clamp(1-abs(over)/4)
     if(tee&&over<=0) sx-=sign*7*amount*clamp((sy-257)/30)*clamp((413-sy)/105)
     else if(!tee){
      const start=hood?505:1085
      const inset=over>0?3:hood?(back?1:sign>0?4:2):(!back&&sign>0?3:0)
      const shift=over>0?inset:-inset
      sx+=sign*shift*amount*clamp((sy-start+24)/24)
     }
    }
    if(crew&&y<crew.endY&&ax<endX){
     const c=crew
     const innerR=Math.sqrt((ax/c.x)**2+(y/c.y)**2)
     const outerR=Math.sqrt((ax/(c.x+c.band))**2+(y/(c.y+c.band))**2)
     const t=innerR<=1?0:outerR>=1?1:(innerR-1)/(innerR-outerR)
     // Outside the collar, fade only its edge displacement into the
     // ordinary shoulder and chest mapping. Sleeve seams stay anchored.
     const r=1/max(1,outerR),u=ax*r,v=y*r
     const weight=clamp((endX-ax)/(endX-u))*clamp((c.endY-y)/(c.endY-v))
     sx+=weight*sign*u*((c.openX+c.trimX*t)/(c.x+c.band*t)-p.side/side)
     sy+=weight*(c.top-p.top+v*((c.openY+c.trimY*t)/(c.y+c.band*t)-c.slope))
    }
    if(sy<p.top-(hood?91:6)||sy>max(p.bottom,p.hand)+5||abs(sx-p.center)>p.outer+5)continue
    const hoodX=abs(sx-(back?320:322))
    const hoodMask=hood&&sy<=max(90,back?174-hoodX*(.244+.00275*hoodX):142-.45*hoodX)
    if(!hoodMask&&panel!=='plain'){
     const sleeve=sleeveWeight(sx,sy,p,tee,hood)
     if(panel==='contrast')accentWeight=sleeve
     if(panel==='raglan')accentWeight=y>=24?sleeve:max(sleeve,clamp((ax-blend((m.neck||17)/2,side,y/24))*scale+.5))
     if(panel==='stripe')accentWeight=clamp((3-abs(y-.33*length))*scale+.5)*(1-sleeve)
    }
    if(frontHood){
     // The pocket has a measured width, 0.57 aspect ratio and a separate
     // placement above the hem rib. Do not scale it with chest or length.
     const t=1+(y-pocketEnd)/pocketHeight
     const f=clamp(t/.69),half=m.pocket*.5*(.58+.42*f*(.42+.58*f))
     if(d.pocket&&ax<=half+.5&&t>=-.03&&t<=1&&over<-.45){
      const sourceHalf=t<.69?blend(99,139,f):blend(139,124,(t-.69)/.31)
      sy=358+164*t
      sx=319+x*sourceHalf/half
     }else if(sy>=324&&sy<523&&abs(sx-319)<157){
      // Restore the gentle studio light falloff at the hem when using
      // the brighter upper panel to remove the baked-in patch pocket.
      transition=1-clamp((sy-324)/28)*clamp((157-abs(sx-319))/14)
      if(transition>0){
       const ix=floor(sx),iy=floor(sy)
       lightOffset=tap(lum,iy*1254+ix,sx-ix,sy-iy)*transition
      }
      lightOffset-=(6+min(6,(sy-350)*.056))*(1-transition)
      sy=164+(sy-350)*.88
     }
    }
    trim=zipEnd>0&&y>=zipStart&&y<=zipEnd&&ax<.81
   }
   if(sy<0||sy>=1253||sx<=0||sx>=1253)continue
   const ix=floor(sx),iy=floor(sy),id=iy*1254+ix
   const repair=frontHood&&sy>=108&&sy<=315&&abs(sx-(sx<322?297:350))<10?
    clamp((sy-108)/4)*clamp((315-sy)/5):0
   const a=blend(tap(alpha,id,sx-ix,sy-iy),255,repair)*edge
   if(a<1)continue
   let light=tap(lum,id,sx-ix,sy-iy)
   if(repair)light=blend(light,underCord(lum,sx,sy),repair)
   if(frontHood&&sy>145&&sy<328){
    // Below the neckline continue real yarn across the cord shadows.
    // A wide, tapered overlap retains the fine grain of the clean panel.
    const dx=abs(sx-322),mix=clamp((56-dx)/15)*clamp((dx-2)/12)*
     clamp((sy-145)/12)*clamp((328-sy)/15)
    if(mix>0)light=blend(light,tap(lum,id+(sx<322?-39:39),sx-ix,sy-iy),mix)
   }
   light=light*(1-transition)+lightOffset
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
   if(artwork)artwork(data,i,x,y)
   else if(!back&&!pants&&d.embroidery){
    // Three tapered rows, following the same graded embroidery as
    // stitchPattern() in the live surface and the studio product.
    const ex=x/(m.chest*.0294)-2.68,ey=(y/length*21-6)
    const row=floor(ey/.4),t=ey-.4*row
    if(row>=0&&row<3&&t<.24&&ex>0&&ex<1.32-.33*row-.25*t/.24){
     const dark=max(...color)<140
     for(let c=0;c<3;c++)data[i+c]=dark?data[i+c]*1.16+11:data[i+c]*.84
    }
   }
   if(frontHood&&cord)drawCord(data,i,x,y,eyeY,scale,color)
   data[i+3]=a
  }
 }
 return {data,width,height}
}
