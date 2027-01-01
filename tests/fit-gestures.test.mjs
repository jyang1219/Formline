import {test} from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera,Raycaster,Vector3} from '../src/native/three.module.js'
import {fitGestures,frameCamera,transformView,MIN_ZOOM,MAX_ZOOM,backFacing,viewAngles} from '../src/fit3d/navigation.js'

test('A small orbit near the rear or either profile does not flip the flat pattern',()=>{
 for(const side of [viewAngles.side,viewAngles.otherSide]){
  for(const last of [true,false]){
   for(const offset of [-.03,0,.03])assert.equal(backFacing(side+offset,last),last)
  }
  assert.equal(backFacing(side*1.14,false),true)
  assert.equal(backFacing(side*.86,true),false)
 }
 assert.equal(backFacing(viewAngles.back+.22,true),true)
 assert.equal(backFacing(6*Math.PI,true),false)
})

const centered=()=>({x:0,y:0,zoom:1})
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} differs from ${b}`)
const width=390,height=344
const rect={left:95,top:109,width,height}
const canvas={getBoundingClientRect:()=>rect}
const touch=(pointerId,x,y,extra={})=>({
 type:'pointerdown',pointerId,button:0,pointerType:'touch',isPrimary:pointerId===1,
 clientX:x+rect.left+width/2,clientY:y+rect.top+height/2,currentTarget:canvas,...extra
})
const up=(id,x,y)=>touch(id,x,y,{type:'pointerup'})
function fixture(){
 let view=centered()
 const calls={select:0,release:0,start:0,drag:[],active:[]}
 const controller=fitGestures({
  active:v=>calls.active.push(v),readView:()=>view,writeView:v=>{view=v},
  single:()=>{
   calls.start++
   return {move:(x,y)=>calls.drag.push([x,y]),select:()=>calls.select++,release:()=>calls.release++}
  }
 })
 return {...controller,calls,read:()=>view}
}

test('Pinch and pan track the midpoint in an offset viewport and ignore the last finger until release',()=>{
 const {calls,down,move,finish,read}=fixture()
 down(touch(1,-20,20)); down(touch(2,80,20))
 move(touch(1,-50,10)); move(touch(2,150,10))
 // 2x zoom around (30,20), translated by (+20,-10).
 assert.deepEqual(read(),{zoom:2,x:-10,y:-30})
 finish(up(2,150,10))
 move(touch(1,10,10));finish(up(1,10,10))
 assert.deepEqual(calls.drag,[])
 assert.equal(calls.select,0)
 assert.deepEqual(calls.active,[true,false])
 assert.deepEqual(read(),{zoom:2,x:-10,y:-30})
 down(touch(1,7,10));move(touch(1,8,11));finish(up(1,8,11))
 assert.equal(calls.select,1)
})

test('A second touch releases a grab once and two-finger movement pans without pulling',()=>{
 const {calls,down,move,finish,read}=fixture()
 down(touch(1,-60,0))
 move(touch(1,-30,10))
 down(touch(2,30,10))
 assert.equal(calls.release,1)
 move(touch(2,60,40)); move(touch(1,0,40))
 assert.deepEqual(read(),{zoom:1,x:30,y:30})
 finish(up(1,0,40));move(touch(2,0,0));finish(up(2,0,0))
 assert.deepEqual(calls.drag,[[30,10]])
 assert.equal(calls.release,1)
 assert.equal(calls.select,0)
})

test('Replacing either touch during a pinch preserves the current focal point without a jump',()=>{
 const {calls,down,move,finish,read}=fixture()
 down(touch(1,-30,0));down(touch(2,30,0))
 move(touch(1,-60,0));move(touch(2,60,0))
 down(touch(3,10,50))
 finish(up(1,-60,0));move(touch(3,10,50))
 assert.deepEqual(read(),{x:0,y:0,zoom:2})
 finish(up(2,60,0))
 move(touch(3,50,0));down(touch(4,-50,0))
 move(touch(3,25,0));move(touch(4,-25,0))
 assert.deepEqual(read(),centered())
 finish(up(3,25,0));finish(up(4,-25,0))
 assert.equal(calls.select,0)
 assert.equal(calls.start,1)
})

test('Cancellation, loss of capture, duplicate events and mouse/touch crossover never cause a selection',()=>{
 const {calls,down,move,cancel,finish}=fixture()
 assert.equal(down(touch(2,5,5)),false)
 down(touch(1,0,0))
 assert.equal(down(touch(1,0,0)),false)
 assert.equal(down(touch(3,5,4,{pointerType:'mouse',isPrimary:true})),false)
 finish(touch(1,0,0,{type:'pointercancel'}));finish(up(1,0,0))
 down(touch(1,0,0));move(touch(1,40,20))
 finish({pointerId:1,type:'lostpointercapture'})
 down(touch(1,0,0));cancel();cancel();finish(up(1,0,0))
 down(touch(1,10,10));finish(up(1,50,50))
 down(touch(1,0,0));move(touch(1,50,70));move(touch(1,0,0));finish(up(1,0,0))
 assert.equal(calls.select,0)
 assert.equal(calls.release,5)
})

test('Alt-drag, middle mouse and the pan tool bypass cloth picking',()=>{
 for(const [event,tool] of [[{altKey:true},false],[{button:1},false],[{},true]]){
  const {down,move,finish,read,calls}=fixture()
  down(touch(1,10,5,{pointerType:'mouse',...event}),tool)
  move(touch(1,35,40))
  finish(up(1,35,40))
  assert.deepEqual(read(),{zoom:1,x:25,y:35})
  assert.equal(calls.start,0)
 }
})

test('Pinch scale is bounded, including coincident contacts and movement far outside the canvas',()=>{
 const {down,move,read}=fixture()
 down(touch(1,0,0));down(touch(2,0,0));move(touch(2,0,0))
 assert.deepEqual(read(),centered())
 move(touch(2,100000,10000))
 assert.equal(read().zoom,MAX_ZOOM)
 assert.ok(Math.abs(read().x)<width*2&&Math.abs(read().y)<height*2)
 assert.equal(transformView(centered(),0,width,height).zoom,MIN_ZOOM)
})

test('A real orthographic projection and picking ray stay anchored through orbit, zoom and reset',()=>{
 const camera=new OrthographicCamera(-50,50,65,-65,1,700)
 camera.position.set(100,5,200)
 camera.lookAt(0,-25,0)
 camera.updateMatrixWorld()
 function frame(view){
  frameCamera(camera,view,width,height,129)
  camera.updateProjectionMatrix()
 }
 const screenPoint=p=>{
  const q=p.clone().project(camera)
  return {x:q.x*width/2,y:-q.y*height/2}
 }
 frame(centered())
 const p=new Vector3(19,-39,5)
 const start=screenPoint(p),moved={x:start.x+16,y:start.y-21}
 frame(transformView(centered(),2.3,width,height,start,moved))
 close(screenPoint(p).x,moved.x)
 close(screenPoint(p).y,moved.y)
 const ray=new Raycaster()
 ray.setFromCamera({x:2*moved.x/width,y:-2*moved.y/height},camera)
 close(ray.ray.distanceToPoint(p),0)
 frame(centered())
 assert.deepEqual(screenPoint(p),start)
})

test('Fitting stage keeps the selected garment field under a pinch across all four styles',async t=>{
 // Use the actual picking ray, cloth solver and CPU renderer with a small
 // canvas adapter. Only the Vite worker loader and event loop are replaced.
 const {registerHooks}=await import('node:module')
 if(!registerHooks)return t.skip('Node 22.15+ is required to load the Vite worker stub')
 const hooks=registerHooks({load(url,context,next){
  if(url.endsWith('fit.worker.js?worker&inline'))return {
   shortCircuit:true,format:'module',source:"export default class {constructor(){throw Error('use local solver')}}"
  }
  return next(url,context)
 }})
 t.after(()=>hooks.deregister())
 const {mountStage}=await import('../src/fit3d/stage.js')
 const {create,stylesFor}=await import('../src/model.js')
 let frame,now=0,canvas,resize
 const observer=class {observe(){}disconnect(){}}
 const listeners={addEventListener(name,f){this[name]=f},removeEventListener(name){delete this[name]}}
 class Canvas{
  constructor(){this.events={};this.classList={toggle(){}}}
  getContext(type){
   return type==='2d'?{
    createImageData:(w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}),
    putImageData:img=>{this.image=img}
   }:null
  }
  addEventListener(name,fn){this.events[name]=fn}
  getBoundingClientRect(){return rect}
  setPointerCapture(){}
  remove(){}
 }
 const globals={
  window:listeners,
  document:{...listeners,createElement:()=>new Canvas(),hidden:false},
  ResizeObserver:class extends observer{constructor(fn){super();resize=fn}},IntersectionObserver:observer,
  requestAnimationFrame(fn){frame=fn;return 1},
  cancelAnimationFrame(){frame=null}
 }
 for(const [key,value] of Object.entries(globals)){
  const previous=Object.getOwnPropertyDescriptor(globalThis,key)
  globalThis[key]=value
  t.after(()=>{if(previous)Object.defineProperty(globalThis,key,previous);else delete globalThis[key]})
 }
 const host={clientWidth:width,clientHeight:height,append(c){canvas=c}}
 function draw(){
  assert.ok(frame)
  const f=frame
  frame=null
  f(now+=1000/60)
 }
 function send(type,id,x,y){
  canvas.events[type](touch(id,x,y,{type,currentTarget:canvas}))
 }
 for(const kind of ['tee','hoodie','pants','sweater']){
  // Pick near the panel centre, away from the moving crotch seam.
  const x=kind==='pants'?20:0,y=kind==='pants'?-40:-24
  const selected=[],changes=[],faces=[]
  let zoom=1,angle='front'
  const api=mountStage(host,create(stylesFor(kind)[0].text),(type,value)=>{
   if(type==='select')selected.push(value)
   if(type==='zoom')zoom=value
   if(type==='angle')angle=value
   if(type==='back')faces.push(value)
   if(type==='adjust')changes.push(value)
  })
  try{
   draw()
   // Assigning canvas.width wipes the previous garment. Layout changes
   // between animation frames must leave that frame intact.
   const initialWidth=canvas.width
   assert.ok(initialWidth>0)
   // Framing is independent of the measured cut. At full length, the
   // crown and both soles fit inside the toolbars. A close-up keeps the
   // face in the centre and resetting the crop restores garment picking.
   api.control('zoom',.5);draw()
   api.control('framing','body');draw()
   assert.equal(zoom,1)
   const {data,width:w,height:h}=canvas.image
   const opaque=(x,y)=>data[4*(y*w+x)+3]>0
   let top=h,bottom=0
   for(let r=0;r<h;r++)for(let c=0;c<w;c++)if(opaque(c,r)){
    top=Math.min(r,top);bottom=Math.max(r,bottom)
   }
   assert.ok(top>h*.09&&bottom<h*.91&&bottom-top>h*.68,kind)
   // A phone in split view leaves less than 170 px for the 3D panel.
   // Neither the form label nor the controls may cover the head or shoes.
   host.clientWidth=162;host.clientHeight=258
   resize();draw()
   const compact=canvas.image
   const clearBand=(image,from,to)=>{
    const {data,width:w,height:h}=image
    for(let j=Math.floor(from*h);j<Math.floor(to*h);j++)
     for(let i=0;i<w;i++)if(data[(j*w+i)*4+3]>0)return false
    return true
   }
   assert.ok(clearBand(compact,0,40/258)&&clearBand(compact,1-42/258,1),kind)
   api.control('framing','garment');draw()
   if(kind!=='pants')assert.ok(clearBand(canvas.image,0,40/258),kind)
   host.clientWidth=width;host.clientHeight=height;resize()
   api.control('framing','portrait');draw()
   const closeup=canvas.image
   const center=4*(Math.floor(h*.38)*w+Math.floor(w/2))
   assert.ok(closeup.data[center]>closeup.data[center+2]+15,kind)
   api.control('framing','garment');draw()
   assert.deepEqual(changes,[])
   host.clientWidth=width+24
   resize()
   assert.equal(canvas.width,initialWidth)
   draw()
   assert.ok(canvas.width>initialWidth)
   host.clientWidth=width
   resize();draw()
   assert.equal(canvas.width,initialWidth)
   send('pointerdown',1,x,y);send('pointerup',1,x,y)
   assert.equal(selected.length,1,kind)
   const target=selected[0]
   assert.ok(target)
   api.control('tool','adjust')
   send('pointerdown',1,x,y);send('pointerup',1,x,y)
   assert.equal(selected.pop(),target)
   send('pointerdown',1,x,y)
   send('pointermove',1,x+2,y)
   assert.equal(changes.length,0)
   send('pointermove',1,x+12,y+8)
   api.control('handles',new Map())
   send('pointermove',1,x+17,y+6)
   send('pointerup',1,x+18,y+7)
   assert.deepEqual(changes.map(c=>[c.phase,c.mx,c.my]),[
    ['start',0,0],['move',12,8],['move',17,6],['move',18,7],['end',18,7]
   ])
   for(const c of changes){
    assert.equal(c.field,target)
    close(Math.hypot(c.dx,c.dy),1)
    close(c.scale,height/(kind==='pants'?135:129))
   }
   for(const mode of ['pointercancel','lostpointercapture','blur','pinch']){
    changes.length=0
    send('pointerdown',1,x,y);send('pointermove',1,x+12,y+8)
    if(mode==='pinch'){
     send('pointerdown',2,x+60,y)
     send('pointerup',2,x+60,y)
    }else if(mode==='blur')listeners.blur()
    else send(mode,1,x+12,y+8)
    send('pointerup',1,x+12,y+8)
    assert.deepEqual(changes.map(c=>c.phase),['start','move','cancel'],mode)
   }
   changes.length=0
   send('pointerdown',1,-180,-140)
   send('pointermove',1,-160,-145)
   send('pointerup',1,-160,-145)
   assert.equal(angle,'custom')
   assert.equal(changes.length,0)
   api.control('handles',null)
   api.control('reset');draw()
   send('pointerdown',1,x-50,y);send('pointerdown',2,x+50,y)
   send('pointermove',1,x-80,y+10);send('pointermove',2,x+120,y+10);draw()
   send('pointerup',1,x-80,y+10);send('pointermove',2,x+130,y+80);send('pointerup',2,x+130,y+80)
   assert.equal(zoom,2)
   assert.equal(angle,'front')
   send('pointerdown',1,x+20,y+10);send('pointerup',1,x+20,y+10)
   assert.deepEqual(selected,[target,target],kind)
   api.control('tool','pull')
   send('pointerdown',1,x+20,y+10);send('pointermove',1,x+40,y+20);draw()
   send('pointerdown',2,x+130,y+20);send('pointermove',2,x+140,y+20);draw()
   send('pointerup',2,x+140,y+20);send('pointerup',1,x+40,y+20);draw()
   assert.equal(selected.length,2)
   api.control('tool','rotate');api.control('reset');draw()
   assert.equal(zoom,1)
   assert.equal(angle,'front')
   send('pointerdown',1,x,y);send('pointermove',1,x+90,y+30);send('pointerup',1,x+90,y+30);draw()
   assert.equal(angle,'custom')
   assert.equal(selected.length,2)
   api.control('reset')
   faces.length=0
   api.control('angle',viewAngles.back)
   api.control('orbit',.22)
   api.control('angle',viewAngles.otherSide)
   assert.deepEqual(faces,[true])
   api.control('orbit',.22)
   api.control('angle',viewAngles.side)
   api.control('orbit',.22)
   api.control('reset')
   assert.deepEqual(faces,[true,false,true,false])
  }finally{api.dispose()}
 }
})
