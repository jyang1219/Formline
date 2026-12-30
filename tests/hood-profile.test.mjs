import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,OrthographicCamera} from '../src/native/three.module.js'
import {create,stylesFor} from '../src/model.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {createSolver} from '../src/fit3d/solver.js'
import {garmentSurface} from '../src/fit3d/surface.js'
import {softwareRenderer} from '../src/fit3d/software.js'

test('The M 400 gsm hood closes against the yoke in both side profiles',()=>{
 const d={...create(stylesFor('hoodie')[0].text,'','M'),weight:400,mat:0,color:0}
 const body=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
 const spec=garmentSpec(d,body),solver=createSolver(spec,body,d)
 for(let i=0;i<68;i++)solver.step()
 const view=garmentSurface(spec,d),scene=new Scene()
 view.update(solver.positions,body,true)
 scene.add(view.group)
 // Render the garment alone on transparency. At 1 mm per pixel a
 // visible slit leaves a transparent sample inside the silhouette.
 let pixels
 const context={
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData:image=>{pixels=image.data}
 }
 const renderer=softwareRenderer({getContext:()=>context},{antialias:true})
 renderer.setSize(600,320)
 for(const side of [-1,1]){
  const camera=new OrthographicCamera(-30,30,16,-16,1,700)
  camera.position.set(side*250,-4,0)
  camera.lookAt(0,-12,0)
  camera.updateProjectionMatrix()
  renderer.render(scene,camera)
  for(let y=40;y<280;y++){
   const alpha=x=>pixels[4*(y*600+x)+3]
   let left=0,right=599
   while(left<600&&alpha(left)<224)left++
   while(right>0&&alpha(right)<224)right--
   assert.ok(right-left>120,'missing garment at row '+y)
   for(let x=left;x<=right;x++)if(alpha(x)<128)
    assert.fail('gap in side '+side+' at pixel '+x+', '+y)
  }
 }
 renderer.dispose()
})
