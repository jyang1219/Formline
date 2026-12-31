// All coordinates here are *stitch* coordinates in cm, Y down. Use one
// layout for the interactive view, the printable diagram and the DXF.
import {draft, allowance, exportDXF} from './native/pattern.js'
import {pantPattern} from './pantPattern.js'
import {t, fmt, unit} from './i18n.js'

const clamp = (v,a,b) => Math.max(a,Math.min(v,b))
const length = points => points.slice(1).reduce((n,[x,y],i) =>
  n + Math.hypot(x-points[i][0],y-points[i][1]),0)

function curve(a,b,c,d) {
  return Array.from({length:33},(_,i)=>{
    const t=i/32,u=1-t
    return [0,1].map(k=>u*u*u*a[k]+3*t*u*u*b[k]+3*t*t*u*c[k]+t*t*t*d[k])
  })
}

function box(points) {
  const x=points.map(p=>p[0]),y=points.map(p=>p[1])
  const l=Math.min(...x),t=Math.min(...y),r=Math.max(...x),b=Math.max(...y)
  return {l,t,r,b,w:r-l,h:b-t}
}

function hoodPiece(front,back,h) {
  // Match a mirrored hood side to the exact front and back half-necklines.
  const neck = front+back
  const bottom = w => curve([w,.91*h],[w*.79,h*.84],[w*.44,h*.96],[0,h])
  let low=0,high=neck
  for(let i=0;i<25;i++) {
    const w=(low+high)/2
    if(length(bottom(w))>neck)high=w
    else low=w
  }
  const w=(low+high)/2, edge=bottom(w)
  const coords = [[0,h],[.5*w,0],[1.06*w,h*.11],[w,.91*h]]
  const outline = [
    ...curve(coords[0],[-.03*w,h*.61],[-.19*w,0],coords[1]).slice(0,-1),
    ...curve(coords[1],[.72*w,0],[.9*w,.02*h],coords[2]).slice(0,-1),
    ...curve(coords[2],[w*.93,h*.46],[w*.92,h*.62],coords[3]).slice(0,-1),
    ...edge.slice(0,-1)
  ]
  let shoulder=0,remaining=front
  while(shoulder<edge.length-2){
    const seg=length([edge[shoulder],edge[shoulder+1]])
    if(remaining<=seg)break
    remaining-=seg;shoulder++
  }
  const a=edge[shoulder],b=edge[shoulder+1]
  const m=a.map((v,k)=>v+remaining*(b[k]-v)/length([a,b]))
  return {id:'hood',coords,outline,grain:[[w*.5,h*.14],[w*.5,h*.78]],center:[w*.5,h*.46],notch:m}
}

function pocketPiece(w) {
  const h=.57*w
  const coords=[[w*.21,0],[w*.79,0],[w,h*.68],[w,h],[0,h],[0,h*.68]]
  const outline = [coords[0],...curve(coords[1],[.82*w,.24*h],[.87*w,.52*h],coords[2]),
    coords[3],coords[4],...curve(coords[5],[.13*w,.52*h],[.18*w,.24*h],coords[0]).slice(0,-1)]
  return {id:'pocket',coords,outline,grain:[[w/2,.14*h],[w/2,.86*h]],center:[w/2,h*.53]}
}

function rib(id,w,h) {
  const coords=[[0,0],[w,0],[w,h],[0,h]]
  return {id,coords,outline:coords,grain:[[w*.07,h*.5],[w*.93,h*.5]],center:[w/2,h/2],
    marks:[[[w/2,0],[w/2,1]],[[w/2,h],[w/2,h-1]]]}
}

export function pieceIds(d){
  if(d.kind==='pants')return ['pantFront','pantBack','waistband']
  const body=['front','back','sleeve']
  if(d.kind==='tee')return [...body,'neckband']
  if(d.kind==='sweater')return [...body,'neckband','band']
  return [...body,'hood',...(d.pocket?['pocket']:[]),'band']
}

