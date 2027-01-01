import {FinishBar} from './Finish'
import {colorName} from './colorway.js'
import {GarmentChoice} from './GarmentChoice'
import {ProductPicture} from './ProductPicture'
import {photoKey} from './fit3d/snapshot.js'
import {changeStudioMode,studioSettings,drawStudioFrame,frameSize,normalizeCrop} from './studio.js'
import {studioSource,studioJpeg} from './studioImage.js'
import React, {useRef, useState, useEffect, useLayoutEffect, useCallback} from 'react'
import {
  IconCheck, IconChevronLeft, IconChevronRight, IconDownload, IconRulerMeasure,
  IconFocus, IconScissors, IconMinus, IconPlus, IconUser, IconHanger, IconZoomIn, IconZoomOut
} from '@tabler/icons-react'
import {Picture} from './Picture.jsx'
import {LiveFit} from './fit3d/LiveFit'
import {FitControls} from './Editor.jsx'
import {SizeGuide} from './SizeGuide.jsx'
import {saveFile} from './media.js'
import {allSizes, fabrics, clamp, usSizes, recommend, recommendPants, kindName, changedSize, measuresFor} from './model.js'
import {t, unit, fmt, fromDisplay, signed} from './i18n.js'
import flatFront from './art/ft400/flat-front.webp'
import wornFront from './art/ft400/worn-front.webp'
import './look.css'

function Shot({d,view,...props}) {
  const {reference}=studioSettings(d)
  return reference?<Picture color={d.color} view={view} {...props}/>:<ProductPicture d={d} view={view} {...props}/>
}
const small = {size: 17, stroke: 1.7, 'aria-hidden': true}

function SampleViews({openLookbook}){
  return <button type="button" className="lg-sample" aria-haspopup="dialog" onClick={openLookbook}
    title={t('Compare the black 400 GSM sample flat and on a model. Sample images stay the same as you edit.','查看黑色 400 克卫衣平铺与模特上身效果。美码 M 样衣图不随编辑变化。')}>
    <span aria-hidden="true"><img src={flatFront} alt=""/><img src={wornFront} alt=""/></span>
    {t('US M sample lookbook','美码 M 样衣 · 平铺与上身')}
    <IconChevronRight {...small}/>
  </button>
}

function Tool({label, action, children, disabled = false, className = ''}){
  return <button type="button" className={'lg-tool '+className} title={label}
    aria-label={label} disabled={disabled} onClick={action}>{children}</button>
}

