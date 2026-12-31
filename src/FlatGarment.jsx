import React, {useId} from 'react'
import {threadFace,fabricWeave} from './fabricLibrary.js'
import {garmentHex} from './fit3d/dye.js'

// Orthographic flats. All geometry, including topstitching and ribbing, is
// in centimetres. x=0 is centre front/back. y=0 is HPS or the top of the waist.
const {min,max}=Math
const clamp=(v,lo,hi)=>max(lo,min(v,hi))

// Tint the cloth itself. Stitch relief, ambient occlusion and contact
// shadows are separate from the dye, so they remain legible even at white.
function Surface({id,hex,mat,weight}){
 const [repeat,nap,knit,twill,fiber,heather]=threadFace(mat)||threadFace(0)
 const {plain=0,ridge=0,grid=0}=fabricWeave(mat)
 const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16))
 const tone=t=>'rgb('+rgb.map(n=>{
  const c=clamp(n,14,249)
  return Math.round(c+(t<0?c*t:(255-c)*t))
 }).join(',')+')'
 const sheen=clamp(.055-nap+.012*twill,.022,.058)
 const relief=clamp((weight||300)/400,.42,1.25)
 const gradients={
  body:[[0,-.23],[.014,-.06],[.09,.008],[.37,sheen*.72],[.78,0],[.985,-.09],[1,-.26]],
  sleeve:[[0,-.34],[.08,-.22],[.32,-.055],[.66,sheen*.6],[.93,-.035],[1,-.23]],
  trim:[[0,-.26],[.04,-.09],[.35,-.01],[.94,-.09],[1,-.29]],
  facing:[[0,-.75],[.09,-.57],[.4,-.33],[.85,-.48],[1,-.71]],
  hood:[[0,sheen*2.4],[.08,.014],[.33,-.015],[.76,-.07],[.94,-.16],[1,-.32]],
  pocket:[[0,-.13],[.045,0],[.4,sheen],[.93,.005],[1,-.19]],
  yarn:[[0,-.57],[.21,-.11],[.42,.14],[.73,-.02],[1,-.6]],
  metal:[[0,-.5],[.27,.28],[.46,.81],[.68,.17],[1,-.53]]
 }
 const rib=clamp(repeat/19,.31,.53)
 // Sparse yarn marks avoid a moiré grid in small thumbnails.
 const pitch=clamp(repeat*.21,1.15,2.5)
 return <defs>
  {Object.entries(gradients).map(([key,stops])=><linearGradient key={key} id={id+key}
   {...(['facing','hood'].includes(key)?{x2:0,y2:1}:{})}>
   {stops.map(([offset,value])=><stop key={offset} offset={offset} stopColor={tone(value)}/>)}
  </linearGradient>)}
  <pattern id={id+'rib'} patternUnits="userSpaceOnUse" width={rib*8} height="2" viewBox="0 0 32 20" preserveAspectRatio="none">
   <path d="M1 0V20M5 0V20M9 0V20M13 0V20M17 0V20M21 0V20M25 0V20M29 0V20" stroke="#000" strokeOpacity=".26" strokeWidth="1.18"/>
   <path d="M2 0V20M6 0V20M10 0V20M14 0V20M18 0V20M22 0V20M26 0V20M30 0V20" stroke="#fff" strokeOpacity=".065" strokeWidth=".8"/>
  </pattern>
  <pattern id={id+'weave'} patternUnits="userSpaceOnUse" width={pitch} height={pitch} viewBox="0 0 20 20">
   <g fill="none" strokeWidth="1.2">
    {knit>0&&<path stroke="#000" opacity={knit*.38} d="M1 0l1 3 1-3M5 1l1 3 1-3M13 5l1 3 1-3M17 9l1 3 1-3M9 11l1 3 1-3M1 13l1 3 1-3M5 16l1 3 1-3M13 16l1 3 1-3"/>}
    {twill>0&&<path stroke="#000" opacity={twill*.56} d="M0 0l20 20M0 5l15 15M5 0l15 15M0 10l10 10M10 0l10 10M0 15l5 5M15 0l5 5"/>}
    {plain>0&&<path stroke="#000" opacity={plain*.53} d="M2 0V20M7 0V20M12 0V20M17 0V20M0 2H20M0 7H20M0 12H20M0 17H20"/>}
    {grid>0&&<path stroke="#000" opacity={grid} strokeWidth="1.9" d="M10 0V20M0 10H20"/>}
    {ridge>0&&<>
     <path stroke="#000" opacity={ridge*.8} strokeWidth="2" d="M2 0V20M7 0V20M12 0V20M17 0V20"/>
     <path stroke="#fff" opacity={ridge*.32} d="M3.5 0V20M8.5 0V20M13.5 0V20M18.5 0V20"/>
    </>}
    <path stroke="#fff" opacity={fiber*.19} d="M3 3l1 3m4 1 2-3m6-2 1 1M1 10l1 1m3 1 1-2m6 3 1 2m3 0 1 3"/>
    <path stroke="#fff" opacity={heather*.51} d="M10 2h5M2 7h4m4 1h2m2 4h5M4 15h4m1 3h4"/>
    <path stroke="#000" opacity={heather*.74} d="M6 5h4M14 7h3M3 9h4m-4 9h2m1-6h3m4 4h3"/>
   </g>
  </pattern>
  <filter id={id+'lift'} x="-22%" y="-22%" width="144%" height="148%" colorInterpolationFilters="sRGB">
   <feDropShadow dx=".07" dy={.18+relief*.18} stdDeviation={.2+relief*.33} floodOpacity=".46"/>
  </filter>
  <filter id={id+'contact'} x="-15%" y="-15%" width="130%" height="135%" colorInterpolationFilters="sRGB">
   <feDropShadow dx=".15" dy=".68" stdDeviation=".82" floodOpacity=".25"/>
  </filter>
 </defs>
}