export function pieceName(id){
  return {
    front:t('Front','前片'), back:t('Back','后片'), sleeve:t('Sleeve × 2','袖片 × 2'),
    hood:t('Hood × 4','帽片 × 4'), pocket:t('Pocket','袋鼠兜'),
    hem:t('Hem rib','下摆罗纹'), cuff:t('Cuff × 2','袖口 × 2'), band:t('Ribbing','罗纹'),
    neckband:t('Neckband','领罗纹'),pantFront:t('Front leg × 2','前裤片 × 2'),
    pantBack:t('Back leg × 2','后裤片 × 2'),waistband:t('Waistband × 2','腰头 × 2'),elastic:t('Waist elastic','腰松紧带')
  }[id]||''
}

export const defaultMeasure={
  front:'length',back:'shoulder',sleeve:'sleeve',hood:'hood',pocket:'pocket',hem:'band',cuff:'cuff',band:'band',
  neckband:'neck',pantFront:'hip',pantBack:'inseam',waistband:'band',elastic:'waist'
}

const strip=id=>['hem','cuff','neckband','waistband','elastic'].includes(id)

function finish(pieces,seam){
  for(const p of Object.values(pieces)) {
    p.marks??=[]
    p.seam=seam
    p.cut??=seam?allowance(p.outline,seam):p.outline
    p.key=['cuff','hem'].includes(p.id)?'band':p.id==='elastic'?'waistband':p.id
    p.box=box(p.cut)
  }
}

// Every cell can contain a vertically stacked set of strips. The cut
// boundary, including seam allowance, is used for packing and hit testing.
function arrange(pieces,rows,gap=11){
  const sum=(items,f)=>items.reduce((s,p)=>s+f(p),gap*(items.length-1))
  const cols=rows.map(row=>row.map(col=>{
    const items=col.map(id=>pieces[id])
    return {items,w:Math.max(...items.map(p=>p.box.w)),h:sum(items,p=>p.box.h)}
  }))
  const width=Math.max(...cols.map(group=>sum(group,p=>p.w)))
  let y=0
  for(const group of cols){
    let x=(width-sum(group,p=>p.w))/2
    const h=Math.max(...group.map(p=>p.h))
    for(const col of group){
      let top=y+(h-col.h)/2
      for(const p of col.items){
        p.xy=[x+(col.w-p.box.w)/2-p.box.l,top-p.box.t]
        top+=p.box.h+gap
      }
      x+=col.w+gap
    }
    y+=h+gap
  }
  return {pieces,width,height:y-gap}
}

