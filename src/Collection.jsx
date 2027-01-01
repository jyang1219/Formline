import {PhotoFlat,frameFor} from './design/PhotoFlat.jsx'
import {useCloudPhotos,CloudStatus} from './design/CloudPhotos.jsx'
import {revisedDesign,batchSize,choices,selection,newSeed} from './design/choices.js'
import {designTitle} from './design/brief.js'
import {DyePicker,FinishBar,FabricList} from './Finish'
import {garmentHex} from './fit3d/dye.js'
import {colorName,finishPatch} from './colorway.js'
import {GarmentChoice} from './GarmentChoice'
import {CloudLibrary} from './CloudUI.jsx'
import {deferred} from './Deferred'
import React,{useState,useRef} from 'react'
import {IconX,IconCheck,IconChevronLeft,IconChevronRight,IconZoomIn,IconArrowRight,IconArrowUpRight,IconPlus,IconTrash,IconDownload,IconCopy,IconUpload,IconPhotoPlus,IconEdit,IconChevronDown,IconSparkles,IconSearch,IconFolders,IconArrowLeft,IconRuler2} from '@tabler/icons-react'
import {Picture} from './Picture'
import {SizeGuide} from './SizeGuide'
import {Modal,IB,Numeric,Tabs} from './kit'
import {referenceFile,saveFile} from './media'
import {resetSize,adjustSize,measuresFor,measureBounds,fabrics,colors,sample,option,parseBrief,bomRows,allSizes,forSize,styleName,fabricBrief,stylesFor,detectKind,kinds,kindName} from './model'
import {t,lang,unit,fmt,signed,fromDisplay,toDisplay} from './i18n'
import hero from './art/hero.webp'
import hoodieFlat from './art/ft400/flat-front.webp'
import hoodieWorn from './art/ft400/worn-front.webp'
import './collection.css'
import './design/gallery.css'

const LiveFit=deferred(()=>import('./fit3d/LiveFit.jsx'),'LiveFit')
function Thumbnail({d,alt}){
 return <div className="picture flat-thumb"><PhotoFlat d={d} small alt={alt}/></div>
}
const ProductPicture=deferred(()=>import('./ProductPicture.jsx'),'ProductPicture',true)
const sizeLabel=()=>t('US sample size','美版样衣尺码')
// The original fabric library saved only a Chinese sentence, without a template ID.
const oldFabricBriefs=[
 '使用400 克重磅毛圈布制作一件炭黑色宽松连帽卫衣。',
 '使用320 克精梳双面布制作一件米白色宽松连帽卫衣。',
 '使用360 克棉混纺拉绒布制作一件藏蓝色宽松连帽卫衣。',
 '使用380 克混色抓绒布制作一件炭黑色宽松连帽卫衣。'
]
function displayBrief(d){
 const i=d.fabricTemplate??oldFabricBriefs.indexOf(d.brief)
 return i>=0?fabricBrief(i):d.brief
}