function Panel({paint,d,face='body',rib=false,raised=false}){
 return <g filter={raised?paint('lift'):undefined}>
  <path d={d} fill={paint(face)} stroke="#000" strokeOpacity=".29" strokeWidth=".21"/>
  <path d={d} fill={paint(rib?'rib':'weave')}/>
 </g>
}
function Stitch({d,light=false}){
 return <g fill="none" opacity={light?.57:1}>
  <path d={d} stroke="#000" strokeOpacity=".38" strokeWidth=".22"/>
  <path d={d} transform="translate(.08 .18)" stroke="#fff" strokeOpacity=".18" strokeWidth=".11" strokeDasharray=".25 .1"/>
 </g>
}
function Pair({children}){
 return <>{children}<g transform="scale(-1 1)">{children}</g></>
}

function Hood({paint,height,back}){
 return <g transform={`scale(${.58+height/38*.42} ${height/38})`}>
  {back?<g filter={paint('lift')}>
   <Panel paint={paint} face="hood" d="M0-8.8Q14-8.8 15.7-8.1C16.4-7.7 19.7-.7 18.3.8C12 9 3.4 15 0 15S-12 9-18.3.8C-19.7-.7-16.4-7.7-15.7-8.1Q-14-8.8 0-8.8Z"/>
   <Stitch d="M-16.5-6Q0-7.25 16.5-6M0-8.7V15"/>
   <Pair><Stitch light d="M.55-8.65V14.9"/></Pair>
  </g>:<>
   <Stitch d="M-14 .3C-8.4 14 8.4 14 14 .3"/>
   <g filter={paint('lift')}>
    <Panel paint={paint} face="facing" d="M0-13C10-13 13-13 15-8Q18-3 16 0L0 9.8-16 0Q-18-3-15-8C-13-13-10-13 0-13Z"/>
    <Stitch d="M-13-10.3Q0-11.2 13-10.3M0-12.8V6M-4 5.5H4"/>
    <Pair>
     <Stitch light d="M.55-12.8V5.5"/>
     <Panel paint={paint} face="hood" d="M8-12.9C12.8-12.65 15.1-10.5 17.35-5.25Q19.4-1.2 16.7.2Q12.8 3.8 1.2 9.2L-.6 9.2C3.2 5.4 13.35-5.1 13.15-9.2Q12.95-12.35 8-12.9Z"/>
     <Stitch light d="M12-12Q16-10 14.7-6.5Q12.5-.6 3.3 7.55"/>
    </Pair>
    <path d="M-2 9.9L3.46 4.97L2.9 8.3Q1.6 9.5-2 9.9Z" fill={paint('hood')}/>
    <Stitch d="M-2 9.9L3.46 4.97"/>
   </g>
   <Pair>
    <ellipse cx="5.55" cy="5.6" rx=".88" ry=".7" fill={paint('metal')} stroke="#000" strokeWidth=".16"/>
    <ellipse cx="5.55" cy="5.62" rx=".64" ry=".48" fill="#141414"/>
    <path d="M5.8 6.2V23" stroke="#000" strokeOpacity=".36" strokeWidth=".98"/>
    <rect x="5.16" y="5.47" rx=".37" width=".78" height="15.8" fill={paint('yarn')}/>
    <path d="M5.55 5.9V21" stroke="#101010" strokeOpacity=".37" strokeWidth=".67" strokeDasharray=".09 .16"/>
    <rect x="5.13" y="20.72" width=".84" height="2.32" rx=".12" fill={paint('metal')} stroke="#000" strokeWidth=".09"/>
   </Pair>
  </>}
 </g>
}

