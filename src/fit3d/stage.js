import {stance} from './stance.js'
import {solePoints,groundBackground} from './floor.js'
import * as T from '../native/three.module.js'
import {createBody} from './body.js'
import {garmentSpec} from './garment.js'
import {fitKey} from './fit-targets.js'
import {stream} from './stream.js'
import {fittedPositions} from './fitted.js'
import {garmentSurface} from './surface.js'
import {fitGestures,transformView,frameCamera,backFacing,viewAngles} from './navigation.js'
import {meshAxis,meshHandles,placeHandles} from './meshHandles.js'
import {softwareRenderer} from './software.js'

const {max,min,sin,cos,PI}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
function release(group,keepPortrait=false){
 const mats=new Set()
 group.traverse(child=>{
  if(keepPortrait&&child.userData.portrait)return
  if(child.userData.portrait)child.material.map?.dispose()
  child.geometry?.dispose()
  if(child.material)mats.add(child.material)
 })
 for(const m of mats)m.dispose()
 group.removeFromParent()
}
function lighting(scene,y,hoodie){
 scene.add(new T.HemisphereLight(0xfffcfa,0xe1dcdf,hoodie?1.05:1.29))
 const offset=y+25
 const light=(x,y,z,color,strength)=>{
  const sun=new T.DirectionalLight(color,strength)
  sun.position.set(x,y+offset,z)
  sun.target.position.set(0,-25+offset,0)
  scene.add(sun,sun.target)
  return sun
 }
 const key=hoodie?light(-89,72,74,0xfffaf5,3.23):light(-75,79,87,0xfff8ee,2.5)
 key.castShadow=true
 key.shadow.mapSize.set(1024,1024)
 Object.assign(key.shadow.camera,{left:-82,right:82,top:78,bottom:-84,near:20,far:320})
 key.shadow.normalBias=.32
 key.shadow.bias=-.00035
 key.shadow.radius=3
 if(hoodie)key.shadow.intensity=.77
 light(95,15,45,0xe2edff,.73)
 light(52,44,-92,0xfff6e8,hoodie?2.23:1.76)
 return key
}
const defaultView={zoom:1,x:0,y:0}
export function mountStage(host,d,respond){
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-50,50,65,-65,1,700)
 const lower=d.kind==='pants',key=lighting(scene,lower?-93:-25,d.kind==='hoodie')
 let canvas=document.createElement('canvas'), renderer, gpu=false,dead=false
 try{
  // Fitting paints only on demand. Retain the last frame when the browser
  // composites a changed overlay while the next cut is still being solved.
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true})
  if(gl){
   renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
   renderer.setClearColor(0,0)
   renderer.shadowMap.enabled=true
   renderer.shadowMap.type=T.PCFSoftShadowMap
   // Fixed studio lights see the same shape during a camera-only orbit.
   renderer.shadowMap.autoUpdate=false
   gpu=true
  }
 }catch{/* A CPU z-buffer is available on devices without WebGL2. */}
 if(!gpu){canvas=document.createElement('canvas');renderer=softwareRenderer(canvas)}
 host.append(canvas)
 let {profile,group}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
 let posture=stance(profile)
 posture.dress(group)
 let soles=solePoints(group)
 let spec=garmentSpec(d,profile),record=fitKey(d)
 // The fitted silhouette is evaluated once per edit. Gravity and contact
 // run only while draping, leaving the size controls free between edits.
 const outfit=garmentSurface(spec,d)
 let cloth=null,fit=fittedPositions(spec,profile,d),needsFit=false
 const positions=()=>cloth?cloth.positions:fit
 scene.add(group,outfit.group)
 let width=1,height=1,yaw=viewAngles.front,pitch=.043,view=defaultView,reportedZoom=1
 let back=false
 function rotateTo(value){
  yaw=value
  const next=backFacing(yaw,back)
  if(next!==back){back=next;respond('back',back)}
 }
 let nextFrame=0,quiet=0,steps=0,awake=false,visible=true,dirty=true,viewDirty=true,last=0
 let lastReport=0,info=false,intervals=[],solveTimes=[],sampleReady=false,lowerResolution=false
 let paintedWidth=0,paintedHeight=0,paintedScale=0
 function prepareCanvas(){
  // Resizing clears the pixels immediately, even if assigning the same
  // dimensions. Wait until a complete replacement is about to be drawn.
  const density=min(2,window.devicePixelRatio||1)
  const scale=gpu
   ? lowerResolution&&width*height*density*density>680000?min(1.1,density):density
   : lowerResolution?1:2
  if(width===paintedWidth&&height===paintedHeight&&scale===paintedScale)return
  if(gpu)renderer.setDrawingBufferSize(width,height,scale)
  else renderer.setSize(width,height,lowerResolution)
  paintedWidth=width;paintedHeight=height;paintedScale=scale
 }
 function report(){
  if(!info)return
  const mean=arr=>arr.reduce((sum,x)=>sum+x,0)/Math.max(1,arr.length)
  respond('stats',{fps:intervals.length?Math.round(1000/mean(intervals)):null,ms:mean(solveTimes),working:awake,threaded:cloth?.threaded,gpu})
 }
 let formPending=false,pulling=false,tool='rotate',tag=null,handles=null
 let edited=false,continuation=0
 const tip=new T.Vector3()
 // Maintain one scale across the normal size range, expanding only for
 // extra-long or very wide styles that would otherwise leave the frame.
 let extraLength=0,framingMode='garment'
 function framingOverflow(){
  let bottom=0
  for(const id of lower?spec.legs.map(leg=>leg.at(-1)[0]):[spec.torso.at(-1)[0],spec.sleeves[1].at(-1)[5]])bottom=max(bottom,-positions()[3*id+1])
  extraLength=max(0,bottom-(lower?150:81))
 }
 function anchor(){
  if(!tag)return
  const {field,element}=tag,side=sin(yaw)>=0?1:-1
  const ring=(arr,a)=>arr[((Math.round(arr.length*a/(2*PI))%arr.length)+arr.length)%arr.length]
  const sleeve=spec.sleeves[side===1?1:0]
  let id
  if(lower)id=spec.anchors[field]??spec.anchors.hip
  else if(field==='neck'||field==='band'&&d.kind==='tee')id=ring(spec.torso[0],yaw)
  else if(field==='cuff'||field==='sleeve')id=ring(field==='sleeve'?sleeve[Math.floor(sleeve.length/2)]:sleeve.at(-2),side*yaw-PI*.5+5*PI/16)
  else if(field==='hood')id=spec.hood[back?24:side===1?42:6][back?7:3]
  else if(field==='shoulder')id=spec.torso[4][side===1?12:36]
  else if(field==='pocket')id=spec.torso[21][0]
  else id=ring(spec.torso[{chest:11,length:29,hem:25,band:27}[field]||11],yaw)
  tip.fromBufferAttribute(outfit.main.geometry.attributes.position,id).project(camera)
  const x=clamp((tip.x+1)*width*.5,10,width-10),y=clamp((1-tip.y)*height*.5,44,max(44,height-54))
  element.style.transform='translate3d('+x+'px,'+y+'px,0)'
  element.classList.toggle('to-left',x>width*.5)
 }
 function cameraPose(){
  const aspect=width/max(1,height)
  // Leave room for the top and bottom toolbars at the neutral zoom.
  const safe=max(.55,1-(height>420?104:96)/max(1,height))
  const breadth=max(96,88+max(0,profile.chest-110)*.45)/aspect
  let framing=lower?max(135+extraLength,84/aspect):max(129+extraLength,breadth)
  let targetY=(lower?-93:-27.2)-extraLength*.5
  if(framingMode==='body'){
   framing=max((190+extraLength)/safe,breadth)
   targetY=-62-extraLength*.5
  }else if(framingMode==='portrait'){
   framing=max(44/safe,42/aspect)
   targetY=11
  }else if(width<=365||height<=340){
   // On a short phone display the form label sits across the forehead.
   // Leave space for it and the adjustment bar without shrinking the
   // cut independently of the body or offsetting the pick coordinates.
   const span=(lower?124:113)+extraLength
   framing=max(framing,span/safe)
   if(!lower)targetY=-25.5-extraLength*.5
  }
  frameCamera(camera,view,width,height,framing)
  camera.position.set(sin(yaw)*cos(pitch)*250,targetY+sin(pitch)*250,cos(yaw)*cos(pitch)*250)
  camera.lookAt(0,targetY,0)
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }
 function request(viewChanged=true){
  if(viewChanged)viewDirty=true
  if(dead||!visible||nextFrame||document.hidden)return
  nextFrame=requestAnimationFrame(tick)
 }
 function wake(redraw=true){
  if(!awake)last=0
  quiet=0;steps=0;awake=true;dirty=dirty||redraw;request(false)
 }
 function frame(peak,ms,rest){
  if(Number.isFinite(peak))formPending=false
  if(rest){spec.rest=rest;outfit.style(d,spec);edited=true}
  if(ms){solveTimes.push(ms);if(solveTimes.length>30)solveTimes.shift()}
  sampleReady=true
  steps++
  quiet=peak<.009?quiet+1:0
  awake=!Number.isFinite(peak)||(quiet<10&&steps<180)||pulling
  dirty=true;request(false)
 }
 function tick(now){
  nextFrame=0
  if(dead||!visible||document.hidden)return
  if(reportedZoom!==view.zoom){
   reportedZoom=view.zoom;respond('zoom',reportedZoom)
  }
  if(awake&&cloth?.threaded&&edited){
   // Slider events also run on the animation clock. Give the latest
   // measurement the rest of this frame to start its own solve before
   // issuing another gravity step for the previous cut.
   edited=false
   continuation=setTimeout(()=>{
    continuation=0
    if(!dead&&visible&&!document.hidden&&awake)cloth.step()
   },0)
  }else if(awake&&!continuation)cloth.step()
  if((cloth&&!cloth.ready)||formPending)return
  if(!dirty&&!viewDirty)return
  if(sampleReady){
   if(last&&now>last&&now-last<500){
    intervals.push(now-last)
    if(intervals.length>30)intervals.shift()
   }
   sampleReady=false;last=now
   if(now-lastReport>350||!awake){report();lastReport=now}
  }
  const economy=awake&&intervals.length>=5&&intervals.slice(-5).reduce((a,x)=>a+x,0)>112
  lowerResolution=awake&&(economy||lowerResolution)
  if(dirty){
   if(needsFit&&!cloth){
    // Coalesce rapid size/slider events. Use the new cut for material
    // coordinates and all attachments in the very same painted frame.
    spec=garmentSpec(d,profile)
    fit=fittedPositions(spec,profile,d,spec.rest,fit)
    outfit.style(d,spec)
    needsFit=false
   }
   outfit.update(posture.cloth(positions()),profile,!awake,!cloth)
   if(gpu)renderer.shadowMap.needsUpdate=true
   const previousLength=extraLength
   framingOverflow();dirty=false
   if(previousLength!==extraLength)viewDirty=true
  }
  cameraPose()
  if(viewDirty&&canvas.style)canvas.style.backgroundImage=groundBackground(soles,camera,width,height)
  prepareCanvas()
  renderer.render(scene,camera)
  if(handles)placeHandles(handles,meshHandles(d,spec,outfit,camera,width,height,yaw,back),width,height)
  anchor()
  viewDirty=false

 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  if(w!==width||h!==height){
   gestures.cancel()
   const ratio=h/height
   view=transformView({...view,x:view.x*ratio,y:view.y*ratio},view.zoom,w,h)
   width=w;height=h
   request()
  }
 }
 function refresh(next){
  const key=fitKey(next),previous=d
  d=next
  if(key!==record){
   if(continuation){clearTimeout(continuation);continuation=0}
   edited=false
   const bodyChanged=next.body!==previous.body||next.bodyHip!==previous.bodyHip||next.bodyWaist!==previous.bodyWaist
   if(bodyChanged||next.size!==previous.size)gestures.cancel()
   if(bodyChanged){
    formPending=!!cloth
    release(group,true)
    const body=createBody(next.body,next.bodyWaist,next.bodyHip,next.kind)
    profile=body.profile;group=body.group;scene.add(group)
    posture=stance(profile);posture.dress(group)
    soles=solePoints(group);viewDirty=true
   }
   record=key
   if(!cloth){
    needsFit=true
    dirty=true
    request()
    return
   }
   const rest=cloth.retarget(profile,next)
   // Threaded fits update material coordinates once with the solved
   // target. Updating them against the previous rest map creates a flash.
   if(rest){spec.rest=rest;outfit.style(next,spec)}
   wake(!!rest)
  }else if(previous.dims.pocket!==next.dims.pocket){
   // Reshape the appliqué on the settled shell in one render. A pocket
   // width edit should never restart gravity on the whole sweatshirt.
   outfit.style(next,spec)
   dirty=true;request()
  }else if(previous.embroidery!==next.embroidery||previous.pocket!==next.pocket||previous.artwork!==next.artwork
   ||previous.design?.closure!==next.design?.closure||previous.design?.panel!==next.design?.panel||previous.design?.cord!==next.design?.cord){
   outfit.style(next)
   dirty=true;request()
  }else if(previous.color!==next.color||previous.colorHex!==next.colorHex||previous.design?.accent!==next.design?.accent){
   outfit.recolor(next)
   request()
  }
 }
 function setDrape(enabled){
  if(!!cloth===enabled)return
  clearTimeout(continuation)
  continuation=0
  edited=sampleReady=formPending=false
  intervals.length=solveTimes.length=0
  cloth?.dispose()
  cloth=null
  awake=false
  // Never use a transitional worker target as the flat drawing of a
  // different size. A mode change starts with the latest measurements.
  if(enabled){
   needsFit=false
   spec=garmentSpec(d,profile)
   outfit.style(d,spec)
   cloth=stream(spec,profile,d,frame)
   wake()
  }else{
   needsFit=dirty=true
   request()
  }
  respond('drape',enabled)
  report()
 }
 const ray=new T.Raycaster()
 function cast(e,grab){
  const r=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
  const hits=ray.intersectObjects([...group.children,outfit.main,...(outfit.pocket?.visible&&!grab?[outfit.pocket]:[])],false)
  const hit=hits[0]
  if(!hit||(![outfit.main,outfit.pocket].includes(hit.object)))return
  if(hit.object===outfit.pocket)return {field:'pocket'}
  const {face,faceIndex,point}=hit
  const pos=outfit.main.geometry.attributes.position
  const dist=i=>new T.Vector3().fromBufferAttribute(pos,i).distanceToSquared(point)
  const ids=[face.a,face.b,face.c].sort((a,b)=>dist(a)-dist(b))
  return {field:outfit.fields[faceIndex],index:ids[0],point}
 }
 function writeView(next){
  view=next;request()
 }
 function single(e){
  const grab=tool==='pull'||e.shiftKey,hit=cast(e,grab)
  if(grab&&hit?.point){
   const start=new T.Vector3().fromBufferAttribute(outfit.main.geometry.attributes.position,hit.index)
   const right=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,0)
   const up=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,1)
   const scale=(camera.top-camera.bottom)/height
   // Do not pin cloth on touch-down. A second finger may be on its way.
   return {
    move(dx,dy){
     setDrape(true)
     pulling=true
     const dest=start.clone().addScaledVector(right,dx*scale).addScaledVector(up,-dy*scale)
     cloth.grab(hit.index,posture.solverTarget(dest));wake()
    },
    release(){
     if(!pulling)return
     pulling=false;cloth.grab(hit.index,null);wake()
    }
   }
  }
  if(tool==='adjust'&&!grab&&hit?.field){
   // Freeze the projection at pointer down. Moving the pattern (and hence
   // its handle) underneath the pointer must not compound the adjustment.
   const rect=canvas.getBoundingClientRect()
   const side=e.clientX-rect.left<rect.width/2+view.x?-1:1
   const field=hit.field,axis=meshAxis(d.kind,field,side,back)
   const scale=height/(camera.top-camera.bottom)
   let moved=false,mx=0,my=0
   const emit=phase=>respond('adjust',{phase,field,...axis,scale,mx,my})
   return {
    move(x,y){
     if(!moved){moved=true;emit('start')}
     mx=x;my=y
     emit('move')
    },
    release(cancelled){if(moved)emit(cancelled?'cancel':'end')},
    select(){respond('select',field)}
   }
  }
  const startYaw=yaw,startPitch=pitch
  return {
   move(dx,dy){
    rotateTo(startYaw+dx/max(205,width)*4.6)
    pitch=clamp(startPitch+dy/max(220,height)*2.35,-.64,.78)
    request()
   },
   release(){if(yaw!==startYaw||pitch!==startPitch)respond('angle','custom')},
   select(){if(hit&&!grab)respond('select',hit.field)}
  }
 }
 const gestures=fitGestures({
  readView:()=>view,writeView,single,
  active:held=>canvas.classList.toggle('turning',held)
 })
 function down(e){
  if(dead||formPending||(cloth&&!cloth.ready)||!gestures.down(e,tool==='pan'))return
  try{canvas.setPointerCapture(e.pointerId)}
  catch{gestures.cancel();return}
  if(e.button===1)e.preventDefault()
 }
 function control(action,n){
  if(action!=='stats'&&action!=='marker'&&action!=='handles')gestures.cancel()
  if(action==='drape')setDrape(n)
  if(action==='stats'){info=n;report()}
  if(action==='handles'){
   if(handles&&handles!==n)placeHandles(handles,null)
   handles=n
  }
  if(action==='marker'){
   tag=n
   if(tool!=='adjust'){
    if(n?.field==='hood'&&cos(yaw)>.6){rotateTo(PI);respond('angle','back')}
    if(n?.field==='pocket'&&cos(yaw)<.5){rotateTo(0);respond('angle','front')}
   }
  }
  if(action==='zoom')writeView(transformView(view,view.zoom+n,width,height))
  if(action==='pan')writeView(transformView(view,view.zoom,width,height,{x:0,y:0},n))
  if(action==='orbit'){
   rotateTo(yaw+n)
   respond('angle','custom')
  }
  if(action==='angle'){rotateTo(n);pitch=.043}
  if(action==='framing'){
   framingMode=n;pitch=.043;writeView(defaultView)
  }
  if(action==='reset'){
   rotateTo(viewAngles.front);pitch=.043;writeView(defaultView)
   respond('angle','front')
  }
  if(action==='tool'){tool=n;canvas.classList.toggle('grabbable',tool==='pull')}
  request()
 }
 function wheel(e){
  if(!e.ctrlKey&&!e.metaKey&&width<540&&window.matchMedia?.('(pointer: coarse)').matches)return
  e.preventDefault()
  if(gestures.busy)return
  const r=canvas.getBoundingClientRect()
  const focus={x:e.clientX-r.left-r.width*.5,y:e.clientY-r.top-r.height*.5}
  const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1)
  writeView(transformView(view,view.zoom*Math.exp(-clamp(delta,-90,90)*.003),width,height,focus))
 }
 function visibility(){last=0;if(document.hidden)gestures.cancel();else request()}
 function lost(e){
  e.preventDefault()
  if(dead||!gpu)return
  gestures.cancel()
  renderer.dispose()
  const newer=document.createElement('canvas')
  canvas.replaceWith(newer)
  canvas=newer;gpu=false;renderer=softwareRenderer(canvas)
  canvas.classList.toggle('grabbable',tool==='pull')
  paintedWidth=paintedHeight=paintedScale=0
  bind();request()
 }
 function bind(){
  const {move,finish}=gestures
  for(const [event,fn] of Object.entries({pointerdown:down,pointermove:move,pointerup:finish,pointercancel:finish,lostpointercapture:finish,wheel,webglcontextlost:lost})){
   canvas.addEventListener(event,fn,{passive:false})
  }
 }
 bind()
 const ro=new ResizeObserver(resize);ro.observe(host)
 const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible){last=0;request()}})
 io.observe(host)
 window.addEventListener('blur',gestures.cancel)
 document.addEventListener('visibilitychange',visibility)
 resize();cameraPose();request()
 return {refresh,control,gpu,dispose(){
  dead=true;gestures.cancel();cloth?.dispose()
  if(handles)placeHandles(handles,null)
  window.removeEventListener('blur',gestures.cancel)
  if(nextFrame)cancelAnimationFrame(nextFrame)
  if(continuation)clearTimeout(continuation)
  ro.disconnect();io.disconnect()
  document.removeEventListener('visibilitychange',visibility)
  release(group);release(outfit.group)
  key.shadow.dispose()
  renderer.dispose()
  canvas.remove()
 }}
}
