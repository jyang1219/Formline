import React,{useLayoutEffect,useRef,useState} from 'react'
import {IconMinus,IconPlus,IconFocus,IconHandGrab,IconArrowsMove,IconRotate360,IconChevronDown} from '@tabler/icons-react'
import {MIN_ZOOM,MAX_ZOOM} from './navigation.js'
import {swatch} from './calibration.js'
import {mountStage} from './stage.js'
import {t,fmt,unit} from '../i18n.js'
import {measuresFor} from '../model.js'
import {IB,Tabs} from '../kit.jsx'
import './live.css'

function FabricReference({d}){
 const s=swatch(d.mat,d.weight)
 return <section className="fit-reference">
  <strong>{t('Drape reference','垂坠参考')}</strong>
  <div>{t('Sample','样布编号')}<b>{s.ids.join(' / ')}</b></div>
  <div>{t('Reference weight','参考克重')}<b>{Math.round(s.gsm)} g/m²</b></div>
  <div>{t('Thickness','参考厚度')}<b>{s.mm.toFixed(2)} mm</b></div>
  <div>{t('Drape coefficient','垂坠系数')}<b>{s.dc.toFixed(1)}%</b></div>
  <small>{s.ids.length>1?t('Interpolated between two tested swatches.','按两块实测样布插值。'):t('Based on a similar tested swatch.','参考相近样布的测试数据。')}
   {' '}{t('Check fit with a sewn sample.','合体度需实物打样确认。')}
   {' '}<a href="https://github.com/jyang1219/Formline/blob/main/docs/calibration.md" target="_blank" rel="noopener noreferrer">{t('Sources','数据来源')} ↗</a>
  </small>
 </section>
}

