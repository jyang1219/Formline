import {garmentHex} from './dye.js'
import {designArtwork} from '../design/motifs.js'
import React,{useLayoutEffect,useRef,useState} from 'react'
import {IconMinus,IconPlus,IconFocus,IconHandGrab,IconArrowsMove,IconRotate360,IconChevronDown,IconAdjustmentsHorizontal,IconArrowsMaximize,IconArrowsMinimize,IconUserScan,IconShirt,IconRipple,IconCube} from '@tabler/icons-react'
import {MIN_ZOOM,MAX_ZOOM,viewAngles} from './navigation.js'
import {swatch} from './calibration.js'
import {mountStage} from './stage.js'
import {blackTerry,isFT400,compareTerry,cooperTerry,centralTerry} from './terry.js'
import {t,fmt,unit,signed} from '../i18n.js'
import {FlatEditor,MeshControls,useGarmentResize,MeasurementBar} from './GarmentControls.jsx'
import {measuresFor} from '../model.js'
import {IB,Tabs} from '../kit.jsx'
import './live.css'

function TerryReference({d}){
 const rows=compareTerry(d),labels=measuresFor(d)
 const worn=centralTerry.wearer
 return <section className="fit-reference">
  <strong>{t('Cotton French terry','纯棉毛圈布')} · 400 GSM</strong>
  <div>{t('Widthwise stretch','横向伸长')}<b>≈ {blackTerry.widthStretch}%</b></div>
  <div>{t('Lengthwise stretch','纵向伸长')}<b>≈ {blackTerry.lengthStretch}%</b></div>
  <small><a href={blackTerry.source} target="_blank" rel="noopener noreferrer">Nature’s Fabrics ↗</a>
   {' '}{t('Supplier estimates inform stretch direction.','供应商参考值，用于估算伸长方向差异。')}</small>
  {rows&&<details className="fit-compare">
   <summary>{t('Compare flat measurements','成衣平量对比')} · {d.size}</summary>
   <table>
    <thead><tr><th>{unit()}</th><th>Cooper</th><th>{t('Change','差值')}</th></tr></thead>
    <tbody>{rows.map(({field,reference,delta})=><tr key={field}>
     <th>{labels[field][0]}</th><td>{fmt(reference)}</td><td>{signed(delta)}</td>
    </tr>)}</tbody>
   </table>
   <small>{t('Your cut minus the same label size of the ','当前版型减去同标签码的 ')}
    <a href={cooperTerry.source} target="_blank" rel="noopener noreferrer">Stanley/Stella Cooper Dry ↗</a>
    {t('. Brand grading and chest measurement points differ.','。品牌放码与胸围测量位置有差别。')}</small>
  </details>}
  <details className="fit-compare">
   <summary>{t('Published fit example','实穿参考')}</summary>
   <small><a href={centralTerry.source} target="_blank" rel="noopener noreferrer">UNIT Central ↗</a>
    {t(' · 400 GSM, size ',' · 400 克，尺码 ')}{worn.size}</small>
   <div>{t('Height','身高')}<b>{fmt(worn.height)} {unit()}</b></div>
   <div>{t('Body chest','人体胸围')}<b>{fmt(worn.chest)} {unit()}</b></div>
   <div>{t('Ease on that chest','按该胸围的松量')}<b>{signed(d.dims.chest-worn.chest)} {unit()}</b></div>
   <small>{t('Uses your garment chest. The dress form stays unchanged.','以当前成衣胸围计算，不改变人台。')}</small>
  </details>
 </section>
}

function FabricReference({d}){
 const s=swatch(d.mat,d.weight)
 return <section className="fit-reference">
  <strong>{t('Drape reference','垂坠参考')}</strong>
  <div>{t('Sample','样布编号')}<b>{s.ids.join(' / ')}</b></div>
  <div>{t('Reference weight','参考克重')}<b>{Math.round(s.gsm)} g/m²</b></div>
  <div>{t('Thickness','参考厚度')}<b>{s.mm.toFixed(2)} mm</b></div>
  <div>{t('Drape coefficient','垂坠系数')}<b>{s.dc.toFixed(1)}%</b></div>
  <small>{s.proxy?t('Approximation from a related fabric family.','根据相近面料估算。'):s.ids.length>1?t('Interpolated between two tested swatches.','按两块实测样布插值。'):t('Based on a similar tested swatch.','参考相近样布的测试数据。')}
   {' '}{t('Check fit with a sewn sample.','合体度需实物打样确认。')}
   {' '}<a href="https://github.com/jyang1219/Formline/blob/main/docs/calibration.md" target="_blank" rel="noopener noreferrer">{t('Sources','数据来源')} ↗</a>
  </small>
 </section>
}

