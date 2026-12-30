// BLOCK coordinates are in drawing units, Y up. Apply all INSERT transforms
// before normalizing the entire drawing into the editor's cm / Y-down frame.
const get=(r,k,d='')=>r?.data.find(pair=>pair[0]===k)?.[1]??d
const num=(r,k,d=0)=>Number(get(r,k,d))
const decode=v=>v.replace(/\\U\+([0-9a-f]{4})/ig,(_,u)=>String.fromCharCode(parseInt(u,16)))
const unitCM={mm:.1,cm:1,in:2.54,m:100,ft:30.48}
const fmt=x=>+x.toFixed(4)
function setUp(tag){
 return {tag,lines:[],notes:[],rules:[],inserts:[],metadata:{},origin:[0,0]}
}
function readEntity(doc,r){
 const layer=get(r,8,'0')
 if(['80','81','82','83'].includes(layer))doc.specialNotches=true
 if(r.tag==='INSERT'){doc.inserts.push(r);return}
 if(r.tag==='TEXT'||r.tag==='MTEXT'||r.tag==='ATTRIB'){
  const text=decode(get(r,1)),a=/^\s*(piece name|size(?: name)?|quantity|material|category|units|sample size|style name|grade rule table)\s*:\s*(.+?)\s*$/i.exec(text)
  if(a)doc.metadata[a[1].toLowerCase()]=a[2]
  if(/^\s*#/.test(text)&&['1','2','3','4','6','7','8','11','13','14'].includes(layer))
   doc.rules.push({layer:+layer,text:text.trim(),xy:[num(r,10),num(r,20)]})
  return
 }
 if(r.tag==='POINT'){
  if(layer==='4'||layer==='13')doc.notes.push({layer,x:num(r,10),y:num(r,20),depth:Math.abs(num(r,30))})
  return
 }
 if(['LINE','ARC','CIRCLE','SPLINE','POLYLINE','LWPOLYLINE','VERTEX','SEQEND','ELLIPSE'].includes(r.tag)){
  doc.lines.push(0,r.tag)
  for(const [k,v] of r.data)doc.lines.push(k,v)
 }else if(!['ENDBLK','ENDSEC','EOF','ATTDEF'].includes(r.tag))doc.unknown=(doc.unknown||0)+1
}
export function blockDrawing(text,unit,flat){
 if(typeof text!=='string'||text.includes('\0')||text.length>8388608)throw Error('DXF format or size')
 if(!/(?:^|[\r\n])\s*(?:BLOCK|INSERT)\s*[\r\n]/i.test(text))return null
 const rows=text.replace(/^\uFEFF/,'').trim().split(/\r\n?|\n/)
 if(rows.length>1000000)throw Error('DXF too large')
 let section='',r=null,block,headerUnit
 const root=setUp(''),defs=new Map()
 function accept(){
  if(!r)return
  if(r.tag==='SECTION'){section=get(r,2).toUpperCase();return}
  if(r.tag==='ENDSEC'){section='';block=null;return}
  if(section==='BLOCKS'){
   if(r.tag==='BLOCK'){
    const key=get(r,2).trim().toUpperCase()
    if(!key||defs.size>=4096||defs.has(key))throw Error('DXF duplicate block')
    block=setUp(key);block.origin=[num(r,10),num(r,20)];defs.set(key,block)
   }else if(r.tag==='ENDBLK')block=null
   else if(block)readEntity(block,r)
  }else if(section==='ENTITIES')readEntity(root,r)
 }
 for(let i=0;i+1<rows.length;i+=2){
  const k=Number(rows[i].trim()),v=rows[i+1].trim()
  if(!Number.isInteger(k))throw Error('DXF code')
  if(k===9&&v==='$INSUNITS'&&+rows[i+2]===70)headerUnit=({1:'in',2:'ft',4:'mm',5:'cm',6:'m'})[+rows[i+3]]
  if(k===0){accept();r={tag:v.toUpperCase(),data:[]}}
  else if(r&&k!==999)r.data.push([k,v])
 }
 accept()
 if(!root.inserts.length){
  if(root.lines.length)return null
  for(const [key,value] of defs)if(value.metadata['piece name'])root.inserts.push({data:[[2,key]]})
 }
 if(!root.inserts.length)return null
 if(unit==='auto')unit=headerUnit||(/^eng/i.test(root.metadata.units)?'in':'mm')
 if(!Object.hasOwn(unitCM,unit))throw Error('DXF units')
 const scale=unitCM[unit],instances=[],stack=new Set()
 let count=0,ruleCount=0,skipped=0,visits=0,x0=Infinity,y1=-Infinity,x1=-Infinity,y0=Infinity
 function expand(doc,transform){
  if(stack.has(doc)||stack.size>12||++visits>4096)throw Error('DXF nested block limit')
  stack.add(doc)
  if(!doc.cached)doc.cached=doc.lines.length?flat([...doc.lines,0,'EOF'].join('\n'),'mm',true):{segments:[],layers:[],skipped:0}
  const {segments,layers}=doc.cached
  skipped+=doc.cached.skipped+(doc.unknown||0)
  if(segments.length){
   if((count+=doc.notes.length)>80000||(ruleCount+=doc.rules.length)>80000)throw Error('DXF points')
   const geometry=segments.map((line,n)=>{
    if((count+=line.length)>80000)throw Error('DXF points')
    const pts=line.map(a=>{
     const p=transform(a)
     if(!p.every(Number.isFinite))throw Error('DXF coordinates')
     x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])
     return p
    })
    return {layer:layers[n],pts}
   })
   const axes=segments.filter((_,i)=>layers[i]==='5')
   const [a,b]=axes[0]||[[0,0],[1,0]],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1
   const origin=transform([0,0]),vector=p=>transform(p).map((x,k)=>(x-origin[k])*(k?-1:1))
   const basis=axes.length>1||(axes.length&&(!Math.hypot(dx,dy)||axes[0].length!==2))?null:
     [vector([dx/len,dy/len]),vector([-dy/len,dx/len])]
   instances.push({tag:doc.tag,metadata:doc.metadata,geometry,basis,specialNotches:!!doc.specialNotches,
    rules:doc.rules.map(a=>({...a,p:transform(a.xy)})),
    notes:doc.notes.map(a=>({...a,p:transform([a.x,a.y]),depth:a.depth*scale}))})
  }
  for(const ins of doc.inserts){
   const child=defs.get(get(ins,2).toUpperCase())
   if(!child){skipped++;continue}
   const angle=num(ins,50)*Math.PI/180,cs=Math.cos(angle),sn=Math.sin(angle),ax=num(ins,41,1),ay=num(ins,42,1)
   const nx=num(ins,70,1),ny=num(ins,71,1),tx=num(ins,10),ty=num(ins,20),dx=num(ins,44),dy=num(ins,45)
   if(![nx,ny].every(v=>Number.isInteger(v)&&v>0&&v<=500)||nx*ny>500||!ax||!ay||num(ins,210)!==0||num(ins,220)!==0||num(ins,230,1)!==1)throw Error('DXF insert')
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)expand(child,([x,y])=>{
    const u=(x-child.origin[0])*ax+i*dx,v=(y-child.origin[1])*ay+j*dy
    return transform([tx+cs*u-sn*v,ty+sn*u+cs*v])
   })
  }
  stack.delete(doc)
 }
 expand(root,p=>p)
 if(!instances.length)throw Error('No supported DXF shapes')
 const normalized=([x,y])=>[fmt((x-x0)*scale),fmt((y1-y)*scale)],lines=[]
 for(const doc of instances){
  for(const g of doc.geometry){g.pts=g.pts.map(normalized);lines.push(g.pts)}
  for(const a of doc.notes)a.p=normalized(a.p)
  for(const a of doc.rules)a.p=normalized(a.p)
 }
 return {ref:{unit,skipped,width:fmt((x1-x0)*scale),height:fmt((y1-y0)*scale),lines},instances,metadata:root.metadata}
}

