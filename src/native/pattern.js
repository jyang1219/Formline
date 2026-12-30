import {blockDrawing} from './dxf-blocks.js'
// Formline drafting model. Geometry, including control handles, is stored in cm.
// Sewing lines define the garment dimensions. The cut contour is an offset.
const orange = '#e95832', ink = '#343b42', grey = '#737c83'
const ids = ['front','back','sleeve','collar']
const fmt = x => +x.toFixed(3)
const clamp = (v,l,h) => Math.max(l,Math.min(h,v))
const add = (a,b) => [a[0]+b[0],a[1]+b[1]]
const sub = (a,b) => [a[0]-b[0],a[1]-b[1]]
const mul = (a,n) => [a[0]*n,a[1]*n]
const dist = (a,b=[0,0]) => Math.hypot(...sub(a,b))
const unit = a => mul(a,1/(dist(a)||1))
const mix = (a,b,f) => add(a,mul(sub(b,a),f))
const pt = a => a.map(fmt).join(',')
const plus = (a,b) => Array.isArray(b) && b.length===2 && b.every(Number.isFinite) ? add(a,b) : a
const sumLength = a => a.slice(1).reduce((n,p,i)=>n+dist(p,a[i]),0)

// DXF reference overlays share the paper's cm coordinate system. Keep them
// separate from the editable cut contours and from all manufacturing exports.
const unitToCM={mm:.1,cm:1,in:2.54,m:100,ft:30.48}
const maxPoints=80000,maxSpan=20000
export function validReference(ref) {
  if(ref===null)return true
  if(!ref||!Array.isArray(ref.lines)||!ref.lines.length||!Object.hasOwn(unitToCM,ref.unit)||
    !Number.isInteger(ref.skipped)||ref.skipped<0||
    ![ref.width,ref.height].every(x=>Number.isFinite(x)&&x>=0&&x<=maxSpan))return false
  let count=0,w=0,h=0
  for(const points of ref.lines){
    if(!Array.isArray(points)||points.length<2||(count+=points.length)>maxPoints)return false
    for(const p of points){
      if(!Array.isArray(p)||p.length!==2||!p.every(v=>Number.isFinite(v)&&v>=0&&v<=maxSpan))return false
      w=Math.max(w,p[0]);h=Math.max(h,p[1])
    }
  }
  return w+h>0&&Math.abs(w-ref.width)<.001&&Math.abs(h-ref.height)<.001
}
const tau=Math.PI*2
function curvedEdge(a,b,bulge) {
  if(!Number.isFinite(bulge)||Math.abs(bulge)<1e-7||dist(a,b)<1e-9)return [b]
  const [x,y]=sub(b,a), sweep=4*Math.atan(bulge)
  const c=add(mix(a,b,.5),mul([-y,x],(1-bulge*bulge)/(4*bulge)))
  const start=Math.atan2(a[1]-c[1],a[0]-c[0]), r=dist(a,c)
  const n=Math.ceil(Math.abs(sweep)*96/tau)
  return Array.from({length:n},(_,i)=>{
    const k=start+sweep*(i+1)/n
    return i===n-1?b:add(c,mul([Math.cos(k),Math.sin(k)],r))
  })
}
export function readBlocks(text,unit='auto'){
 const drawing=blockDrawing(text,unit,parseFlat)
 if(drawing&&!validReference(drawing.ref))throw Error('DXF extent')
 return drawing
}
export function parseDXF(text,unit='auto') {
 return readBlocks(text,unit)?.ref??parseFlat(text,unit)
}
function parseFlat(text,unit,raw=false) {
  if(typeof text!=='string'||text.includes('\0')||text.length>8*1024*1024)throw Error('DXF format or size')
  const rows=text.replace(/^\uFEFF/,'').trim().split(/\r\n?|\n/)
  if(rows.length>1000000)throw Error('DXF too large')
  const segments=[],layers=[]
  let count=0,skipped=0,dxfUnit='mm',section='',record='',data=[],poly=null
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
  function save(points,layer=data.find(p=>p[0]===8)?.[1]||'0'){
    if(points.length<2||!points.every(a=>a.every(Number.isFinite))){skipped++;return}
    if((count+=points.length)>maxPoints)throw Error('DXF too many points')
    for(const [x,y] of points){
      x0=Math.min(x0,x); x1=Math.max(x1,x)
      y0=Math.min(y0,y); y1=Math.max(y1,y)
    }
    segments.push(points);layers.push(layer)
  }
  function flush(){
    if(!poly)return
    const {vertices:v,closed,layer}=poly
    poly=null
    if(v.length<2){skipped++;return}
    const points=[v[0].p]
    for(let i=0;i<v.length-(closed?0:1);i++){
      const {p,b}=v[i], next=v[(i+1)%v.length].p
      points.push(...curvedEdge(p,next,b))
      if(points.length+count>maxPoints)throw Error('DXF too many points')
    }
    save(points,layer)
  }
  function finish(){
    if(!record)return
    const get=(code,fallback)=>data.find(pair=>pair[0]===code)?.[1]??fallback
    const num=(code,fallback=NaN)=>Number(get(code,fallback))
    const point=(offset=0)=>[num(10+offset),num(20+offset)]
    if(record==='SECTION'){section=get(2,'').toUpperCase();return}
    if(section && section!=='ENTITIES')return
    if(record!=='VERTEX')flush()
    if(record==='ENDSEC'||record==='EOF'||record==='SEQEND')return
    if(record==='LINE'){save([point(),point(1)]);return}
    if(record==='POLYLINE'||record==='LWPOLYLINE'){
      const flags=num(70,0)
      if(record==='POLYLINE'&&(flags&80)){skipped++;return}
      poly={vertices:[],closed:!!(flags&1),layer:get(8,'0')}
      if(record==='POLYLINE')return
      let vertex=null
      for(const [key,value] of data){
        if(key===10){
          vertex={p:[+value,NaN],b:0}
          poly.vertices.push(vertex)
        }else if(vertex&&key===20)vertex.p[1]=+value
        else if(vertex&&key===42)vertex.b=+value
      }
      flush();return
    }
    if(record==='VERTEX'){
      if(poly)poly.vertices.push({p:point(),b:num(42,0)})
      return
    }
    if(record==='SPLINE'){
      // Evaluate rational B-splines in homogeneous coordinates, one knot
      // interval at a time. A fit-point-only entity has no such definition.
      const degree=num(71),values=key=>data.filter(pair=>pair[0]===key).map(pair=>+pair[1])
      const x=values(10),y=values(20),weights=values(41),knots=values(40)
      if(!Number.isInteger(degree)||degree<1||degree>8||x.length<=degree||x.length>5000||
         y.length!==x.length||knots.length!==x.length+degree+1||
         !knots.every((v,i)=>Number.isFinite(v)&&(!i||v>=knots[i-1]))||
         (weights.length&&weights.length!==x.length)){skipped++;return}
      const controls=x.map((u,i)=>{
        const w=weights[i]??1
        return [u*w,y[i]*w,w]
      })
      const pts=[]
      for(let k=degree;k<x.length;k++){
        const start=knots[k],end=knots[k+1]
        if(start===end)continue
        const n=degree===1?1:16
        for(let sample=pts.length?1:0;sample<=n;sample++){
          const u=start+(end-start)*sample/n
          const net=controls.slice(k-degree,k+1).map(p=>p.slice())
          for(let r=1;r<=degree;r++){
            for(let j=degree;j>=r;j--){
              const index=j+k-degree
              const a=(u-knots[index])/(knots[j+1+k-r]-knots[index]||1)
              for(let dim=0;dim<3;dim++)net[j][dim]=(1-a)*net[j-1][dim]+a*net[j][dim]
            }
          }
          const [px,py,w]=net[degree]
          pts.push([px/w,py/w])
        }
      }
      if(pts.length&&(num(70,0)&1))pts.push(pts[0])
      save(pts);return
    }
    if(['ARC','CIRCLE','ELLIPSE'].includes(record)){
      const c=point(),ellipse=record==='ELLIPSE',circle=record==='CIRCLE'
      const major=ellipse?point(1):[num(40),0]
      const minor=mul([-major[1],major[0]],ellipse?num(40):1)
      const start=ellipse?num(41,0):circle?0:num(50)*tau/360
      const end=ellipse?num(42,tau):circle?tau:num(51)*tau/360
      const sweep=((end-start)%tau+tau)%tau||tau
      const samples=Math.max(3,Math.ceil(sweep*96/tau))
      save(Array.from({length:samples+1},(_,i)=>{
        const t=start+sweep*i/samples
        return add(c,add(mul(major,Math.cos(t)),mul(minor,Math.sin(t))))
      }))
      return
    }
    skipped++
  }
  for(let i=0;i+1<rows.length;i+=2){
    const code=Number(rows[i].trim()),value=rows[i+1].trim()
    if(!Number.isInteger(code))throw Error('DXF group code')
    if(code===9&&value==='$INSUNITS'&&Number(rows[i+2])===70){
      dxfUnit=({1:'in',2:'ft',4:'mm',5:'cm',6:'m'})[Number(rows[i+3])]||'mm'
    }
    if(code===0){
      finish()
      record=value.toUpperCase()
      if(record==='ENDSEC')section=''
      data=[]
    }else if(code!==999)data.push([code,value])
  }
  finish();flush()
  if(raw)return {segments,skipped,layers}
  if(!segments.length)throw Error('No supported DXF entities')
  if(unit==='auto')unit=dxfUnit
  if(!Object.hasOwn(unitToCM,unit))throw Error('Unknown DXF unit')
  const scale=unitToCM[unit]
  const result={
    unit,skipped,width:fmt((x1-x0)*scale),height:fmt((y1-y0)*scale),
    lines:segments.map(points=>points.map(([x,y])=>[fmt((x-x0)*scale),fmt((y1-y)*scale)]))
  }
  if(!validReference(result))throw Error('DXF extent')
  return result
}
export function validEdits(edits){
  const object=x=>!!x && typeof x==='object' && !Array.isArray(x)
  const point=x=>Array.isArray(x)&&x.length===2&&x.every(v=>Number.isFinite(v)&&Math.abs(v)<=10000)
  const edgeCount={front:9,back:9,sleeve:5,collar:4}
  const edge=x=>object(x)&&ids.includes(x.id)&&Number.isInteger(x.i)&&x.i>=0&&x.i<edgeCount[x.id]
  const list=(a,n,fn)=>a===undefined||(Array.isArray(a)&&a.length<=n&&a.every(fn))
  if(!object(edits))return false
  if(edits.pieces!==undefined){
    if(!object(edits.pieces))return false
    for(const [id,p] of Object.entries(edits.pieces)){
      if(!ids.includes(id)||!object(p)||(p.offset!==undefined&&!point(p.offset)))return false
      for(const key of ['nodes','handles']){
        if(p[key]===undefined)continue
        if(!object(p[key]))return false
        const regex=key==='nodes'?/^[0-8]$/:/^[0-8]\.[01]$/
        if(!Object.entries(p[key]).every(([name,val])=>regex.test(name)&&point(val)))return false
      }
    }
  }
  return list(edits.lines,5000,l=>object(l)&&(l.id===null||ids.includes(l.id))&&point(l.a)&&point(l.b))
    &&list(edits.notches,1024,n=>edge(n)&&Number.isFinite(n.f)&&n.f>=0&&n.f<=1)
    &&list(edits.seams,32,pair=>Array.isArray(pair)&&pair.length===2&&pair.every(edge))
}
function edgePoints(a,b,controls) {
  if (!controls) return [a,b]
  const [u,v] = controls
  return Array.from({length:41},(_,i)=>{
    const t=i/40, s=1-t
    return add(add(mul(a,s*s*s),mul(u,3*s*s*t)),add(mul(v,3*s*t*t),mul(b,t*t*t)))
  })
}
function at(points,f) {
  let d = clamp(f,0,1)*sumLength(points)
  for (let i=1;i<points.length;i++) {
    const a=points[i-1], b=points[i], len=dist(a,b)
    if(d<=len || i===points.length-1) {
      const v=unit(sub(b,a))
      return {p:mix(a,b,d/(len||1)), n:[v[1],-v[0]]}
    }
    d-=len
  }
}
export function allowance(points,cm) {
  const normals=points.map((a,i)=>{
    const [x,y]=unit(sub(points[(i+1)%points.length],a))
    return [y,-x]
  })
  const out=points.map((a,i)=>{
    const p=normals[(i+points.length-1)%points.length], n=normals[i]
    const factor=Math.max(.35,1+p[0]*n[0]+p[1]*n[1])
    return add(a,mul(add(n,p),cm/factor))
  })
  // An inward offset on a tight concavity can double back at a cusp.
  // Trim only the small local loops introduced by the offset, never a
  // large crossing (an invalid pattern must remain visible to validation).
  const reach=Math.abs(cm)*5
  let trimmed=0
  for(let i=0;i<out.length&&trimmed<128;i++){
    const n=out.length, a=out[i],b=out[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1]
    let run=0
    for(let gap=2;gap<=Math.min(96,n-2);gap++){
      const j=(i+gap)%n,c=out[j],d=out[(j+1)%n]
      run+=dist(c,out[(j+n-1)%n])
      if(run>reach)break
      const ex=d[0]-c[0],ey=d[1]-c[1],det=dx*ey-dy*ex
      if(Math.abs(det)<1e-10)continue
      const tx=c[0]-a[0],ty=c[1]-a[1],u=(tx*ey-ty*ex)/det,v=(tx*dy-ty*dx)/det
      if(u<0||v<0||u>1||v>1)continue
      const cross=mix(a,b,u)
      if(j>i)out.splice(i+1,gap,cross)
      else {out.splice(i+1);out.splice(0,j+1,cross)}
      trimmed++;i=-1;break
    }
  }
  return out.filter((p,i)=>dist(p,out[(i+1)%out.length])>.00001)
}

