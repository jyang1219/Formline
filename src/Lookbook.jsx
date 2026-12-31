import React,{useLayoutEffect,useState,useMemo,useRef,useSyncExternalStore} from 'react'
import {IconArrowRight,IconArrowsMaximize,IconChevronLeft,IconChevronRight,IconCube,IconDownload,IconX,IconSwitchHorizontal} from '@tabler/icons-react'
import {t,fmt,unit} from './i18n.js'
import {allSizes,forSize} from './model.js'
import {tryOn} from './routes.js'
import {deferred} from './Deferred.jsx'
import front from './art/ft400/flat-front.webp'
import side from './art/ft400/flat-side.webp'
import back from './art/ft400/flat-back.webp'
import wornFront from './art/ft400/worn-front.webp'
import wornSide from './art/ft400/worn-side.webp'
import wornBack from './art/ft400/worn-back.webp'
import './lookbook.css'

// Keep the cloth engine out of the gallery until the first live comparison.
const LiveFit=deferred(()=>import('./fit3d/LiveFit.jsx'),'LiveFit')
const art={flat:{front,side,back},worn:{front:wornFront,side:wornSide,back:wornBack}}
const angles=['front','side','back']
const angleTitle=k=>({front:t('Front','正面'),side:t('Side','侧面'),back:t('Back','背面')})[k]
const subject=k=>k==='flat'?t('Flat lay','平铺图'):t('On model','模特上身')
const caption=(k,angle)=>[subject(k),angleTitle(angle),'US M',t('AI concept','AI 效果图')].join(' · ')
const smallScreen=window.matchMedia('(max-width:560px)')
function watchScreen(next){
 smallScreen.addEventListener('change',next)
 return ()=>smallScreen.removeEventListener('change',next)
}
const title=()=>t('Oversized Hoodie','宽松落肩连帽卫衣')

function Overlay({name,className,close,children}){
 const ref=useRef(null)
 useLayoutEffect(()=>{
  const node=ref.current
  node.showModal()
  return ()=>node.close()
 },[])
 return <dialog ref={ref} className={'ft-overlay '+className} aria-label={name}
  onCancel={e=>{e.preventDefault();e.stopPropagation();close()}}
  onClick={e=>{if(e.target===e.currentTarget){e.stopPropagation();close()}}}>
  {children}
 </dialog>
}