// R12, metric. Layer 1 always represents the actual cutting boundary.
// No grade rule table is implied. Each size is its own self-contained drawing.
const ascii=s=>String(s).replace(/[\x00-\x1f\x7f]/g,' ').replace(/[\\\u0080-\uffff]/g,v=>'\\U+'+v.charCodeAt(0).toString(16).toUpperCase().padStart(4,'0'))
const mm=x=>+(x*10).toFixed(3)
export function writeApparel(shapes,size,style,grading){
 if(!shapes.length)throw Error('Empty apparel drawing')
 const layers=[0,1,2,3,4,6,7,8,11,13,14,15]
 const out=[999,grading?'Formline apparel pattern / graded / mm':'Formline apparel pattern / single size / mm',0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,4,9,'$MEASUREMENT',70,1,0,'ENDSEC',0,'SECTION',2,'TABLES',0,'TABLE',2,'LAYER',70,layers.length]
 for(const n of layers)out.push(0,'LAYER',2,n,70,0,62,n%7+1,6,'CONTINUOUS')
 out.push(0,'ENDTAB',0,'ENDSEC',0,'SECTION',2,'BLOCKS')
 const origin=[0,0]
 const xy=([x,y],offset=0)=>[10+offset,mm(x-origin[0]),20+offset,mm(origin[1]-y)]
 const label=(v,x,y)=>out.push(0,'TEXT',8,1,10,x,20,y,40,5,1,ascii(v))
 const line=(layer,a,b)=>out.push(0,'LINE',8,layer,...xy(a),...xy(b,1))
 function poly(layer,points,close){
  const a=points.slice()
  if(a.length>2&&Math.hypot(a[0][0]-a.at(-1)[0],a[0][1]-a.at(-1)[1])<.00001){close=true;a.pop()}
  out.push(0,'POLYLINE',8,layer,66,1,10,0,20,0,30,0,70,+close)
  for(const p of a)out.push(0,'VERTEX',8,layer,...xy(p),30,0,70,0)
  out.push(0,'SEQEND',8,layer)
 }
 const inserts=[]
 for(const [index,s] of shapes.entries()){
  const name='FL_'+String(index+1).padStart(3,'0')+'_'+String(size).replace(/[^A-Za-z0-9_-]/g,'_')
  origin[0]=s.box.x;origin[1]=s.box.b
  inserts.push(0,'INSERT',8,1,2,name,10,mm(s.box.x),20,mm(-s.box.b),30,0)
  out.push(0,'BLOCK',8,1,2,name,70,0,10,0,20,0,30,0,3,name)
  poly(1,s.cut,true)
  if(grading){
   for(const p of s.cut)out.push(0,'POINT',8,2,...xy(p),30,0)
   for(const {layer,p,id} of grading.points[index])out.push(0,'TEXT',8,layer,...xy(p),40,2,1,'#'+id)
  }
  if(s.sew)poly(14,s.sew,true)
  for(const [i,a] of s.aux.entries()){
   const layer=s.tags?.[i]||8
   if(layer===13)out.push(0,'POINT',8,13,...xy(a[0]),30,0)
   else if(layer===6&&a.length===2)line(6,...a)
   else poly(layer,a,layer===11)
  }
  if(s.grain)line(7,...s.grain)
  for(const [a,b] of s.notches){
   const angle=(Math.atan2(a[1]-b[1],b[0]-a[0])*180/Math.PI+360)%360
   out.push(0,'POINT',8,4,...xy(a),30,mm(Math.hypot(a[0]-b[0],a[1]-b[1])),50,+angle.toFixed(4))
  }
  const pairs=s.mirror?Math.floor(s.count/2):0
  const meta=['Piece Name: '+s.name,'Quantity: '+(s.count-pairs)+','+pairs,'Size: '+size,'Material: '+(s.material||'Shell')]
  meta.forEach((v,i)=>label(v,mm(s.box.w/4),mm(s.box.h/2)-i*7))
  out.push(0,'ENDBLK',8,1)
 }
 out.push(0,'ENDSEC',0,'SECTION',2,'ENTITIES',...inserts)
 ;['Style Name: '+(style||'Formline'),'Sample Size: '+size,'Units: METRIC','Author: Formline','Grade Rule Table: '+(grading?.name||'')].forEach((v,i)=>label(v,0,-20-i*8))
 out.push(0,'ENDSEC',0,'EOF','')
 return out.join('\r\n')
}
