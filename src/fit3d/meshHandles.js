import {Vector3} from '../native/three.module.js'

// The axes are in screen space. A width grows away from the centre even
// after the user turns the form around. The hood hangs down on the back.
export function meshAxis(kind,field,side,back){
 switch(field){
  case 'hood':return {dx:0,dy:back?1:-1}
  case 'band':return {dx:0,dy:kind==='tee'||kind==='pants'?1:-1}
  case 'sleeve':return kind==='tee'?{dx:.4*side,dy:Math.sqrt(.84)}:{dx:0,dy:1}
  case 'cuff':return kind==='tee'?{dx:Math.sqrt(.84)*side,dy:-.4}:{dx:side,dy:0}
  case 'rise':
  case 'inseam':
  case 'length':return {dx:0,dy:1}
  default:return {dx:side,dy:0}
 }
}

// Sample the visible side of each ring in the *rendered* mesh. The
// nearest crossing at the requested x follows a moving fold, unlike a
// fixed vertex on the pattern that can turn away from the camera.
function across(row,fraction,project){
 const points=row.map(i=>project(i))
 let min=Infinity,max=-Infinity
 for(const p of points){min=Math.min(min,p.x);max=Math.max(max,p.x)}
 const x=(min+max+fraction*(max-min))/2
 let a=points.at(-1),hit
 for(const b of points){
  if((a.x<=x&&x<b.x)||(b.x<=x&&x<a.x)){
   const t=(x-a.x)/(b.x-a.x),z=a.z+(b.z-a.z)*t
   if(!hit||z<hit.z)hit={x,y:a.y+(b.y-a.y)*t,z}
  }
  a=b
 }
 return hit||points[0]
}

// Select a point near the right pocket opening in the cut's own cm
// coordinates, then follow that appliqué through deformation and resizing.
function pocketPoint(geometry,width){
 const flat=geometry.attributes.flatPos.array
 let distance=Infinity,index=0
 for(const i of geometry.index.array){
  const x=flat[i*3]-.28*width,y=flat[i*3+1]-.22*width
  const r=x*x+y*y
  if(r<distance){distance=r;index=i}
 }
 return index
}

export function meshHandles(d,spec,outfit,camera,width,height,yaw,back=Math.cos(yaw)<0){
 const {kind}=d,{torso,sleeves,collar,hood,legs,seat}=spec
 const facing=Math.cos(yaw),side=Math.abs(facing)<.4
 const near=Math.sin(yaw)>0?1:0
 const left=side?near:back?1:0,right=side?near:back?0:1
 const scale=height/(camera.top-camera.bottom),handles=new Map()
 function project(i,geometry=outfit.main.geometry){
  const p=new Vector3().fromBufferAttribute(geometry.attributes.position,i).project(camera)
  p.x=(1+p.x)*width/2
  p.y=(1-p.y)*height/2
  return p
 }
 function put(field,{x,y},sign=1){
  handles.set(field,{x,y,scale,...meshAxis(kind,field,sign,back)})
 }
 function ring(field,row,fraction,alternates=[]){
  let point=across(row,fraction,project),sign=fraction<0?-1:1
  // In a side view the arm can cover much of the torso. Move a crowded
  // control to another sample on the same part rather than off the cloth.
  if(alternates.length&&Math.abs(facing)<.82){
   const clearance=p=>{
    let gap=Infinity
    for(const q of handles.values())gap=Math.min(gap,Math.hypot(p.x-q.x,p.y-q.y))
    return gap
   }
   let best=clearance(point)
   for(const [other,at] of alternates){
    if(best>=24)break
    const candidate=across(other,at,project),distance=clearance(candidate)
    if(distance>best){point=candidate;sign=at<0?-1:1;best=distance}
   }
  }
  put(field,point,sign)
 }
 if(kind==='pants'){
  ring('waist',seat[1],-.9)
  ring('band',seat[3],.19)
  ring('hip',seat[10],.9)
  ring('rise',seat[15],0)
  ring('thigh',legs[right][4],.83)
  ring('knee',legs[right][13],.83)
  ring('opening',legs[right].at(-2),.8)
  ring('inseam',legs[left].at(side?-9:-2),-.35)
  return handles
 }
 if(kind==='hoodie'){
  const count=hood.length-1
  const k=(Math.round(-yaw*count/(2*Math.PI))%count+count)%count
  put('hood',project(hood[k][back?9:5]))
  if(d.pocket&&facing>.4&&outfit.pocket.visible){
   const g=outfit.pocket.geometry
   put('pocket',project(pocketPoint(g,d.dims.pocket),g))
  }
 }else ring('neck',collar[1],-.92)
 ring('shoulder',torso[4],.93)
 if(kind==='tee')ring('band',collar[2],.4)
 else ring('band',torso[27],-.71)
 ring('hem',torso[25],.92)
 ring('length',torso.at(-1),0)
 const arm=sleeves[left],wrist=sleeves[right]
 ring('cuff',wrist.at(-2),.72,[[wrist.at(-2),-.78],[wrist.at(-4),.72],[wrist.at(-5),-.78]])
 ring('sleeve',arm.at(-1),-.57,[[arm.at(-1),.82],[arm.at(-4),-.75],[arm.at(-7),-.75],[arm.at(-8),.74]])
 ring('chest',torso[11],-.75,[[torso[11],.73],[torso[12],0]])
 return handles
}

export function placeHandles(elements,points,width,height){
 for(const [field,element] of elements){
  const p=points?.get(field)
  const visible=!!p&&p.x>=3&&p.x<=width-3&&p.y>=3&&p.y<=height-3
  const hidden=!visible
  if(element.hidden!==hidden)element.hidden=hidden
  if(!visible)continue
  const {x,y,dx,dy,scale}=p
  const left=x.toFixed(2)+'px',top=y.toFixed(2)+'px'
  if(element.style.left!==left){
   element.style.left=left
   element.style.setProperty('--at',left)
  }
  if(element.style.top!==top)element.style.top=top
  if(element.dataset.scale!==String(scale))element.dataset.scale=String(scale)
  if(element.dataset.dx!==String(dx)||element.dataset.dy!==String(dy)){
   element.dataset.dx=String(dx)
   element.dataset.dy=String(dy)
   element.ariaOrientation=Math.abs(dy)>Math.abs(dx)?'vertical':'horizontal'
   element.style.setProperty('--axis',Math.atan2(dy,dx)*180/Math.PI+'deg')
  }
 }
}
