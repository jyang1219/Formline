import {GarmentChoice} from './GarmentChoice'
import {ProductPicture} from './ProductPicture'
import {garmentPhoto} from './fit3d/snapshot.js'
import React, {useRef, useState, useEffect, useCallback} from 'react'
import {
  IconCheck, IconChevronLeft, IconChevronRight, IconDownload, IconRulerMeasure,
  IconFocus, IconScissors, IconMinus, IconPlus, IconUser, IconHanger, IconZoomIn, IconZoomOut
} from '@tabler/icons-react'
import {Picture} from './Picture.jsx'
import {LiveFit} from './fit3d/LiveFit'
import {FitControls} from './Editor.jsx'
import {SizeGuide} from './SizeGuide.jsx'
import {photoCanvas, saveFile} from './media.js'
import {allSizes, colors, fabrics, clamp, usSizes, recommend, recommendPants, kindName, changedSize} from './model.js'
import {t, unit, fmt, fromDisplay, signed} from './i18n.js'
import './look.css'

const studio=(d,...args)=>(d.kind==='hoodie'?photoCanvas:garmentPhoto)(d,...args)
function Shot({d,view,ratio,...props}){
 return d.kind==='hoodie'?<Picture color={d.color} view={view} {...props}/>:<ProductPicture d={d} view={view} ratio={ratio} {...props}/>
}
const photoAngles = d => d.kind!=='hoodie'?[t('Front','正面'),t('Angle','斜侧'),t('Back','背面'),t('Side','侧面'),t('Product','单品')]: [t('Front','正面'), t('Side','侧面'), t('Back','背面'), t('Product','单品')]
const small = {size: 17, stroke: 1.7, 'aria-hidden': true}

function Tool({label, action, children, disabled = false, className = ''}){
  return <button type="button" className={'lg-tool '+className} title={label}
    aria-label={label} disabled={disabled} onClick={action}>{children}</button>
}

function Gallery({d, view, select}){
  const views = photoAngles(d)
  const [w,h] = d.ratio.split(':').map(Number)
  const [zoom,setZoom] = useState(100)
  const [pos,setPos] = useState({x:0,y:0})
  const pointer = useRef(null)
  const frame = useRef(null)
  const next = step => select((view + step + views.length) % views.length)
  function reset(value=100){
    setZoom(clamp(value,100,225))
    setPos({x:0,y:0})
    pointer.current = null
  }
  useEffect(()=>{reset()}, [view,d.color,w,h])
  useEffect(()=>{
    const recenter = () => setPos({x:0,y:0})
    window.addEventListener('resize',recenter)
    return ()=>window.removeEventListener('resize',recenter)
  },[])
  function down(e) {
    if(e.button!==0 || !e.isPrimary)return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointer.current = {x:e.clientX,y:e.clientY,pan:pos}
  }
  function pan(e){
    const p = pointer.current
    if(!p || !e.isPrimary || zoom===100)return
    const limit = (zoom/100 - 1)/2
    const x = limit*frame.current.clientWidth, y = limit*frame.current.clientHeight
    setPos({x:clamp(p.pan.x+e.clientX-p.x,-x,x), y:clamp(p.pan.y+e.clientY-p.y,-y,y)})
  }
  function release(e){
    if(!pointer.current || !e.isPrimary)return
    const dx = e.clientX-pointer.current.x
    const dy = e.clientY-pointer.current.y
    pointer.current = null
    if(zoom===100 && Math.abs(dx)>34 && Math.abs(dx)>Math.abs(dy)) next(dx<0?1:-1)
  }
  const alt = [colors[d.color]+' '+kindName(d.kind), views[view], t('Reference photo','参考图')].join(' · ')
  return <section className="lg-stage" aria-label={t('Studio reference','摄影棚样图')}
    onKeyDown={e=>{
      if(e.target.type==='button')return
      if(e.key==='ArrowLeft')next(-1)
      if(e.key==='ArrowRight')next(1)
    }}>
    <header className="lg-stage-top">
      <div>
        <h2>{t('Photo preview','成片预览')}</h2>
        <span>{d.kind==='hoodie'?t('Reference','棚拍样图'):t('3D render','3D 渲染')}</span>
      </div>
      <div className="lg-zoom">
        <Tool label={t('Zoom out','缩小预览')} action={()=>reset(zoom-25)} disabled={zoom===100}><IconZoomOut {...small}/></Tool>
        <button type="button" title={t('Reset zoom','还原预览')} onClick={()=>reset()}>{zoom}%</button>
        <Tool label={t('Zoom in','放大预览')} action={()=>reset(zoom+25)} disabled={zoom===225}><IconZoomIn {...small}/></Tool>
        <Tool label={t('Fit to view','适应视窗')} action={()=>reset()}><IconFocus {...small}/></Tool>
      </div>
    </header>
    <div className="lg-stage-main">
      <nav className="lg-strip" aria-label={t('Photo angle','选择出图视角')}>
        {views.map((label,i)=><button key={label} type="button" onClick={()=>select(i)} aria-pressed={view===i}>
          <span style={{aspectRatio:'4/5'}}><Shot d={d} view={i} alt=""/></span>
          {label}
        </button>)}
      </nav>
      <div className="lg-mount">
        <div className="lg-frame" ref={frame} role="group" tabIndex={0} aria-label={alt+t('. Use the left and right arrows to change views.','，左右键切换')}
          data-zoomed={zoom>100}
          style={{'--lg-aspect': w/h,aspectRatio:w+'/'+h}}
          onPointerDown={down} onPointerMove={pan} onPointerUp={release} onPointerCancel={()=>{pointer.current=null}}
          onDoubleClick={()=>reset(zoom===100?175:100)}>
          <Shot d={d} className="lg-visual" view={view} ratio={d.ratio} alt={alt}
            style={{transform:'translate('+pos.x+'px, '+pos.y+'px) scale('+zoom/100+')'}}/>
        </div>
      </div>
    </div>
    <footer className="lg-stage-bottom">
      <Tool label={t('Previous view','上一张')} action={()=>next(-1)}><IconChevronLeft {...small}/></Tool>
      <div aria-live="polite">{views[view]}<span>{String(view+1).padStart(2,'0')} / 0{views.length}</span></div>
      <Tool label={t('Next view','下一张')} action={()=>next(1)}><IconChevronRight {...small}/></Tool>
    </footer>
  </section>
}

