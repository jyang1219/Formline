import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createSolver} from '../src/fit3d/solver.js'
import {createContact} from '../src/fit3d/contact.js'
import {sweepTest} from '../src/fit3d/contact-sweep.js'

const triangle=[-3,0,-2, 3,0,-2, 0,0,4]
const two=[0,1,2,3,4,5]
function run(initial,trial,tri,mass,links=[]){
  const old=new Float32Array(initial),x=new Float32Array(trial)
  const inv=new Float32Array(mass),contact=new Uint8Array(inv.length)
  const ctx=createContact({tri,links,rest:old},inv)
  ctx.solve(x,old,contact,.12)
  assert.ok(x.every(Number.isFinite))
  return {x,contact,stats:ctx.stats}
}

test('A moving point cannot tunnel through a distant face in the same region',()=>{
  const p=[...triangle,0,5,0],q=[...triangle,0,-8,0]
  const {x,stats}=run(p,q,[0,1,2],[0,0,0,1])
  assert.deepEqual(Array.from(x.slice(0,9)),triangle)
  assert.ok(x[10]>=.1199)
  assert.ok(stats.swept>0 && stats.faceContacts>0)
  const translated=run(p,q,[0,1,2],[1,1,1,1])
  assert.ok(translated.x[10]>translated.x[1])
  // The relative sweep matters even if the point is fixed in world space.
  const movingFace=run([...triangle,0,1,0],[...triangle.map((u,i)=>i%3===1?6:u),0,1,0],[0,1,2],[1,1,1,0])
  assert.ok(movingFace.stats.swept>0)
  assert.equal(movingFace.x[10],1)
  assert.ok(movingFace.x[1]<1)
})

test('Crossed thin strips collide at their edges with every endpoint outside both faces',()=>{
  const p=[-4,0,0,4,0,0,4,0,-.4, 0,5,-3,0,5,3,.25,5,3],q=p.slice()
  q[10]=q[13]=q[16]=-5
  const {x,stats}=run(p,q,two,[0,0,0,1,1,1])
  assert.equal(stats.faceContacts,0)
  assert.ok(stats.edgeContacts>0 && stats.swept>0)
  assert.ok(x[10]>0 && x[13]>0)
  assert.ok(!intersects(x))
})

test('A coplanar slide stops before the edge and a close parallel pass remains free',()=>{
  const p=[...triangle,0,0,-3],q=[...triangle,0,0,5]
  const {x,stats}=run(p,q,[0,1,2],[0,0,0,1])
  assert.ok(stats.swept>0)
  assert.ok(x[11]<-2)
  p[10]=q[10]=.13
  const clear=run(p,q,[0,1,2],[0,0,0,1])
  assert.equal(clear.stats.swept,0)
  assert.deepEqual(clear.x,new Float32Array(q))
})

test('Shared points across a zero-length seam do not repel one another',()=>{
  const p=[...triangle,-3,0,-2],q=p.slice()
  q[10]=-.01
  const sewn=run(p,q,[0,1,2],[0,0,0,1],[[0,3,'seam',0]])
  assert.equal(sewn.stats.faceContacts,0)
  const separate=run(p,q,[0,1,2],[0,0,0,1],[[0,3,'seam',1]])
  assert.equal(separate.stats.faceContacts>0,true)
})

test('Five coincident footprints retain their layer order after a single nine-centimetre sweep',()=>{
  const p=Array.from({length:5},(_,h)=>triangle.map((u,i)=>i%3===1?h:u)).flat()
  const q=p.slice()
  q[37]=q[40]=q[43]=-5
  const tri=Array.from({length:15},(_,i)=>i)
  const {x,stats}=run(p,q,tri,[0,0,0,...Array(12).fill(1)])
  assert.ok(stats.swept>=3)
  for(let k=10;k<x.length;k+=3)assert.ok(x[k]-x[k-9]>.025)
})