export function Home({text,type,reference,attach,start,toast,saved,go,open,stages,chosenSize,chooseSize}){
 const picker=useRef(), [detail,setDetail]=useState(false),[focus,setFocus]=useState(false)
 const {size:briefSize,kind}=parseBrief(text)
 const variations=stylesFor(kind)
 const size=chosenSize??briefSize??'M'
 const upload=reference?t('Replace','替换参考图'):t('Add image','添加参考图')
 function changeText(value){
  if(parseBrief(value).size!==briefSize)chooseSize(null)
  type(value)
 }
 async function choose(file){
  if(!file)return
  try{attach(await referenceFile(file))}catch(error){toast(error.message)}
 }
 const launch=(stage=1)=>{
  if(!text.trim()&&!reference){toast(t('Describe your garment or try a style below.','先写下一个想法，或选择下方的示例'));return}
  start(text,reference,null,size,stage)
 }
 const pick=kind=>{changeText(stylesFor(kind)[0].text);document.querySelector('.compose textarea')?.focus()}
 return <div className="homewrap">
  <section className="hero">
   <img className="heroimage" src={hero} fetchPriority="high" alt={t('Model wearing a charcoal drop-shoulder hoodie','模特穿着炭黑色落肩连帽卫衣')}/>
   <div className="heroInner">
    <h1 className={lang()==='en'?'englishTitle':''}>{t('From idea','从灵感')}<br className="phonebreak"/>{t(' to garment','到成衣')}<span>{t('.','。')}</span></h1>
    <div className="tagline">{t('Describe a garment, generate flat designs, and try your favorite in 3D.','描述想要的衣服，生成多款平铺图，选中喜欢的设计再试穿。')}</div>
    <div className={'compose '+(focus?'focus':'')} onDragOver={e=>{e.preventDefault();setFocus(true)}} onDragLeave={()=>setFocus(false)} onDrop={e=>{e.preventDefault();setFocus(false);choose(e.dataTransfer.files[0])}}>
     {reference&&<div className="attach"><img src={reference} alt={t('Design reference','创作参考')}/><span>{t('Reference image · Saved with project','款式参考 · 随项目保存')}</span><IB label={t('Remove image','移除图片')} size={15} icon={IconX} onClick={()=>attach('')}/></div>}
     <textarea aria-label={t('Design brief','设计想法')} maxLength={260} value={text} onChange={e=>changeText(e.target.value)} placeholder={t('What would you like to make? Describe the fit, fabric, color or measurements…','想做什么样的衣服？写下版型、面料、颜色或尺寸…')} onKeyDown={e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();launch()}}}/>
     <div className="composefloor"><input ref={picker} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={e=>{choose(e.target.files[0]);e.target.value=''}}/>
      <button className="addref" aria-label={upload} onClick={()=>picker.current.click()}><IconPhotoPlus size={18}/><span>{upload}</span></button>
      <label className="homeSize" title={sizeLabel()}>
       <select aria-label={sizeLabel()} value={size} onChange={e=>chooseSize(e.target.value)}>
        {allSizes.map(s=><option key={s} value={s}>US {s}</option>)}
       </select><IconChevronDown size={14}/>
      </label>
      <button className="btn primary launch" onClick={()=>launch()}><IconSparkles size={18}/>{t('Generate designs','生成设计方案')}<IconArrowRight size={17}/></button>
     </div>
     <div className="photo-launch">
      <span>{t('4 cloud images per brief','每次云端生成 4 款平铺图')}</span>
      <small>{t('Only garment settings and lettering are sent for rendering.','仅将款式参数和衣服上的短文字发送至云端出图。')}</small>
     </div>
    </div>
    <div className="prompts">{kinds.map(kind=><button key={kind} aria-pressed={detectKind(text)===kind} className={detectKind(text)===kind?'current':''} onClick={()=>pick(kind)}>{kindName(kind)}</button>)}<button className="direct-fit" onClick={()=>launch(4)}>{t('Try in 3D','3D 试穿')}<IconArrowUpRight size={14}/></button></div>
    <a className="rose-example" href="#collection/rose">{t('Try four AI-generated hoodies','试穿四款 AI 生成的卫衣')} <IconArrowUpRight size={15}/></a>
    <a className="home-lookbook" href="#lookbook/hoodie">
     <span className="home-lookbook-pair">
      <img src={hoodieFlat} alt="" width="48" height="60" decoding="async"/>
      <img src={hoodieWorn} alt="" width="48" height="60" decoding="async"/>
     </span>
     <span>
      <strong>{t('Hoodie lookbook','卫衣图册')}<IconArrowUpRight size={16} aria-hidden="true"/></strong>
      <small><span>400 GSM · </span>{t('Flat lay, on model & live 3D','平铺、模特上身与实时 3D')}</small>
     </span>
    </a>
   </div>
   <div className="heronote">
    <button className="pin" aria-expanded={detail} aria-label={t('View embroidery detail','查看胸前刺绣')} onClick={()=>setDetail(!detail)}>{detail?<IconX/>:<IconPlus/>}</button>
    {detail&&<aside><b>{t('Tonal embroidery','同色刺绣')}</b><p>{t('Left chest · About ','左胸位置 · 约 ')}{fmt(3)} {unit()}</p><button onClick={()=>{changeText(sample);setDetail(false)}}>{t('Use this design','使用这款设计')} <IconArrowRight size={15}/></button></aside>}
   </div>
  </section>
  <div className="lower">
   <div className="sectioncap"><h2>{saved.length?t('Recent projects','最近项目'):t('Start with a sample','从样衣开始')}</h2>
    {saved.length?<button onClick={()=>go(-1)}>{t('All projects','全部项目')} <IconArrowRight size={17}/></button>:<button onClick={()=>go(-2)}>{t('Browse fabrics','浏览面料库')} <IconArrowRight size={17}/></button>}</div>
   {saved.length?<div className="shelf">{saved.slice(0,3).map(x=><ProjectCard key={x.id} item={x} open={open} stages={stages}/>)}</div>:<div className="starter">{variations.map((v,i)=><button key={i} onClick={()=>start(v.text,'',null,size)}>
     {<Thumbnail d={option(v.text,i,size,unit(),kind)} alt={styleName(i,kind)}/>}<div><small>0{i+1}　/　{colors[i]}</small><h3>{styleName(i,kind)}</h3><p>{v.desc}</p></div><IconArrowUpRight size={20}/></button>)}</div>}
   <div className="homebottom"><span>Formline Studio</span><span>{t('Four garments · US XXS–XXXL · Projects saved in this browser','四类服装　·　美码 XXS–XXXL　·　保存在本机')}</span></div>
  </div>
 </div>
}