function ChestInput({value,custom,onChange,min=66,name=t('Body chest','人体胸围')}){
  const [edit,setEdit]=useState(null)
  const initial=useRef(null)
  const step=fromDisplay(unit()==='in' ? .25 : .5)
  const adjust=n=>onChange(clamp(+n.toFixed(5),min,165),true)
  function input(e){
    const raw=e.currentTarget.value,n=fromDisplay(raw)
    setEdit(raw)
    if(raw && n>=min && n<=165)adjust(n)
  }
  function commit(){
    if(edit && Number.isFinite(+edit))adjust(fromDisplay(+edit))
    setEdit(null)
  }
  function key(e){
    if(e.key==='Enter')e.currentTarget.blur()
    if(e.key==='Escape'){
      onChange(initial.current.value,initial.current.custom)
      setEdit(null)
    }
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      e.preventDefault()
      adjust(value+(e.key==='ArrowUp'?step:-step))
      setEdit(null)
    }
  }
  const label=name+' ('+unit()+')'
  return <div className="lg-number">
    <Tool label={t('Decrease '+name.toLowerCase(),'减少'+name)} action={()=>adjust(value-step)} disabled={value<=min}><IconMinus {...small}/></Tool>
    <input aria-label={label} min={fmt(min)} max={fmt(165)} step="any" type="number" inputMode="decimal" value={edit??fmt(value)}
      onFocus={e=>{initial.current={value,custom};e.currentTarget.select()}} onBlur={commit} onKeyDown={key} onChange={input}/>
    <Tool label={t('Increase '+name.toLowerCase(),'增加'+name)} action={()=>adjust(value+step)} disabled={value>=165}><IconPlus {...small}/></Tool>
  </div>
}

function range(size,lower=false) {
  if(lower)return fmt(usSizes[size].waistMin)+'–'+fmt(usSizes[size].waistMax)+' '+unit()
  const {min,max}=usSizes[size]
  return fmt(min)+'–'+fmt(max)+' '+unit()
}