export function draft(s) {
  const {chest,length:L,sleeve,shoulder,neck,depth,armhole:A,hem}=s
  const N=neck/2, C=chest/4, S=shoulder/2, H=hem/4
  const seam=s.allowance===false ? 0 : clamp(+s.seam||0,0,10)
  const model={}
  function make(id,nodes,curves,notches,origin,grain,center) {
    const edits=s.edits?.pieces?.[id]||{}
    const xy=plus(origin,edits.offset)
    const coords=nodes.map((p,i)=>plus(p,edits.nodes?.[i]))
    const edges=coords.map((a,i)=>{
      const j=(i+1)%nodes.length, b=coords[j]
      const ctrl=curves[i]?.map((p,k)=>plus(plus(p,edits.nodes?.[k?j:i]),edits.handles?.[i+'.'+k]))
      const pts=edgePoints(a,b,ctrl)
      return {a,b,ctrl,pts,length:sumLength(pts),d:'M'+pt(a)+(ctrl?' C'+ctrl.map(pt).join(' '):' L')+' '+pt(b)}
    })
    const outline=edges.flatMap(e=>e.pts.slice(0,-1))
    const cut=seam?allowance(outline,seam):outline
    const d=edges.map((e,i)=>i?e.d.slice(e.d.indexOf(' ')):e.d).join('')+'Z'
    for(const mark of s.edits?.notches||[]) {
      if(mark.id===id && edges[mark.i]) notches.push([mark.i,mark.f])
    }
    const marks=notches.map(([i,f])=>{
      const {p,n}=at(edges[i].pts,f)
      return [add(p,mul(n,seam+.12)),sub(p,mul(n,.65))]
    })
    model[id]={id,xy,grain,center,coords,edges,outline,cut,d,marks,seam}
    return model[id]
  }
  const halfWidth=Math.max(H,C,S), gap=13
  function bodice(front){
    const D=front?depth:2.5, indent=front?3.5:2.1, side=s.style==='boxy'?0:1.2
    const nodes=[[-N,0],[0,D],[N,0],[S,3.5],[C,A],[H,L],[-H,L],[-C,A],[-S,3.5]]
    const curves={
      0:[[-N,D*.5523],[-N*.5523,D]], 1:[[N*.5523,D],[N,D*.5523]],
      3:[[S-.7,3.5+(A-3.5)*.37],[Math.min(C,S)-indent,A-2.8]],
      4:[[C-side*.55,A+(L-A)*.44],[H-side,L-(L-A)*.29]],
      6:[[-H+side,L-(L-A)*.29],[-C+side*.55,A+(L-A)*.44]],
      7:[[-Math.min(C,S)+indent,A-2.8],[-S+.7,3.5+(A-3.5)*.37]]
    }
    const marks=[[3,.65],[7,.35],[4,.56],[6,.44]]
    if(!front) marks.push([3,.7],[7,.3])
    return make(front?'front':'back',nodes,curves,marks,
      [(front?-1:1)*(halfWidth+gap/2),0],[[0,D+6],[0,L-6]],[0,(D+L)/2])
  }
  const F=bodice(true), B=bodice(false)
  // Solve both cap halves separately against the actual (possibly edited) armscye.
  const cap=Math.min(A*.51,sleeve*.64)
  function half(arm,sign) {
    const profile=w=>[[0,0],[sign*w*.52,0],[sign*w*.60,cap*.89],[sign*w,cap]]
    let low=2, high=arm+1
    for(let i=0;i<23;i++) {
      const w=(low+high)/2, [a,u,v,b]=profile(w)
      if(sumLength(edgePoints(a,b,[u,v]))>arm) high=w
      else low=w
    }
    return profile((low+high)/2)
  }
  const [,fu,fv,fa]=half(F.edges[3].length,-1), [,bu,bv,ba]=half(B.edges[3].length,1)
  const cuffRatio=s.style==='long'?.49:.88
  const taper=(ba[0]-fa[0])*(1-cuffRatio)*.5
  const bandLen=.89*(F.edges[0].length+F.edges[1].length+B.edges[0].length+B.edges[1].length)
  const Y=L+18, spread=Math.max(halfWidth+gap/2,(ba[0]+bandLen/2+10)/2)
  make('sleeve',[[0,0],ba,[ba[0]-taper,sleeve],[fa[0]+taper,sleeve],fa],
    {0:[bu,bv],4:[fv,fu]},[[0,.65],[0,.7],[4,.35],[2,.5]],
    [-spread,Y],[[0,3],[0,sleeve-2]],[0,sleeve*.55])
  const K=bandLen/2, bandWidth=5
  make('collar',[[-K,0],[K,0],[K,bandWidth],[-K,bandWidth]],{},
    [[0,.25],[0,.5],[0,.75],[2,.5]],[spread,Y+Math.min(10,sleeve*.4)-2.5],
    [[-K+2,bandWidth/2],[K-2,bandWidth/2]],[0,bandWidth+6])
  return model
}