export function layout(d){
  const seam=Number(d.seam??1)
  if(d.kind==='pants'){
    const pieces=pantPattern(d.dims,seam)
    finish(pieces,seam)
    return arrange(pieces,[[['pantFront'],['pantBack']],[['waistband','elastic']]])
  }
  const {length:L,chest,hem=chest,shoulder,sleeve,cuff,hood,pocket,band,neck}=d.dims
  const tee=d.kind==='tee',crew=tee||d.kind==='sweater'
  const bodyLength=tee?L:L-band,armLength=tee?sleeve:sleeve-band
  const base={style:'boxy',length:bodyLength,chest,hem,shoulder,
    sleeve:armLength,neck:crew?neck:clamp(chest*.185,18,27),
    depth:crew?clamp(neck*.43,6,11):clamp(chest*.08,8,12),
    armhole:Math.min(bodyLength*.68,clamp(chest*(tee?.211:.235),tee?17:21,36))}
  // T-shirt sleeves finish directly at the flat opening width. Ribbed
  // sleeves allow ease at the join with the narrower folded cuff.
  const sleeveBase=draft(base).sleeve.coords
  const offset=(2*cuff*(tee?1:1.28)-(sleeveBase[2][0]-sleeveBase[3][0]))/2
  const edits={pieces:{sleeve:{nodes:{2:[offset,0],3:[-offset,0]}}}}
  const {front,back,sleeve:arm,collar}=draft({...base,seam,edits})
  const pieces={front,back,sleeve:arm}
  if(crew){
    const height=tee?band:2
    const width=collar.edges[0].length
    pieces.neckband=rib('neckband',width,2*height)
    for(const u of [.25,.75])pieces.neckband.marks.push([[width*u,-seam],[width*u,.65]])
  }else{
    const hoodSide=hoodPiece(front.edges[0].length,back.edges[0].length,hood)
    const [x,y]=hoodSide.notch
    hoodSide.marks=[[[x,y+seam+.12],[x,y-.8]]]
    pieces.hood=hoodSide
    if(d.pocket)pieces.pocket=pocketPiece(pocket)
  }
  if(!tee){
    pieces.cuff=rib('cuff',2*cuff,2*band)
    pieces.hem=rib('hem',hem*.86,2*band)
  }
  finish(pieces,seam)
  if(crew){
    const rows=[[['front'],['back']],[['sleeve'],tee?['neckband']:['neckband','cuff']]]
    if(!tee)rows.push([['hem']])
    return arrange(pieces,rows)
  }
  const hoodSide=pieces.hood
  const gap=11
  const a=front.box,b=back.box,c=arm.box,e=hoodSide.box,f=pieces.pocket?.box,g=pieces.cuff.box,r=pieces.hem.box
  const top=a.w+gap+b.w, right=Math.max(g.w,f?.w??0)
  const mid=c.w+gap+e.w+gap+right
  const width=Math.max(top,mid,r.w)
  const row=Math.max(a.h,b.h)+gap
  const mh=Math.max(c.h,e.h,g.h+(f?gap+f.h:0))
  function place(p,x,y) { p.xy=[x-p.box.l,y-p.box.t] }
  place(front,(width-top)/2,0)
  place(back,(width-top)/2+a.w+gap,0)
  const dx=(width-mid)/4
  place(arm,dx,row+(mh-c.h)*.5)
  place(hoodSide,c.w+gap+dx*2,row+(mh-e.h)*.5)
  const cx=width-dx-right/2
  const start=row+(mh-g.h-(f?gap+f.h:0))*.5
  if(f)place(pieces.pocket,cx-f.w/2,start)
  place(pieces.cuff,cx-g.w/2,start+(f?gap+f.h:0))
  place(pieces.hem,(width-r.w)/2,row+mh+gap)
  return {pieces,width,height:row+mh+gap+r.h}
}

export function dxf(d) {
  const {pieces,height}=layout(d)
  const labels={
    front:t('FRONT X1','前片 X1'),back:t('BACK X1','后片 X1'),sleeve:t('SLEEVE X2 MIRROR','袖片 X2 镜像'),
    hood:t('HOOD X4 (2 PAIRS)','帽片 X4 两对'),pocket:t('KANGAROO POCKET X1','袋鼠兜 X1'),
    cuff:t('CUFF X2 FOLD','袖口 X2 对折'),hem:t('HEM RIB X1 FOLD','下摆罗纹 X1 对折'),
    neckband:t('NECKBAND X1 FOLD','领罗纹 X1 对折'),
    pantFront:t('FRONT LEG X2 MIRROR','前裤片 X2 镜像'),pantBack:t('BACK LEG X2 MIRROR','后裤片 X2 镜像'),
    waistband:t('WAISTBAND X2 FOLD','腰头 X2 对折'),elastic:t('ELASTIC X1 VERIFY TENSION','腰松紧带 X1 复核回弹')
  }
  const notes=[],sizeCode=d.size||'M'
  function text(label,x,y,h) {
    // Escapes retain the ASCII interchange format of the R12 file.
    const encoded=label.replace(/[^\x20-\x7E]/g,c=>'\\U+'+c.charCodeAt(0).toString(16).toUpperCase().padStart(4,'0'))
    notes.push(0,'TEXT',8,'DRAFT_NOTES',10,Number(x.toFixed(3)),20,Number(y.toFixed(3)),30,0,40,h,1,encoded)
  }
  text('FORMLINE     US '+sizeCode+'     '+t('DRAFT / NOT FOR CUTTING','参考纸样 / 不可直接裁剪')+'     1:1 mm',0,-30,13)
  for(const p of Object.values(pieces)){
    const str=labels[p.id]
    const [x,y]=p.center
    const size=Math.min(10,(p.box.w-2*p.seam)*8/str.length,p.box.h*4)
    text(str,10*(x+p.xy[0])-size*.34*str.length,10*(height-y-p.xy[1])-size*.5,size)
  }
  const lines=[]
  for(const p of Object.values(pieces)){
    for(const [a,b] of p.guides||[])lines.push({id:p.id,a,b})
  }
  return exportDXF({edits:{lines}},pieces)
    .replace('Formline - units:', 'Formline DRAFT / NOT FOR CUTTING - size '+sizeCode+' - units:')
    .replace('9\r\n$MEASUREMENT','9\r\n$INSUNITS\r\n70\r\n4\r\n9\r\n$MEASUREMENT')
    .replace('0\r\nENDSEC\r\n0\r\nEOF',notes.join('\r\n')+'\r\n0\r\nENDSEC\r\n0\r\nEOF')
}