function ProjectCard({item,open,stages,ask,backup,duplicate,importing}){
 const date=new Date(item.updated).toLocaleDateString(t('en-US','zh-CN'),{year:'numeric',month:'short',day:'numeric'})
 return <div className="pcard"><button className="projectentry" onClick={()=>open(item)}>
   <Thumbnail d={item} alt={item.name}/><div><small>{item.code} · {stages[item.stage-1]}</small><h3 title={item.name}>{item.name}</h3><p>US {item.size||'M'} · {colorName(item)} · {item.weight} g/m²</p><span>{t('Updated '+date,date+' 更新')}</span></div>
   </button>
   {ask&&<div className="project-actions" role="group" aria-label={item.name}>
    <button type="button" onClick={()=>backup(item)} title={t('Download editable project (.formline)','下载可编辑项目（.formline）')}><IconDownload size={16}/>{t('Download','下载')}</button>
    <button type="button" onClick={()=>duplicate(item,true)} disabled={importing}><IconCopy size={16}/>{t('Duplicate','创建副本')}</button>
    <IB className="project-delete" size={17} icon={IconTrash} label={t('Delete project','移除项目')} onClick={()=>ask(item)}/>
   </div>}
 </div>
}

export function Library({saved,materials,stages,open,remove,start,fresh,go,backup,importFile,cloud,openCloud}){
 const [ask,confirm]=useState(null),[q,search]=useState('')
 const picker=useRef(null),[importing,busy]=useState(false)
 async function restore(source,duplicate=false){
  if(!source||importing)return
  busy(true)
  try{await importFile(source,duplicate)}finally{busy(false)}
 }
 function chooseProject(e){
  const file=e.currentTarget.files?.[0]
  e.currentTarget.value=''
  restore(file)
 }
 const list=saved.filter(x=>(x.name+' '+x.code+' '+displayBrief(x)).toLowerCase().includes(q.trim().toLowerCase()))
 function startWithFabric(f,i){
  start(fabricBrief(i),'',{mat:i,weight:f.weight,fabricTemplate:i})
 }
 if(materials)return <div className="library">
 <div className="sectioncap"><h2>{t('Fabric library','面料库')}</h2><button onClick={()=>go(0)}><IconArrowLeft size={17}/>{t('Back home','返回首页')}</button></div>
 <p className="muted">{t('Choose a fabric to start a project. Check the blend, weight and price with your supplier before sampling.','选择一块面料开始设计。成分、克重和价格为参考值，打样前请向供应商核实。')}</p>
 <FabricList>{options=><div className="fabricslib">{options.map(({f,i})=><button key={i} onClick={()=>startWithFabric(f,i)}>
  <Picture color={i} kind="fabric" alt={f.name}/><small>{f.code}　/　{f.weight} g/m²</small><h3>{f.name}</h3><p>{f.composition} · {f.feel}</p><span>{t('Use this fabric','用这块面料开始')} <IconArrowRight size={16}/></span></button>)}</div>}</FabricList></div>
 return <div className="library project-library">
  <div className="project-head">
   <h2>{t('My projects','我的项目')}</h2>
   <div className="searchfield"><IconSearch size={18}/><input type="search" aria-label={t('Search projects','搜索项目')} value={q} placeholder={t('Name or style ID','搜索名称、款号')} onChange={e=>search(e.target.value)}/></div>
   <input hidden type="file" ref={picker} accept=".formline,.json,application/json" onChange={chooseProject}/>
   <button type="button" className="btn" onClick={()=>picker.current.click()} disabled={importing}><IconUpload size={17}/>{t('Import project','导入项目')}</button>
  </div>
  {cloud?<CloudLibrary cloud={cloud} open={openCloud} count={saved.length}/>:<p className="muted">{t(saved.length+' project'+(saved.length===1?'':'s')+' saved in this browser. Download a .formline file to keep editing on another device.','此浏览器中已保存 '+saved.length+' 个项目。下载 .formline 文件后，可在其他设备上导入并继续编辑。')}</p>}
  {list.length?<div className="shelf">{list.map(x=><ProjectCard item={x} key={x.id} stages={stages} open={open} ask={confirm} backup={backup} duplicate={restore} importing={importing}/>)}</div>:<div className="empty"><IconFolders size={42}/><h3>{q?t('No matching projects','没有找到匹配的项目'):t('Your projects will appear here','在这里继续你的设计')}</h3>
    {q?<button className="btn" onClick={()=>search('')}>{t('Clear search','清除搜索')}</button>:<button className="btn primary" onClick={fresh}><IconPlus size={17}/>{t('New project','新建项目')}</button>}</div>}
  {ask&&<Modal close={()=>confirm(null)} title={t('Delete project?',cloud?.active?'删除已同步项目？':'移除本地项目')}>
   <p>{cloud?.active?t('This deletes “'+ask.name+'” here and from the cloud and all connected devices when they sync. You can’t undo this action.','将删除本机的「'+ask.name+'」。同步时，云端和所有已连接设备上的该项目也会删除。此操作无法撤销。'):
    t('This will delete “'+ask.name+'” from this browser. You can’t undo this action.','将删除「'+ask.name+'」在当前浏览器保存的数据。此操作无法撤销。')}</p>
   <div className="dialogbtn"><button className="btn" onClick={()=>confirm(null)}>{t('Cancel','取消')}</button><button className="btn primary" onClick={()=>{remove(ask);confirm(null)}}>{t('Delete project','确认移除')}</button></div></Modal>}
 </div>
}

