import React, {useLayoutEffect, useRef} from 'react'
import {drawPattern,defaultMeasure,pieceName,pieceIds} from './geometry.js'
import {t,lang,unit,fmt} from './i18n.js'
import {measuresFor,kindName} from './model.js'

export default function Pattern({d,selected,measure,onSelect,zoom=1,showDims=true,showGrid=true,pan=false}) {
  const ref=useRef(null)
  const view=useRef(null)
  const previousZoom=useRef(zoom)
  const drag=useRef(null)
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
    if(!view.current||e.button!==0||!e.isPrimary)return
    const [x,y]=point(e)
    drag.current={x,y,origin:view.current.shift,moved:false}
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e){
    const g=drag.current
    if(!e.isPrimary)return
    if(!g){
      const field=!pan && view.current?.field(...point(e))
      const title=field&&measures[field]?measures[field][0]+' · '+fmt(d.dims[field])+' '+units:''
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
    if(!g||g.moved||e.type!=='pointerup')return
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
  return <canvas ref={ref} style={{display:'block',width:'100%',height:'100%',touchAction:'none',cursor:pan?'grab':'pointer'}}
    aria-label={t(kindName(d.kind||'hoodie')+' reference pattern, US '+d.size+'. Selected '+pieceName(selected)+'. '+label+'. Use arrow keys to select a piece.',
      kindName(d.kind||'hoodie')+'美码 '+d.size+' 参考纸样，已选'+pieceName(selected)+'，'+label+'。使用方向键选择版片。')} tabIndex={0} onKeyDown={keydown}
    onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}/>
}