const orange='#ea562c',ink='#303338'
const font=(s,w=500)=>w+' '+s+'px "Inter","PingFang SC","Microsoft YaHei",sans-serif'

function grid(ctx,w,h,x,y,k,u) {
  const step=k*(k/u<2?5:2)
  ctx.lineWidth=.68*u
  const start=(a,n)=>((a%n)+n)%n
  for(const [spacing,color] of [[step,'#f0f1f2'],[step*5,'#e5e8eb']]) {
    ctx.beginPath()
    ctx.strokeStyle=color
    for(let i=start(x,spacing);i<w;i+=spacing){ctx.moveTo(i,0);ctx.lineTo(i,h)}
    for(let j=start(y,spacing);j<h;j+=spacing){ctx.moveTo(0,j);ctx.lineTo(w,j)}
    ctx.stroke()
  }
}

// Dimension lines use the stitch line. Label doubled and halved measurements
// explicitly so they are distinguishable from the finished specification.
function dimension(field,d,p) {
  const {length,chest,hem=chest,shoulder,sleeve,cuff,hood,pocket,band,neck,waist,rise,inseam}=d.dims
  const panel=t('Panel','净片'),tee=d.kind==='tee'
  if(d.kind==='pants'){
    const station=(i,j,caption)=>['level',p.coords[i][0],p.coords[j][0],caption,[i,j],p.coords[i][1]]
    const front=p.id==='pantFront'
    switch(field){
      case 'hip':return station(9,2,t('¼ hip','¼ 臀围'))
      case 'thigh':return station(8,3,front?t('Front thigh','前片横裆'):t('Back thigh','后片横裆'))
      case 'knee':return station(7,4,front?t('Front knee','前片膝宽'):t('Back knee','后片膝宽'))
      case 'opening':return station(6,5,front?t('Front hem','前裤脚宽'):t('Back hem','后裤脚宽'))
      case 'rise':return ['seam',0,rise-band,t('Front rise excl. band','净前浪不含腰头'),[1,2,3],p.centerSeam]
      case 'inseam':return ['seam',0,inseam,t('Inseam','内长'),[3,4,5],p.inner]
      case 'waist':return ['below',0,waist,t('Relaxed','松量'),[0,1]]
      case 'band':return ['left',0,2*band,t('2× band','双倍腰头高'),[0,3]]
    }
    return
  }
  switch(field) {
    case 'length':return ['left',0,tee?length:length-band,panel,[0,2,5,6]]
    case 'neck':return ['above',-neck/2,neck/2,t('Neck','领宽'),[0,2]]
    case 'shoulder':return ['above',-shoulder/2,shoulder/2,t('Shoulder','肩宽'),[3,8]]
    case 'chest':return ['above',-chest/4,chest/4,t('½ chest','半胸围'),[4,7]]
    case 'hem':return ['below',-hem/4,hem/4,t('½ hem','半下摆围'),[5,6]]
    case 'sleeve':return ['left',0,tee?sleeve:sleeve-band,panel,[0,2,3]]
    case 'hood':return ['left',0,hood,t('Height','帽高'),[0,1]]
    case 'pocket':return ['below',0,pocket,'',[3,4]]
    case 'cuff':return tee?['below',p.coords[3][0],p.coords[2][0],t('2× cuff','双倍口宽'),[2,3]]:
      ['below',0,2*cuff,t('2× cuff','双倍口宽'),[0,1,2,3]]
    case 'band':return ['left',0,2*band,t('2× rib','双倍罗纹高'),[0,3]]
  }
}