function SampleSizes({d,size,setSize}){
 const [showChart,openChart]=useState(false)
 const chartLabel=t('Size guide','尺码表')
 return <div className="sampleSizes">
  <strong>{sizeLabel()}</strong>
  <div role="group" aria-label={sizeLabel()} className="sizeChoices">
   {allSizes.map(s=><button key={s} aria-pressed={s===size} onClick={()=>s!==size&&setSize(s)}>{s}</button>)}
  </div>
  <button className="chartLink" aria-haspopup="dialog" onClick={()=>openChart(true)}><IconRuler2 size={17}/>{chartLabel}</button>
  {showChart&&<SizeGuide d={d} setSize={setSize} close={()=>openChart(false)}/>}
 </div>
}

function Measurements({dims}){
 const fields=dims.waist?[['waist',t('Waist','腰围')],['hip',t('Hip','臀围')],['inseam',t('Inseam','内长')]]:[['length',t('Length','衣长')],['chest',t('Chest','胸围')],['sleeve',t('Sleeve','袖长')]]
 return <div className="reading">
  {fields.map(([key,label])=><span key={key}>{label}<b>{fmt(dims[key])} <small>{unit()}</small></b></span>)}
 </div>
}

function QuickFit({d,field,select,update,slot,toast}){
 const fields=measuresFor(d),[lo,hi]=measureBounds(d,field),inch=unit()==='in'
 const reset=()=>{
  const next=resetSize(d,field,false,toast)
  if(next!==d)update(next)
 }
 const label=t('Adjust measurement','调整部位')
 return <div className="quick-fit">
  <label>{slot?t('Edit '+slot,'调整 '+slot+' 款'):label} · {unit()}</label>
  <div><select aria-label={label} value={field} onChange={e=>select(e.target.value)}>
   {Object.entries(fields).filter(([k])=>k!=='pocket'||d.pocket).map(([k,[name]])=><option key={k} value={k}>{name}</option>)}
  </select>
  <Numeric key={field+unit()+d.size} label={fields[field][0]} value={toDisplay(d.dims[field])}
   max={toDisplay(hi)} min={toDisplay(lo)} step={inch?.25:.5} decimal={inch?2:1}
   change={n=>update(adjustSize(d,field,fromDisplay(n)))}/></div>
  {!!d.offsets?.[d.size]?.[field]&&<button type="button" className="quick-reset" onClick={reset}>{signed(d.offsets[d.size][field])} {unit()} · {t('Reset','还原')}</button>}
 </div>
}