export function LiveFit({d:input,field,selectField,layout,changeLayout,compare=false,previewAngle,edit,all=false,toast}){
 // Keep the derived pixels outside the project and out of animation frames.
 const d=React.useMemo(()=>input.artwork===undefined?{...input,artwork:designArtwork(input)}:input,[input])
 const measures=measuresFor(d)
 if(!measures[field])field=d.kind==='pants'?'hip':'chest'
 const marker=useRef(null),last=useRef(null)
 const root=useRef(null),app=useRef(null),latest=useRef(selectField)
 const resize=useGarmentResize({d:input,field,selectField,edit,compare,all,toast})
 const handler=useRef(null)
 handler.current=resize.stage
 const [stage,bind]=useState(null),[expanded,expand]=useState(null)
 const defaultMode=edit?'adjust':'rotate'
 const initialFrame=d.kind==='pants'?'body':'garment'
 const [frame,setFrame]=useState(initialFrame)
 const [back,setBack]=useState(false)
 const [mode,setMode]=useState(defaultMode),[zoom,magnify]=useState(1),[angle,turn]=useState('front'),[gpu,backend]=useState(true)
 const [stats,showStats]=useState(null),[drape,setDrape]=useState(false)
 latest.current=selectField
 useLayoutEffect(()=>{
  const a=mountStage(root.current,d,(type,data)=>{
   if(type==='adjust')handler.current(data)
   if(type==='drape')setDrape(data)
   if(type==='stats')showStats(data)
   if(type==='select')latest.current?.(data)
   if(type==='zoom')magnify(data)
   if(type==='angle')turn(data)
   if(type==='back')setBack(data)
  })
  app.current=a;bind(a)
  backend(a.gpu);expand(null);setBack(false)
  a.control('framing',initialFrame);setFrame(initialFrame)
  a.control('tool',defaultMode);setMode(defaultMode);turn('front');magnify(1);showStats(null);setDrape(false)
  return ()=>{app.current=null;a.dispose()}
 },[d.kind])
 useLayoutEffect(()=>{app.current?.refresh(d)},[d])
 const control=(k,n)=>app.current?.control(k,n)
 useLayoutEffect(()=>{
  const key=[field,d.dims[field],d.size,compare].join('/')
  const old=last.current
  last.current=key
  if(frame==='portrait'||mode==='adjust'||old==null||old===key||!marker.current||!app.current)return
  const element=marker.current
  control('marker',{field,element})
  element.classList.add('shown')
  const owner=app.current
  const hide=()=>{
   element.classList.remove('shown')
   if(owner===app.current)owner.control('marker',null)
  }
  const timer=setTimeout(hide,2600)
  return ()=>{clearTimeout(timer);hide()}
 },[field,d.dims[field],d.size,d.kind,compare,mode,frame])
 const changeFrame=value=>{setFrame(value);control('framing',value)}
 const chooseMode=v=>{
  if(frame==='portrait'&&(v==='adjust'||v==='pull'))changeFrame('garment')
  setMode(v);control('tool',v)
 }
 const reframe=value=>{
  if(value==='portrait')chooseMode('rotate')
  else if(frame==='portrait'){setMode(defaultMode);control('tool',defaultMode)}
  changeFrame(value)
 }
 useLayoutEffect(()=>{control('tool',compare?'rotate':mode)},[compare,mode,stage])
 const changeDrape=enabled=>{
  if(!enabled&&mode==='pull')chooseMode('rotate')
  control('drape',enabled)
 }
 const chooseAngle=value=>{turn(value);control('angle',viewAngles[value])}
 const reset=()=>{
  chooseMode(defaultMode);changeFrame(initialFrame);control('reset')
  if(previewAngle)chooseAngle(previewAngle)
 }
 useLayoutEffect(()=>{if(previewAngle)reset()},[previewAngle,d.kind])
 const views={front:t('Front','正面'),angle:t('Angle','斜侧'),side:t('Left side','左侧'),otherSide:t('Right side','右侧'),back:t('Back','背面')}
 const grabLabel=t('Pull fabric','拖拽布料'),turnLabel=t('Rotate form','旋转人台')
 const panLabel=t('Pan view','平移视图')
 const adjustLabel=t('Adjust on garment','直接拖动调尺寸')
 const hint=mode==='adjust'?t('Drag a point or fabric to resize','拖动控制点或衣片调尺寸'):mode==='pull'?t('Drag the fabric and release','拖动布料，松手后自然回落'):mode==='pan'?t('Drag to pan · Pinch to zoom','拖动平移 · 双指捏合缩放'):edit?t('Drag to rotate · Click fabric to select','拖动旋转 · 点击衣服选择部位'):t('Drag to rotate','拖动旋转')
 const [red,green,blue]=garmentHex(d).slice(1).match(/../g).map(v=>parseInt(v,16))
 const light=red*.299+green*.587+blue*.114>175
 const formName=d.bodyCustom?t('Custom form','自定义人台'):t('US '+d.size+' form','美码 '+d.size+' 人台')
 const lower=d.kind==='pants',body=lower?d.bodyHip:d.body
 const formLabel=(lower?t('Body hip','净臀围'):t('Body chest','净胸围'))+' '+fmt(body)+' '+unit()
 const ease=(lower?d.dims.hip:d.dims.chest)-body
 const paired=!!edit&&!changeLayout
 const full=expanded==='3d'
 const toggleView=()=>chooseAngle(back?'front':'back')
 const viewLabel=full?t('Show both views','并排显示'):t('Expand 3D','展开 3D 视图')
 const gestures=hint+' · '+t('Pinch to zoom. Drag with two fingers or Alt and drag to pan. Use Shift and arrow keys to pan or 0 to reset.','双指捏合缩放，双指拖动或按住 Alt 拖动平移。Shift 加方向键平移，按 0 复位。')
 return <div className={'fit-workspace '+(paired?'is-paired':'is-pattern')+(resize.active?' is-resizing':'')} data-expand={expanded}>
  {paired&&<FlatEditor resize={resize} back={back} flip={toggleView} expanded={expanded==='2d'} expand={()=>expand(expanded==='2d'?null:'2d')}/>}
  <div className={'live-fit '+(light?'light-garment ':'')+(changeLayout?'in-pattern':'in-fitting')} data-mode={compare?'rotate':mode}>
  <div ref={root} className="sim-stage" role="application" tabIndex={0} aria-description={gestures} aria-label={(drape?t('3D cloth simulation','实时布料仿真'):t('Smooth fit','平整试穿'))+' · '+formName+' · '+formLabel+' · '+measures[field][0]+' '+fmt(d.dims[field])+' '+unit()}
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
  <MeshControls resize={resize} stage={stage} enabled={mode==='adjust'&&resize.allowed}/>
  {!paired&&resize.active&&<MeasurementBar resize={resize}/>}
  <div className="sim-mark" ref={marker} aria-hidden="true"><i/><b>{measures[field][0]}<em>{fmt(d.dims[field])} {unit()}</em></b></div>
  <div className="sim-header">
   <button className="sim-label" aria-expanded={!!stats} onClick={()=>{control('stats',!stats);if(stats)showStats(null)}} title={gpu?t('Local WebGL rendering','本机 WebGL 渲染'):t('Local CPU rendering','本机 CPU 渲染')}><i/>{paired&&<b className="fit-view-tag">3D</b>}{compare?t('Original','初始版型'):formName} <span className="fit-weight">· {formLabel}</span><IconChevronDown size={12}/></button>
   <div className="fit-motion" role="group" aria-label={t('3D garment view','3D 成衣显示')}>
    <button aria-pressed={!drape} title={t('Smooth fit','平整贴身')} aria-label={t('Smooth fit','平整贴身')} onClick={()=>changeDrape(false)}><IconShirt size={16}/><span>{t('Smooth fit','平整贴身')}</span></button>
    <button aria-pressed={drape} title={t('Drape','自然垂坠')} aria-label={t('Drape','自然垂坠')} onClick={()=>changeDrape(true)}><IconRipple size={16}/><span>{t('Drape','自然垂坠')}</span></button>
   </div>
   <label className="sim-framing" title={t('3D framing','3D 取景')}>
    <IconUserScan size={16}/>
    <select aria-label={t('3D framing','3D 取景')} value={frame} onChange={e=>reframe(e.target.value)}>
     <option value="garment">{t('Garment','成衣')}</option>
     <option value="body">{t('Full body','全身')}</option>
     <option value="portrait">{t('Portrait','人像')}</option>
    </select>
    <IconChevronDown size={13}/>
   </label>
   {stats&&<div className="fit-stats">
    <strong>{formName} · {d.weight} GSM</strong>
    <div>{t('Chest','净胸围')}<b>{fmt(d.body)} {unit()}</b></div>
    <div>{t('Waist','净腰围')}<b>{fmt(d.bodyWaist)} {unit()}</b></div>
    <div>{t('Hip','净臀围')}<b>{fmt(d.bodyHip)} {unit()}</b></div>
    <div>{lower?t('Hip ease','臀围松量'):t('Chest ease','胸围松量')}<b>{signed(ease)} {unit()}</b></div>
    {drape?<>
    <strong>{stats.working?t('Simulating','仿真中'):t('At rest','已静置')}</strong>
    <div>{t('Last motion','最近动态')}<b>{stats.fps??'–'} fps</b></div>
    <div>{t('Physics per step','每步物理计算')}<b>{stats.ms.toFixed(1)} ms</b></div>
    <div>{t('Simulation','仿真计算')}<b>{stats.threaded?t('Background','后台'):t('Main thread','主线程')}</b></div>
    </>:<small>{t('Smooth fit brings the cloth closer to the form. Check the actual pattern ease above or choose Drape to simulate gravity.','平整模式让衣服贴近人台，纸样松量见上方。切换自然垂坠可查看布料受重力影响的效果。')}</small>}
    <div>{t('Renderer','渲染')}<b>{stats.gpu?'WebGL':'CPU'}</b></div>
    {isFT400(d)&&<TerryReference d={d}/>}
    <FabricReference d={d}/>
   </div>}
   <div className="sim-actions">
    <IB icon={IconMinus} size={16} label={t('Zoom out 3D','缩小 3D')} disabled={zoom<=MIN_ZOOM} onClick={()=>control('zoom',-.12)}/>
    <button className="sim-percent" onClick={reset} title={t('Reset 3D view','重置 3D 视图')}>{Math.round(zoom*100)}%</button>
    <IB icon={IconPlus} size={16} label={t('Zoom in 3D','放大 3D')} disabled={zoom>=MAX_ZOOM} onClick={()=>control('zoom',.12)}/>
    <IB icon={IconFocus} size={17} label={t('Reset 3D view','重置 3D 视图')} onClick={reset}/>
    {paired&&<IB icon={full?IconArrowsMinimize:IconArrowsMaximize} size={16} label={viewLabel} onClick={()=>expand(full?null:'3d')}/>}
   </div>
  </div>
  <div className="sim-bottom">
   <label className="sim-angle" title={t('3D angle','3D 角度')}>
   <IconCube className="sim-angle-icon" size={16}/>
   <select aria-label={t('3D angle','3D 角度')} value={angle} onChange={e=>chooseAngle(e.target.value)}>
    {Object.entries(views).map(([k,v])=><option key={k} value={k}>{v}</option>)}
    {angle==='custom'&&<option value="custom" disabled>{t('Free','自由')}</option>}
   </select><IconChevronDown size={14}/></label>
   {changeLayout?<Tabs labels={['2D',t('Split','双视图'),'3D']} value={layout} onSelect={changeLayout}/>:
    full&&mode==='adjust'&&resize.allowed?<MeasurementBar resize={resize}/>:<span className="sim-tip">{hint}</span>}
   <div className="sim-mode">
    {resize.allowed&&<IB active={mode==='adjust'} label={adjustLabel} aria-pressed={mode==='adjust'} icon={IconAdjustmentsHorizontal} onClick={()=>chooseMode('adjust')}/>}
    <IB active={mode==='rotate'||compare} label={turnLabel} aria-pressed={mode==='rotate'||compare} icon={IconRotate360} onClick={()=>chooseMode('rotate')}/>
    <IB active={mode==='pan'} label={panLabel} title={panLabel+' · '+gestures} aria-pressed={mode==='pan'} icon={IconArrowsMove} onClick={()=>chooseMode(mode==='pan'?defaultMode:'pan')}/>
    <button aria-label={grabLabel} title={grabLabel} aria-pressed={mode==='pull'} className={mode==='pull'?'ib on':'ib'} onClick={()=>chooseMode(mode==='pull'?defaultMode:'pull')}><IconHandGrab size={19}/><span>{t('Pull','拉动')}</span></button>
   </div>
  </div>
  {mode!=='rotate'&&mode!=='adjust'&&<div key={mode} className="sim-pull-note">{hint}</div>}
  </div>
 </div>
}
