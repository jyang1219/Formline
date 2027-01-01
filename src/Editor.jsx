import {GarmentChoice} from './GarmentChoice'
import React,{useState,useRef,useEffect} from 'react'
import Pattern from './Pattern'
import {LiveFit} from './fit3d/LiveFit'
import {FinishBar} from './Finish'
import {Numeric,Tabs,IB,Switch} from './kit'
import {IconArrowBackUp,IconArrowForwardUp,IconPointer,IconHandStop,IconRuler2,IconNeedleThread,IconLayoutGrid,IconStack2,IconArrowsMaximize,IconArrowsMinimize,IconPlus,IconMinus,IconFocus,IconChevronRight,IconArrowUpRight,IconFileExport,IconColumns2,IconRestore,IconRulerMeasure} from '@tabler/icons-react'
import {measuresFor,clamp,operations,allSizes,gradeWarnings,adjustSize,measureBounds,defaultDims,resetSize,parseMeasure,changedSize,usSizes} from './model'
import {t,unit,fromDisplay,toDisplay,fmt,signed} from './i18n'
import {dxf,pieceIds,defaultMeasure,pieceName} from './geometry'
import {SizeGuide} from './SizeGuide'
import {saveFile} from './media'
import './editor.css'

const part={length:'front',chest:'front',shoulder:'back',hem:'front',sleeve:'sleeve',cuff:'band',hood:'hood',pocket:'pocket',band:'band'}
const subset=d=>({dims:d.dims,size:d.size,sizes:d.sizes,offsets:d.offsets,body:d.body,bodyWaist:d.bodyWaist,bodyHip:d.bodyHip,bodyCustom:!!d.bodyCustom,seam:d.seam,pocket:d.pocket,embroidery:d.embroidery,color:d.color,colorHex:d.colorHex,design:d.design,mat:d.mat,weight:d.weight,matchDye:d.matchDye,matchFabric:d.matchFabric,studioMode:d.studioMode,photo:d.photo,photoCrop:d.photoCrop})
function FineTune({d,field,selectField,all,edit,base,toast,move,step,setStep}){
 const warnings=gradeWarnings(d,allSizes).filter(w=>w.key===field&&(w.a===d.size||w.b===d.size))
 const [raw,write]=useState(null)
 const skip=useRef(false)
 const [min,max]=measureBounds(d,field,all)
 const measures=measuresFor(d)
 const [label,,,method]=measures[field],v=d.dims[field],delta=v-base
 const hasChange=all?allSizes.some(s=>d.offsets?.[s]?.[field]):Math.abs(delta)>.000001
 const steps=unit()==='in'?[.125,.25,.5,1]:[.1,.5,1,2]
 const increment=fromDisplay(steps[step])
 const range=['band','cuff'].includes(field)?4:['chest','hem','hip','thigh','waist','opening','knee'].includes(field)?18:10
 const radius=Math.max(range,Math.abs(delta)+.00001)
 const lo=Math.ceil((Math.max(min,base-radius)-base)/increment-1e-6)
 const hi=Math.floor((Math.min(max,base+radius)-base)/increment+1e-6)
 const value=clamp(Math.round(delta/increment),lo,hi)
 const pct=n=>100*(n-lo)/Math.max(1,hi-lo)+'%'
 const apply=(n,group=false)=>{
  if(n<min-.00001||n>max+.00001)toast(t('Available range','可调范围')+' '+fmt(min)+' – '+fmt(max)+' '+unit())
  const next=adjustSize(d,field,n,all)
  if(next!==d)edit(subset(next),group)
 }
 function reset(){
  const next=resetSize(d,field,all,toast)
  if(next!==d)edit(subset(next))
 }
 function commit(e){
  if(!skip.current&&raw!==null&&raw.trim()){
   const parsed=parseMeasure(raw)
   if(!parsed||!Number.isFinite(parsed.n))toast(t('Enter a measurement or a change like +0.5.','请输入尺寸或增减量，例如 +0.5。'))
   else {
    const n=/cm|厘米/i.test(raw)?parsed.n:/in|英寸|["”″]/i.test(raw)?parsed.n*2.54:fromDisplay(parsed.n)
    if(parsed.relative||Math.abs(n-v)>fromDisplay(unit()==='in'?.005:.05))apply((parsed.relative?v:0)+n)
   }
  }
  skip.current=false;write(null)
 }
 return <div className="tuner">
  <div className="tunetop">
   <select aria-label={t('Measurement to adjust','选择调整部位')} value={field} onChange={e=>selectField(e.target.value)}>
    {Object.entries(measures).filter(([k])=>k!=='pocket'||d.pocket).map(([k,[name]])=><option key={k} value={k}>{name}</option>)}
   </select>
   <IB icon={IconRestore} size={17} label={t('Reset ','重置')+label+' · '+(all?t('All sizes','全部尺码'):d.size)} disabled={!hasChange} onClick={reset}/>
  </div>
  <div className="hint">{method}{field==='sleeve'||field==='cuff'?t(' · Both sleeves',' · 双袖同步'):null}</div>
  <div className="dial">
   <button aria-label={t('Decrease ','减少')+label} disabled={v<=min+.00001} onClick={()=>apply(v-increment)}><IconMinus size={19}/></button>
   <label><input aria-label={label} type="text" autoComplete="off" spellCheck={false} value={raw??fmt(v)} onFocus={e=>e.currentTarget.select()} onChange={e=>write(e.target.value)} onBlur={commit} onKeyDown={e=>{
    if(e.key==='Enter')e.currentTarget.blur()
    if(e.key==='Escape'){skip.current=true;e.currentTarget.blur()}
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();write(null);apply(v+(e.key==='ArrowUp'?1:-1)*increment)}
   }}/><span>{unit()}</span></label>
   <button aria-label={t('Increase ','增加')+label} disabled={v>=max-.00001} onClick={()=>apply(v+increment)}><IconPlus size={19}/></button>
  </div>
  <div className="delta-track" style={{'--left':pct(Math.min(0,value)),'--right':pct(Math.max(0,value)),'--zero':pct(0)}}>
   <input type="range" aria-label={label+t(' adjustment','调节')} aria-valuetext={fmt(v)+' '+unit()} min={lo} max={hi} step="1" value={value}
    onPointerDown={()=>move.current='start'} onPointerUp={()=>move.current=null} onPointerCancel={()=>move.current=null}
    onKeyDown={()=>{if(!move.current)move.current='start'}} onKeyUp={()=>move.current=null} onBlur={()=>move.current=null}
    onChange={e=>apply(base+(+e.target.value)*increment,true)}/>
  </div>
  <div className="delta-row"><span>{t('Original','初始')} {fmt(base)} {unit()}</span><strong className={Math.abs(delta)>.00001?'changed':''}>{signed(delta)} {unit()}</strong></div>
  <div className="step-row"><span>{t('Step','步长')}</span><div>{steps.map((n,i)=><button key={n} aria-label={t('Step ','步长 ')+n+' '+unit()} aria-pressed={step===i} onClick={()=>setStep(i)}>{unit()==='in'?['⅛','¼','½','1'][i]:n}</button>)}</div></div>
  {warnings.map(w=><p className="grade-note" key={w.message}>{w.message}</p>)}
  <p className="hint">{t('Type a value or a change like +1 or −1/4.','可输入目标值，也可输入 +1、−0.5 等增减量。')}</p>
 </div>
}