export function LiveFit({d,field,selectField,layout,changeLayout,compare=false}){
 const measures=measuresFor(d)
 if(!measures[field])field=d.kind==='pants'?'hip':'chest'
 const marker=useRef(null),last=useRef(null)
 const root=useRef(null),app=useRef(null),latest=useRef(selectField)
 const [mode,setMode]=useState('rotate'),[zoom,magnify]=useState(1),[angle,turn]=useState('front'),[gpu,backend]=useState(true)
 const [stats,showStats]=useState(null)
 latest.current=selectField
 useLayoutEffect(()=>{
  const a=mountStage(root.current,d,(type,data)=>{
   if(type==='stats')showStats(data)
   if(type==='select')latest.current?.(data)
   if(type==='zoom')magnify(data)
   if(type==='angle')turn(data)
  })
  app.current=a
  backend(a.gpu)
  setMode('rotate');turn('front');magnify(1);showStats(null)
  return ()=>{app.current=null;a.dispose()}
 },[d.kind])
 useLayoutEffect(()=>{app.current?.refresh(d)},[d])
 const control=(k,n)=>app.current?.control(k,n)
 useLayoutEffect(()=>{
  const key=[field,d.dims[field],d.size,compare].join('/')
  const old=last.current
  last.current=key
  if(old==null||old===key||!marker.current||!app.current)return
  const element=marker.current
  control('marker',{field,element})
  element.classList.add('shown')
  const timer=setTimeout(()=>{element.classList.remove('shown');control('marker',null)},2600)
  return ()=>clearTimeout(timer)
 },[field,d.dims[field],d.size,compare])
 const chooseMode=v=>{setMode(v);control('tool',v)}
 const reset=()=>{chooseMode('rotate');control('reset')}
 const views={front:t('Front','正面'),angle:t('Angle','斜侧'),side:t('Side','侧面'),back:t('Back','背面')}
 const grabLabel=t('Pull fabric','拖拽布料'),turnLabel=t('Rotate form','旋转人台')
 const panLabel=t('Pan view','平移视图')
 const hint=mode==='pull'?t('Drag the fabric and release','拖动布料，松手后自然回落'):mode==='pan'?t('Drag to pan · Pinch to zoom','拖动平移 · 双指捏合缩放'):t('Drag to rotate · Click fabric to adjust','拖动旋转 · 点击衣服调整部位')
 const gestures=t('Pinch to zoom. Drag with two fingers or Alt and drag to pan. Use Shift and arrow keys to pan or 0 to reset.','双指捏合缩放，双指拖动或按住 Alt 拖动平移。Shift 加方向键平移，按 0 复位。')
 return <div className={'live-fit '+(d.color===1?'light-garment ':'')+(changeLayout?'in-pattern':'in-fitting')}>
  <div ref={root} className="sim-stage" role="application" tabIndex={0} aria-description={gestures} aria-label={t('3D cloth simulation','实时布料仿真')+' · US '+d.size+' · '+measures[field][0]+' '+fmt(d.dims[field])+' '+unit()}
    onKeyDown={e=>{const k=e.key
     if(e.metaKey||e.ctrlKey||e.altKey)return
     if(e.shiftKey&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k)){
      e.preventDefault()
      control('pan',{x:k==='ArrowLeft'?-30:k==='ArrowRight'?30:0,y:k==='ArrowUp'?-30:k==='ArrowDown'?30:0})
      return
     }
     if(!['ArrowLeft','ArrowRight','+','-','=','0'].includes(k))return;e.preventDefault()
     if(k==='0')reset()
     else if(k[0]==='A')control('orbit',k==='ArrowLeft'?-.22:.22)
     else control('zoom',k==='-'?-.12:.12)
    }}/>
  <div className="sim-mark" ref={marker} aria-hidden="true"><i/><b>{measures[field][0]}<em>{fmt(d.dims[field])} {unit()}</em></b></div>
  <div className="sim-header">
   <button className="sim-label" aria-expanded={!!stats} onClick={()=>{control('stats',!stats);if(stats)showStats(null)}} title={gpu?t('Local WebGL rendering','本机 WebGL 渲染'):t('Local CPU rendering','本机 CPU 渲染')}><i/>{compare?t('Original','初始版型'):t('Live 3D','实时 3D')} <span>US {d.size}</span>{!changeLayout&&<span className="fit-weight">· {d.weight} GSM</span>}<IconChevronDown size={12}/></button>
   {stats&&<div className="fit-stats">
    <strong>{stats.working?t('Simulating','仿真中'):t('At rest','已静置')}</strong>
    <div>{t('Last motion','最近动态')}<b>{stats.fps??'–'} fps</b></div>
    <div>{t('Physics per step','每步物理计算')}<b>{stats.ms.toFixed(1)} ms</b></div>
    <div>{t('Simulation','仿真计算')}<b>{stats.threaded?t('Background','后台'):t('Main thread','主线程')}</b></div>
    <div>{t('Renderer','渲染')}<b>{stats.gpu?'WebGL':'CPU'}</b></div>
    <FabricReference d={d}/>
   </div>}
   <div className="sim-actions">
    <IB icon={IconMinus} size={16} label={t('Zoom out 3D','缩小 3D')} disabled={zoom<=MIN_ZOOM} onClick={()=>control('zoom',-.12)}/>
    <button className="sim-percent" onClick={reset} title={t('Reset 3D view','重置 3D 视图')}>{Math.round(zoom*100)}%</button>
    <IB icon={IconPlus} size={16} label={t('Zoom in 3D','放大 3D')} disabled={zoom>=MAX_ZOOM} onClick={()=>control('zoom',.12)}/>
    <IB icon={IconFocus} size={17} label={t('Reset 3D view','重置 3D 视图')} onClick={reset}/>
   </div>
  </div>
  <div className="sim-bottom">
   <label className="sim-angle"><select aria-label={t('3D angle','3D 角度')} value={angle} onChange={e=>{const k=e.target.value;turn(k);control('angle',{front:0,angle:.73,side:Math.PI*.5,back:Math.PI}[k])}}>
    {Object.entries(views).map(([k,v])=><option key={k} value={k}>{v}</option>)}
    {angle==='custom'&&<option value="custom" disabled>{t('Free','自由')}</option>}
   </select><IconChevronDown size={14}/></label>
   {changeLayout?<Tabs labels={['2D',t('Split','双视图'),'3D']} value={layout} onSelect={changeLayout}/>:<span className="sim-tip">{hint}</span>}
   <div className="sim-mode">
    <IB active={mode==='rotate'} label={turnLabel} aria-pressed={mode==='rotate'} icon={IconRotate360} onClick={()=>chooseMode('rotate')}/>
    <IB active={mode==='pan'} label={panLabel} title={panLabel+' · '+gestures} aria-pressed={mode==='pan'} icon={IconArrowsMove} onClick={()=>chooseMode(mode==='pan'?'rotate':'pan')}/>
    <button aria-label={grabLabel} title={grabLabel} aria-pressed={mode==='pull'} className={mode==='pull'?'ib on':'ib'} onClick={()=>chooseMode(mode==='pull'?'rotate':'pull')}><IconHandGrab size={19}/><span>{t('Pull','拉动')}</span></button>
   </div>
  </div>
  {mode!=='rotate'&&<div key={mode} className="sim-pull-note">{hint}</div>}
 </div>
}