function showDimension(ctx,p,k,u,dim) {
  const [side,from,to,title]=dim,b=p.box
  if(side==='seam'){
    const pts=dim[5]
    ctx.save()
    ctx.lineWidth=2.8*u;ctx.strokeStyle=orange
    ctx.beginPath()
    pts.forEach(([x,y],i)=>i?ctx.lineTo(x*k,y*k):ctx.moveTo(x*k,y*k))
    ctx.stroke()
    const center=(pts.at(-1)[1]+pts[0][1])*.5
    ctx.translate((b.r*k)+11*u,Math.max(80*u,center*k))
    ctx.rotate(-Math.PI/2)
    ctx.font=font(11*u,600);ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.fillStyle=orange;ctx.strokeStyle='#fff';ctx.lineWidth=3*u
    const text=title+' '+fmt(to-from)+' '+unit()
    ctx.strokeText(text,0,0);ctx.fillText(text,0,0)
    ctx.restore()
    return
  }
  const horizontal=side!=='left',sign=side==='below'?1:-1
  const x=horizontal?(from+to)*k/2:b.l*k-12*u
  const y=side==='level'?dim[5]*k:horizontal?(side==='above'?b.t:b.b)*k+sign*12*u:(from+to)*k/2
  const half=(to-from)*k/2
  ctx.save()
  ctx.translate(x,y)
  if(!horizontal)ctx.rotate(-Math.PI/2)
  ctx.strokeStyle=ctx.fillStyle=orange
  ctx.lineWidth=.95*u
  ctx.font=font(12*u,600)
  ctx.textAlign='center';ctx.textBaseline='middle'
  const text=(title?title+' ':'')+fmt(to-from)+' '+unit()
  const cut=ctx.measureText(text).width/2+4*u,inline=cut<half-6*u
  ctx.beginPath()
  for(const s of [-1,1]) {
    ctx.moveTo(s*half,-sign*8*u);ctx.lineTo(s*half,sign*3*u)
    if(half>5*u){
      ctx.moveTo(s*(half-4*u),-2*u);ctx.lineTo(s*half,0);ctx.lineTo(s*(half-4*u),2*u)
    }
    ctx.moveTo(s*half,0);ctx.lineTo(s*(inline?cut:0),0)
  }
  ctx.stroke()
  // A vertical caption can cross into the next leg or sleeve on narrow
  // folded strips. Keep the dimension arrows and place the label above.
  let tx=0,ty=inline?0:sign*8*u
  if(!inline&&!horizontal&&strip(p.id)){
    ctx.rotate(Math.PI/2)
    tx=(b.l+b.r)*.5*k-x
    ty=b.t*k-y-10*u
  }
  ctx.strokeStyle='#fff';ctx.lineWidth=3*u
  ctx.strokeText(text,tx,ty)
  ctx.fillText(text,tx,ty)
  ctx.restore()
}

