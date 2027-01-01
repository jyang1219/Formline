import React,{useLayoutEffect,useRef,useState} from 'react'
import {IconArrowBackUp,IconArrowsHorizontal,IconArrowsMaximize,IconArrowsMinimize} from '@tabler/icons-react'
import {t} from '../i18n.js'
import {adjustSize,defaultDims,measureBounds,measuresFor,resetSize} from '../model.js'
import {PhotoFlat,frameFor} from '../design/PhotoFlat.jsx'
import {flatHandles,flatTarget} from './flatHandles.js'
import {beginResize,centimeters,resizeAt} from './dragMeasure.js'

const patch=d=>({dims:d.dims,offsets:d.offsets})
const projectKey=d=>[d.id,d.kind,d.size,d.design?.seed,d.design?.index].join('/')
export function useGarmentResize({d,field,selectField,edit,all=false,compare=false,toast}){
 const job=useRef(null),key=projectKey(d)
 const [active,show]=useState(null)
 const allowed=!!edit&&!compare
 const select=f=>selectField?.(f)
 function start(point,source,mouse){
  if(!allowed||job.current)return
  const model=beginResize(d,point,all)
  if(!model)return
  job.current={...model,key,source,mouse,previous:0}
  select(model.field)
  show({field:model.field,source,delta:0})
  return true
 }
 function move(mx,my){
  const s=job.current
  if(!s||key!==s.key||!allowed)return
  const result=resizeAt(s,mx,my)
  if(!result)return
  const {next,delta,limited}=result
  if(s.previous!==delta){
   edit(patch(next),s.changed?'continue':'begin')
   s.changed=true
   s.previous=delta
  }else if(s.limited===limited)return
  s.limited=limited
  show({field:s.field,source:s.source,delta,limited})
 }
 function end(cancel=false){
  const s=job.current
  job.current=null
  if(!s)return
  if(cancel&&s.changed&&key===s.key)edit(patch(s.d),'cancel')
  show(null)
 }
 function stage(event){
  const {phase,mx,my}=event
  if(phase==='start')start(event,'mesh')
  else if(job.current?.source==='mesh'){
   if(phase==='move')move(mx,my)
   else end(phase==='cancel')
  }
 }
 useLayoutEffect(()=>{
  job.current=null
  show(null)
 },[key,allowed,all])
 const cancelRef=useRef(null)
 cancelRef.current=()=>end(true)
 useLayoutEffect(()=>{
  function cancel(){cancelRef.current()}
  function escape(e){if(e.key==='Escape'&&job.current){e.preventDefault();cancel()}}
  window.addEventListener('blur',cancel)
  window.addEventListener('keydown',escape)
  return ()=>{
   window.removeEventListener('blur',cancel)
   window.removeEventListener('keydown',escape)
  }
 },[])

 function down(e,point,source){
  if(!point||e.button!==0||e.isPrimary===false||job.current)return
  const mouse={id:e.pointerId,x:e.clientX,y:e.clientY}
  if(!start(point,source,mouse))return
  e.stopPropagation()
  e.currentTarget.setPointerCapture(e.pointerId)
 }
 function mouseEvent(e){
  const mouse=job.current?.mouse
  if(!mouse||mouse.id!==e.pointerId)return
  e.stopPropagation()
  if(e.type==='pointermove'||e.type==='pointerup'){
   const dx=e.clientX-mouse.x,dy=e.clientY-mouse.y
   if(mouse.moved||Math.hypot(dx,dy)>=(e.pointerType==='touch'?4:2)){
    mouse.moved=true
    move(dx,dy)
   }
   if(e.type==='pointerup')end()
  }else end(true)
 }
 const pointer={onPointerMove:mouseEvent,onPointerUp:mouseEvent,onPointerCancel:mouseEvent,onLostPointerCapture:mouseEvent}
 function apply(next,f){
  if(!allowed||job.current)return
  select(f)
  if(next.dims[f]!==d.dims[f])edit(patch(next),'single')
 }
 function keyboard(e,f){
  const sign={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key]
  if(!sign)return
  e.preventDefault()
  e.stopPropagation()
  apply(adjustSize(d,f,d.dims[f]+sign*(e.shiftKey?1:.1),all),f)
 }
 return {allowed,d,field,all,active,down,pointer,stage,keyboard,select,
  reset:()=>apply(resetSize(d,field,all,toast),field)}
}

