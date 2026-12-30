import React,{useLayoutEffect,useRef,useState} from 'react'
import {IconMinus,IconPlus,IconFocus,IconHandGrab,IconRotate360,IconChevronDown} from '@tabler/icons-react'
import {mountStage} from './stage.js'
import {t,fmt,unit} from '../i18n.js'
import {measuresFor} from '../model.js'
import {IB,Tabs} from '../kit.jsx'
import './live.css'

export function LiveFit({d,field,selectField,layout,changeLayout,compare=false}){
 const measures=measuresFor(d)
 if(!measures[field])field=d.kind==='pants'?'hip':'chest'
 const marker=useRef(null),last=useRef(null)
 const root=useRef(null),app=useRef(null),latest=useRef(selectField)
 const [mode,grab]=useState(false),[zoom,magnify]=useState(1),[angle,turn]=useState('front'),[gpu,backend]=useState(true)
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
 const chooseMode=v=>{grab(v);control('grab',v)}
 const reset=()=>{chooseMode(false);control('reset')}
 const views={front:t('Front','正面'),angle:t('Angle','斜侧'),side:t('Side','侧面'),back:t('Back','背面')}
 const grabLabel=t('Pull fabric','拖拽布料'),turnLabel=t('Rotate form','旋转人台')
 const hint=mode?t('Drag the fabric and release','拖动布料，松手后自然回落'):t('Drag to rotate · Click fabric to adjust','拖动旋转 · 点击衣服调整部位')
 return <div className={'live-fit '+(d.color===1?'light-garment ':'')+(changeLayout?'in-pattern':'in-fitting')}>
  <div ref={root} className="sim-stage" role="application" tabIndex={0} aria-label={t('3D cloth simulation','实时布料仿真')+' · US '+d.size+' · '+measures[field][0]+' '+fmt(d.dims[field])+' '+unit()}
    onKeyDown={e=>{const k=e.key;if(!['ArrowLeft','ArrowRight','+','-','=','0'].includes(k))return;e.preventDefault()
     if(k==='0')reset()
     else if(k[0]==='A')control('orbit',k==='ArrowLeft'?-.22:.22)
     else control('zoom',k==='-'?-.12:.12)
    }}/>
  <div className="sim-mark" ref={marker} aria-hidden="true"><i/><b>{measures[field][0]}<em>{fmt(d.dims[field])} {unit()}</em></b></div>
  <div className="sim-header">
   <button className="sim-label" aria-expanded={!!stats} onClick={()=>{control('stats',!stats);if(stats)showStats(null)}} title={gpu?t('Local WebGL rendering','本机 WebGL 渲染'):t('Local CPU rendering','本机 CPU 渲染')}><i/>{compare?t('Original','初始版型'):t('Live 3D','实时 3D')} <span>US {d.size}</span><IconChevronDown size={12}/></button>
   {stats&&<div className="fit-stats">
    <strong>{stats.working?t('Simulating','仿真中'):t('At rest','已静置')}</strong>
    <div>{t('Last motion','最近动态')}<b>{stats.fps??'–'} fps</b></div>
    <div>{t('Physics per step','每步物理计算')}<b>{stats.ms.toFixed(1)} ms</b></div>
    <div>{t('Simulation','仿真计算')}<b>{stats.threaded?t('Background','后台'):t('Main thread','主线程')}</b></div>
    <div>{t('Renderer','渲染')}<b>{stats.gpu?'WebGL':'CPU'}</b></div>
    <small>{t('Fabric properties are estimates. Verify the fit on a physical sample.','面料物性为估算值，合体度需实物打样确认。')}</small>
   </div>}
   <div className="sim-actions">
    <IB icon={IconMinus} size={16} label={t('Zoom out 3D','缩小 3D')} disabled={zoom<=.76} onClick={()=>control('zoom',-.12)}/>
    <button className="sim-percent" onClick={reset} title={t('Reset 3D view','重置 3D 视图')}>{Math.round(zoom*100)}%</button>
    <IB icon={IconPlus} size={16} label={t('Zoom in 3D','放大 3D')} disabled={zoom>=2.1} onClick={()=>control('zoom',.12)}/>
    <IB icon={IconFocus} size={17} label={t('Reset 3D view','重置 3D 视图')} onClick={reset}/>
   </div>
  </div>
  <div className="sim-bottom">
   <label className="sim-angle"><select aria-label={t('3D angle','3D 角度')} value={angle} onChange={e=>{const k=e.target.value;turn(k);control('angle',{front:0,angle:.73,side:Math.PI*.5,back:Math.PI}[k])}}>
    {Object.entries(views).map(([k,v])=><option key={k} value={k}>{v}</option>)}
    {angle==='custom'&&<option value="custom" disabled>{t('Free','自由')}</option>}
   </select><IconChevronDown size={14}/></label>
   {changeLayout?<Tabs labels={['2D',t('Split','双视图'),'3D']} value={layout} onSelect={changeLayout}/>:<span className="sim-tip">{hint}</span>}
   <div className="sim-mode"><IB active={!mode} label={turnLabel} aria-pressed={!mode} icon={IconRotate360} onClick={()=>chooseMode(false)}/>
    <button aria-label={grabLabel} title={grabLabel} aria-pressed={mode} className={mode?'ib on':'ib'} onClick={()=>chooseMode(!mode)}><IconHandGrab size={19}/><span>{t('Pull','拉动')}</span></button>
   </div>
  </div>
  {mode&&<div className="sim-pull-note">{hint}</div>}
 </div>
}