test('The live solver includes fit interpolation and preserves the contact side across frames',()=>{
  const spec={rest:[...triangle,0,1,0],tri:[0,1,2],links:[],pins:[1,1,1,0]}
  const s=createSolver(spec)
  s.retarget({...spec,rest:[...triangle,0,-20,0]})
  let swept=0
  for(let i=0;i<30;i++){
    s.step(1/60)
    swept+=s.contactStats.swept
    assert.ok(s.positions[10]>.05)
    assert.deepEqual(Array.from(s.positions.slice(0,9)),triangle)
  }
  assert.ok(swept>0)
})

// Independent, final-state segment against triangle test. No broad-phase,
// normals, coplanarity polynomial or contact weights from the solver.
function intersects(p){
  const e=(i,j)=>[0,1,2].map(k=>p[3*i+k]-p[3*j+k])
  const dot=(x,y)=>x[0]*y[0]+x[1]*y[1]+x[2]*y[2]
  const cross=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]]
  function clip(i,j,a){
    const u=e(a+1,a),v=e(a+2,a),w=e(j,i),t=e(i,a),h=cross(w,v),s=cross(t,u)
    const d=dot(u,h)
    if(Math.abs(d)<1e-10)return false
    const l=dot(t,h)/d,m=dot(w,s)/d,q=dot(v,s)/d
    return l>=0 && m>=0 && l+m<=1 && q>=0 && q<=1
  }
  for(let i=0;i<6;i++){
    const a=3*Math.floor(i/3)
    if(clip(i,a+(i+1)%3,3-a))return true
  }
  return false
}

test('Random moving faces stay disjoint during and after high-speed folds, with fixed and mobile supports',()=>{
  let seed=213
  const r=()=>((seed=Math.imul(48271,seed)>>>0)/4294967296)*2-1
  const query=sweepTest()
  for(const fixed of [true,false]){
    const inv=Float32Array.from({length:6},(_,i)=>fixed&&i<3?0:1)
    const ctx=createContact({tri:two,links:[]},inv),flags=new Uint8Array(6)
    let crossed=0
    for(let k=0;k<1000;k++){
      const p=new Float32Array([...triangle,...Array.from({length:3},()=>[2.6*r(),3+2*r(),2.6*r()]).flat()])
      const x=Float32Array.from(p,(v,i)=>!inv[(i/3)|0]?v:i<9?v+r():i%3===1?4*r()-1:v+r()*2)
      crossed+=+intersects(x)
      ctx.reset()
      ctx.solve(x,p,flags,.12)
      assert.ok(x.every(Number.isFinite))
      assert.ok(!intersects(x),'residual intersection in case '+k)
      // Also check every time of impact directly, bypassing the box cache.
      for(let i=0;i<6;i++){
        const a=i<3?3:0
        assert.equal(query(x,p,inv,i,a,a+1,a+2,false,.12,true),false)
        if(i<3)for(let j=0;j<3;j++)
          assert.equal(query(x,p,inv,i,(i+1)%3,3+j,3+(j+1)%3,true,.12,true),false)
      }
    }
    assert.ok(crossed>500)
  }
})

test('A retarget with new faces rebuilds contact ownership even at the same vertex count',()=>{
  const base={rest:[...triangle,0,1,0],links:[],pins:[1,1,1,0]}
  const s=createSolver(base)
  s.retarget({...base,tri:[0,1,2],rest:[...triangle,0,-8,0]})
  s.step()
  assert.ok(s.positions[10]>0)
  assert.ok(s.contactStats.swept>0)
})

test('A face can sweep across a point twice even when both endpoints are on the same side',()=>{
  // The plane y=t*x and trajectory below give y-t*x = -6(t-.25)(t-.75).
  const p=[0,0,0, 10,0,0, 0,0,10, 1,-1.125,2],q=p.slice()
  q[4]=10;q[9]=7;q[10]=5.875
  const inv=[0,0,0,1],query=sweepTest()
  assert.equal(query(q,p,inv,3,0,1,2,false,.12,true),.25)
  const {x,stats}=run(p,q,[0,1,2],inv)
  assert.ok(stats.swept>0)
  assert.equal(query(x,p,inv,3,0,1,2,false,.12,true),false)
})
