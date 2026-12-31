import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createSolver} from '../src/fit3d/solver.js'
import {hoodieSpec} from '../src/fit3d/hoodie.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {create,sample,adjustSize,forSize,usSizes} from '../src/model.js'

const mean=(array)=>array.reduce((a,b)=>a+b,0)/array.length
const yAt=(positions,ids)=>mean(ids.map(i=>positions[3*i+1]))
const drift=(a,b,i)=>Math.hypot(a[3*i]-b[3*i],a[3*i+1]-b[3*i+1],a[3*i+2]-b[3*i+2])
function run(s,frames=95) {
  const steps=[]
  for(let i=0;i<frames;i++)steps.push(s.step(1/60))
  assert.ok(steps.every(Number.isFinite))
  assert.ok(s.positions.every(Number.isFinite))
  return steps
}
function garment(d=create(sample)){
  const profile=bodyProfile(d.body),spec=hoodieSpec(d,profile)
  return {d,profile,spec,s:createSolver(spec,profile,d)}
}
function assertOutside(s,spec,profile){
  const p=s.positions.slice()
  for(let i=0;i<spec.regions.length;i++)
    assert.equal(profile.project(p,i*3,spec.regions[i],0),false,'Inside body at vertex '+i)
}
const free={
  rest:new Float32Array([0,0,0,2,0,0,0,-2,0,2,-2,0]),
  links:[[0,1,'stretch'],[0,2,'stretch'],[2,3,'stretch'],[1,3,'stretch'],[0,3,'shear'],[1,2,'shear']],
  pins:new Float32Array([1,0,0,0])
}

test('Dynamic mesh has gravity, fixed supports, zero-gap stitches and body contact',()=>{
  const s=createSolver(free)
  assert.equal(s.step(0),0)
  assert.ok(s.step(1/60)>0)
  assert.equal(s.positions[1],0)
  assert.ok(s.positions[4]<0)
  const anchored={rest:[0,0,0,1,0,0],links:[[0,1,'seam',0]],pins:[1,0]}
  const seam=createSolver(anchored)
  run(seam,30)
  assert.ok(Math.hypot(...seam.positions.slice(3))<.005)
  const floor={project(p,a){
    if(p[a+1]>=-1)return false
    p[a+1]=-1
    return true
  }}
  const down=createSolver({rest:[0,0,0],links:[]},floor)
  run(down,30)
  assert.equal(down.positions[1],-1)
  assert.throws(()=>down.retarget(free),RangeError)
  assert.throws(()=>down.grab(3,[1,2,3]),RangeError)
})

test('Fixed clock reproduces the same drape with uneven 30 to 120 Hz display intervals',()=>{
  const a=createSolver(free),b=createSolver(free)
  for(let i=0;i<20;i++){
    for(const hz of [120,30,120,60])a.step(1/hz)
    for(let j=0;j<4;j++)b.step(1/60)
  }
  assert.deepEqual(a.positions,b.positions)
  b.step(100)
  a.step(1/30)
  assert.deepEqual(a.positions,b.positions)
})

test('Material presets and areal weight change the response to gravity',()=>{
  const swatch={rest:[0,0,0,1,0,0],links:[[0,1,'stretch']]}
  function sag(mat,weight){
    const s=createSolver(swatch,null,{mat,weight})
    run(s,110)
    return -s.positions[1]
  }
  const sagByFabric=[0,1,2,3].map(mat=>sag(mat,360))
  assert.equal(new Set(sagByFabric.map(v=>v.toFixed(2))).size,4)
  assert.ok(sag(0,180)<sag(0,550))
  assert.ok(sagByFabric[1]>sagByFabric[0])
})

test('A quarter-inch sleeve edit settles on both wrists while preserving body fit',()=>{
  const {d,profile,spec,s}=garment()
  const persistent=s.positions
  const initial=run(s)
  assert.ok(Math.max(...initial.slice(-8))<.009)
  const previous=s.positions.slice(),hem=spec.torso.at(-1)
  const drop=yAt(spec.rest,hem)-yAt(previous,hem)
  assert.ok(drop>.4&&drop<2.25)
  const edited=adjustSize(d,'sleeve',d.dims.sleeve+.635)
  const spec2=hoodieSpec(edited,profile)
  s.retarget(spec2,profile,edited)
  const first=s.step(1/60)
  assert.ok(first>.005)
  const motion=run(s)
  assert.equal(s.positions,persistent)
  assert.ok(Math.max(...motion.slice(-8))<.009)
  for(const sleeve of spec.sleeves){
    const cuff=sleeve.at(-1)
    const move=yAt(previous,cuff)-yAt(s.positions,cuff)
    assert.ok(Math.abs(move-.635)<.1)
  }
  assert.ok(Math.abs(yAt(previous,hem)-yAt(s.positions,hem))<.05)
  assertOutside(s,spec2,profile)
})

test('A cloth grab carries neighbouring points and springs back after release',()=>{
  const {profile,spec,s}=garment()
  run(s)
  const id=spec.torso[21][0],next=spec.torso[21][1],before=s.positions.slice()
  const target=before.slice(3*id,3*id+3)
  target[1]+=3;target[2]+=10
  s.grab(id,target)
  run(s,25)
  assert.ok(drift(s.positions,before,id)>2)
  assert.ok(drift(s.positions,before,next)>1)
  assertOutside(s,spec,profile)
  s.grab(id,null)
  const motion=run(s,110)
  assert.ok(motion[0]>.01)
  assert.ok(drift(before,s.positions,id)<.08)
  assert.ok(Math.max(...motion.slice(-8))<.009)
})

test('Size extremes, changes in body chest and rapid repeated edits preserve a finite mesh',()=>{
  const {d,s}=garment()
  let last
  for(const size of ['XXS','XXXL','S','XXL','M']){
    const next=forSize(d,size)
    assert.equal(next.body,usSizes[size].body)
    const profile=bodyProfile(next.body,next.bodyWaist,next.bodyHip,next.kind),spec=hoodieSpec(next,profile)
    s.retarget(spec,profile,next)
    run(s,3)
    last={profile,spec}
  }
  run(s,105)
  assertOutside(s,last.spec,last.profile)
  for(const size of ['XXXL','XXS']){
    const next=create(sample,'',size)
    const profile=bodyProfile(next.body),spec=hoodieSpec(next,profile)
    s.retarget(spec,profile,next)
    const motion=run(s,110)
    assert.ok(Math.max(...motion.slice(-8))<.009)
    assertOutside(s,spec,profile)
    assert.ok(Math.abs(yAt(s.positions,spec.torso.at(-1))+next.dims.length)<3)
  }
})