export function Fitting({d,update,setSize,go,toast,switchKind}){
  const lower=d.kind==='pants'
  const [active,setActive]=useState(lower?'hip':'chest')
  const [guide,showGuide]=useState(false)
  const controls=useRef(null)
  const field=active==='pocket'&&!d.pocket?'chest':active
  const {size,body,dims}=d
  const ease=+(lower?dims.hip-d.bodyHip:dims.chest-body).toFixed(5)
  const suggested=lower?recommendPants(d.bodyWaist,d.bodyHip):recommend(body)
  const form=usSizes[size],reference=lower?form.waist:form.body
  const canReset=lower?fmt(reference)!==fmt(d.bodyWaist)||fmt(form.hip)!==fmt(d.bodyHip):fmt(reference)!==fmt(body)
  const selectField=useCallback(k=>{
    setActive(k==='pocket'&&!d.pocket?'chest':k)
    // Keep a picked garment area editable when the notes or body controls are open.
    controls.current?.scrollIntoView({block:'nearest',inline:'nearest'})
  },[d.pocket])
  return <div className="lg-root lg-fitting">
    <section className="lg-live" aria-label={t('3D fitting','3D 试穿')}>
      <LiveFit d={d} field={field} selectField={selectField}/>
    </section>
    <aside className="lg-panel" aria-label={t('Fit settings','试穿参数')}>
      <section className="lg-garment">
        <div className="lg-heading">
          <GarmentChoice d={d} switchKind={switchKind}/>
          <button className="lg-guide" aria-haspopup="dialog" onClick={()=>showGuide(true)}><IconRulerMeasure {...small}/>{t('Size guide','尺码表')}</button>
        </div>
        <div className="lg-choice lg-sizes" role="group" aria-label={t('US size','美版尺码')}>
          {allSizes.map(s=><button type="button" key={s} onClick={()=>setSize(s)} aria-pressed={size===s}
            className={changedSize(d,s)?'lg-changed':''} title={(lower?t('Body waist','人体腰围'):t('Body chest','人体胸围'))+' · '+range(s,lower)}>{s}</button>)}
        </div>
        <div className={'lg-ease'+(ease<=0?' lg-warning':'')} aria-live="polite" aria-atomic="true">
          <div><span>{lower?t('Waist ease','腰围松量'):t('Garment chest','成衣胸围')}</span><strong>{lower?signed(dims.waist-d.bodyWaist):fmt(dims.chest)} <small>{unit()}</small></strong></div>
          <div><span>{lower?t('Hip ease','臀围松量'):t('Chest ease','胸围松量')}</span><strong>{signed(ease)} <small>{unit()}</small></strong></div>
          {ease<=0&&<p>{lower?t('No hip ease. Widen the seat or try a larger size.','臀围无松量，建议放宽臀围或试大一码。'):t('No chest ease. Add room at the chest or try a larger size.','胸围无松量，建议放宽胸围或试穿大一码。')}</p>}
        </div>
      </section>
      <section className="lg-tune" ref={controls} aria-label={t('Adjust size '+size,'调整 '+size+' 码')}>
        <FitControls d={d} update={update} toast={toast} field={field} selectField={selectField}/>
      </section>
      <section className="lg-body">
        {lower?<>{[['bodyWaist',t('Body waist','人体腰围')],['bodyHip',t('Body hip','人体臀围')]].map(([key,label])=>
        <div className="lg-line" key={key}>
         <span>{label} · {unit()}</span>
         <ChestInput key={unit()} name={label} min={key==='bodyWaist'?54:66} value={d[key]} custom={!!d.bodyCustom} onChange={(n,bodyCustom)=>update({[key]:n,bodyCustom})}/>
        </div>)}</>:
        <div className="lg-line">
          <span>{t('Body chest','人体胸围')} · {unit()}</span>
          <ChestInput key={unit()} value={body} custom={!!d.bodyCustom} onChange={(body,bodyCustom)=>update({body,bodyCustom})}/>
        </div>}
        <div className="lg-range">
          <span>{lower?t('US '+size+' waist','美码 '+size+' 腰围'):t('US '+size+' range','美码 '+size+' 适合胸围')}</span><span>{range(size,lower)}</span>
        </div>
        {canReset&&<div className="lg-size-help">
          {suggested && suggested!==size
            ? <button type="button" onClick={()=>setSize(suggested)}>{t('Try US '+suggested,'试穿美码 '+suggested)}</button>
            : <span>{suggested?t('Within range','符合参考尺码'):t('Outside chart','超出参考范围')}</span>}
          <button type="button" onClick={()=>update(lower?{bodyWaist:reference,bodyHip:form.hip,bodyCustom:false}:{body:reference,bodyCustom:false})}>{t('Use '+size+' body','使用 '+size+' 码人台')} · {fmt(reference)} {unit()}</button>
        </div>}
        <p className="lg-hint">{t('Changing sizes keeps the same dress form.','切换成衣尺码时，人台尺寸保持不变。')}</p>
        <button type="button" className="lg-adjust" onClick={()=>go(2)}><IconScissors {...small}/>{t('Adjust US '+size+' pattern','调整美码 '+size+' 纸样')}</button>
      </section>
      <section className="lg-notes">
        <div className="lg-heading"><h2><label htmlFor="lg-notes">{t('Fit notes','打样备注')}</label></h2><small>{d.notes.length} / 120</small></div>
        <textarea id="lg-notes" value={d.notes} maxLength={120}
          rows={4} placeholder={lower?t('Check the rise and pant length on the first sample.','首样请核对前裆和裤长。'):t('Check sleeve length and hem position on the first sample.','例如，首样请核对袖长和下摆位置。')} onChange={e=>update({notes:e.target.value})}/>
        <p className="lg-hint">{t('These notes appear in the sample tech pack.','备注会同步到工厂打样资料。')}</p>
      </section>
    </aside>
    {guide&&<SizeGuide d={d} setSize={setSize} close={()=>showGuide(false)}/>}
  </div>
}

