import React, {useLayoutEffect, useRef} from 'react'
import {drawPattern,defaultMeasure,pieceName,pieceIds} from './geometry.js'
import {t,lang,unit,fmt} from './i18n.js'
import {measuresFor,kindName} from './model.js'
import {useGarmentResize} from './fit3d/GarmentControls.jsx'
import {centimeters} from './fit3d/dragMeasure.js'
import './pattern-drag.css'

export default function Pattern({d,selected,measure,onSelect,zoom=1,showDims=true,showGrid=true,pan=false,edit,all=false}) {
  const ref=useRef(null)
  const view=useRef(null)
  const previousZoom=useRef(zoom)
  const drag=useRef(null)
  const piece=useRef(null)
  const resize=useGarmentResize({d,field:measure,edit,all,selectField:field=>onSelect?.(piece.current,field)})
  const {active}=resize
  const locale=lang(),units=unit()
  const ids=pieceIds(d),measures=measuresFor(d)
  function paint(offset) {
    const canvas=ref.current
    if(!canvas)return
    const {width,height}=canvas.getBoundingClientRect()
    const ratio=window.devicePixelRatio||1
    const w=Math.round(width*ratio),h=Math.round(height*ratio)
    if(canvas.width!==w)canvas.width=w
    if(canvas.height!==h)canvas.height=h
    view.current=drawPattern(canvas,d,selected,zoom,showDims,showGrid,offset??view.current?.shift,measure)
  }
  useLayoutEffect(()=>{
    const reset=zoom<=1&&(previousZoom.current!==zoom||!pan)
    previousZoom.current=zoom
    paint(reset?{}:undefined)
    const observer=new ResizeObserver(()=>paint())
    observer.observe(ref.current)
    return ()=>observer.disconnect()
  },[d,selected,measure,zoom,showDims,showGrid,locale,units,pan])
  function point(e){
    const canvas=ref.current,r=canvas.getBoundingClientRect()
    return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]
  }
  function start(e){
    if(!view.current||e.button!==0||!e.isPrimary||drag.current||active)return
    const [x,y]=point(e)
    const target=resize.allowed&&!pan&&view.current.resizePoint(x,y)
    if(target){
      piece.current=target.piece
      // The drawing uses backing pixels, pointer movement uses CSS pixels.
      target.scale*=e.currentTarget.getBoundingClientRect().width/e.currentTarget.width
      e.currentTarget.title=''
      e.currentTarget.style.cursor=target.dx?'ew-resize':'ns-resize'
      resize.down(e,target,'pattern')
      return
    }
    drag.current={x,y,origin:view.current.shift,moved:false}
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e){
    const g=drag.current
    if(!e.isPrimary)return
    if(!g){
      if(active)return resize.pointer.onPointerMove(e)
      const target=!pan&&view.current?.resizePoint(...point(e))
      const field=target?.field
      const canDrag=resize.allowed&&target
      const idleCursor=pan||(zoom>1&&!target)?'grab':'pointer'
      e.currentTarget.style.cursor=canDrag?(target.dx?'ew-resize':'ns-resize'):idleCursor
      const hint=canDrag?t(' · Drag to resize',' · 拖动调整尺寸'):''
      const title=field&&measures[field]?measures[field][0]+' · '+fmt(d.dims[field])+' '+units+hint:''
      if(e.currentTarget.title!==title)e.currentTarget.title=title
      return
    }
    const [x,y]=point(e),dx=x-g.x,dy=y-g.y
    if(Math.hypot(dx,dy)>3*(window.devicePixelRatio||1))g.moved=true
    if(g.moved&&(zoom>1||pan)){
      e.currentTarget.style.cursor='grabbing'
      paint({x:g.origin.x+dx,y:g.origin.y+dy})
    }
  }
  function end(e){
    if(!e.isPrimary)return
    const g=drag.current
    drag.current=null
    e.currentTarget.style.cursor=pan?'grab':'pointer'
    if(!g){
      if(e.type==='pointerup')resize.pointer.onPointerUp(e)
      else resize.pointer.onPointerCancel(e)
      return
    }
    if(g.moved||e.type!=='pointerup')return
    const coords=point(e)
    const id=view.current?.pick(...coords)
    if(id)onSelect?.(id,view.current.field(...coords))
  }
  function keydown(e) {
    const step={ArrowDown:1,ArrowUp:-1,ArrowRight:1,ArrowLeft:-1}[e.key]
    if(!step)return
    e.preventDefault()
    const id=ids[(ids.indexOf(selected)+step+ids.length)%ids.length]
    onSelect?.(id,defaultMeasure[id])
  }
  const label=measure&&measures[measure]?measures[measure][0]+' '+fmt(d.dims[measure])+' '+units:''
  return <><canvas ref={ref} style={{display:'block',width:'100%',height:'100%',touchAction:'none',cursor:pan?'grab':'pointer'}}
    aria-label={t(kindName(d.kind||'hoodie')+' reference pattern, US '+d.size+'. Selected '+pieceName(selected)+'. '+label+'. Use arrow keys to select a piece.',
      kindName(d.kind||'hoodie')+'美码 '+d.size+' 参考纸样，已选'+pieceName(selected)+'，'+label+'。使用方向键选择版片。')} tabIndex={0} onKeyDown={keydown}
    onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}/>
    {active&&measures[active.field]&&<output className="pattern-resize" aria-live="polite">
      <span>{measures[active.field][0]} · {centimeters(d.dims[active.field])}</span>
      <b>{centimeters(active.delta,true)}</b>
      {active.limited&&<span>{t('Limit','已到上限或下限')}</span>}
    </output>}</>
}
