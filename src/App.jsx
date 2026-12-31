import React,{useState,useEffect,useRef} from 'react'
import {IconSparkles,IconWorld,IconChevronDown,IconArrowRight,IconArrowLeft,IconCheck,IconDeviceFloppy,IconBook2,IconPlus,IconDownload,IconFolder,IconChevronLeft,IconEdit,IconPhoto,IconScissors,IconShirt,IconCamera,IconFileText,IconStack2} from '@tabler/icons-react'
import {Brand,Modal,IB} from './kit'
import {Home,Library,Plans,Materials} from './Collection'
import {deferred} from './Deferred'
import {beginDesign} from './design/choices.js'
import {tryOn,publicPage,publicPath} from './routes.js'
import {storeKey,storedProjects,mergedProjects} from './projectStore.js'
import {projectFile,readProject} from './projectFile.js'
import {CloudButton,CloudDialog} from './CloudUI.jsx'
import {createCloudEngine,cloudDefaults,channel,readLibrary} from './cloudEngine.js'
import {sameProject} from './cloudMerge.js'
import {saveFile} from './media.js'
import {create,sample,localizedBrief,localizedProject,forSize,formMeasurements,allSizes,stylesFor} from './model'
import {t,lang,unit,setLanguage,setUnit} from './i18n'
const canSync=location.origin==='https://jyang1219.github.io'
const Assistant=deferred(()=>import('./assistant/Assistant.jsx'),'Assistant')
const Editor=deferred(()=>import('./Editor.jsx'),'Editor')
const Lookbook=deferred(()=>import('./Lookbook.jsx'),'Lookbook')
const Fitting=deferred(()=>import('./Look.jsx'),'Fitting')
const Photo=deferred(()=>import('./Look.jsx'),'Photo')
const Production=deferred(()=>import('./Production.jsx'),'Production')
const ExportDialog=deferred(()=>import('./Production.jsx'),'ExportDialog')
const stagesZh=['设计方案','纸样制版','面料','试穿','摄影棚','生产资料']
const guidesZh=['根据描述生成多款平铺图，选择面料和颜色，再预览所选设计的 3D 上身效果。','点选纸样并调整成衣尺寸，查看版片和缝份。','选面料、克重与成衣颜色，查看用量估算。','拖动任一侧的衣片或控制点，2D 与 3D 同步更新，实时显示收放的厘米数。','挑选模特角度或单品图，确定交付画幅。','核对工艺单与成本，导出工厂打样资料包。']
const nextZh=['编辑纸样','选择面料','模拟试穿','进入摄影棚','生成生产资料','导出资料包']
const guideIcons=[IconPhoto,IconScissors,IconStack2,IconShirt,IconCamera,IconFileText]
const panels=[Plans,Editor,Materials,Fitting,Photo,Production]
function records(){
 try{return storedProjects(localStorage.getItem(storeKey))}catch{return []}
}
const parse=()=>location.hash.slice(1).split('/')
const step=(raw,p)=>/^[1-6]$/.test(raw)?Number(raw):p.stage
export function App(){
 const [,refresh]=useState(0)
 const stages=t(['Design','Pattern','Fabric','Fitting','Studio','Production'],stagesZh)
 const next=t(['Edit pattern','Choose fabric','Check fit','Open studio','Tech pack','Export pack'],nextZh)
 const guides=t(['Generate flat designs from your brief, choose fabric and color, then try on your favorite in 3D.','Select a pattern piece and adjust its measurements for one or all sizes.','Choose a fabric, weight and color. Check material usage.','Drag the garment or a point in either view. Both views update together and show the change in cm.','Choose a product or model view and set the aspect ratio.','Review the tech pack and costs, then export your sample files.'],guidesZh)
 const askOnOpen=new URLSearchParams(location.search).get('assistant')==='1'
 const [assistantOpen,showAssistant]=useState(askOnOpen),[assistantLoaded,loadAssistant]=useState(askOnOpen)
 const toggleAssistant=()=>{loadAssistant(true);showAssistant(v=>!v)}
 useEffect(()=>{
  function shortcut(e){
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){
    e.preventDefault();toggleAssistant()
   }
  }
  window.addEventListener('keydown',shortcut)
  return ()=>window.removeEventListener('keydown',shortcut)
 },[])
 const [saved,setSaved]=useState(records)
 const [d,set]=useState(()=>saved.find(x=>x.id===parse()[0])||tryOn(location.hash))
 const [page,view]=useState(()=>d?step(parse()[1],d):publicPage(location.hash))
 const [preview,showPreview]=useState(()=>parse()[1]==='1'&&parse()[2]==='3d')
 const flat=page===1&&!preview
 function planMode(live){
  if(preview===live)return
  showPreview(live)
  try{history.pushState(null,'','#'+d.id+'/1'+(live?'/3d':''))}catch{}
 }
 const [modal,pop]=useState(''),[msg,say]=useState(''),[title,rename]=useState(''),[ok,flag]=useState(true)
 const [chosenSize,chooseSize]=useState(null)
 const [draft,type]=useState(sample),[ref,attach]=useState(''),[gen,bump]=useState(0)
 const timer=useRef()
 const toast=t=>{say(t);clearTimeout(timer.current);timer.current=setTimeout(()=>say(''),2700)}
 const pending=useRef(new Map()),flushTimer=useRef(null)
 const syncRef=useRef(null),applied=useRef(null),current=useRef({})
 current.current={page,d}
 const [cloudState,status]=useState(cloudDefaults)
 const cloud=canSync?{...cloudState,
  start:()=>syncRef.current.start(),join:code=>syncRef.current.join(code),
  retry:()=>syncRef.current.retry(),disconnect:()=>syncRef.current.disconnect(),revoke:()=>syncRef.current.revoke()
 }:null
 const openCloud=()=>pop('cloud')
 function accept(list){
  setSaved(list)
  const {d:active,page:stage}=current.current
  if(!active||pending.current.has(active.id))return
  const next=list.find(p=>p.id===active.id)
  if(!next){
   set(null)
   if(stage>0){
    pop('');view(-1)
    try{history.replaceState(null,'','#projects')}catch{}
    toast(t('This project was removed on another device.','这个项目已在其他设备移除。'))
   }
  }else if(!sameProject(next,active)){
   applied.current={...next,stage:active.stage}
   set(applied.current)
   if(stage>0)toast(t('Updated from another device or tab.','已同步其他设备或标签页的修改。'))
  }
 }
 function persist(){
  clearTimeout(flushTimer.current)
  if(!pending.current.size)return
  try{
   const list=mergedProjects(storedProjects(localStorage.getItem(storeKey)),pending.current)
   localStorage.setItem(storeKey,JSON.stringify(list))
   pending.current.clear()
   flag(true)
   syncRef.current?.changed()
  }catch{flag(false)}
 }
 function store(list,id,change){
  setSaved(list)
  pending.current.set(id,change)
  clearTimeout(flushTimer.current)
  flushTimer.current=setTimeout(persist,180)
 }
 useEffect(()=>{
  let engine
  function wake(){if(!document.hidden)engine?.wake()}
  if(canSync){
   engine=createCloudEngine({
    read:()=>{
     persist()
     if(pending.current.size)throw Error('storage')
     return readLibrary(localStorage)
    },
    apply:list=>{
     localStorage.setItem(storeKey,JSON.stringify(list))
     accept(list)
    },
    announce:()=>{try{localStorage.setItem(channel,String(Date.now()))}catch{}},
    publish:status,available:()=>!document.hidden,online:()=>navigator.onLine!==false
   })
   syncRef.current=engine
   engine.load()
   window.addEventListener('online',wake)
   window.addEventListener('focus',wake)
   document.addEventListener('visibilitychange',wake)
  }
  function sync(e){
   if(e.key===channel||e.key===null)engine?.load()
   if(e.key===storeKey){
    try{accept(mergedProjects(storedProjects(e.newValue),pending.current))}catch{/* Retain open designs */}
   }
  }
  window.addEventListener('storage',sync)
  window.addEventListener('pagehide',persist)
  document.addEventListener('visibilitychange',persist)
  return ()=>{
   engine?.stop()
   syncRef.current=null
   window.removeEventListener('online',wake)
   window.removeEventListener('focus',wake)
   document.removeEventListener('visibilitychange',wake)
   window.removeEventListener('storage',sync);window.removeEventListener('pagehide',persist);document.removeEventListener('visibilitychange',persist);persist()}
 },[])
 useEffect(()=>{
  if(!d||d===applied.current)return
  if(['try','studio','design'].includes(parse()[0])){
   try{history.replaceState(null,'','#'+d.id+'/'+d.stage)}catch{/* Private file viewer */}
  }
  store([d,...saved.filter(a=>a.id!==d.id)],d.id,d)
 },[d])
 useEffect(()=>{const back=()=>{const [id,part]=parse(), p=saved.find(x=>x.id===id)||tryOn(location.hash)
  pop('');showPreview(part==='1'&&parse()[2]==='3d');if(p){set({...p,stage:step(part,p)});view(step(part,p))}
  else view(publicPage(location.hash))
 };window.addEventListener('popstate',back);return()=>window.removeEventListener('popstate',back)},[saved])
 useEffect(()=>{document.title=page>0?stages[page-1]+' · '+d.name+' — Formline':page===-3?t('Oversized Hoodie · FT–400 — Formline','宽松落肩连帽卫衣 · FT–400 — Formline'):t('Formline · From idea to garment','Formline · 从灵感到成衣');window.scrollTo(0,0)},[page,d?.name,lang()])
 function go(n,project=d){
  pop('')
  if(n>0&&!project)return
  const live=n===1&&page===1&&preview&&project.id===d.id&&project!==d
  showPreview(live)
  const hash=n>0?project.id+'/'+n+(live?'/3d':''):publicPath(n)
  if(location.hash!=='#'+hash){
   try{history.pushState(null,'','#'+hash)}catch{ /* file viewer with restricted history */ }
  }
  if(n>0)set({...project,stage:n,updated:Date.now()})
  view(n);say('')
 }
 const update=patch=>set(prev=>{
   const next={...prev,...patch,updated:Date.now()}
   const editForm=patch.body!==undefined||patch.bodyWaist!==undefined||patch.bodyHip!==undefined
   if(editForm&&patch.bodyCustom===undefined&&patch.size===undefined)next.bodyCustom=true
   if(patch.bodyCustom===false||patch.size!==undefined)Object.assign(next,formMeasurements(next))
   return next
 })
 function switchKind(kind){
  if(kind===d.kind)return
  const family=d.family||d.id
  const existing=saved.find(p=>p.kind===kind&&(p.family||p.id)===family)
  if(existing){go(page,existing);return}
  const p=create(stylesFor(kind)[0].text,'',d.size)
  go(page,{...beginDesign(p),family,...formMeasurements(d),bodyCustom:d.bodyCustom})
 }
 const setSize=(size,body)=>{
  const values=Number.isFinite(body)?{[d.kind==='pants'?'bodyWaist':'body']:body}:body
  if(size===d.size&&!values)return
  const next=forSize(values?{...d,...values,bodyCustom:true}:d,size)
  if(d.sizes.length===1)next.sizes=[size]
  update(next)
 }
 function toggleLanguage(){
   setLanguage(t('zh','en'))
   type(localizedBrief)
   setSaved(list=>list.map(localizedProject))
   set(prev=>prev?localizedProject(prev):null)
   say('')
   refresh(x=>x+1)
 }
 const start=(text,img='',mat=null,size,stage=1)=>{
  const p={...create(text.trim()||sample,img,size),...mat}
  go(stage,beginDesign(p))
 }
 function fresh(){chooseSize(null);type('');attach('');bump(a=>a+1);go(0);requestAnimationFrame(()=>document.querySelector('.compose textarea')?.focus())}
 function backup(item){
  try{
   saveFile(projectFile(item),item.code+'-'+item.size+'.formline')
   pop('');toast(t('Project file prepared. Open it from Projects on another device.','项目文件已生成，可在另一台设备的「我的项目」中导入。'))
  }catch(error){pop('');toast(error.message)}
 }
 async function importFile(file,copy=false){
  if(!file)return
  try{
   const p=await readProject(copy?projectFile(file):file,saved)
   if(copy){
    p.name=p.name.slice(0,54)+t(' (copy)','（副本）')
    p.code='FL-'+p.id.slice(-8,-3)
   }
   go(p.stage,p)
   toast(copy?t('Copy opened. The original is unchanged.','已打开副本，原项目已保留。'):t('Project imported as a new copy.','已导入为独立项目。'))
  }catch(error){toast(error.message)}
 }
 const shared={d,preview,planMode,openLookbook:()=>pop('lookbook'),cloud,openCloud,backup,importFile,switchKind,setSize,update,toast,go,pop,saved,stages,start,open:(item)=>go(item.stage,item),fresh}
 const close=()=>pop('')
 const inApp=page>0,Screen=panels[page-1]
 const assistantLabel=t('Ask Formline','问问 Formline')
 const launcher=<button type="button" className={'agent-launch'+(inApp||page===-3?' in-panel':' floating')} title={assistantLabel+' · ⌘ / Ctrl K'} aria-label={assistantLabel} aria-haspopup="dialog" aria-expanded={assistantOpen} onClick={toggleAssistant}><IconSparkles size={19}/><span>{assistantLabel}</span></button>
 return <>
 <header className={inApp?'head in':'head homehead'}>
  <div className="headstart"><Brand home={()=>go(0)} compact={inApp}/>
   {inApp&&<><span className="vline"/><button className="projname" onClick={()=>{rename(d.name);pop('rename')}}><span>{d.name}</span><IconChevronDown size={15}/></button>{launcher}</>}
  </div>
  {inApp?<nav className="steps">{stages.map((k,i)=><button key={i} className={page===i+1?'active':''} onClick={()=>go(i+1)}>{k}</button>)}</nav>:
    <nav className="hnav"><button className={!page?'active':''} onClick={()=>go(0)}>{t("Design","设计首页")}</button><button className={page===-1?'active':''} onClick={()=>go(-1)}>{t("Projects","我的项目")}</button><button className={page===-2?'active':''} onClick={()=>go(-2)}>{t("Fabric library","面料库")}</button></nav>}
  <div className="headend">
   {page===3&&<select aria-label={t('Sample size','样衣尺码')} className="headsize" value={d.size} onChange={e=>setSize(e.target.value)}>{allSizes.map(s=><option value={s} key={s}>US {s}</option>)}</select>}
   <div className="prefs">
    <button className="unitbtn" aria-label={unit()==='in'?t('Switch to centimeters','切换为厘米'):t('Switch to inches','切换为英寸')} title={t('Switch units','切换单位')} onClick={()=>{setUnit(unit()==='in'?'cm':'in');refresh(x=>x+1)}}><span className={unit()==='in'?'on':''}>in</span><small>/</small><span className={unit()==='cm'?'on':''}>cm</span></button>
    <button className="langbtn" aria-label={t('Switch to Chinese','切换为英文')} title={t('Switch to Chinese','切换为英文')} onClick={toggleLanguage}><IconWorld size={17}/>{t('中文','EN')}</button>
   </div>
   {inApp?<><IB className="back" label={flat?t('Back to home','返回首页'):t('Previous step','上一步')} icon={IconChevronLeft} onClick={()=>page===1&&preview?planMode(false):go(page-1)}/><button className="btn primary next" onClick={()=>flat?planMode(true):page===6?pop('export'):go(page+1)}>{page===6&&<IconDownload size={17}/>}{flat?t('Try selected in 3D','试穿所选款'):next[page-1]}{page!==6&&<IconArrowRight size={17}/>}</button></>:
    <>{cloud&&<CloudButton cloud={cloud} open={openCloud}/>}<button className="guide" onClick={()=>pop('guide')} title={t('Workflow guide','流程指南')}><IconBook2 size={19}/><span>{t('Guide','流程指南')}</span></button><button className="btn dark new" aria-label={t("New project","新建项目")} onClick={fresh}><IconPlus size={17}/><span>{t('New project','新建项目')}</span></button></>}
  </div>
 </header>
 {inApp?<main className={'workspace stage'+page} key={d.id+'-'+d.kind+'-'+page}><Screen {...shared}/></main>:page===-3?<Lookbook go={go} launcher={launcher}/>:page===0?<Home chosenSize={chosenSize} chooseSize={chooseSize} key={gen} {...shared} text={draft} type={type} reference={ref} attach={attach}/>:<Library {...shared} materials={page===-2} remove={item=>{store(saved.filter(x=>x.id!==item.id),item.id,null);if(item.id===d?.id)set(null);toast(t('Project removed','已移除项目'))}}/>}
 {inApp&&<div className="footer"><button onClick={()=>go(-1)}><IconFolder size={15}/>{d.code}</button><span>{page} / 6　{stages[page-1]}</span><div/>{cloud?.active&&ok?<button className="footer-cloud" onClick={openCloud}>{cloud.error?t('Cloud sync needs attention','云同步需要处理'):cloud.state==='synced'?t('Synced to cloud','已同步到云端'):t('Cloud sync pending','等待同步')}</button>:<span className={!ok?'issue':''}>{ok?<IconCheck size={14}/>:null}{ok?t('Saved in this browser','已保存在此浏览器'):t('Storage full. Session only.','存储空间不足，仅本次有效')}</span>}<button onClick={()=>pop('guide')}><IconBook2 size={14}/> {t("Guide","流程指南")}</button></div>}
 {!inApp&&page!==-3&&!assistantOpen&&!modal&&launcher}
 {assistantLoaded&&<Assistant active={assistantOpen&&!modal} close={()=>showAssistant(false)} d={inApp?d:null} page={page} stages={stages} go={go} home={{size:chosenSize,reference:page===0?ref:''}} exportPack={()=>{if(page!==6)go(6,d);pop('export')}}/>}
 {modal==='lookbook'&&inApp&&d.kind==='hoodie'&&<Lookbook project={d} close={close} go={go}/>}
 {modal==='cloud'&&cloud&&<CloudDialog cloud={cloud} close={()=>{syncRef.current?.clearConflicts();close()}}/>}
 {modal==='guide'&&<Modal title={t('From idea to sample','从灵感到打样')} close={close} cls="guidebox"><p className="muted">{t('Develop a garment in six steps.','从款式设计到打样交付。')}</p><div>{stages.map((k,i)=>{const Icon=guideIcons[i];return <button key={k} onClick={()=>go(i+1,inApp?d:beginDesign(create(draft.trim()||sample,ref,chosenSize)))}><Icon size={22}/><div><b>0{i+1}　{k}</b><p>{guides[i]}</p></div><IconArrowRight size={16}/></button>})}</div><p className="guidefoot">{t('Studio renders your 3D design. See the lookbook for original hoodie references. Check a physical sample before production. Projects save locally. Open Projects on the public site to enable automatic cloud sync or download an editable copy.','摄影棚根据当前 3D 款式出图，可在画册查看卫衣原款参考图。投产前请先打样核对。项目默认保存在当前浏览器。可在公开网站的「我的项目」开启自动云同步或下载可编辑的副本。')}</p></Modal>}
 {modal==='rename'&&<Modal close={close} title={t('Project settings','项目设置')}><form onSubmit={e=>{e.preventDefault();if(!title.trim())return;update({name:title.trim()});close()}}>
 <div className="formfield"><label>{t('Style name','款式名称')}</label><input className="field" autoFocus maxLength={64} value={title} onChange={e=>rename(e.target.value)}/></div>
 <button type="button" className="project-backup" onClick={()=>backup({...d,name:title.trim()||d.name})}>
 <IconDownload size={18}/><span>{t('Download editable project','下载可编辑项目')}<small>{t('Includes measurements, reference image and notes','保留尺码、参考图和备注')}</small></span><b>.formline</b>
 </button>
 <div className="dialogbtn"><button type="button" className="btn" onClick={()=>go(-1)}><IconFolder size={17}/>{t('Projects','我的项目')}</button><button disabled={!title.trim()} className="btn primary"><IconDeviceFloppy size={17}/>{t('Save','保存')}</button></div></form></Modal>}
 {modal==='export'&&<ExportDialog {...shared} close={close}/>}
 {!ok&&d&&<button className="backup-warning" onClick={()=>backup(d)}>{t('Browser storage unavailable. Download a copy','浏览器无法保存，点此下载项目副本')} <IconDownload size={16}/></button>}
 {msg&&<div role="status" className="toast">{msg}</div>}
 </>
}