function drawPiece(ctx,p,k,u,active,dim) {
  ctx.save()
  ctx.translate(p.xy[0]*k,p.xy[1]*k)
  ctx.lineJoin='round';ctx.lineCap='round'
  const path=(pts,closed=false)=>{
    ctx.beginPath()
    pts.forEach(([x,y],i)=>i?ctx.lineTo(x*k,y*k):ctx.moveTo(x*k,y*k))
    if(closed)ctx.closePath()
  }
  const color=active?orange:ink
  ctx.strokeStyle=color
  ctx.fillStyle=active?'#fff2e9':'#fff'
  ctx.lineWidth=(active?1.75:1.1)*u
  path(p.cut,true);ctx.fill();ctx.stroke()
  if(p.seam){
    ctx.lineWidth=.82*u
    ctx.setLineDash([3*u,2.7*u])
    path(p.outline,true);ctx.stroke()
    ctx.setLineDash([])
  }
  if(p.guides?.length){
    ctx.save()
    ctx.globalAlpha=.5
    ctx.strokeStyle=color
    ctx.setLineDash([4*u,4*u])
    for(const pts of p.guides){path(pts);ctx.stroke()}
    ctx.restore()
  }
  ctx.lineWidth=1.22*u
  for(const pts of p.marks){path(pts);ctx.stroke()}
  const [cx,cy]=p.center.map(v=>v*k)
  const label=pieceName(p.id)
  const vertical=!strip(p.id)
  const [a,b]=p.grain.map(q=>q.map(v=>v*k))
  const ideal=Math.min(13.5*u,Math.max(9.5*u,(p.box.h-2*p.seam)*k*.65))
  ctx.font=font(ideal,550)
  // Leg panels taper below the seat. Size the caption at the label's
  // cross section, not at the widest point of the waistband.
  const available=p.labelWidth??(p.box.w-2*p.seam)
  const size=ideal*Math.min(1,available*k*.85/ctx.measureText(label).width)
  ctx.font=font(size,550)
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink
  const blank=vertical?size*.5+7*u:ctx.measureText(label).width/2+7*u
  const span=vertical?Math.min(cy-a[1],b[1]-cy):Math.min(cx-a[0],b[0]-cx)
  if(span>blank+7*u) {
    ctx.lineWidth=.9*u
    ctx.strokeStyle=ink
    ctx.beginPath()
    for(const [i,[x,y]] of [a,b].entries()){
      const s=i?-1:1
      ctx.moveTo(vertical?cx:cx-s*blank,vertical?cy-s*blank:cy);ctx.lineTo(x,y)
      for(const m of [-1,1]){
        ctx.moveTo(x,y);ctx.lineTo(x+(vertical?m*2:s*4)*u,y+(vertical?s*4:m*2)*u)
      }
    }
    ctx.stroke()
  }
  if(strip(p.id)){
    ctx.lineWidth=3*u;ctx.strokeStyle=active?'#fff2e9':'#fff'
    ctx.strokeText(label,cx,cy)
  }
  ctx.fillText(label,cx,cy)
  if(active){
    ctx.lineWidth=1.45*u
    ctx.fillStyle='#fff';ctx.strokeStyle=orange
    for(const [i,[x,y]] of p.coords.entries()) {
      ctx.fillStyle=dim?.[4].includes(i)?orange:'#fff'
      ctx.beginPath();ctx.arc(x*k,y*k,2.55*u,0,Math.PI*2);ctx.fill();ctx.stroke()
    }
    if(dim)showDimension(ctx,p,k,u,dim)
  }
  ctx.restore()
}

function contains(points,x,y) {
  let inside=false
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const a=points[i],b=points[j]
    if((a[1]>y)!==(b[1]>y) && x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside
  }
  return inside
}