export function Plans({d,update,go,setSize,switchKind,preview,planMode,toast}){
 const shownBrief=displayBrief(d)
 const [editing,edit]=useState(false),[val,write]=useState(shownBrief),[mode,setMode]=useState(0)
 const [active,select]=useState(null)
 const field=measuresFor(d)[active]&&(active!=='pocket'||d.pocket)?active:d.kind==='pants'?'hip':'chest'
 const size=d.size??'M'
 const panel=useRef(null),tryOnPanel=useRef(null)
 React.useLayoutEffect(()=>{
  const pane=panel.current
  pane.scrollTop=0
  if(preview&&tryOnPanel.current){
   // Keep the measurements and view controls in the visible scroll area
   // on shorter displays, while leaving room to scroll back to the brief.
   const box=tryOnPanel.current.getBoundingClientRect(),viewport=pane.getBoundingClientRect()
   pane.scrollTop=Math.max(0,Math.min(box.top-viewport.top-8,box.bottom-viewport.bottom+8))
  }
 },[preview])
 const {seed:chosenSeed,index:chosenIndex}=selection(d)
 const [cursor,browse]=useState(null),[expanded,enlarge]=useState(null)
 const [archive]=useState(()=>new Map())
 const chosenStart=chosenIndex-chosenIndex%batchSize
 const {seed,start}=!preview&&cursor||{seed:chosenSeed,start:chosenStart}
 const pick=seed===chosenSeed?chosenIndex-start:-1
 const cached=React.useMemo(()=>choices(d,seed,start),[d,seed,start])
 const opts=cached.map((p,i)=>{
  const saved=archive.get(seed+'-'+(start+i))
  const shape=saved&&pick!==i?forSize({...p,...saved},size):p
  if(d.design?.accent&&shape.design&&shape.design.accent!==d.design.accent)return {...shape,design:{...shape.design,accent:d.design.accent}}
  return shape
 })
 const titles=opts.map(designTitle)
 const activeIndex=pick>=0&&pick<batchSize?pick:null
 const label=i=>String(start+i+1).padStart(2,'0')
 function choose(i){
  if(i===activeIndex)return
  const {base,offsets,design,pocket,embroidery,variant}=d
  archive.set(chosenSeed+'-'+chosenIndex,{base,offsets,design,pocket,embroidery,variant})
  const p=opts[i]
  update({...p,design:p.design,colorHex:p.colorHex,sizes:d.sizes,photoCrop:undefined})
  browse(null)
 }
 function apply(){
  const brief=val.trim()===shownBrief?d.brief:val.trim()
  const next=revisedDesign(d,brief)
  if(next.kind!==d.kind){
   go(1,next)
   return
  }
  archive.clear();browse(null);setMode(0);select(null);update(next)
  planMode(false);edit(false)
 }
 const example=d.kind==='pants'?(unit()==='in'?t('waist 34 in, inseam 30 in','腰围 34 in、内长 30 in'):t('waist 86 cm, inseam 78 cm','腰围 86 cm、内长 78 cm')):unit()==='in'?t('length 27 in, chest 48 in','衣长 27 in、胸围 48 in'):t('length 68 cm, chest 120 cm','衣长 68 cm、胸围 120 cm')
 const face=mode?'back':'front',side=mode?t('Back','背面'):t('Front','正面')
 const frame=frameFor(opts)
 const ai=useCloudPhotos(opts,face,frame,!preview)
 const flatImage=(p,i,large=false)=><PhotoFlat frame={frame} d={p} view={face} small={preview} large={large} source={ai.images[i]}
  alt={[titles[i],colorName(p),t('2D flat','成衣平铺'),side].join(' · ')}/>
 const openTrial=()=>{browse(null);planMode(true)}
 const more=()=>browse(start===60?{seed:newSeed(),start:0}:{seed,start:start+batchSize})
 const photo=useRef(null)
 async function download(){
  const file=d.code+'-'+label(expanded)+'-'+face
  const canvas=photo.current?.querySelector('canvas')
  if(canvas?.width&&canvas.getAttribute('aria-busy')==='false'){
   canvas.toBlob(blob=>{if(blob)saveFile(blob,file+'.png')},'image/png')
  }else if(ai.images[expanded]){
   const response=await fetch(ai.images[expanded])
   const image=await response.blob()
   saveFile(image,file+'.png')
  }
 }
 return <div className="plans pageScroll designs" ref={panel}><div className="plansbody">
 <div className="planshead">
  <h1>{preview?t('Preview the fit','预览上身效果'):t('Design options','设计方案')} <GarmentChoice d={d} switchKind={switchKind}/></h1>
  <Tabs className="plan-steps" labels={[t('1 · 2D designs','1 · 2D 平铺方案'),t('2 · Live 3D','2 · 实时 3D')]} value={Number(preview)} onSelect={i=>i?openTrial():planMode(false)}/>
 </div>
 <button className="briefbar" title={t('Edit brief','修改设计想法')} onClick={()=>{write(shownBrief);edit(true)}}>{d.ref?<img src={d.ref} alt={t('Reference image','参考图')}/>:<IconSparkles size={20}/>}<span>{shownBrief}</span><IconEdit size={17}/></button>
 <SampleSizes d={d} size={size} setSize={setSize}/>
 <FinishBar d={d} update={update}>
  {!preview&&<Tabs className="flat-face" labels={[t('Front','正面'),t('Back','背面')]} value={mode} onSelect={setMode}/>}
 </FinishBar>
 {!preview&&<div className="creative-tools">
  <div className="creative-pager">
   <IB label={t('Previous designs','上一组设计')} icon={IconChevronLeft} size={17} disabled={start===0} onClick={()=>browse({seed,start:start-batchSize})}/>
   <span>{label(0)} – {label(batchSize-1)}</span>
   <button type="button" className="generate-more" onClick={more}><IconSparkles size={16}/>{t('Generate 4 more','再生成 4 款')}<IconChevronRight size={15}/></button>
   {activeIndex===null&&<button className="return-choice" onClick={()=>browse(null)}>{t('Show selection','查看已选')}</button>}
  </div>
  {activeIndex!==null&&<QuickFit toast={toast} d={d} field={field} select={select} update={update} slot={label(activeIndex)}/>}
  <CloudStatus ai={ai}/>
 </div>}
 {preview?<div className="plan-preview">
  <section ref={tryOnPanel} className="plan-live" aria-label={t('Try on your design','试穿所选方案')}>
   <LiveFit d={d} field={field} selectField={select} previewAngle={face} edit={update} toast={toast}/>
  </section>
  <div className="plan-details">
   <div className="mini-designs">
    {opts.map((p,i)=><button key={i} type="button" aria-label={label(i)+' '+titles[i]} aria-pressed={i===activeIndex} onClick={()=>choose(i)}>
     {flatImage(p,i)}<span>{label(i)}</span>
    </button>)}
   </div>
   <div className="dirdata">
    <h3>{designTitle(d)}<span>US {size}</span></h3>
    <p>{fabrics[d.mat].name} · {d.weight} g/m²</p>
    <Measurements dims={d.dims}/>
   </div>
   <div className="form-match">
    <span>{d.bodyCustom?t('Custom form','自定义人台'):t('US '+d.size+' form','美码 '+d.size+' 人台')}</span>
    <span>{d.kind==='pants'?t('Hip','净臀围'):t('Chest','净胸围')} {fmt(d.kind==='pants'?d.bodyHip:d.body)} {unit()}</span>
    {d.bodyCustom&&<button onClick={()=>update({bodyCustom:false})}>{t('Match size','跟随尺码')}</button>}
   </div>
   <QuickFit toast={toast} d={d} field={field} select={select} update={update}/>
   <button type="button" className="btn" onClick={()=>planMode(false)}><IconArrowLeft size={16}/>{t('Compare 2D designs','返回对比 2D 方案')}</button>
  </div>
 </div>:<div className="directions">
 {opts.map((p,i)=>{
  const current=i===activeIndex
  return <div key={seed+'-'+(start+i)} className="design-choice">
   <button className={'direction '+(current?'chosen':'')} onClick={()=>choose(i)} aria-pressed={current}>
    <div className="dirpic">{flatImage(p,i)}
     <span className="ptag">{label(i)}{ai.images[i]?' · AI':''}</span>
     {current&&<span className="selectedcheck"><IconCheck size={19} stroke={2.5}/></span>}</div>
    <div className="dirdata"><h3>{titles[i]}<span title={colorName(p)} style={{backgroundColor:garmentHex(p)}}/></h3>
    <p>{fabrics[p.mat].name} · {p.weight} g/m²</p>
    <Measurements dims={p.dims}/></div>
   </button>
   <IB className="enlarge-photo" label={t('Enlarge design ','放大查看款式 ')+label(i)} icon={IconZoomIn} size={17} onClick={()=>enlarge(i)}/>
  </div>})}
 </div>}
 <div className="dirfoot">
  <span>{preview?t('Drag the garment in either view. Changes are shown in cm for this size.','在 2D 或 3D 上直接拖动衣服，收放量以厘米显示，仅修改当前尺码。'):
    t('Check the details before fitting. We support basic trims and small chest designs. Complex prints may be omitted.','试穿前请核对设计细节。支持常用工艺和小胸标，复杂印花可能会省略。')}</span>
  <button className="textlink" onClick={()=>preview?go(2):openTrial()}>{preview?t('Edit pattern','编辑所选款式'):t('Try on design ','试穿款式 ')+String(chosenIndex+1).padStart(2,'0')} <IconArrowRight size={17}/></button>
 </div>
 {expanded!==null&&<Modal cls="flat-gallery" title={label(expanded)+' · '+titles[expanded]} close={()=>enlarge(null)}>
  <div className="zoom-flat" ref={photo}>{flatImage(opts[expanded],expanded,true)}</div>
  <div className="gallery-tools">
   <Tabs labels={[t('Front','正面'),t('Back','背面')]} value={mode} onSelect={setMode}/>
   <IB label={t('Download flat image','下载平铺图')} icon={IconDownload} onClick={download}/>
   <button className="btn primary" onClick={()=>{choose(expanded);enlarge(null);openTrial()}}>{t('Try in 3D','3D 试穿')}<IconArrowRight size={15}/></button>
  </div>
 </Modal>}
 {editing&&<Modal title={t('Edit brief','修改设计想法')} close={()=>edit(false)}>
  {d.ref&&<img className="largeRef" src={d.ref} alt={t('Reference image','款式参考图')}/>}<textarea className="field" aria-label={t('Design brief','修改设计想法')} maxLength="260" rows={5} value={val} onChange={e=>write(e.target.value)}/>
  <p className="muted">{t('Try “'+example+'”. New designs keep your fabric and color unless you specify new ones.','试试「'+example+'」。未指定新面料或颜色时会保留当前选择。')}</p>
  <div className="dialogbtn"><button className="btn" onClick={()=>edit(false)}>{t('Cancel','取消')}</button><button disabled={!val.trim()} className="btn primary" onClick={apply}>{t('Generate new designs','生成新设计')}</button></div></Modal>}
 </div></div>
}