export function Photo({d,update,toast}){
  const [preparing,setPreparing]=useState(false)
  const [pixels,setPixels]=useState('')
  const view=d.photo, ratio=d.ratio, photoViews=photoAngles(d)
  const product=photoViews.length-1
  const lastAngle=useRef(view===product?0:view)
  const select=i=>{
    if(i!==product)lastAngle.current=i
    update({photo:i})
  }
  useEffect(()=>{
    let stale=false
    setPixels('')
    studio(d,view,ratio).then(c=>{if(!stale)setPixels(c.width+' × '+c.height+' px')}).catch(()=>{})
    return ()=>{stale=true}
  },[d.color,view,ratio])
  async function download(){
    setPreparing(true)
    try{
      const canvas = await studio(d,view,ratio)
      const blob = await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.95))
      if(!blob)throw Error()
      saveFile(blob,[d.code,colors[d.color],photoViews[view],ratio.replace(':','x')].join('-')+'.jpg')
      toast(t('Downloading '+photoViews[view].toLowerCase()+' photo as JPG','已生成'+photoViews[view]+'样图，正在下载 JPG'))
    }catch{
      toast(t('Could not export the photo. Please try again.','图片导出失败，请重试'))
    }finally{setPreparing(false)}
  }
  return <div className="lg-root">
    <Gallery d={d} view={view} select={select}/>
    <aside className="lg-panel" aria-label={t('Studio settings','摄影棚参数')}>
      <section>
        <div className="lg-heading"><h2>{t('Photo studio','摄影棚')}</h2></div>
        <div className="lg-choice lg-type">
          <button type="button" aria-pressed={view!==product} onClick={()=>select(lastAngle.current)}><IconUser {...small}/>{t('Model','模特')}</button>
          <button type="button" aria-pressed={view===product} onClick={()=>select(product)}><IconHanger {...small}/>{t('Product','静物')}</button>
        </div>
        <div className="lg-product">
          <Shot d={d} view={product} alt={t('Product reference','静物参考图')}/>
          <div><b>{d.name}</b><p>{colors[d.color]} · {fabrics[d.mat].name}</p><p>{d.weight} g/m²</p></div>
        </div>
      </section>
      <section>
        <div className="lg-heading"><h2>{t('Aspect ratio','画幅')}</h2><small>{d.kind==='hoodie'?t('Center crop','居中裁切'):t('Fit to frame','完整入画')}</small></div>
        <div className="lg-choice lg-ratios">{['4:5','1:1','3:4'].map(r=>
          <button type="button" key={r} onClick={()=>update({ratio:r})} aria-pressed={r===ratio}>{r}</button>)}</div>
        <div className="lg-line"><span>{t('View','视角')}</span><strong>{photoViews[view]}</strong></div>
        <div className="lg-line"><span>{t('Image size','输出尺寸')}</span><strong>{pixels}</strong></div>
        <p className="lg-hint">{d.kind!=='hoodie'?t('Rendered from your current size, measurements and fabric.','根据当前尺码、局部调整和面料渲染。'):t('This reference shows the crop. Changes to fit or construction will not appear here.','样图用于预览构图，不随尺寸或工艺修改而变化。')}</p>
      </section>
      <section className="lg-download">
        <p><IconCheck {...small}/>{t('The tech pack JPG uses this view and crop.','资料包中的 JPG 将使用当前视角与画幅')}</p>
        <button type="button" onClick={download} disabled={preparing}><IconDownload {...small}/>{preparing?t('Exporting…','正在导出…'):t('Download JPG','下载 JPG 样图')}</button>
      </section>
    </aside>
  </div>
}
