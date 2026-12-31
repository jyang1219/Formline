import test from 'node:test'
import assert from 'node:assert/strict'
import {sample,create,allSizes,adjustSize,forSize} from '../src/model.js'
import {compareTerry,centralTerry,blackTerry,terryRatio} from '../src/fit3d/terry.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {panelMetric,panelResponse} from '../src/fit3d/panel-metric.js'
import {createSolver} from '../src/fit3d/solver.js'
import {swatch} from '../src/fit3d/calibration.js'

const d=create(sample)
const profile=bodyProfile(d.body)
const spec=garmentSpec(d,profile)

test('400 GSM terry constrains relative stretch in the shell without treating it as a drape test',()=>{
 const read=panelMetric(spec,d),edge={}
 const response=(i,j,kind)=>{
  assert.ok(read(i,j,edge))
  panelResponse(edge,kind,edge.length,d.mat,1)
  return edge.compliance
 }
 const across=response(spec.torso[17][0],spec.torso[17][1],'stretch')
 const down=response(spec.torso[17][0],spec.torso[18][0],'stretch')
 assert.equal(blackTerry.gsm,400)
 assert.equal(terryRatio,30/25)
 assert.ok(Math.abs(across/down-terryRatio)<1e-6)
 assert.ok(Math.abs(across*down-1)<1e-6)
 const cuff=spec.sleeves[0].at(-1)
 response(cuff[0],cuff[1],'stretch')
 assert.equal(edge.terry,false)
 response(spec.torso[17][12],spec.torso[18][12],'stretch')
 assert.equal(edge.terry,false)
 assert.equal(swatch(d.mat,400).gsm,389)
})

test('Same-label comparisons do not replace grade values or change a custom form',()=>{
 const body=d.body
 for(const size of allSizes){
  const next=forSize({...d,bodyCustom:true},size)
  const initial=compareTerry(next)
  assert.equal(initial.length,3)
  for(const {field,reference,delta} of initial)assert.equal(reference+delta,next.dims[field])
  const changes=compareTerry(adjustSize(next,'length',next.dims.length+.5))
  assert.equal(changes[1].delta-initial[1].delta,.5)
  assert.deepEqual(initial[0],changes[0])
  assert.equal(next.body,body)
 }
 assert.equal(centralTerry.wearer.chest,107)
 assert.deepEqual(compareTerry(d).map(x=>x.delta),[-4,-2,-5])
 assert.equal(compareTerry({...d,weight:360}),null)
 assert.equal(compareTerry({...d,mat:1}),null)
})

test('A supported M back settles close to the input length with the original chest ease',()=>{
 const s=createSolver(spec,profile,d)
 for(let i=0;i<68;i++)s.step()
 const p=s.positions
 function path(ids){
  let result=0
  for(let i=1;i<ids.length;i++){
   const a=3*ids[i-1],b=3*ids[i]
   result+=Math.hypot(p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2])
  }
  return result
 }
 const ring=spec.torso[11]
 assert.ok(Math.abs(path(spec.torso.map(row=>row[24]))-d.dims.length)<.75)
 assert.ok(Math.abs(path([...ring,ring[0]])-d.dims.chest)<1.5)
})
