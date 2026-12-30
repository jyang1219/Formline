import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from '../src/native/three.module.js'
import {create,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'

function settled(kind,style=0){
 const d=create(stylesFor(kind)[style].text)
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,profile)
 const sim=createSolver(spec,profile,d)
 for(let frame=0;frame<68;frame++)sim.step()
 return {spec,pos:id=>new Vector3().fromArray(sim.positions,3*id)}
}

// Compare actual incident faces, including the closing edge on each sleeve.
// Intentionally exclude the crease joining the armpit to the side panel.
function panelBends({spec,pos}){
 const previous=new Map(),angles={sleeve:[],hem:[],length:[]}
 for(let i=0;i<spec.tri.length;i+=3){
  const field=spec.fields[i/3]
  if(!angles[field])continue
  const [a,b,c]=spec.tri.subarray(i,i+3)
  const v=pos(a),normal=pos(b).sub(v).cross(pos(c).sub(v)).normalize()
  for(const [x,y] of [[a,b],[b,c],[c,a]]){
   const key=Math.min(x,y)*spec.pins.length+Math.max(x,y)
   const prior=previous.get(key)
   if(prior?.field===field)angles[field].push(normal.angleTo(prior.normal)*180/Math.PI)
   else previous.set(key,{normal,field})
  }
 }
 return angles
}
for(const kind of ['tee','hoodie','sweater']){
 test(kind+' has continuous sleeves and a relaxed hem after settling on the M form',()=>{
  const state=settled(kind),bends=panelBends(state)
  for(const [field,values] of Object.entries(bends)){
   assert.ok(values.length>100)
   values.sort((a,b)=>a-b)
   const p95=values[Math.floor(.95*(values.length-1))]
   assert.ok(p95<({hem:25,length:18,sleeve:31})[field],field+' p95 '+p95)
   assert.ok(values.at(-1)<(field==='sleeve'?65:45),field+' peak '+values.at(-1))
  }
  if(kind==='hoodie'){
   const {spec,pos}=state
   const centre=spec.hood[(spec.hood.length-1)/2]
   const back=pos(spec.torso[9][24]),tip=pos(centre[9])
   assert.ok(back.z-tip.z>0&&back.z-tip.z<8,'hood should rest near the back')
  }
 })
}
test('Wide trousers flow from the waistband to the hip without a shelf',()=>{
 const {spec,pos}=settled('pants',2)
 const side=spec.seat.slice(2,12).map(row=>pos(row[12]))
 const slopes=side.slice(1).map((v,i)=>v.clone().sub(side[i]))
 for(let i=1;i<slopes.length;i++){
  const angle=slopes[i-1].angleTo(slopes[i])*180/Math.PI
  assert.ok(angle<12,'seat row '+(i+2)+' turns '+angle+' degrees')
 }
})
