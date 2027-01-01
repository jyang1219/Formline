// Pointer coordinates and view offsets are measured in CSS pixels from the
// centre of the orthographic viewport. This also works with reduced render
// resolution, retina screens and canvases inside a scrolled or split layout.
export const MIN_ZOOM=.76,MAX_ZOOM=4
export const viewAngles={front:0,angle:.73,side:Math.PI/2,otherSide:-Math.PI/2,back:Math.PI}
// Retain the last face in a narrow band around either exact profile.
// This also handles multi-turn orbits and a noisy pointer at 90 degrees.
export function backFacing(yaw,previous=false){
 const facing=Math.cos(yaw)
 return Math.abs(facing)<.075?previous:facing<0
}
const clamp=(n,r)=>Math.max(-r,Math.min(r,n))
const origin={x:0,y:0}

export function transformView(view,zoom,width,height,from=origin,to=from){
 const z=Math.max(MIN_ZOOM,Math.min(MAX_ZOOM,zoom))
 const factor=z/view.zoom
 // Keep the same fabric point under the pointer or pinch midpoint. Leave
 // enough of the garment in reach even when dragging past the canvas edge.
 const xLimit=width*.38+Math.min(width,height*.8)*Math.max(0,z-1)*.34
 const yLimit=height*(.34+Math.max(0,z-1)*.39)
 return {
  zoom:z,
  x:clamp(to.x+(view.x-from.x)*factor,xLimit),
  y:clamp(to.y+(view.y-from.y)*factor,yLimit)
 }
}

export function frameCamera(camera,view,width,height,framing){
 const scale=framing/(view.zoom*height)
 camera.left=(-width/2-view.x)*scale
 camera.right=(width/2-view.x)*scale
 camera.top=(height/2+view.y)*scale
 camera.bottom=(-height/2+view.y)*scale
}

function pair(points){
 const [a,b]=points.values()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(12,Math.hypot(b.x-a.x,b.y-a.y))}
}

// A gesture owns its pointer IDs until release, loss of capture or cancel.
// A remaining finger after a pinch is deliberately inert. It can join a
// second pinch, but it cannot pick a field, rotate or start pulling fabric.
export function fitGestures({readView,writeView,single,active}){
 const points=new Map()
 let viewport,kind,drag,pinch
 function local(e){
  return {x:e.clientX-viewport.left-viewport.width/2,y:e.clientY-viewport.top-viewport.height/2}
 }
 function beginPair(){
  pinch={start:pair(points),view:readView()}
 }
 function stopDrag(tap,cancelled=true){
  const current=drag
  drag=null
  if(!current)return
  current.release?.(cancelled)
  if(tap&&!current.moved)current.select?.()
 }
 function down(e,panTool=false){
  const touch=e.pointerType==='touch'
  const pan=panTool||(!touch&&(e.button===1||e.altKey))
  if((e.button!==0&&!(pan&&e.button===1))||points.has(e.pointerId))return false
  if(points.size&&(!touch||kind!=='touch'))return false
  if(!points.size){
   if(e.isPrimary===false)return false
   viewport=e.currentTarget.getBoundingClientRect()
   kind=e.pointerType
  }
  const p=local(e)
  points.set(e.pointerId,p)
  if(points.size===1){
   active(true)
   const view=readView()
   const action=pan?{move:(dx,dy)=>writeView(transformView(view,view.zoom,viewport.width,viewport.height,p,{x:p.x+dx,y:p.y+dy}))}:single(e)
   drag={...action,start:p,moved:false,threshold:touch?6:3}
  }else if(points.size===2){
   stopDrag(false)
   beginPair()
  }
  return true
 }
 function move(e){
  if(!points.has(e.pointerId))return
  const p=local(e)
  points.set(e.pointerId,p)
  if(pinch){
   const {start,view}=pinch,now=pair(points)
   writeView(transformView(view,view.zoom*now.span/start.span,viewport.width,viewport.height,start,now))
  }else if(drag){
   const dx=p.x-drag.start.x,dy=p.y-drag.start.y
   if(!drag.moved&&Math.hypot(dx,dy)<drag.threshold)return
   drag.moved=true
   drag.move(dx,dy)
  }
 }
 function finish(e){
  const last=points.get(e.pointerId)
  if(!last)return
  if(drag){
   const p=local(e)
   const up=e.type==='pointerup'
   // The final pointer sample may be delivered only with pointerup.
   if(up&&drag.moved&&(p.x!==last.x||p.y!==last.y))move(e)
   stopDrag(up&&Math.hypot(p.x-drag.start.x,p.y-drag.start.y)<drag.threshold,!up)
  }
  points.delete(e.pointerId)
  if(points.size>=2)beginPair()
  else pinch=null
  if(!points.size)active(false)
 }
 function cancel(){
  if(!points.size)return
  points.clear()
  stopDrag(false)
  pinch=null
  active(false)
 }
 return {down,move,finish,cancel,get busy(){return points.size>0}}
}