function Crew({paint,width,rib,back}){
 const w=width/2,r=w+rib,h=back?1.9:w*.83
 const inner=`M${-w} 0C${-w*.9} ${h*1.32} ${w*.9} ${h*1.32} ${w} 0`
 const outer=`M${-r} 0C${-r*.88} ${(h+rib)*1.32} ${r*.88} ${(h+rib)*1.32} ${r} 0`
 return <>
  {!back&&<>
   <Panel paint={paint} face="facing" d={inner+`Q0 1.8 ${-w} 0Z`}/>
   <Stitch d={`M${-w+.5} 2.2Q0 3.6 ${w-.5} 2.2`}/>
  </>}
  <Panel paint={paint} face="trim" d={outer+`L${w} 0C${w*.9} ${h*1.32} ${-w*.9} ${h*1.32} ${-w} 0Z`}/>
  <path d={inner} fill="none" stroke="#0a0a0a" strokeWidth={rib*.9} strokeOpacity=".18" strokeDasharray=".13 .26" transform={`translate(0 ${rib*.48})`}/>
  <Stitch d={outer}/>
 </>
}

function Pouch({paint,width,y}){
 return <g transform={`translate(0 ${y}) scale(${width/35})`}>
  <Panel paint={paint} face="pocket" raised d="M-11.4-20H11.4Q12.9-12.3 17.5-6.8L16.1 0H-16.1L-17.5-6.8Q-12.9-12.3-11.4-20Z"/>
  <Stitch d="M-11.25-19.4H11.25"/>
  <Pair>
   <Stitch d="M9.9-19.4Q11-12.7 17.1-5.7"/>
   <Stitch light d="M10.3-19.4Q11.6-12.7 17.2-6.2M17.1-6.8L15.7-.2"/>
  </Pair>
 </g>
}

function Mark({paint,x,y}){
 return <g transform={`translate(${x} ${y}) skewX(-9) rotate(-10)`}>
  <path d="M0 0H4.6L3.8 .84H0ZM0 1.45H3.35L2.62 2.3H0ZM0 2.9H2.05L1.31 3.75H0Z" fill={paint('trim')} stroke="#000" strokeOpacity=".5" strokeWidth=".21"/>
  <path d="M.04 .4H4.03M.04 1.88H2.82M.04 3.31H1.58" stroke="#fff" strokeOpacity=".2" strokeWidth=".72" strokeDasharray=".13 .06"/>
 </g>
}

