import test from 'node:test'
import assert from 'node:assert/strict'
import {sew,triangulate} from '../src/fit3d/sew.js'
import {adjustSize,create,stylesFor,forSize} from '../src/model.js'
import {layout} from '../src/geometry.js'
import {cutPanels} from '../src/fit3d/cuts.js'
import {clothInspector} from '../scripts/intersections.js'

function grid(cols,rows,pose=(x,y)=>[x,y,0]){
 const xy=[],xyz=[],pins=[]
 for(let r=0;r<rows;r++)for(let j=0;j<cols;j++){
  const [x,y,z,pin=0]=pose(j,0-r)
  xy.push(j,-r);xyz.push(x,y,z);pins.push(pin)
 }
 return {cols,rows,xy:Float32Array.from(xy),xyz:Float32Array.from(xyz),pins:Float32Array.from(pins)}
}
const point=(a,id)=>a.slice(3*id,3*id+3)
const close=(x,y,tol=.00001)=>assert.ok(Math.abs(x-y)<tol,`${x} differs from ${y}`)

test('Turned corner keeps sewn lining faces distinct and preserves panel orientation',()=>{
 const tri=triangulate(4,3)
 assert.equal(tri.length,36)
 assert.deepEqual([...tri.slice(-6)],[6,10,11,6,11,7])
 for(let k=0;k<tri.length;k+=3){
  const [a,b,c]=tri.slice(k,k+3)
  const x=i=>i%4,y=i=>-Math.floor(i/4)
  assert.equal((x(b)-x(a))*(y(c)-y(a))-(x(c)-x(a))*(y(b)-y(a)),1)
 }
})

test('Rigidly posed skew cut is a zero-energy equilibrium, including the last cell',()=>{
 const p=grid(7,5)
 for(let i=0;i<p.pins.length;i++){
  const a=p.xy[2*i],b=p.xy[2*i+1],x=a+.03*a*b+.08*b,y=b-.15*a
  p.xy.set([x,y],2*i)
  p.xyz.set([4+.6*x,3+y,.8*x],3*i)
 }
 const [xyz]=sew({},[p],[],{gravity:0,guide:0})
 xyz.forEach((value,i)=>close(value,p.xyz[i],.00005))
})

test('Sewn junctions have one position, hold fixed supports, and leave input arrays intact',()=>{
 const parts=[grid(5,8),grid(5,8,(x,y)=>[x+5,y,.3]),grid(3,3,(x,y)=>[x+3,y,.7])]
 const joins=[[2,0,1,0]]
 for(let i=0;i<8;i++)joins.push([0,5*i+4,1,5*i])
 parts[0].pins[4]=1
 const before=structuredClone(parts),out=sew({},parts,joins)
 for(const [a,i,b,j] of joins)assert.deepEqual(point(out[a],i),point(out[b],j))
 assert.deepEqual(point(out[1],0),point(parts[0].xyz,4))
 assert.deepEqual(before,parts)
 assert.ok(out[0].at(-2)<-7)
 assert.deepEqual(sew({},parts,joins),out)
 assert.throws(()=>sew({},parts,[[1,40,2,1]]),RangeError)
})

test('Stretch, bias and bending recover towards the cut according to fabric response',()=>{
 const p=grid(11,13,(x,y)=>[x*1.21+.32*y,y,.68*(x%2)])
 function energy(xyz){
  let stretch=0,bend=0
  for(let i=0;i<p.pins.length;i++){
   const j=i%p.cols,a=3*i
   if(j<p.cols-1)stretch+=Math.abs(xyz[a+3]-xyz[a]-1)
   if(j>0&&j<p.cols-1)bend+=Math.abs(xyz[a-1]-2*xyz[a+2]+xyz[a+5])
  }
  return {stretch,bend}
 }
 const soft=sew({mat:4,weight:146},[p],[],{gravity:0})[0]
 const firm=sew({mat:3,weight:397},[p],[],{gravity:0})[0]
 for(const result of [soft,firm]){
  assert.ok(energy(result).stretch<energy(p.xyz).stretch*.65)
  assert.ok(energy(result).bend<energy(p.xyz).bend*.5)
 }
 assert.ok(energy(firm).bend<energy(soft).bend)
})

test('Opposite sheets separate and subcell pocket supports preserve free sliding',()=>{
 const front=grid(7,7,(x,y)=>[x,y,-.2]),back=grid(7,7)
 const pocket=grid(3,3,(x,y)=>[x+2.5,y-2.25,-1])
 const anchors=[[2,0,0,1.25,1.5,.17],[2,4,0,2,2,.24,'limit']]
 const [a,b,c]=sew({},[front,back,pocket],[],{anchors,layers:[[0,1,.35]]})
 for(let i=2;i<a.length;i+=3)assert.ok(a[i]-b[i]>.34999)
 for(let j=0;j<3;j++){
  const at=(r,k)=>a[(r*7+k)*3+j]
  const base=.375*(at(1,1)+at(1,2))+.125*(at(2,1)+at(2,2))
  close(c[j],base+(j===2?.17:0))
 }
 assert.ok(c[14]>=a[3*16+2]+.23999)
 assert.ok(Math.abs(c[12]-a[3*16])>.1)
})

// The independent triangle inspector needs a shared id across welded cuts.
function inspect(panels,seams,output){
 let n=0
 const start=panels.map(p=>{const offset=n;n+=p.cols*p.rows;return offset})
 const parent=Uint32Array.from({length:n},(_,i)=>i)
 function root(i){while(i!==parent[i])i=parent[i];return i}
 for(const [a,i,b,j] of seams)parent[root(start[a]+i)]=root(start[b]+j)
 const xyz=new Float32Array(3*n),faces=[]
 for(const {cols,rows,id} of panels){
  const tri=triangulate(cols,rows)
  xyz.set(output[id],3*start[id])
  for(let i=0;i<tri.length;i+=3)faces.push([...tri.slice(i,i+3)].map(j=>root(start[id]+j)))
 }
 return clothInspector(faces,new Float32Array(n).fill(1)).inspect(xyz)
}
test('Four graded trouser cuts meet at the actual CAD notches without piercing the saddle',()=>{
 const designs=['XXS','M','XXXL'].map((size,i)=>forSize(create(stylesFor('pants')[i].text),size))
 designs.push(adjustSize(designs[1],'rise',22),adjustSize(designs[1],'hip',180))
 for(const d of designs){
  const {pieces}=layout(d),g=cutPanels(d)
  const sim=sew(d,g.panels,g.seams,g)
  assert.equal(g.panels.length,6)
  for(const p of g.panels.filter(p=>p.name.startsWith('pant'))){
   const cut=p.name.includes('Front')?pieces.pantFront:pieces.pantBack
   for(const [row,col,index] of [[0,0,1],[0,p.X,0],[p.Y,0,5],[p.Y,p.X,6]]){
    const id=p.idx(row,col)
    for(let k=0;k<2;k++)close(p.xy[2*id+k],cut.coords[index][k])
   }
  }
  const report=inspect(g.panels,g.seams,sim)
  assert.equal(report.count,0,JSON.stringify(d.dims))
  assert.equal(report.limited,false)
  assert.deepEqual(report.degenerate,[])
 }
})
