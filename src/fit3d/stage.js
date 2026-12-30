import * as T from '../native/three.module.js'
import {createBody} from './body.js'
import {garmentSpec} from './garment.js'
import {stream} from './stream.js'
import {garmentSurface} from './surface.js'
import {softwareRenderer} from './software.js'

const {max,min,sin,cos,PI,hypot}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
function release(group){
 const mats=new Set()
 group.traverse(child=>{
  child.geometry?.dispose()
  if(child.material)mats.add(child.material)
 })
 for(const m of mats)m.dispose()
 group.removeFromParent()
}
function lighting(scene,y){
 scene.add(new T.HemisphereLight(0xfffcfa,0xe1dcdf,1.29))
 const offset=y+25
 const light=(x,y,z,color,strength)=>{
  const sun=new T.DirectionalLight(color,strength)
  sun.position.set(x,y+offset,z)
  sun.target.position.set(0,-25+offset,0)
  scene.add(sun,sun.target)
  return sun
 }
 const key=light(-75,79,87,0xfff8ee,2.5)
 key.castShadow=true
 key.shadow.mapSize.set(1024,1024)
 Object.assign(key.shadow.camera,{left:-82,right:82,top:78,bottom:-84,near:20,far:320})
 key.shadow.normalBias=.32
 key.shadow.bias=-.00035
 key.shadow.radius=3
 light(95,15,45,0xe2edff,.73)
 light(52,44,-92,0xfff6e8,1.76)
 return key
}
const zoom0=1
const fitKey=d=>[d.kind,d.body,d.bodyWaist,d.bodyHip,d.mat,d.weight,...Object.values(d.dims)].join('/')
export function mountStage(host,d,respond){
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-50,50,65,-65,1,700)
 const lower=d.kind==='pants',key=lighting(scene,lower?-93:-25)
 let canvas=document.createElement('canvas'), renderer, gpu=false,dead=false
 try{
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:false})
  if(gl){
   renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
   renderer.setClearColor(0,0)
   renderer.shadowMap.enabled=true
   renderer.shadowMap.type=T.PCFSoftShadowMap
   renderer.setPixelRatio(min(2,window.devicePixelRatio||1))
   gpu=true
  }
 }catch{/* A CPU z-buffer is available on devices without WebGL2. */}
 if(!gpu){canvas=document.createElement('canvas');renderer=softwareRenderer(canvas)}
 host.append(canvas)
 let {profile,group}=createBody(d.body,d.bodyWaist,d.bodyHip,d.kind)
 let spec=garmentSpec(d,profile),record=fitKey(d)
 const cloth=stream(spec,profile,d,frame), outfit=garmentSurface(spec,d)
 scene.add(group,outfit.group)
 let width=1,height=1,yaw=.14,pitch=.043,zoom=zoom0,pan=0
 let nextFrame=0,quiet=0,steps=0,awake=true,visible=true,dirty=true,last=0
 let lastReport=0,info=false,intervals=[],solveTimes=[],sampleReady=false,lowerResolution=false
 function report(){
  if(!info)return
  const mean=arr=>arr.reduce((sum,x)=>sum+x,0)/Math.max(1,arr.length)
  respond('stats',{fps:intervals.length?Math.round(1000/mean(intervals)):null,ms:mean(solveTimes),working:awake,threaded:cloth.threaded,gpu})
 }
 let formPending=false,pointer=null,tug=false,tag=null
 const tip=new T.Vector3()
 // Maintain one scale across the normal size range, expanding only for
 // extra-long or very wide styles that would otherwise leave the frame.
 let extraLength=0
 function framingOverflow(){
  let bottom=0
  for(const id of lower?spec.legs.map(leg=>leg.at(-1)[0]):[spec.torso.at(-1)[0],spec.sleeves[1].at(-1)[5]])bottom=max(bottom,-cloth.positions[3*id+1])
  extraLength=max(0,bottom-(lower?150:81))
 }
 function anchor(){
  if(!tag)return
  const {field,element}=tag,back=cos(yaw)<0,side=sin(yaw)>=0?1:-1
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
  const framing=lower?max(135+extraLength,84/aspect):max(129+extraLength,96/aspect,max(0,profile.chest-110)*.45/aspect+88/aspect)
  const h=framing/zoom
  camera.left=-h*aspect/2; camera.right=h*aspect/2
  camera.top=h/2;camera.bottom=-h/2
  const targetY=(lower?-93:-27.2)-extraLength*.5-pan-max(0,zoom-1)*5
  camera.position.set(sin(yaw)*cos(pitch)*250,targetY+sin(pitch)*250,cos(yaw)*cos(pitch)*250)
  camera.lookAt(0,targetY,0)
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }
 function request(){
  if(dead||!visible||nextFrame||document.hidden)return
  nextFrame=requestAnimationFrame(tick)
 }
 function wake(){
  if(!awake)last=0
  quiet=0;steps=0;awake=true;dirty=true;request()
 }
 function frame(peak,ms,rest){
  if(Number.isFinite(peak))formPending=false
  if(rest){spec.rest=rest;outfit.style(d,spec)}
  if(ms){solveTimes.push(ms);if(solveTimes.length>30)solveTimes.shift()}
  sampleReady=true
  steps++
  quiet=peak<.009?quiet+1:0
  awake=(quiet<10&&steps<180)||!!pointer?.grabbing
  dirty=true;request()
 }
 function tick(now){
  nextFrame=0
  if(dead||!visible||document.hidden)return
  if(awake)cloth.step()
  if(!cloth.ready||formPending)return
  if(sampleReady){
   if(last&&now>last&&now-last<500){
    intervals.push(now-last)
    if(intervals.length>30)intervals.shift()
   }
   sampleReady=false;last=now
   if(now-lastReport>350||!awake){report();lastReport=now}
  }
  const economy=awake&&intervals.length>=5&&intervals.slice(-5).reduce((a,x)=>a+x,0)>112
  if(!awake&&lowerResolution||economy&&!lowerResolution){
   lowerResolution=!!awake
   if(gpu)renderer.setPixelRatio(min(lowerResolution?1.1:2,window.devicePixelRatio||1))
   else renderer.setSize(width,height,lowerResolution)
  }
  if(dirty){outfit.update(cloth.positions,profile,!awake);framingOverflow();dirty=false}
  cameraPose()
  renderer.render(scene,camera)
  anchor()

 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  if(w!==width||h!==height){
   width=w;height=h
   renderer.setSize(width,height,gpu?false:lowerResolution)
   request()
  }
 }
 function refresh(next){
  const key=fitKey(next)
  if(key!==record){
   if(next.body!==d.body||next.bodyHip!==d.bodyHip||next.bodyWaist!==d.bodyWaist){
    formPending=true
    release(group)
    const body=createBody(next.body,next.bodyWaist,next.bodyHip,next.kind)
    profile=body.profile;group=body.group;scene.add(group)
   }
   record=key
   const rest=cloth.retarget(profile,next)
   if(rest)spec.rest=rest
   outfit.style(next,spec)
   wake()
  }else if(d.color!==next.color||d.embroidery!==next.embroidery||d.pocket!==next.pocket){
   outfit.style(next)
   dirty=true;request()
  }
  d=next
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
 function down(e){
  if(e.button!==0||pointer||!e.isPrimary||formPending||!cloth.ready)return
  const grabbing=tug||e.shiftKey,hit=cast(e,grabbing)
  pointer={x:e.clientX,y:e.clientY,yaw,pitch,hit,grabbing:!!(grabbing&&hit?.point),moved:false,id:e.pointerId}
  canvas.setPointerCapture(e.pointerId)
  canvas.classList.add('turning')
  if(pointer.grabbing){
   pointer.start=new T.Vector3().fromArray(cloth.positions,hit.index*3)
   pointer.right=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,0)
   pointer.up=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,1)
   cloth.grab(hit.index,pointer.start.toArray());wake()
  }
 }
 function move(e){
  if(!pointer||e.pointerId!==pointer.id)return
  const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
  if(!pointer.moved&&hypot(dx,dy)<3)return
  pointer.moved=true
  if(pointer.grabbing){
   const scale=(camera.top-camera.bottom)/height
   const dest=pointer.start.clone().addScaledVector(pointer.right,dx*scale).addScaledVector(pointer.up,-dy*scale)
   cloth.grab(pointer.hit.index,dest.toArray())
   wake()
  }else{
   yaw=pointer.yaw+dx/max(205,width)*4.6
   pitch=clamp(pointer.pitch+dy/max(220,height)*2.35,-.64,.78)
   request()
  }
 }
 function finish(e){
  if(!pointer||pointer.id!==e.pointerId)return
  if(pointer.grabbing){
   cloth.grab(pointer.hit.index,null);wake()
  }else if(!pointer.moved&&e.type==='pointerup'&&pointer.hit)respond('select',pointer.hit.field)
  if(pointer.moved&&!pointer.grabbing)respond('angle','custom')
  pointer=null;canvas.classList.remove('turning')
 }
 function setZoom(n){
  zoom=clamp(n,.76,2.1)
  if(zoom<=1.03)pan=0
  respond('zoom',zoom);request()
 }
 function control(action,n){
  if(action==='stats'){info=n;report()}
  if(action==='marker'){tag=n;if(n?.field==='hood'&&cos(yaw)>.6){yaw=PI;respond('angle','back')}
   if(n?.field==='pocket'&&cos(yaw)<.5){yaw=0;respond('angle','front')}}
  if(action==='zoom')setZoom(zoom+n)
  if(action==='orbit'){
   yaw+=n
   respond('angle','custom')
  }
  if(action==='angle'){yaw=n;pitch=.043}
  if(action==='reset'){
   yaw=.14;pitch=.043;pan=0;setZoom(zoom0)
   respond('angle','front')
  }
  if(action==='grab'){tug=n;canvas.classList.toggle('grabbable',tug)}
  request()
 }
 function wheel(e){
  if(!e.ctrlKey&&!e.metaKey&&width<540)return
  e.preventDefault()
  setZoom(zoom*Math.exp(-clamp(e.deltaY,-90,90)*.003))
 }
 function visibility(){last=0;if(!document.hidden)request()}
 function lost(e){
  e.preventDefault()
  if(dead||!gpu)return
  renderer.dispose()
  const newer=document.createElement('canvas')
  canvas.replaceWith(newer)
  canvas=newer;gpu=false;renderer=softwareRenderer(canvas)
  renderer.setSize(width,height)
  bind();request()
 }
 function bind(){
  for(const [event,fn] of Object.entries({pointerdown:down,pointermove:move,pointerup:finish,pointercancel:finish,lostpointercapture:finish,wheel,webglcontextlost:lost})){
   canvas.addEventListener(event,fn,{passive:false})
  }
 }
 bind()
 const ro=new ResizeObserver(resize);ro.observe(host)
 const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible){last=0;request()}})
 io.observe(host)
 document.addEventListener('visibilitychange',visibility)
 resize();cameraPose();wake()
 return {refresh,control,gpu,dispose(){
  dead=true;cloth.dispose()
  if(nextFrame)cancelAnimationFrame(nextFrame)
  ro.disconnect();io.disconnect()
  document.removeEventListener('visibilitychange',visibility)
  release(group);release(outfit.group)
  key.shadow.dispose()
  renderer.dispose()
  canvas.remove()
 }}
}
