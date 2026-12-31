import {adjustSize,measureBounds,measuresFor} from '../model.js'

// Geometry, measurements and limits are in cm. Hold the starting pattern,
// camera scale and direction through a gesture. Cross-surface redraws must
// never feed their projected displacement into the next measurement.
export function beginResize(d,point,all=false){
 const {field,dx,dy,scale}=point
 if(!Object.hasOwn(measuresFor(d),field)||(field==='pocket'&&!d.pocket))return
 const norm=Math.hypot(dx,dy)
 if(!Number.isFinite(norm)||!norm||!(scale>0&&Number.isFinite(scale)))return
 const [low,high]=measureBounds(d,field,all)
 // Keep small movements controllable even on compact views. Zoom allows
 // more screen travel for fine work without changing the stored units.
 const sensitivity=1/(norm*Math.max(6,scale))
 return {d,field,all,low,high,x:dx*sensitivity,y:dy*sensitivity,from:d.dims[field]}
}

export function resizeAt(start,mx,my){
 const {d,field,from,all,x,y,low,high}=start
 const movement=mx*x+my*y
 if(!Number.isFinite(movement))return
 const change=Math.sign(movement)*Math.round(Math.abs(movement)*10)/10
 const target=from+change
 const next=adjustSize(d,field,target,all)
 return {next,delta:+(next.dims[field]-from).toFixed(6),limited:target<low-1e-6||target>high+1e-6}
}

export function centimeters(value,sign=false){
 const rounded=Math.round(Math.abs(value)*100)/100
 const prefix=rounded&&value<0?'−':rounded&&sign?'+':''
 return prefix+rounded.toFixed(2).replace(/(\.\d)0$/,'$1')+' cm'
}