function ResizePoint({resize,point,kind,bind}){
 const {d,active,allowed,field,all}=resize
 const f=point.field,name=measuresFor(d)[f][0]
 const [min,max]=measureBounds(d,f,all)
 const flat=kind==='2D'
 const current=f===field
 const amount=active&&active.field===f?active.delta:d.offsets?.[d.size]?.[f]||0
 const moving=active?.field===f
 const coords=flat?{left:(point.x*100)+'%','--at':(point.x*100)+'cqw',top:(point.y*100)+'%','--axis':Math.atan2(point.dy,point.dx)+'rad'}:undefined
 const start=e=>{
  if(flat){
   const scale=e.currentTarget.parentElement.getBoundingClientRect().width/point.frameWidth
   resize.down(e,{...point,scale},'flat')
  }else{
   const {dx,dy,scale}=e.currentTarget.dataset
   resize.down(e,{field:f,dx:+dx,dy:+dy,scale:+scale},'handle')
  }
 }
 return <button type="button" role="slider" ref={bind} style={coords}
  className={'resize-point'+(current?' is-selected':'')+(moving?' is-moving':'')}
  data-field={f} aria-label={kind+' · '+name} aria-valuemin={min} aria-valuemax={max}
  aria-orientation={flat&&Math.abs(point.dy)>Math.abs(point.dx)?'vertical':'horizontal'} aria-valuenow={d.dims[f]} aria-valuetext={centimeters(d.dims[f])}
  disabled={!allowed} onPointerDown={start} {...resize.pointer} onKeyDown={e=>resize.keyboard(e,f)}
  onClick={e=>{if(e.detail===0)resize.select(f)}}>
  <i><IconArrowsHorizontal size={13} stroke={2.3}/></i>
  <span aria-hidden="true">{name} <b>{moving?centimeters(amount,true):centimeters(d.dims[f])}</b></span>
 </button>
}

export function MeshControls({resize,stage,enabled}){
 const {d}=resize
 const elements=useRef(new Map())
 const fields=Object.keys(measuresFor(d)).filter(f=>f!=='pocket'||d.pocket)
 const signature=d.kind+fields.join()
 // Registration is stable throughout a drag. Re-project in the stage's
 // camera pass instead of triggering a React render per animation frame.
 useLayoutEffect(()=>{
  if(!stage||!enabled)return
  stage.control('handles',elements.current)
  return ()=>stage.control('handles',null)
 },[stage,enabled,signature])
 if(!enabled)return null
 return <div className="mesh-points">{fields.map(f=><ResizePoint key={f} kind="3D"
  point={{field:f}} resize={resize} bind={el=>{if(el)elements.current.set(f,el);else elements.current.delete(f)}}/>)}</div>
}

export function MeasurementBar({resize}){
 const {d,field,active}=resize
 const total=d.offsets?.[d.size]?.[field]||0
 const delta=active?.field===field?active.delta:total
 return <div className="resize-readout">
  <div><span>{measuresFor(d)[field][0]}</span><strong>{centimeters(d.dims[field])}</strong></div>
  <output className={delta?'has-delta':''} aria-live="polite">
   <small>{active?.limited?t('Limit','已到限值'):active?t('This drag','本次收放'):t('Total change','累计收放')}</small>
   <b>{centimeters(delta,true)}</b>
  </output>
  <button type="button" title={t('Reset this measurement','还原此部位尺寸')} aria-label={t('Reset this measurement','还原此部位尺寸')}
   disabled={!total||!!active||!resize.allowed} onClick={resize.reset}><IconArrowBackUp size={17}/></button>
 </div>
}

export function FlatEditor({resize,back,flip,expand,expanded}){
 const {d}=resize
 const standard=defaultDims(d)
 const frame=frameFor([d])
 // Leave editing room around the reference pattern so small changes
 // actually move its edges instead of rescaling the entire photograph.
 const base=frameFor([{...d,dims:standard}])
 const down=Math.max(frame.height-frame.up,base.height-base.up+4)
 frame.width=Math.max(frame.width,base.width+8)
 frame.up=Math.max(frame.up,base.up+4)
 frame.height=frame.up+down
 const points=flatHandles(d,frame,back)
 const alt=t('2D garment','2D 成衣')+' · US '+d.size
 const title=expanded?t('Show both views','并排显示'):t('Expand flat','放大平铺图')
 function pick(e){
  if(e.target.closest('.resize-point'))return
  const b=e.currentTarget.getBoundingClientRect()
  const hit=flatTarget(d,frame,back,(e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height)
  if(hit)resize.down(e,{...hit,scale:b.width/frame.width},'flat')
 }
 return <div className="flat-editor" role="region" aria-label={alt}>
  <div className="flat-top">
   <strong>2D <span>{t('Flat','平铺')}</span><small>{t('Drag a point or the garment','拖动控制点或衣片调尺寸')}</small></strong>
   <button className="flat-face-toggle" type="button" onClick={flip} title={t('Turn garment over','翻转衣服')}>{back?t('Back','背面'):t('Front','正面')} <span>⇄</span></button>
   <button type="button" className="panel-zoom" aria-label={title} title={title} onClick={expand}>
    {expanded?<IconArrowsMinimize size={16}/>:<IconArrowsMaximize size={16}/>}</button>
  </div>
  <div className="flat-area">
   <div className="flat-surface" style={{'--flat-ratio':frame.width/frame.height}} onPointerDown={pick} {...resize.pointer}>
    <PhotoFlat d={d} view={back?'back':'front'} frame={frame} alt={alt} large={expanded} interactive={!!resize.active}/>
    {points.map(point=><ResizePoint key={point.field} kind="2D" point={{...point,frameWidth:frame.width}} resize={resize}/>)}
   </div>
  </div>
  <MeasurementBar resize={resize}/>
 </div>
}