// All UI distances including pan are in backing-store pixels. For print,
// set the desired raster size before calling; no DOM or DPR is needed.
export function drawPattern(canvas,d,selected='none',zoom=1,showDims=true,showGrid=true,pan={},measure) {
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
  if(!w||!h||!ctx)return null
  const {pieces,width,height}=layout(d)
  const u=Math.min(w/450,h/510),margin=30*u
  zoom=clamp(Number(zoom)||1,.25,10)
  const k=Math.min((w-2*margin)/width,(h-2*margin)/height)*zoom
  const mx=Math.max(w*.2,(k*width+2*margin-w)/2),my=Math.max(h*.2,(k*height+2*margin-h)/2)
  const shift={x:clamp(pan.x||0,-mx,mx),y:clamp(pan.y||0,-my,my)}
  const x=(w-width*k)/2+shift.x,y=(h-height*k)/2+shift.y
  ctx.save()
  ctx.setTransform(1,0,0,1,0,0)
  ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)
  if(showGrid)grid(ctx,w,h,x,y,k,u)
  ctx.translate(x,y)
  const all=Object.values(pieces)
  const body=['front','back'].includes(selected)?selected:'front'
  const leg=selected==='pantBack'?'pantBack':'pantFront'
  const targets=d.kind==='pants'?{
    waist:'elastic',hip:leg,thigh:leg,knee:leg,opening:leg,rise:'pantFront',inseam:leg,band:'waistband'
  }:{
    length:body,shoulder:body,chest:body,hem:body,sleeve:'sleeve',hood:'hood',neck:body,
    pocket:'pocket',cuff:d.kind==='tee'?'sleeve':'cuff',band:d.kind==='tee'?'neckband':'hem'
  }
  const focus=pieces[targets[measure]]
  for(const p of all){
    const active=selected===p.key||p===focus
    const field=focus?(p===focus?measure:null):defaultMeasure[p.id]
    const dim=showDims&&active&&field?dimension(field,d,p):null
    drawPiece(ctx,p,k,u*clamp(zoom,.55,1.22),active,dim)
  }
  ctx.restore()
  const hit=(px,py)=>all.find(p=>contains(p.cut,(px-x)/k-p.xy[0],(py-y)/k-p.xy[1]))
  function field(px,py,p=hit(px,py)){
    if(!p)return
    const localX=(px-x)/k-p.xy[0],dy=(py-y)/k-p.xy[1]
    if(p===pieces.pantFront||p===pieces.pantBack){
      const [,,,fork,knee,ankle]=p.coords
      if(dy>ankle[1]-7)return 'opening'
      if(Math.abs(dy-knee[1])<6)return 'knee'
      if(Math.abs(dy-fork[1])<3)return 'thigh'
      if(Math.abs(dy-p.coords[2][1])<3)return 'hip'
      if(dy<fork[1]&&localX>p.coords[2][0]-5&&p===pieces.pantFront)return 'rise'
      if(dy>fork[1]+5&&localX>p.center[0])return 'inseam'
      if(dy<5)return 'waist'
    }
    if(p===pieces.neckband&&d.kind==='tee')return 'band'
    if(p===pieces.sleeve&&d.kind==='tee'&&dy>=d.dims.sleeve-4)return 'cuff'
    if(p===pieces.front||p===pieces.back){
      const dx=Math.abs(localX)
      if(d.dims.neck&&dx<d.dims.neck/2+1&&dy<p.coords[1][1]+4)return 'neck'
      const [shoulder,chest,hem]=p.coords.slice(3,6)
      // Keep a central area for the panel's default measurement even on
      // cropped bodies. Left and right edges drive the same symmetric edit.
      if(dy<=shoulder[1]+6 && dx>=shoulder[0]*.45)return 'shoulder'
      if(dy>=hem[1]-Math.min(6,(hem[1]-chest[1])*.45))return 'hem'
      if(Math.abs(dy-chest[1])<=6 && dx>=chest[0]*.50)return 'chest'
    }
    return defaultMeasure[p.id]
  }
  // A hit and its axis belong to the same projection. Capture these before
  // changes in panel dimensions cause the rows to repack underneath a drag.
  function resizePoint(px,py){
    const p=hit(px,py)
    if(!p)return
    const name=field(px,py,p)
    const horizontal=!['length','sleeve','hood','band','rise','inseam'].includes(name)
    const left=(px-x)/k-p.xy[0]<p.center[0]-.01
    const upper=(py-y)/k-p.xy[1]<p.center[1]-.01
    return {piece:p.key,field:name,scale:k,
      dx:horizontal?(left?-1:1):0,dy:horizontal?0:upper&&['band','hood'].includes(name)?-1:1}
  }
  return {shift,pick:(px,py)=>hit(px,py)?.key,field,resizePoint}
}
