import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,OrthographicCamera} from '../src/native/three.module.js'
import {allSizes,create,stylesFor,adjustSize} from '../src/model.js'
import {tryOn} from '../src/routes.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {stance} from '../src/fit3d/stance.js'
import {fittedPositions} from '../src/fit3d/fitted.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {softwareRenderer} from '../src/fit3d/software.js'
import {clothInspector} from '../scripts/intersections.js'

// Inspect every triangle, including the double-sided return at the neck.
// Removing a visible gap must not force the lining through the shoulder.
function audit(spec){
 const faces=Array.from({length:spec.tri.length/3},(_,i)=>spec.tri.subarray(i*3,i*3+3))
 const inspector=clothInspector(faces,new Float32Array(spec.pins.length).fill(1),4)
 return (p,label)=>{
  const hit=inspector.inspect(p)
  assert.ok(!hit.limited&&hit.count===0&&!hit.degenerate.length,label+' '+JSON.stringify(hit.pairs.slice(0,3)))
 }
}

for(const size of allSizes)test('400 GSM hood rests on both shoulders in smooth and draped side views, US '+size,t=>{
 const d=tryOn('#try/hoodie/'+size)
 assert.equal(d.weight,400)
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const pose=stance(profile),spec=garmentSpec(d,profile),check=audit(spec)
 const solver=createSolver(spec,profile,d)
 check(spec.rest,'pattern')
 check(solver.positions,'initial fit')
 const view=garmentSurface(spec,d),scene=new Scene()
 // Draw only fabric and its sewn welts. The model cannot mask a gap and
 // free-hanging drawstrings cannot be mistaken for the hood lining.
 for(const item of view.group.children)item.visible=item===view.cloth||item.name==='Stitching'
 scene.add(view.group)
 const width=680,height=400
 let pixels
 const renderer=softwareRenderer({getContext:()=>({
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData:image=>{pixels=image.data}
 })},{antialias:true})
 t.after(()=>renderer.dispose())
 renderer.setSize(width,height)
 const camera=new OrthographicCamera(-34,34,20,-20,1,700)
 for(const smooth of [true,false]){
  if(!smooth)for(let i=0;i<68;i++)solver.step()
  const name=smooth?'smooth':'drape'
  const p=smooth?fittedPositions(spec,profile,d):solver.positions
  check(p,name)
  const posed=pose.cloth(p)
  check(posed,name+' standing')
  view.update(posed,profile,true,smooth)
  // One millimetre per pixel. Use the live side preset's sight line.
  for(const side of [-1,1]){
   camera.position.set(side*250*Math.cos(.043),-14+250*Math.sin(.043),0)
   camera.lookAt(0,-14,0)
   camera.updateProjectionMatrix()
   renderer.render(scene,camera)
   for(let y=30;y<height-20;y++){
    const opacity=x=>pixels[4*(y*width+x)+3]
    let left=0,right=width-1
    while(left<width&&opacity(left)<224)left++
    while(right>0&&opacity(right)<224)right--
    assert.ok(right-left>=100,name+' missing surface at '+y)
    for(let x=left;x<right;x++)if(opacity(x)<128)
     assert.fail(name+' side '+side+' gap at '+x+', '+y)
   }
  }
 }
})

test('The widest hoodie body clears both rolled sleeves at the elbow',()=>{
 const d=adjustSize(create(stylesFor('hoodie')[0].text,'','M'),'chest',210)
 const profile=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,profile),check=audit(spec)
 const p=fittedPositions(spec,profile,d)
 assert.equal(d.dims.chest,210)
 check(p,'fitted elbow')
 check(stance(profile).cloth(p),'posed elbow')
})