function bounds(m){
  const all=Object.values(m).flatMap(p=>p.cut.map(a=>add(a,p.xy)))
  const x=all.map(p=>p[0]),y=all.map(p=>p[1])
  return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]
}
const translate = xy=>'translate('+xy.map(fmt).join(' ')+')'
function title(id,t) {
  return {front:t('前片','Front'),back:t('后片','Back'),sleeve:t('袖片','Sleeve'),collar:t('领条','Neckband')}[id]
}
function construction(s,m) {
  return (s.edits?.lines||[]).map(l=>{
    const o=m[l.id]?.xy||[0,0]
    return [add(l.a,o),add(l.b,o)]
  })
}
function box(m,s){
  const b=bounds(m)
  for(const [x,y] of construction(s,m).flat()){
    b[0]=Math.min(b[0],x); b[1]=Math.min(b[1],y); b[2]=Math.max(b[2],x); b[3]=Math.max(b[3],y)
  }
  return b
}
export function exportSVG(s,m,t) {
  const [x,y,r,b]=box(m,s), w=r-x+6,h=b-y+6
  const line=([a,b])=>'<path d="M'+pt(a)+' L'+pt(b)+'"/>'
  const caption=(a,text)=>'<text x="'+fmt(a[0])+'" y="'+fmt(a[1])+'" fill="#252c33" stroke="none" text-anchor="middle" font-size="1.05" font-family="sans-serif">'+text+'</text>'
  function annotation(p){
    const [a,b]=p.grain, v=unit(sub(b,a)), n=[-v[1]*.3,v[0]*.3], c=p.center
    const arrow=(tip,dir)=>{
      const end=add(tip,mul(v,dir))
      return line([add(end,n),tip])+line([sub(end,n),tip])
    }
    const split=p.id==='collar'?line(p.grain):
      line([a,sub(c,[0,1.5])])+line([add(c,[0,1.5]),b])
    const seams=(s.edits?.seams||[]).flatMap((pair,i)=>pair.filter(ref=>ref.id===p.id).map(ref=>{
      const {p:mid,n}=at(p.edges[ref.i].pts,.5)
      return caption(sub(mid,mul(n,1.4)),'S'+(i+1))
    }))
    return '<g stroke-width=".035">'+split+arrow(a,1)+arrow(b,-1)+'</g>'+
      caption([c[0],p.id==='collar'?1.75:c[1]+.4],title(p.id,t)+' × '+(p.id==='sleeve'?2:1))+seams.join('')
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+fmt(w*10)+'mm" height="'+fmt(h*10)+'mm" viewBox="'+[x-3,y-3,w,h].map(fmt).join(' ')+'">'+
    '<title>Formline · 1:1 · cm</title><g stroke="#20252a" stroke-width=".045" fill="none">'+
    Object.values(m).map(p=>'<g id="'+p.id+'" transform="'+translate(p.xy)+'">'+
      (p.seam?'<polygon points="'+p.cut.map(pt).join(' ')+'"/>':'')+
      '<path d="'+p.d+'" '+(p.seam?'stroke-dasharray=".4 .25"':'')+'/>'+
      '<g stroke-width=".085">'+p.marks.map(line).join('')+'</g>'+
      annotation(p)+'</g>'
    ).join('')+'<g stroke-dasharray=".3 .3">'+construction(s,m).map(line).join('')+'</g>'+
    '<g id="scale-check" transform="'+translate([x,b+1.5])+'"><path d="M0 -.5V.5M0 0H10M10 -.5V.5"/>'+
    caption([13,.4],'100 mm')+'</g></g></svg>'
}
export function exportDXF(s,m) {
  const [minX,,,maxY]=box(m,s)
  // Plain AutoCAD R12 polylines in mm; not a vendor-specific grading format.
  const records=[999,'Formline - units: mm - scale 1:1',0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$MEASUREMENT',70,1,0,'ENDSEC',0,'SECTION',2,'ENTITIES']
  function path(layer,points,origin=[0,0],closed=false){
    records.push(0,'POLYLINE',8,layer,66,1,10,0,20,0,30,0,70,+closed)
    for(const [x,y] of points)records.push(0,'VERTEX',8,layer,10,fmt(10*(origin[0]+x-minX)),20,fmt(10*(maxY-origin[1]-y)),30,0)
    records.push(0,'SEQEND',8,layer)
  }
  for(const p of Object.values(m)){
    const id=p.id.toUpperCase()
    path(id+'_CUT',p.cut,p.xy,true)
    if(p.seam)path(id+'_STITCH',p.outline,p.xy,true)
    path(id+'_GRAIN',p.grain,p.xy)
    for(const mark of p.marks)path(id+'_NOTCH',mark,p.xy)
  }
  for(const line of construction(s,m))path('CONSTRUCTION',line)
  for(const [i,pair] of (s.edits?.seams||[]).entries()){
    for(const edge of pair){
      const piece=m[edge.id]
      path('SEAM_PAIR_'+(i+1),piece.edges[edge.i].pts,piece.xy)
    }
  }
  records.push(0,'ENDSEC',0,'EOF','')
  return records.join('\r\n')
}

const limits={chest:[85,150],length:[45,92],sleeve:[12,72],shoulder:[36,68],neck:[14,28],depth:[4,22],armhole:[18,36],hem:[85,154]}
const rounded=(key,n)=>clamp(Math.round(n*10)/10,...limits[key])
const pathStr=pts=>'M'+pts.map(pt).join(' L')
let sequence=0
export function createPattern(container,initialState,callbacks={}) {
  const root=document.createElementNS('http://www.w3.org/2000/svg','svg')
  const gridID='fl-pattern-grid-'+(++sequence)
  root.style.cssText='display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;outline:none'
  root.setAttribute('tabindex','0')
  container.append(root)
  let state={...initialState}, model=draft(state), active='front',mode='select'
  let W=0,H=0,fit=1,mag=1,O=[0,0],S=1,pan=[0,0],center=[0,0]
  let drag=null, ruler=null, seamAnchor=null,over=null,editor=null,pinch=null
  let referenceData=null, referencePath=''
  const reference=()=>state.refShow===false?null:state.reference
  function referenceOrigin(m){
    const [x,y]=bounds(m)
    return [x+(Number.isFinite(state.refX)?state.refX:0),y+(Number.isFinite(state.refY)?state.refY:0)]
  }
  function renderReference(){
    const ref=reference()
    if(!ref)return ''
    if(referenceData!==ref){
      referencePath=ref.lines.map(pathStr).join(' ')
      referenceData=ref
    }
    return '<path transform="'+translate(referenceOrigin(model))+'" d="'+referencePath+'" fill="none" pointer-events="none" stroke="#188078" stroke-width="'+1.25/S+'" stroke-dasharray="'+5/S+' '+3/S+'" opacity=".9"/>'
  }
  const pointers=new Map()
  const t=(cn,en)=>callbacks.t?.(cn,en)??(state.lang==='en'?en:cn)
  const world=p=>mul(sub(p,O),1/S)
  const point=e=>{
    const r=root.getBoundingClientRect()
    return [e.clientX-r.left,e.clientY-r.top]
  }
  function recenter(includeMoves=true){
    let [x,y,r,b]=includeMoves?box(model,state):bounds(draft({...state,edits:{}}))
    const ref=reference()
    if(ref){
      const [left,top]=referenceOrigin(model)
      x=Math.min(x,left);y=Math.min(y,top)
      r=Math.max(r,left+ref.width);b=Math.max(b,top+ref.height)
    }
    const mx=state.dimensions===false?16:39, my=state.dimensions===false?62:78
    fit=Math.max(.0001,Math.min(Math.max(1,W-mx*2)/(r-x),Math.max(1,H-my*2)/(b-y)))
    center=[(r+x)/2,(b+y)/2]
  }
  function resize(){
    W=Math.max(container.clientWidth,1); H=Math.max(container.clientHeight,1)
    root.setAttribute('viewBox','0 0 '+W+' '+H)
    recenter()
    draw()
  }
  function home(){
    mag=1; pan=[0,0]
    recenter(); draw()
    callbacks.onZoom?.(100)
  }
  function zoom(k,p=[W/2,H/2]){
    if(!Number.isFinite(k)||k<=0)return
    const next=clamp(mag*k,.25,12), pivot=sub(p,[W/2,H/2])
    pan=add(pivot,mul(sub(pan,pivot),next/mag))
    mag=next; draw(); callbacks.onZoom?.(Math.round(mag*100))
  }
  function select(id){
    if(!ids.includes(id)&&id!==null)return
    const changed=active!==id
    active=id; draw()
    if(changed)callbacks.onSelect?.(id)
  }
  function update(s) {
    const reframe=[...Object.keys(limits),'reference','refShow'].some(k=>s[k]!==undefined && s[k]!==state[k])
    state={...state,...s};model=draft(state)
    if(reframe && !drag && mag===1)recenter(false)
    draw()
  }
  function commit(patch){
    update(patch)
    callbacks.onChange?.(patch)
  }
  function tool(name) {
    mode=name; ruler=seamAnchor=over=null
    draw()
  }
  function line(points,color=ink,width=1,dash='',extra=''){
    return '<path d="'+pathStr(points)+'" fill="none" stroke="'+color+'" stroke-width="'+width/S+'" '+(dash?'stroke-dasharray="'+dash.split(' ').map(n=>n/S).join(' ')+'" ':'')+extra+'/>'
  }
  function dot(p,r,color=orange,fill='#fff',extra=''){
    return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r/S+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+1.25/S+'" '+extra+'/>'
  }
  function label(p,text,px=12,color=ink,extra=''){
    return '<text x="'+p[0]+'" y="'+p[1]+'" font-size="'+px/S+'" fill="'+color+'" text-anchor="middle" dominant-baseline="central" '+extra+'>'+text+'</text>'
  }
  function dimension(a,b,side,key,value,chosen){
    const v=unit(sub(b,a)), n=mul([-v[1],v[0]],side)
    const d=(p,len)=>add(p,mul(n,len/S)), color=chosen?'#bf5638':'#65717a'
    const A=d(a,17),B=d(b,17),mid=mix(A,B,.5)
    const text=value.toFixed(1)
    const space=(text.length*3.5+4)/S
    const rotate=Math.abs(v[1])>.9?'transform="rotate(-90 '+pt(mid)+')" ':''
    const cap=p=>line([d(p,8),d(p,21)],color,.7)
    const slash=p=>line([sub(p,[2.2/S,-2.2/S]),add(p,[2.2/S,-2.2/S])],color,1)
    if(dist(A,B)*S<text.length*7+12)return ''
    const attr=key?'data-dim="'+key+'" style="cursor:'+(rotate?'ns':'ew')+'-resize"':''
    return '<g '+attr+'>'+cap(a)+cap(b)+slash(A)+slash(B)+
      line([A,sub(mid,mul(v,space))],color,.7)+line([add(mid,mul(v,space)),B],color,.7)+
      label(mid,text,11.5,color,rotate+'font-weight="500"')+'</g>'
  }
  function dimensions(p,chosen){
    if(state.dimensions===false)return ''
    const {coords:a,id}=p
    if(id==='front'||id==='back'){
      const x=Math.max(state.shoulder/2,state.hem/4,state.chest/4)
      return dimension(a[6],a[5],1,'hem',dist(a[6],a[5]),chosen)+
        (id==='front'?dimension([Math.min(-x,a[6][0]),a[0][1]],a[6].map((v,i)=>i?v:Math.min(-x,a[6][0])),1,'length',a[6][1]-a[0][1],chosen)+
        dimension(a[0],a[2],-1,'neck',dist(a[0],a[2]),chosen):
        dimension([a[8][0],0],[a[3][0],0],-1,'shoulder',dist(a[3],a[8]),chosen)+
        dimension([x,a[2][1]],[x,a[4][1]],-1,'armhole',a[4][1]-a[2][1],chosen))
    }
    if(id==='sleeve')return dimension([a[4][0],a[0][1]],[a[4][0],a[3][1]],1,'sleeve',a[3][1]-a[0][1],chosen)
    return dimension(a[0],a[1],-1,null,dist(a[0],a[1]),chosen)
  }
  function detail(p,chosen){
    const {id,center:c,grain:[a,b]}=p, color=chosen?'#b94c2c':'#404951'
    const band=id==='collar', sleeve=id==='sleeve', dir=unit(sub(b,a)), n=[dir[1],-dir[0]]
    function arrow(p,s){
      const tail=add(p,mul(dir,s*5/S))
      return line([sub(tail,mul(n,2.4/S)),p,add(tail,mul(n,2.4/S))],color,1)
    }
    const h=dist(a,b)*S, compact=band||sleeve
    let out=''
    if(state.grain!==false && (band||h>64)){
      const gap=compact?13:22
      out+='<g opacity=".78">'+arrow(a,1)+arrow(b,-1)+
        (band?line([a,b],color,.85,'5 2'):line([a,sub(c,mul(dir,gap/S))],color,.85)+line([add(c,mul(dir,gap/S)),b],color,.85))+'</g>'
    }
    if(S<1.1)return out
    const qty='× '+(sleeve?2:1)
    const caption=title(id,t)
    const pos=band?[0,5+15/S]:c
    if(compact){
      return out+label(pos,caption+'<tspan font-weight="400" fill="'+grey+'" font-size="'+11/S+'"> · '+qty+'</tspan>',12.5,color,'font-weight="550"')
    }
    return out+label(sub(pos,[0,8/S]),caption,14,color,'font-weight="600"')+label(add(pos,[0,10/S]),qty,12,chosen?'#c36a4d':grey)
  }
  function renderPiece(p){
    const chosen=active===p.id, color=chosen?orange:ink
    const nodes=chosen&&(mode==='select'||mode==='edit')
    const fill=chosen?'#fff3ec':'#fdfdfc'
    let out='<g data-id="'+p.id+'" transform="'+translate(p.xy)+'" '+((mode==='select'||mode==='edit')?'style="cursor:move"':'')+'>'
    out+='<path d="'+(p.seam?pathStr(p.cut)+' Z':p.d)+'" stroke="'+color+'" stroke-width="'+(chosen?1.5:1.15)/S+'" fill="'+fill+'" fill-opacity="'+(reference() ? .35 : .95)+'"/>'
    if(p.seam) out+='<path d="'+p.d+'" stroke="'+color+'" stroke-opacity=".8" stroke-width="'+.85/S+'" stroke-dasharray="'+3.4/S+' '+2.8/S+'" fill="none"/>'
    out+='<g pointer-events="none">'+p.marks.map(m=>line(m,color,1.3)).join('')+detail(p,chosen)+'</g>'
    const mates=state.edits?.seams||[]
    for(const [i,e] of p.edges.entries()){
      const hit=ref=>ref && ref.id===p.id && ref.i===i
      const mi=mates.findIndex(pair=>pair.some(hit))
      if(hit(seamAnchor)||hit(over)||mi>=0){
        const hue=hit(seamAnchor)||hit(over)?orange:['#13786d','#6961d2','#0891b2','#c34078'][mi%4]
        out+=line(e.pts,hue,2.5,hit(over)?'':'5 2')
        if(mi>=0 && mode==='sew'){
          const {p:mid,n}=at(e.pts,.5)
          out+=label(add(mid,mul(n,-10/S)),'S'+(mi+1),11,hue,'font-weight="650"')
        }
      }
      if(nodes && mode==='edit' && e.ctrl) {
        e.ctrl.forEach((u,k)=>{
          const idx=i+'.'+k
          out+=line([k?e.b:e.a,u],orange,.9,'3 2')+dot(u,3.4,orange,'#fff','data-handle="'+idx+'" style="cursor:crosshair"')
        })
      }
    }
    if(nodes)p.coords.forEach((a,i)=>{
      out+=dot(a,3.15,orange,'#fff','data-node="'+i+'" style="cursor:crosshair"')
    })
    out+='</g><g transform="'+translate(p.xy)+'">'+dimensions(p,chosen)+'</g>'
    return out
  }
  function draw(){
    S=fit*mag; O=add(sub([W/2,H/2],mul(center,S)),pan)
    root.style.cursor=drag?.type==='pan'?'grabbing':mode==='pan'?'grab':mode==='select'?'default':'crosshair'
    const grid=5*S*(S<1?5**Math.ceil(Math.log(1/S)/Math.log(5)):S>8?.2:1)
    let html=''
    if(state.grid!==false)html='<defs><pattern id="'+gridID+'" patternUnits="userSpaceOnUse" x="'+O[0]+'" y="'+O[1]+'" width="'+grid+'" height="'+grid+'"><path d="M0 '+grid+' V0 H'+grid+'" stroke="#dce1e5" stroke-width="1.35" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#'+gridID+')" pointer-events="none"/>'
    html+='<g transform="'+translate(O)+' scale('+S+')" stroke-linejoin="round" stroke-linecap="round" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-variant-numeric="tabular-nums">'+
      renderReference()+Object.values(model).sort((a,b)=>+(a.id===active)-+(b.id===active)).map(renderPiece).join('')
    html+=construction(state,model).map(l=>line(l,'#126fa2',1.2,'5 3')).join('')
    if(ruler){
      const [a,b]=ruler, mid=add(mix(a,b,.5),[0,-17/S])
      html+=line(ruler,orange,1.5)+dot(a,3)+dot(b,3)+
        '<rect x="'+(mid[0]-34/S)+'" y="'+(mid[1]-10/S)+'" width="'+68/S+'" height="'+20/S+'" rx="'+4/S+'" fill="#33383c"/>'+
        label(mid,dist(a,b).toFixed(2)+' cm',12,'white')
    }
    root.innerHTML=html+'</g>'
  }
  function nearest(pos){
    let best=null, min=Math.max(11/S,model.front.seam+.45)
    for(const p of Object.values(model)){
      const q=sub(pos,p.xy)
      p.edges.forEach((e,i)=>{
        let travelled=0
        for(let k=1;k<e.pts.length;k++){
          const a=e.pts[k-1], b=e.pts[k], u=sub(b,a), v=sub(q,a)
          const t=clamp((u[0]*v[0]+u[1]*v[1])/(u[0]**2+u[1]**2||1),0,1)
          const d=dist(q,mix(a,b,t)), len=dist(u)
          if(d<min){
            min=d; best={id:p.id,i,f:clamp((travelled+t*len)/(e.length||1),.02,.98)}
          }
          travelled+=len
        }
      })
    }
    return best
  }
  function mark(pos){
    const ref=nearest(pos)
    if(!ref)return
    const edits=structuredClone(state.edits||{})
    select(ref.id)
    if(mode==='notch'){
      const list=edits.notches??=[]
      const i=list.findIndex(n=>n.id===ref.id&&n.i===ref.i&&Math.abs(n.f-ref.f)<.04)
      if(i<0)list.push(ref)
      else list.splice(i,1)
      commit({edits}); return
    }
    const edge={id:ref.id,i:ref.i}
    const matches=(a,b)=>a.id===b.id&&a.i===b.i
    if(!seamAnchor){seamAnchor=edge; draw(); return}
    if(matches(edge,seamAnchor)){seamAnchor=null; draw(); return}
    const pairs=edits.seams||[]
    const pair=[seamAnchor,edge]
    const same=pairs.some(old=>old.every(a=>pair.some(b=>matches(a,b))))
    edits.seams=pairs.filter(old=>!old.some(a=>pair.some(b=>matches(a,b))))
    if(!same)edits.seams.push(pair)
    seamAnchor=over=null
    commit({edits})
  }
  const paramDrag=(d,dx,dy)=>{
    const a=d.startState,i=d.index
    if(d.key){
      const k=d.key,delta=['length','armhole','sleeve'].includes(k)?dy:dx
      return {[k]:rounded(k,a[k]+delta*(k==='hem'?2:1))}
    }
    if(d.id==='sleeve' && (i===2||i===3))return {sleeve:rounded('sleeve',a.sleeve+dy)}
    if(d.id!=='front'&&d.id!=='back')return
    switch(i){
      case 0: case 2: return {neck:rounded('neck',a.neck+dx*(i===0?-2:2))}
      case 1: if(d.id==='front')return {depth:rounded('depth',a.depth+dy)}
        break
      case 3: case 8: return {shoulder:rounded('shoulder',a.shoulder+dx*(i===8?-2:2))}
      case 4: case 7: return {chest:rounded('chest',a.chest+dx*(i===7?-4:4)),armhole:rounded('armhole',a.armhole+dy)}
      case 5: case 6: return {hem:rounded('hem',a.hem+dx*(i===6?-4:4)),length:rounded('length',a.length+dy)}
    }
  }
  function retrievePatch(d,move){
    const params=(d.type==='dim'||(mode==='select'&&d.type==='node'))&&paramDrag(d,...move)
    if(params)return params
    const edits=structuredClone(d.startState.edits||{})
    const pieces=edits.pieces??={}
    const p=pieces[d.id]??={}
    if(d.type==='piece')p.offset=plus(move,p.offset).map(fmt)
    else {
      const handles=d.type==='node'?(p.nodes??={}):(p.handles??={})
      handles[d.index]=plus(move,handles[d.index]).map(fmt)
    }
    return {edits}
  }
  function numeric(target,event){
    const key=target.dataset.dim
    if(!limits[key])return
    event.preventDefault(); event.stopPropagation()
    editor?.remove()
    const input=editor=document.createElement('input')
    const mid=target.getBoundingClientRect()
    const left=clamp(mid.left+mid.width/2-36,2,window.innerWidth-74)
    const top=clamp(mid.top+mid.height/2-16,2,window.innerHeight-34)
    const factor=key==='hem'?2:1
    input.type='number';input.min=limits[key][0]/factor;input.max=limits[key][1]/factor
    input.step='.05'; input.value=state[key]/factor
    input.setAttribute('aria-label',key+' (cm)')
    input.style.cssText='position:fixed;z-index:2147483645;box-sizing:border-box;font-size:14px;outline:none;text-align:center;color:#24272a;background:white;border:1px solid '+orange+';border-radius:5px;width:72px;height:32px;top:'+top+'px;left:'+left+'px'
    document.body.append(input)
    input.focus();input.select()
    input.addEventListener('keydown',e=>{
      e.stopPropagation()
      if(e.key==='Enter')input.blur()
      if(e.key==='Escape'){input.value='';input.blur()}
    })
    input.addEventListener('blur',()=>{
      if(editor!==input)return
      editor=null; input.remove()
      if(!Number.isFinite(input.valueAsNumber))return
      const value=rounded(key,input.valueAsNumber*factor)
      if(value!==state[key])commit({[key]:value})
    })
  }
  function abort(){
    if(drag?.patch){
      const previous=drag.startState
      state=previous; model=draft(state)
      callbacks.onChange?.(Object.fromEntries(Object.keys(drag.patch).map(k=>[k,previous[k]])),true)
    }
    drag=ruler=over=seamAnchor=null; draw()
  }
  function down(e){
    if(e.button===2)return
    root.focus({preventScroll:true})
    const px=point(e), q=world(px)
    pointers.set(e.pointerId,px)
    root.setPointerCapture(e.pointerId)
    if(pointers.size===2){
      abort()
      const [a,b]=pointers.values()
      pinch={mid:mix(a,b,.5),dist:dist(a,b)||1}
      return
    }
    if(pointers.size>1)return
    const data=e.target.dataset
    const id=e.target.closest('[data-id]')?.dataset.id
    const d={id,px,q,startState:state,offset:pan,pointer:e.pointerId}
    if(e.button===1||mode==='pan'||e.altKey)d.type='pan'
    else if(mode==='notch'||mode==='sew'){mark(q);return}
    else if(mode==='measure'||mode==='pen'){
      d.type=mode; ruler=[q,q]
    } else if(data.dim || e.target.closest('[data-dim]')){
      d.target=e.target.closest('[data-dim]')
      d.key=d.target.dataset.dim
      d.type='dim'
    } else if(id){
      if(data.node!==undefined){d.type='node'; d.index=+data.node}
      else if(data.handle){d.type='handle';d.index=data.handle}
      else d.type='piece'
      if(id!==active)select(id)
    } else d.type='pan'
    drag=d
  }
  function move(e){
    const px=point(e)
    if(pointers.has(e.pointerId))pointers.set(e.pointerId,px)
    if(pinch&&pointers.size===2){
      const [a,b]=pointers.values()
      const mid=mix(a,b,.5), d=dist(a,b)||1
      pan=add(pan,sub(mid,pinch.mid))
      zoom(d/pinch.dist,mid)
      pinch={mid,dist:d};return
    }
    if(!drag){
      if(mode==='notch'||mode==='sew'){
        const edge=nearest(world(px))
        if(over?.id!==edge?.id||over?.i!==edge?.i){over=edge; draw()}
      }
      return
    }
    if(drag.pointer!==e.pointerId)return
    const delta=sub(px,drag.px)
    if(dist(delta)<1.25&&!drag.moved)return
    drag.moved=true
    if(drag.type==='pan'){pan=add(drag.offset,delta); draw(); return}
    if(drag.type==='measure'||drag.type==='pen'){
      let b=world(px)
      if(e.shiftKey) b[Math.abs(delta[0])>Math.abs(delta[1])?1:0]=drag.q[Math.abs(delta[0])>Math.abs(delta[1])?1:0]
      ruler=[drag.q,b]; draw(); return
    }
    const patch=drag.patch=retrievePatch(drag,mul(delta,1/S))
    state={...drag.startState,...patch}
    model=draft(state); draw()
    if(!patch.edits)callbacks.onChange?.(patch,true)
  }
  function up(e){
    pointers.delete(e.pointerId)
    if(pointers.size<2)pinch=null
    if(!drag||drag.pointer!==e.pointerId)return
    const d=drag
    drag=null
    if(e.type==='pointercancel'){
      drag=d;abort();return
    }
    if(d.patch){
      state=d.startState
      commit(d.patch)
    }else if(d.type==='dim'&&!d.moved){
      numeric(d.target,e)
    }else if(d.type==='measure'&&ruler){
      if(d.moved)callbacks.onMeasure?.(dist(...ruler))
      else ruler=null
    }else if(d.type==='pen'&&ruler){
      const l=ruler; ruler=null
      if(d.moved){
        const origin=model[d.id]?.xy||[0,0]
        const edits=structuredClone(state.edits||{})
        const lines=edits.lines??=[]
        lines.push({id:d.id||null,a:sub(l[0],origin).map(fmt),b:sub(l[1],origin).map(fmt)})
        commit({edits})
      }
    }
    draw()
  }
  const controller=new AbortController()
  function listen(type,handler){
    root.addEventListener(type,handler,{passive:false,signal:controller.signal})
  }
  listen('pointerdown',down);listen('pointermove',move)
  listen('pointerup',up);listen('pointercancel',up)
  listen('pointerleave',()=>{if(over){over=null;draw()}})
  listen('wheel',e=>{
    e.preventDefault()
    if(!drag)zoom(Math.exp(clamp(-e.deltaY*.002,-.4,.4)),point(e))
  })
  listen('dblclick',e=>{
    const target=e.target.closest('[data-dim]')
    if(!target&&!e.target.closest('[data-id]')&&mode==='select')home()
  })
  listen('keydown',e=>{if(e.key==='Escape')abort()})
  const observer=new ResizeObserver(resize)
  observer.observe(container)
  resize()
  return {
    update,home,zoom,tool,select,
    svg:()=>exportSVG(state,model,t),
    dxf:()=>exportDXF(state,model),
    dispose(){observer.disconnect();controller.abort();editor?.remove();root.remove()}
  }
}