function Detail({kind,angle,change,close}){
 const paper=useRef(),[full,zoom]=useState(false)
 const move=step=>{zoom(false);change(angles[(angles.indexOf(angle)+step+3)%3])}
 function toggle(e){
  const el=paper.current,box=el.querySelector('img').getBoundingClientRect()
  const x=e?(e.clientX-box.left)/box.width:.5
  const y=e?(e.clientY-box.top)/box.height:.5
  zoom(!full)
  if(!full)requestAnimationFrame(()=>{
   if(!el.isConnected)return
   el.scrollLeft=x*el.scrollWidth-el.clientWidth/2
   el.scrollTop=y*el.scrollHeight-el.clientHeight/2
  })
 }
 return <Overlay className="ft-detail" name={caption(kind,angle)} close={close}>
  <div className="ft-lightbox" onKeyDown={e=>{
    if(!full&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
  }}>
   <div className="ft-lightbar">
    <span>{caption(kind,angle)}</span>
    <button onClick={()=>toggle()}>{full?t('Fit to screen','适应屏幕'):t('Actual size','原始尺寸')}</button>
    <a href={art[kind][angle]} download={'Formline-FT400-US-M-'+kind+'-'+angle+'.webp'} aria-label={t('Download image','下载图片')}><IconDownload size={19}/></a>
    <button aria-label={t('Close image','关闭图片')} onClick={close}><IconX size={21}/></button>
   </div>
   <div ref={paper} className={'ft-paper'+(full?' expanded':'')}>
    <img key={angle} src={art[kind][angle]} alt={caption(kind,angle)} onClick={toggle}/>
   </div>
   <div className="ft-pager">
    <button aria-label={t('Previous view','上个视角')} onClick={()=>move(-1)}><IconChevronLeft/></button>
    <span>{angleTitle(angle)}</span>
    <button aria-label={t('Next view','下个视角')} onClick={()=>move(1)}><IconChevronRight/></button>
   </div>
  </div>
 </Overlay>
}

function PhotoTile({kind,angle,expand,swap}){
 const [failed,error]=useState(false)
 return <figure>
  <div className="ft-frame">
   {failed?<button className="ft-retry" onClick={()=>error(false)}>{t('Retry image','重新加载图片')}</button>:
   <button className="ft-image" aria-label={t('Expand image · ','查看大图 · ')+caption(kind,angle)} onClick={()=>expand(kind)}>
    <img draggable={false} src={art[kind][angle]} width="1122" height="1402" alt={caption(kind,angle)} onError={()=>error(true)}/>
    <IconArrowsMaximize size={18}/>
   </button>}
  </div>
  <figcaption><strong>{subject(kind)} · US M</strong>
   {swap?<button onClick={swap} aria-label={kind==='worn'?t('Compare with flat lay','与平铺图对照'):t('Compare with model','与模特图对照')}><IconSwitchHorizontal size={15}/>{subject(kind==='worn'?'flat':'worn')}</button>:<span>{t('AI concept','AI 效果图')}</span>}
  </figcaption>
 </figure>
}

export function Lookbook({go,project,close,launcher}){
 const narrow=useSyncExternalStore(watchScreen,()=>smallScreen.matches)
 const [flatOnly,pickFlat]=useState(true)
 const [angle,change]=useState('front'),[live,showLive]=useState(false),[detail,expand]=useState(null)
 const [size,select]=useState('M'),[compareWorn,flip]=useState(false)
 const sample=useMemo(()=>tryOn('#try/hoodie/M'),[])
 const current=useMemo(()=>project||forSize(sample,size),[sample,project,size])
 const left=live&&compareWorn?'worn':'flat'
 const showFlat=narrow&&flatOnly&&!live
 const editing=project?.stage===4
 function edit(){
  if(editing){close();return}
  // A fresh id is assigned only on entering the workspace. The visual
  // references are never attached to the pattern, project or factory pack.
  go(4,project||forSize(tryOn('#try/hoodie/M'),current.size))
 }
 const page=<div className={'ft-book'+(live?' is-live':'')}>
  <div className="ft-intro">
   <div className="ft-kicker">FT–400　/　{t('US M sample','美码 M 样衣')}{launcher}</div>
   <h1>{title()}</h1>
   <p className="ft-fabric"><i/>{t('Black · 400 GSM cotton French terry','黑色 · 400 克/平方米纯棉毛圈布')}</p>
  </div>
  <div className="ft-options">
   <div className="ft-angles" role="group" aria-label={t('View angle','视角')}>
    {angles.map(a=><button key={a} aria-pressed={angle===a} onClick={()=>change(a)}>{angleTitle(a)}</button>)}
   </div>
   <div className="ft-modes" role="group" aria-label={t('Fit preview','试穿方式')}>
    {narrow&&<button aria-pressed={showFlat} onClick={()=>{pickFlat(true);showLive(false)}}>{subject('flat')}</button>}
    <button aria-pressed={!live&&!showFlat} onClick={()=>{pickFlat(false);showLive(false)}}>{subject('worn')}</button>
    <button aria-pressed={live} onClick={()=>showLive(true)}><IconCube size={16}/>{t('Live 3D','实时 3D')}</button>
   </div>
  </div>
  <div className="ft-pair">
   {(!narrow||showFlat)&&<PhotoTile key={left+angle} kind={left} angle={angle} expand={expand} swap={live?()=>flip(x=>!x):null}/>}
   {live?<figure className="ft-live">
    <div className="ft-frame"><LiveFit d={current} field="chest" previewAngle={angle}/></div>
    <figcaption><strong>{project?t('Your fit','当前版型'):t('Live fit','实时试穿')} · US {current.size}</strong><span>{t('Drag to rotate','拖动旋转')}</span></figcaption>
   </figure>:!showFlat&&<PhotoTile key={'right'+angle} kind="worn" angle={angle} expand={expand}/>}
  </div>
  <div className="ft-spec">
   <b>{live?(project?t('Current project','当前项目'):t('Live garment','仿真成衣'))+' · US '+current.size:t('US M pattern','美码 M 纸样')}</b>
   <dl>{Object.entries({chest:t('Chest','胸围'),length:t('Length','衣长'),shoulder:t('Shoulders','肩宽'),sleeve:t('Sleeve','袖长')}).map(([k,label])=>
    <div key={k}><dt>{label}</dt><dd>{fmt((live?current:sample).dims[k])} {unit()}</dd></div>)}</dl>
   <p>{live?t('AI images show the US M sample. Edits appear in 3D.','AI 图固定展示美码 M 样衣，修改效果请看 3D。'):t('AI images of the original US M sample.','AI 图展示原始美码 M 样衣。')}</p>
  </div>
  <div className="ft-edit">
   {live&&!project&&<select aria-label={t('Live garment size','仿真成衣尺码')} value={size} onChange={e=>select(e.target.value)}>
    {allSizes.map(s=><option key={s} value={s}>US {s}</option>)}
   </select>}
   <button className="btn primary" onClick={edit}>{editing?t('Back to fitting','返回试穿'):project?t('Edit current fit','调整当前版型'):t('Edit fit','调整版型')+' · US '+current.size}<IconArrowRight size={16}/></button>
  </div>
  {detail&&<Detail kind={detail} angle={angle} change={change} close={()=>expand(null)}/>}
 </div>
 if(!project)return <main className="ft-public">{page}</main>
 return <Overlay name={title()} className="ft-compare" close={close}>
  <section>
   <div className="ft-close"><span>{t('Hoodie comparison','卫衣效果对照')}</span><button className="ib" aria-label={t('Close comparison','关闭对照')} onClick={close}><IconX size={20}/></button></div>
   {page}
  </section>
 </Overlay>
}