export function Materials({d,update}){
 const f=fabrics[d.mat],fabricRow=bomRows(d)[1]
 const [mode,switchTo]=useState(0)
 return <div className="materials">
 <div className="fabricChoices"><h2>{t('Choose a fabric','选择面料')}</h2>
 <FabricList>{options=><div className="fabric-results">{options.map(({f:m,i})=><button key={i} aria-pressed={i===d.mat} onClick={()=>update(finishPatch(d,{mat:i,weight:m.weight}))} className={i===d.mat?'picked':''}>
 <Picture kind="fabric" color={i} alt={m.name}/><div><strong>{m.name}</strong><p>{m.weight} g/m²</p></div>
 {i===d.mat&&<IconCheck size={17}/>}</button>)}</div>}</FabricList>
 <p className="note">{t('Sample fabrics. Choose the garment color separately.','示例面料 · 成衣配色可单独选择。')}</p></div>
 <div className={'fabricStage '+(mode?'onGarment':'')}>{mode?<ProductPicture d={d} view={4}/>:<Picture kind="fabric" color={d.mat} alt={f.name}/>}
 <Tabs labels={[t('Swatch','面料细节'),t('Garment','样衣配色')]} value={mode} onSelect={switchTo}/></div>
 <div className="materialInfo">
 <div><small>{f.code}</small><h2>{f.name}</h2><p>{f.desc}</p>
 <div className="materialRow"><label>{t('Composition','成分')}</label><span>{f.composition}</span></div><div className="materialRow"><label>{t('Feel','手感')}</label><span>{f.feel}</span></div>
 <div className="materialRow"><label>{t('Weight','克重')} <small>g/m²</small></label><Numeric label={t('Fabric weight','克重')} min={125} max={600} value={d.weight} decimal={0} step={1} change={weight=>update(finishPatch(d,{weight}))}/></div></div>
 <div><h3>{t('Garment color','成衣配色')}</h3><DyePicker d={d} update={patch=>{update(patch);switchTo(1)}}/></div>
 <div className="materialcalc"><h3>{t('Fabric estimate','用料预估')} <small>US {d.size??'M'}</small></h3>
 <div className="materialRow"><label>{t('Main fabric','主布用量')}</label><b>{fabricRow[2]}</b></div>
 <div className="materialRow"><label>{t('Fabric cost','主布成本')}</label><b>¥ {fabricRow[4]} {t('per piece','/ 件')}</b></div>
 <p className="note">{t('Includes 18% estimated waste. Check fabric width, shrinkage and marker layout before sampling.','用量含 18% 预估损耗，打样前需核对实际幅宽、缩率和排料。')}</p></div>
 </div></div>
}