function top(d,paint,back){
 const {length:l,shoulder,chest,hem,sleeve,cuff,band,hood,neck,pocket}=d.dims
 const tee=d.kind==='tee',hoodie=d.kind==='hoodie'
 const s=shoulder/2,c=chest/4,e=hem/4,drop=clamp(s*.19,3.3,7)
 const start=tee?l:l-band,neckline=hoodie?min(13,s-2):neck/2
 const seam=tee?band:clamp(band*.39,1.7,3.8)
 const depth=min(start-3,drop+(tee?sleeve*.56+cuff*.6:clamp(c*.76,17,33)))
 const arm=`C${s-2} ${drop+4} ${c} ${depth-6} ${c} ${depth}`
 const shell=`M${-neckline} 0Q0 ${hoodie?0:1.8} ${neckline} 0Q${s-1.8} ${drop-1.55} ${s} ${drop}${arm}
   L${e} ${start}H${-e}L${-c} ${depth}
   C${-c} ${depth-6} ${-s+2} ${drop+4} ${-s} ${drop}Q${-s+1.8} ${drop-1.55} ${-neckline} 0Z`

 // The underarm of a laid-out sweatshirt is tucked behind the body.
 // Only the tee has a sleeve angled away from the side seam.
 const x=tee?s+.81*sleeve:max(e+cuff+4,c+cuff+3,s+.29*sleeve+cuff*.2)
 const y=drop+sleeve*(tee?.585:.997),edge=x-cuff
 const turn=y-min(band+.7,sleeve*.19)
 const teeHem=`M${x} ${y}l${-cuff*.57} ${cuff*.822}`
 const armPanel=tee?
  `M${s} ${drop}Q${x-6} ${y-5} ${x} ${y}l${-cuff*.57} ${cuff*.822}L${c-1} ${depth-1}H${min(c,s)-4}L${s-2.8} ${drop}Z`:
  `M${s} ${drop}C${s+(x-s)*.69} ${drop+8} ${x+1.5} ${turn-11} ${x+.38} ${turn}L${edge-1.4} ${turn}
   C${edge-6} ${turn-11} ${c-1.8} ${depth+10} ${c-2.4} ${depth-3}H${min(c,s)-4}L${s-2.8} ${drop}Z`
 const bounds={half:max(x+1,e),top:hoodie?-(back?8.8:13)*hood/38:0,bottom:max(l,y+(tee?cuff*.822:0))}
 if(!paint)return bounds
 return {
  ...bounds,
  content:<>
   <Pair>
    <Panel paint={paint} face="sleeve" d={armPanel}/>
    {tee?<g transform="translate(-.98 -.66)">
     <Stitch d={teeHem}/><g transform="translate(-.44 -.34)"><Stitch d={teeHem} light/></g>
    </g>:<>
     <Panel paint={paint} face="trim" rib d={`M${edge-1.4} ${turn}Q${x-cuff*.5} ${turn-.5} ${x+.38} ${turn}
      Q${x} ${turn+1} ${x} ${y}H${edge}Q${edge-.26} ${turn+1.3} ${edge-1.4} ${turn}Z`}/>
     <Stitch d={`M${edge-1.4} ${turn-.3}Q${x-cuff*.5} ${turn-.8} ${x+.35} ${turn-.3}`}/>
    </>}
   </Pair>
   <Panel paint={paint} d={shell}/>
   <Pair>
    <Stitch d={`M${s} ${drop}${arm}`}/>
    <Stitch light d={`M${neckline} .5Q${s-2} ${drop-1} ${s-.5} ${drop+.34}`}/>
   </Pair>
   {hoodie?<Hood paint={paint} height={hood} back={back}/>:<Crew paint={paint} width={neck} rib={seam} back={back}/>}
   {hoodie&&!back&&d.pocket&&<Pouch paint={paint} width={pocket} y={start}/>}
   {hoodie&&!back&&d.embroidery&&<Mark paint={paint} x={c*.34} y={min(depth*.8,start*.42)}/>}
   {tee?<Stitch d={`M${-e} ${l-1.7}H${e}M${-e} ${l-1.28}H${e}`} light/>:<>
    <Panel paint={paint} face="trim" rib d={`M${-e} ${start}H${e}V${l}H${-e}Z`}/>
    <Stitch d={`M${-e} ${start-.3}H${e}`}/>
   </>}
  </>
 }
}