function Gallery({d,select,source,setCrop,failed,retry}){
  const {reference,angles:views,view,ratio}=studioSettings(d)
  const [w,h]=ratio.split(':').map(Number)
  const [drag,setDrag]=useState(null)
  const {zoom,x,y}=drag??normalizeCrop(d.photoCrop)
  const pointer=useRef(null),frame=useRef(null),preview=useRef(null),strip=useRef(null)
  const next=step=>select((view+step+views.length)%views.length)
  function reset(value=100){
    pointer.current=null
    setDrag(null)
    setCrop({zoom:value,x:0,y:0})
  }
  useLayoutEffect(()=>{
    pointer.current=null
    setDrag(null)
    const list=strip.current,item=list.children[view]
    if(!item)return
    if(item.offsetTop<list.scrollTop)list.scrollTop=item.offsetTop-4
    if(item.offsetTop+item.offsetHeight>list.scrollTop+list.clientHeight){
      list.scrollTop=item.offsetTop+item.offsetHeight-list.clientHeight+4
    }
  },[ratio,reference,view])
  useLayoutEffect(()=>{
    if(source&&preview.current)drawStudioFrame(preview.current,source,ratio,{zoom,x,y})
  },[source,ratio,zoom,x,y])
  function down(e) {
    if(e.button!==0||!e.isPrimary||!source)return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointer.current={x:e.clientX,y:e.clientY,pan:{zoom,x,y}}
  }
  function offset(e){
    const p=pointer.current
    return normalizeCrop({zoom:p.pan.zoom,
      x:p.pan.x+(e.clientX-p.x)/Math.max(frame.current.clientWidth,1),
      y:p.pan.y+(e.clientY-p.y)/Math.max(frame.current.clientHeight,1)})
  }
  function pan(e){
    if(pointer.current&&e.isPrimary&&zoom>100)setDrag(offset(e))
  }
  function release(e){
    if(!pointer.current||!e.isPrimary)return
    const dx=e.clientX-pointer.current.x,dy=e.clientY-pointer.current.y
    if(zoom>100)setCrop(offset(e))
    pointer.current=null
    setDrag(null)
    if(zoom===100&&Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy))next(dx<0?1:-1)
  }
  function keyboard(e) {
    const shift={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
    if(e.key==='Escape'){reset();return}
    if(!shift)return
    e.preventDefault()
    if(zoom>100)setCrop({zoom,x:x+shift[0]*.04,y:y+shift[1]*.04})
    else if(shift[0])next(shift[0])
  }
  const label=reference?t('Reference','棚拍参考图'):t('3D render','3D 渲染')
  const alt=[colorName(d)+' '+kindName(d.kind),views[view],label].join(' · ')
  const hint=zoom===100?t('Use the left and right arrows to change views.','左右键切换视角。'):t('Drag or use arrow keys to adjust your crop.','拖动或按方向键调整裁切。')
  return <section className="lg-stage" aria-label={t('Studio preview','摄影棚预览')}>
    <header className="lg-stage-top">
      <div>
        <h2>{t('Photo preview','成片预览')}</h2>
        <span>{label}</span>
      </div>
      <div className="lg-zoom">
        <Tool label={t('Zoom out','缩小预览')} action={()=>reset(zoom-25)} disabled={zoom===100}><IconZoomOut {...small}/></Tool>
        <button type="button" title={t('Reset crop','还原裁切')} onClick={()=>reset()}>{zoom}%</button>
        <Tool label={t('Zoom in','放大预览')} action={()=>reset(zoom+25)} disabled={zoom===225||!source}><IconZoomIn {...small}/></Tool>
        <Tool label={t('Fit to view','适应视窗')} action={()=>reset()}><IconFocus {...small}/></Tool>
      </div>
    </header>
    <div className="lg-stage-main">
      <nav className="lg-strip" ref={strip} aria-label={t('Photo angle','选择出图视角')}>
        {views.map((label,i)=><button key={i} type="button" onClick={()=>select(i)} aria-pressed={view===i}>
          <span style={{aspectRatio:'4/5'}}><Shot d={d} view={i} alt=""/></span>
          {label}
        </button>)}
      </nav>
      <div className="lg-mount">
        <div className="lg-frame" ref={frame} role="group" tabIndex={0} aria-label={alt+' · '+hint}
          data-zoomed={zoom>100} onKeyDown={keyboard}
          style={{'--lg-aspect':w/h,aspectRatio:w+'/'+h}}
          onPointerDown={down} onPointerMove={pan} onPointerUp={release}
          onPointerCancel={()=>{pointer.current=null;setDrag(null)}}
          onDoubleClick={()=>{if(source)reset(zoom===100?175:100)}}>
          {source?<canvas className="lg-visual" ref={preview} role="img" aria-label={alt}/>:
            <div className="lg-render-state" role="status">{failed?
              <button onClick={retry}>{t('Retry preview','重试预览')}</button>:
              t('Preparing image…','正在生成图片…')}</div>}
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

export function Fitting({d,update,setSize,go,toast,switchKind,openLookbook}){
  const lower=d.kind==='pants'
  const [active,setActive]=useState(lower?'hip':'chest')
  const [guide,showGuide]=useState(false)
  const controls=useRef(null)
  const labels=measuresFor(d)
  const field=labels[active]&&(active!=='pocket'||d.pocket)?active:lower?'hip':'chest'
  const {size,body,dims}=d
  const ease=+(lower?dims.hip-d.bodyHip:dims.chest-body).toFixed(5)
  const suggested=lower?recommendPants(d.bodyWaist,d.bodyHip):recommend(body)
  const form=usSizes[size],reference=lower?form.waist:form.body
  const canReset=d.bodyCustom||(lower?fmt(reference)!==fmt(d.bodyWaist)||fmt(form.hip)!==fmt(d.bodyHip):fmt(reference)!==fmt(body))
  const selectField=useCallback(k=>{
    setActive(k==='pocket'&&!d.pocket?'chest':k)
    // Keep a picked garment area editable when the notes or body controls are open.
    controls.current?.scrollIntoView({block:'nearest',inline:'nearest'})
  },[d.pocket])
  return <div className="lg-root lg-fitting">
    <section className="lg-live" aria-label={t('3D fitting','3D 试穿')}>
      <LiveFit d={d} field={field} selectField={setActive} edit={update} toast={toast}/>
    </section>
    <aside className="lg-panel" aria-label={t('Fit settings','试穿参数')}>
      <section className="lg-garment">
        <div className="lg-heading">
          <GarmentChoice d={d} switchKind={switchKind}/>
          <button className="lg-guide" aria-haspopup="dialog" onClick={()=>showGuide(true)}><IconRulerMeasure {...small}/>{t('Size guide','尺码表')}</button>
          {d.kind==='hoodie'&&<SampleViews openLookbook={openLookbook}/>}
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
      <section><FinishBar d={d} update={update}/></section>
      <section className="lg-tune" ref={controls} aria-label={t('Adjust size '+size,'调整 '+size+' 码')}>
        {d.kind==='hoodie'&&<div className="lg-zones" role="group" aria-label={t('Quick adjustments','快速调节')}>
          {[['chest',t('Chest','胸围')],['shoulder',t('Shoulder','肩宽')],['sleeve',t('Sleeve','袖长')],['length',t('Length','衣长')],['hem',t('Hem','下摆')]].map(([key,label])=>
            <button type="button" key={key} aria-pressed={field===key} onClick={()=>selectField(key)}
              title={labels[key][0]+' · '+fmt(dims[key])+' '+unit()} className={d.offsets?.[size]?.[key]?'lg-changed':''}>{label}</button>)}
        </div>}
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
        <p className="lg-hint">{d.bodyCustom?t('Your measurements stay fixed across garment sizes.','切换成衣尺码时保留自定义人台。'):t('The form follows the US garment size. Enter your measurements to keep a custom form.','人台随美码自动切换。输入个人净尺寸可固定自定义人台。')}</p>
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

export function Photo({d,update,toast,openLookbook}){
  const [preparing,setPreparing]=useState(false)
  const [image,setImage]=useState(null),[attempt,tryAgain]=useState(0)
  const {reference,view,ratio,angles,product}=studioSettings(d)
  const {zoom}=normalizeCrop(d.photoCrop)
  const key=JSON.stringify([reference,photoKey(d,view,ratio),attempt])
  const source=image?.key===key?image.source:null
  const failed=image?.key===key&&image.failed
  const dimensions=source&&frameSize(source,ratio)
  const lastAngle=useRef(view===product?0:view)
  function select(i){
    if(i===view)return
    if(i!==product)lastAngle.current=i
    update({photo:i,photoCrop:undefined})
  }
  function chooseMode(mode){
    const patch=changeStudioMode(d,mode)
    if(patch.studioMode===(reference?'reference':'3d'))return
    lastAngle.current=view===product?changeStudioMode({...d,photo:lastAngle.current},mode).photo:patch.photo
    update(patch)
  }
  function setCrop(value){
    const crop=normalizeCrop(value)
    update({photoCrop:crop.zoom>100?crop:undefined})
  }
  useEffect(()=>{
    let stale=false
    studioSource(d).then(source=>{if(!stale)setImage({key,source})})
      .catch(()=>{if(!stale)setImage({key,failed:true})})
    return ()=>{stale=true}
  },[key])
  async function download(){
    if(!source||preparing)return
    setPreparing(true)
    try{
      const blob=await studioJpeg(d,source)
      const mode=reference?'Reference':'3D-US-'+d.size
      saveFile(blob,[d.code,mode,colorName(d),angles[view],ratio.replace(':','x')].join('-')+'.jpg')
      toast(t('Downloading '+angles[view].toLowerCase()+' photo as JPG','已生成'+angles[view]+'样图，正在下载 JPG'))
    }catch{
      toast(t('Could not export the photo. Please try again.','图片导出失败，请重试'))
    }finally{setPreparing(false)}
  }
  return <div className="lg-root lg-studio">
    <Gallery d={d} select={select} source={source} setCrop={setCrop} failed={failed} retry={()=>tryAgain(n=>n+1)}/>
    <aside className="lg-panel" aria-label={t('Studio settings','摄影棚参数')}>
      <section>
        <div className="lg-heading"><h2>{t('Photo studio','摄影棚')}</h2>
         {d.kind==='hoodie'&&!d.design&&!d.colorHex&&<div className="lg-source" role="group" aria-label={t('Image source','出图来源')}>
          <button type="button" aria-pressed={!reference} onClick={()=>chooseMode('3d')}>{t('3D fit','3D 试穿')}</button>
          <button type="button" aria-pressed={reference} onClick={()=>chooseMode('reference')}>{t('Reference','参考图')}</button>
         </div>}
        </div>
        <div className="lg-choice lg-type">
          <button type="button" aria-pressed={view!==product} onClick={()=>select(lastAngle.current)}><IconUser {...small}/>{t('Model','模特')}</button>
          <button type="button" aria-pressed={view===product} onClick={()=>select(product)}><IconHanger {...small}/>{t('Product','静物')}</button>
        </div>
        <div className="lg-product">
          <Shot d={d} view={product} alt={t('Product view','单品图')}/>
          <div><b>{reference?t('Hoodie reference','卫衣棚拍参考图'):d.name}</b>
            <p>{reference?colorName(d):colorName(d)+' · '+fabrics[d.mat].name}</p>
            {reference?<p>{t('Preset image. Fit edits are excluded.','预置样图，不反映尺寸及工艺调整。')}</p>:<p>US {d.size} · {d.weight} g/m²</p>}
          </div>
        </div>
        {d.kind==='hoodie'&&<SampleViews openLookbook={openLookbook}/>}
      </section>
      <section><FinishBar d={d} update={update}/></section>
      <section>
        <div className="lg-heading"><h2>{t('Aspect ratio','画幅')}</h2><small>{zoom>100?t('Crop ','裁切 ')+zoom+'%':reference?t('Center crop','居中裁切'):t('Fit to frame','完整入画')}</small></div>
        <div className="lg-choice lg-ratios">{['4:5','1:1','3:4'].map(r=>
          <button type="button" key={r} onClick={()=>{if(r!==ratio)update({ratio:r,photoCrop:undefined})}} aria-pressed={r===ratio}>{r}</button>)}</div>
        <div className="lg-line"><span>{t('View','视角')}</span><strong>{angles[view]}</strong></div>
        <div className="lg-line"><span>{t('Image size','输出尺寸')}</span><strong>{dimensions?dimensions.width+' × '+dimensions.height+' px':'—'}</strong></div>
        <p className="lg-hint">{zoom>100?t('Drag the image to frame your shot. Tap the percentage to reset.','拖动图片调整构图，点击缩放百分比可重置。'):t('Zoom in to crop. Changing the view or ratio resets the crop.','放大后可拖动裁切。切换视角或画幅会重置裁切。')}</p>
      </section>
      <section className="lg-download">
        <p><IconCheck {...small}/>{t('The tech pack JPG uses this view and crop.','资料包中的 JPG 将使用当前视角与裁切。')}</p>
        <button type="button" onClick={download} disabled={preparing||!source}><IconDownload {...small}/>{preparing?t('Exporting…','正在导出…'):t('Download JPG','下载 JPG 样图')}</button>
      </section>
    </aside>
  </div>
}