export function FitControls({d,update,toast,field,selectField}){
 const move=useRef(null),[step,setStep]=useState(1)
 return <FineTune {...{d,field,selectField,step,setStep,move,toast}} all={false} edit={update} base={defaultDims(d)[field]} key={[d.size,unit(),field].join('_')}/>
}

export function Editor({d,update,go,toast,setSize,switchKind}){
 const lower=d.kind==='pants',measures=measuresFor(d)
 const [sel,select]=useState(lower?'pantFront':'sleeve'),[active,activate]=useState(lower?'hip':'sleeve'),[tab,tabTo]=useState(0),[layout,changeLayout]=useState(1)
 const [zoom,scale]=useState(1),[grid,toggleGrid]=useState(true),[dims,toggleDims]=useState(true),[hand,pan]=useState(false)
 const [compare,compareTo]=useState(false),[stack,menu]=useState(false),[hist,push]=useState([]),[future,redo]=useState([])
 const [guide,showGuide]=useState(false),[all,scope]=useState(false),[step,setStep]=useState(1)
 const move=useRef(null),scroll=useRef(null)
 const piece=sel==='pocket'&&!d.pocket?'front':sel,field=active==='pocket'&&!d.pocket?'length':active
 const base=defaultDims(d),draft=compare?{...d,dims:base}:d
 const change=(patch,group=false)=>{
  compareTo(false)
  if(!group||move.current!=='dragging')push(prev=>[...prev.slice(-79),subset(d)])
  if(group&&move.current)move.current='dragging'
  redo([]);update(patch)
 }
 // One pointer gesture is one undo entry, including when the edit is
 // applied to every size. Only the delta changes on subsequent frames.
 const fromGarment=(patch,phase)=>{
  if(phase==='begin'||phase==='single')change(patch)
  else{
   if(phase==='cancel')push(previous=>previous.slice(0,-1))
   update(patch)
  }
 }
 const undo=()=>{if(!hist.length)return;redo([...future,subset(d)]);update(hist.at(-1));push(hist.slice(0,-1));compareTo(false)}
 const forward=()=>{if(!future.length)return;push([...hist,subset(d)]);update(future.at(-1));redo(future.slice(0,-1));compareTo(false)}
 useEffect(()=>{
  function shortcut(e){
   if(document.querySelector('dialog[open]')||e.target.closest('input,textarea,select,dialog')||!(e.metaKey||e.ctrlKey))return
   if(e.key.toLowerCase()==='z'){e.preventDefault();if(e.shiftKey)forward();else undo()}
   if(e.key.toLowerCase()==='y'){e.preventDefault();forward()}
  }
  window.addEventListener('keydown',shortcut)
  return ()=>window.removeEventListener('keydown',shortcut)
 })
 function selectPart(id,k=defaultMeasure[id]){
  select(id);activate(k);tabTo(0);menu(false);compareTo(false)
  if(scroll.current)scroll.current.scrollTop=0
 }
 function selectField(k){
  const id=lower?(['waist','band'].includes(k)?'waistband':k==='inseam'?'pantBack':'pantFront'):
    k==='neck'||(k==='band'&&d.kind==='tee')?'neckband':k==='cuff'&&d.kind==='tee'?'sleeve':part[k]
  selectPart(id,k)
 }
 function changeSize(s,body){compareTo(false);setSize(s,body)}
 const changeZoom=n=>scale(clamp(+(zoom+n).toFixed(1),.6,2.5))
 const ops=operations(d)
 const layoutLabels=['2D',t('Split','双视图'),'3D']
 const changed=changedSize(d,d.size)
 return <div className={'editor layout'+layout}>
 <div className="fitbar">
  <GarmentChoice d={d} switchKind={switchKind}/>
  <div className="fit-sizes" role="group" aria-label={t('Sample size','样衣尺码')}>{allSizes.map(s=><button key={s} className={changedSize(d,s)?'modified':''} aria-pressed={s===d.size} onClick={()=>changeSize(s)}>{s}</button>)}</div>
  <button className="find-size" onClick={()=>showGuide(true)}><IconRulerMeasure size={17}/>{t('Size guide','尺码表')}</button>
  <div className="fit-summary">{lower?t('Body hip','净臀围'):t('Body chest','净胸围')} <b>{fmt(lower?d.bodyHip:d.body)} {unit()}</b><i/>{t('Ease','松量')} <b>{signed(lower?d.dims.hip-d.bodyHip:d.dims.chest-d.body)} {unit()}</b></div>
 </div>
 <aside className="ed-tools">
 <IB icon={IconPointer} label={t('Select piece','选择版片')} active={!hand&&tab===0} onClick={()=>{pan(false);tabTo(0);if(layout===2)changeLayout(1)}}/>
 <IB icon={IconHandStop} label={t('Pan pattern','平移纸样')} active={hand} onClick={()=>{pan(!hand);if(layout===2)changeLayout(0)}}/>
 <IB icon={IconRuler2} label={t('Dimensions','尺寸标注')} active={dims} onClick={()=>{toggleDims(!dims);if(layout===2)changeLayout(0)}}/>
 <IB icon={IconLayoutGrid} label={t('Grid','纸样网格')} active={grid} onClick={()=>{toggleGrid(!grid);if(layout===2)changeLayout(0)}}/>
 <IB icon={IconNeedleThread} label={t('Construction settings','缝合工艺')} active={tab===1} onClick={()=>tabTo(1)}/>
 <hr/><IB icon={IconArrowBackUp} label={t('Undo','撤销')} disabled={!hist.length} onClick={undo}/><IB icon={IconArrowForwardUp} label={t('Redo','重做')} disabled={!future.length} onClick={forward}/>
 <IB icon={IconFileExport} label={t('Export draft DXF · ','导出参考 DXF · ')+d.size} className="dxfbutton" onClick={()=>{saveFile(new Blob([dxf(d)],{type:'application/dxf'}),d.code+'-'+d.size+'-DRAFT.dxf');toast(t('Draft DXF exported. Check before cutting.','已生成参考纸样，裁剪前需版师复核'))}}/>
 </aside>
 <div className="ecanvas">
 {layout!==2&&<section className="cadpane"><div className="ep-head"><h3>{t('2D pattern','2D 纸样')}</h3><small className={compare?'initial':''}>{compare?t('Original · ','初始 · '):''}{d.size}</small><i/><IB label={t('Pattern pieces','版片列表')} icon={IconStack2} onClick={()=>menu(!stack)} active={stack}/><IB label={layout===1?t('Expand pattern','放大纸样'):t('Split view','双视图')} icon={layout===1?IconArrowsMaximize:IconArrowsMinimize} onClick={()=>changeLayout(layout===1?0:1)}/></div>
 <div className="cad"><Pattern selected={piece} measure={field} d={draft} onSelect={selectPart} zoom={zoom} pan={hand} showGrid={grid} showDims={dims} edit={compare?null:fromGarment} all={all}/></div>
 <div className="ep-bottom"><IB icon={IconMinus} label={t('Zoom out','缩小纸样')} size={17} disabled={zoom<=.6} onClick={()=>changeZoom(-.2)}/><span>{Math.round(zoom*100)}%</span><IB icon={IconPlus} label={t('Zoom in','放大纸样')} size={17} disabled={zoom>=2.5} onClick={()=>changeZoom(.2)}/><IB icon={IconFocus} label={t('Reset view','重置视图')} size={17} onClick={()=>{pan(false);scale(1)}}/><i/>{layout===0&&<Tabs labels={layoutLabels} value={layout} onSelect={changeLayout}/>}</div>
 {stack&&<div className="partmenu">{pieceIds(d).map(id=><button key={id} className={piece===id?'hi':''} onClick={()=>selectPart(id)}>{pieceName(id)}<IconChevronRight size={14}/></button>)}</div>}
 </section>}
 {layout!==0&&<section className="formpane three-pane" key="live">
  <LiveFit d={draft} field={field} selectField={selectField} compare={compare} layout={layout} changeLayout={changeLayout} edit={fromGarment} all={all}/>
 </section>}
 </div>

 <aside className="props">
 <div className="propnav">{t(['Adjust','Construction','Body'],['尺寸调整','工艺','人台']).map((label,i)=><button key={i} className={i===tab?'active':''} onClick={()=>{tabTo(i);compareTo(false)}}>{label}</button>)}</div>
 <div className="propscroll" ref={scroll} key={tab}>
 {tab===0?<><div className="propblock edits">
  <Tabs className="scope" labels={[t(d.size+' only','仅 '+d.size+' 码'),t('All sizes','全部尺码')]} value={+all} onSelect={i=>scope(!!i)}/>
  {all&&<div className="apply-all">{t('Same change across all eight sizes.','全部八码同步增减相同数值。')}</div>}
  <FineTune {...{d,field,selectField,all,step,setStep,move,toast}} edit={change} base={base[field]} key={[d.size,unit(),field,all].join('_')}/>
 </div>
 <div className="propblock measurelist">
  <div className="dimline"><h3>{t('Measurements','成衣尺寸')}</h3><small>{unit()}</small></div>
  {Object.keys(measures).filter(k=>k!=='pocket'||d.pocket).map(k=>{
   const diff=d.dims[k]-base[k]
   return <button key={k} className="measurepick" aria-pressed={field===k} onClick={()=>selectField(k)}><span>{measures[k][0]}</span>{Math.abs(diff)>.00001&&<small>{signed(diff)}</small>}<b>{fmt(d.dims[k])}</b><IconChevronRight size={13}/></button>
  })}
 </div>
 <div className="propblock">
 <FinishBar d={d} update={change}/></div></>:tab===1?
 <><div className="propblock"><h3>{t('Sewing details','车缝设置')}</h3><div className="dimline"><label>{t('Seam','缝份')} · {unit()}</label><Numeric key={unit()} value={toDisplay(d.seam)} min={toDisplay(.5)} max={toDisplay(2)} step={unit()==='in'?.05:.1} decimal={unit()==='in'?2:1} label={t('Seam allowance','缝份')} change={x=>change({seam:fromDisplay(x)})}/></div>
 {d.kind==='hoodie'&&<><div className="dimline"><label>{t('Kangaroo pocket','袋鼠兜')}</label><Switch label={t('Kangaroo pocket','袋鼠兜')} value={d.pocket} change={pocket=>change({pocket})}/></div>
 <div className="dimline"><label>{t('Chest embroidery','左胸同色刺绣')}</label><Switch label={t('Chest embroidery','左胸刺绣')} value={d.embroidery} change={embroidery=>change({embroidery})}/></div></>}
 </div><div className="propblock"><h3>{t('Sewing sequence','工序说明')}</h3>{ops.slice(1).map(([n,v],i)=><div className="oprow" key={n}><b>{i+1}　{n}</b><p className="note">{v}</p></div>)}</div></>:
 <div className="propblock"><h3>{t('Body measurements','试穿人台')}</h3>
 <p className="note">{d.bodyCustom?t('Custom form · fixed across sizes','自定义人台 · 换码时固定'):t('US '+d.size+' form · follows garment size','美码 '+d.size+' 人台 · 随成衣切换')}</p>{lower?<>{[['bodyWaist',t('Waist','腰围')],['bodyHip',t('Hip','臀围')]].map(([key,label])=>
 <div key={key} className="dimline"><label>{label} · {unit()}</label><Numeric key={unit()} value={toDisplay(d[key])} min={toDisplay(key==='bodyWaist'?54:66)} max={toDisplay(165)} step={unit()==='in'?.25:.5} decimal={unit()==='in'?2:1} label={label} change={x=>update({[key]:fromDisplay(x),bodyCustom:true})}/></div>)}
 <button className="reset-body" onClick={()=>update({bodyWaist:usSizes[d.size].waist,bodyHip:usSizes[d.size].hip,bodyCustom:false})}>{t('Use US '+d.size+' body','使用 '+d.size+' 码人台')}</button>
 <p className="note">{t('Waist ease','腰围松量')} {signed(d.dims.waist-d.bodyWaist)} {unit()} · {t('Hip ease','臀围松量')} {signed(d.dims.hip-d.bodyHip)} {unit()}</p></>:<><div className="dimline"><label>{t('Chest','胸围')} · {unit()}</label><Numeric key={unit()} value={toDisplay(d.body)} min={toDisplay(66)} max={toDisplay(165)} step={unit()==='in'?.25:.5} decimal={unit()==='in'?2:1} label={t('Body chest','人台胸围')} change={x=>update({body:fromDisplay(x),bodyCustom:true})}/></div>
 {(d.bodyCustom||Math.abs(d.body-usSizes[d.size].body)>.001)&&<button className="reset-body" onClick={()=>update({body:usSizes[d.size].body,bodyCustom:false})}>{t('Use US '+d.size+' reference chest','使用 '+d.size+' 码参考净胸围')}</button>}
 <p className="note">{t('Size '+d.size+' chest is '+fmt(d.dims.chest)+' '+unit()+', with '+signed(d.dims.chest-d.body)+' '+unit()+' ease.','成衣胸围 '+fmt(d.dims.chest)+' '+unit()+'，当前松量 '+signed(d.dims.chest-d.body)+' '+unit()+'。')}</p></>}<button className="btn" onClick={()=>go(4)}>{t('Check fit','查看试穿')} <IconArrowUpRight size={16}/></button></div>}
 </div>
 {tab===0&&<div className="compare"><button disabled={!changed} className={'btn '+(compare?'dark':'')} aria-pressed={compare} onClick={()=>{compareTo(!compare)}}><IconColumns2 size={17}/>{compare?t('Back to edited pattern','返回当前纸样'):t('Compare original fit','对比初始纸样')}</button></div>}
 </aside>
 {guide&&<SizeGuide d={d} setSize={changeSize} close={()=>showGuide(false)}/>}
 </div>
}