function trousers(m,paint,back){
 const w=m.waist/4,hip=m.hip/4,b=m.band,r=m.rise,l=r+m.inseam,ky=r+.43*m.inseam
 // The laid-flat leg turns the crotch extension under at the inseam.
 const t=min(m.thigh*.43,hip*1.1),innerKnee=2,innerAnkle=3.7
 const k=m.knee/2+innerKnee,a=m.opening/2+innerAnkle
 const leg=`M-.1 ${b}H${w}C${w+1} ${b+4} ${hip} ${r*.46} ${t} ${r-5}Q${t+.08} ${r} ${t-(t-k)*.12} ${r+4}
   Q${(k+t)*.5} ${r+13} ${k} ${ky}L${a} ${l}H${innerAnkle}L${innerKnee} ${ky}
   Q1 ${r+1.1} -.1 ${r}Z`
 const bounds={half:max(w,t,hip,k,a),top:0,bottom:l}
 if(!paint)return bounds
 return {
  ...bounds,
  content:<>
   <Pair>
    <Panel paint={paint} d={leg}/>
    <Stitch light d={`M${a-.21} ${l-2.3}H${innerAnkle}M${a-.21} ${l-2.7}H${innerAnkle}`}/>
    <Stitch light d={`M${innerAnkle+.5} ${l-.24}L${innerKnee+.5} ${ky}Q1.5 ${r+1.3} .49 ${r}V${b}`}/>
   </Pair>
   <Stitch d={`M0 ${b}V${r}`}/>
   <Panel paint={paint} face={back?'trim':'body'} rib d={`M${-w} 0H${w}V${b}H${-w}Z`}/>
   <Stitch d={`M${-w} .48H${w}M${-w} ${b/2}H${w}M${-w} ${b-.48}H${w}`}/>
   {back&&<Stitch d={`M0 0V${b}`}/>}
  </>
 }
}

function outline(d,paint,back){
 return d.kind==='pants'?trousers(d.dims,paint,back):top(d,paint,back)
}

// Compare all three cuts at one scale, aligned at the shoulder or waist.
export function flatBounds(designs,view){
 const frames=designs.map(d=>outline(d,null,view==='back'))
 return {half:max(...frames.map(f=>f.half)),top:min(...frames.map(f=>f.top)),bottom:max(...frames.map(f=>f.bottom))}
}

export function FlatGarment({d,hex=garmentHex(d),view='front',alt,className='',bounds}){
 const id='flat'+useId().replace(/[^a-z0-9]/gi,'')+'-'
 const paint=key=>'url(#'+id+key+')',back=view==='back'
 const frame=outline(d,paint,back),area=bounds||frame
 const w=area.half+2.7,y=area.top-2,h=area.bottom-y+3.4
 return <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt||d.kind}
  className={className} style={{display:'block',width:'100%',height:'100%'}}
  width="100%" height="100%" viewBox={`${-w} ${y} ${2*w} ${h}`} preserveAspectRatio="xMidYMid meet">
  <Surface id={id} hex={hex} mat={d.mat} weight={d.weight}/>
  <g strokeLinejoin="round" strokeLinecap="round" filter={paint('contact')}>{frame.content}</g>
 </svg>
}
