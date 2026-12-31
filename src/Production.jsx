import {colorName} from './colorway.js'
import React, {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {
  IconArrowRight,IconChevronLeft,IconChevronRight,IconMinus,IconPlus,IconMaximize,
  IconArrowsHorizontal,IconDownload,IconFileTypePdf,IconCircleCheck,IconFileZip,
  IconLoader2,IconLock,IconInfoCircle,IconTable,IconPhoto,IconVectorBezier2,IconReload
} from '@tabler/icons-react'
import {gradeWarnings,requiresQuote,quoteNote,detailReview} from './model.js'
import {IB,Modal,Numeric} from './kit.jsx'
import {ProductPicture} from './ProductPicture.jsx'
import {allSizes,clamp,cost,fabrics,forSize} from './model.js'
import {t,lang,unit} from './i18n.js'
import {studioSettings,normalizeCrop} from './studio.js'
import {saveFile} from './media.js'
import {makePack,makePdf,pageCanvas} from './pack.js'
import './production.css'

const pageTitles = () => [
  t('Overview','款式说明'), t('Size chart','尺寸与放码'), t('Materials','物料与成本'),
  t('Sewing & QC','工艺与质检'), t('Patterns','纸样与复核')
]
const price = n => '¥'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const fileCount = count => t(count===1?'1 file':count+' files',count+' 份文件')

function exportOptions(d) {
  const {reference,angles,view,ratio}=studioSettings(d)
  const {zoom}=normalizeCrop(d.photoCrop)
  const shot=[reference?colorName(d):('US '+d.size),angles[view],ratio]
  if(zoom>100)shot.push(zoom+'%')
  return [
    ['pdf',IconFileTypePdf,'PDF',t('Sample tech pack','打样工艺单'),t('5 A4 pages with fit notes','5 页 A4 文档，含试穿批注')],
    ['sizes',IconTable,'CSV',t('Size chart','尺寸规格表'),t('Measurements, methods and tolerances','成衣尺寸、测量方法及公差')+' · '+unit()],
    ['bom',IconTable,'CSV',t('Bill of materials','物料清单'),t('Usage and cost per piece','单件用量与成本估算')+' · '+d.size+' · CNY'],
    ['pattern',IconVectorBezier2,'DXF',t('Reference patterns','参考纸样'),
      fileCount(d.sizes.length)+' · mm · Pattern.dxf ('+d.size+')'],
    ['photo',IconPhoto,'JPG',reference?t('Studio reference','棚拍参考图'):t('3D garment render','3D 样衣渲染图'),shot.join(' · ')]
  ]
}

// Generate small thumbnails one at a time. Never retain five print-size canvases.
function Thumbnail({d,index}) {
  const canvas=useRef(null)
  const key = [lang(),unit(),d.kind,d.name,d.code,d.color,d.colorHex,d.mat,d.weight,d.size,d.sizes,d.seam,d.embroidery,
    d.pocket,JSON.stringify(d.design),JSON.stringify(d.dims),index===1?JSON.stringify(d.offsets):'',index===0||index===2?d.qty:'',index===0||index===3?[d.body,d.bodyWaist,d.bodyHip]:'',index===3?[d.notes,d.instructions]:''].join('|')
  useEffect(()=>{
    let alive=true
    const paint=async()=>{
      if(!canvas.current?.offsetWidth)return
      try {
        const page=await pageCanvas(d,index)
        if(alive && canvas.current){
          const node=canvas.current, ctx=node.getContext('2d')
          ctx.imageSmoothingQuality='high'
          ctx.drawImage(page,0,0,node.width,node.height)
        }
        page.width=0
      }catch{/* The selected page provides a retry action if rendering fails. */}
    }
    const desktop=window.matchMedia('(min-width: 761px)')
    const timer=setTimeout(paint,140+index*70)
    desktop.addEventListener('change',paint)
    return()=>{alive=false;clearTimeout(timer);desktop.removeEventListener('change',paint)}
  },[key])
  return <canvas aria-hidden="true" width="126" height="178" ref={canvas}/>
}

function DocumentViewer({d,page,select}) {
  const viewport=useRef(null),sheet=useRef(null)
  const pages=pageTitles(),language=lang(),units=unit()
  const [measure,setMeasure]=useState({w:0,h:0})
  const [zoom,setZoom]=useState('fit')
  const [failed,setFailed]=useState(false)
  const [retry,setRetry]=useState(0)
  useLayoutEffect(()=>{
    const node=viewport.current
    const resize=()=>setMeasure({w:node.offsetWidth,h:node.offsetHeight})
    const ro=new ResizeObserver(resize)
    ro.observe(node)
    resize()
    return()=>ro.disconnect()
  },[])
  const w=Math.max(100,measure.w-46)
  const width=zoom==='fit'?Math.min(w,(measure.h-36)*210/297):zoom==='width'?w:zoom*8
  const percent=Math.max(1,Math.round(width/8))
  const magnify=step=>setZoom(clamp(percent+step,20,225))
  useLayoutEffect(()=>{
    if(!viewport.current)return
    const frame=viewport.current
    frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2
    frame.scrollTop=0
  },[page,zoom])
  useEffect(()=>{
    let alive=true
    const node=sheet.current
    setFailed(false)
    const id=[page,language,units,d.code,d.kind,d.size].join(':')
    const newPage=node.dataset.rendered!==id
    if(newPage)node.replaceChildren()
    const timer=setTimeout(async()=>{
      try {
        const canvas=await pageCanvas(d,page)
        if(!alive){canvas.width=0;return}
        canvas.setAttribute('role','img')
        canvas.setAttribute('aria-label',d.name+' · '+pages[page]+t(', page '+(page+1),'，第 '+(page+1)+' 页'))
        const prev=node.firstChild
        node.replaceChildren(canvas)
        if(prev)prev.width=0
        node.dataset.rendered=id
      } catch {if(alive){node.replaceChildren();setFailed(true)}}
    },newPage?0:120)
    return()=>{alive=false;clearTimeout(timer)}
  },[page,retry,d,language,units])
  return <section className="pr-doc" aria-label={t('Tech pack preview','工艺单预览')}>
    <div className="pr-tools">
      <IB icon={IconChevronLeft} size={17} label={t('Previous page','上一页')} disabled={!page} onClick={()=>select(page-1)}/>
      <span className="pr-page" aria-live="polite">{page+1} <em>/</em> {pages.length}</span>
      <IB icon={IconChevronRight} size={17} label={t('Next page','下一页')} disabled={page===pages.length-1} onClick={()=>select(page+1)}/>
      <span className="pr-doc-title">{pages[page]}</span>
      <div className="pr-spacer"/>
      <IB icon={IconMinus} size={16} label={t('Zoom out','缩小预览')} disabled={percent<=20} onClick={()=>magnify(-15)}/>
      <button className="pr-pct" title={t('Actual size','原始大小')} aria-label={t('Actual size','原始大小')} onClick={()=>setZoom(100)}>{percent}%</button>
      <IB icon={IconPlus} size={16} label={t('Zoom in','放大预览')} disabled={percent>=225} onClick={()=>magnify(15)}/>
      <i/>
      <IB icon={IconArrowsHorizontal} size={17} label={t('Fit width','适合宽度')} active={zoom==='width'} onClick={()=>setZoom('width')}/>
      <IB icon={IconMaximize} size={17} label={t('Fit page','适合整页')} active={zoom==='fit'} onClick={()=>setZoom('fit')}/>
    </div>
    <div className="pr-scroller" ref={viewport} tabIndex="0" aria-label={t('Scrollable preview','可滚动文档预览')}>
      <div className="pr-pad">
        {failed&&<button className="btn" onClick={()=>setRetry(v=>v+1)}><IconReload size={16}/>{t('Reload page','重新加载本页')}</button>}
        <div ref={sheet} hidden={failed} className="pr-paper" style={{width:Math.max(60,Math.round(width))}}/>
      </div>
    </div>
  </section>
}

function DraftNote({d}){
  return <div className="pr-note"><IconInfoCircle size={16}/><span>{detailReview(d)?t('Base patterns only. Have a patternmaker draft the selected details and check seam allowances before sampling.','仅含基础纸样。请版师补齐所选工艺分割并核对缝份后再打样。'):t('Draft for sampling. Have a patternmaker review it before cutting or production.','打样草案需版师复核，请勿直接裁剪或投产。')}</span></div>
}

export function Production({d,update,toast}) {
  const [page,select]=useState(0),[busy,setBusy]=useState(false)
  const cur=useRef(null)
  const pages=pageTitles(),language=lang(),allSelected=d.sizes.length===allSizes.length
  useEffect(()=>{
    const item=cur.current?.querySelector('[aria-current="page"]')
    if(!item)return
    const list=cur.current
    if(list.scrollWidth>list.clientWidth)list.scrollLeft=item.offsetLeft-(list.clientWidth-item.offsetWidth)/2
    if(list.scrollHeight>list.clientHeight){
      if(item.offsetTop<list.scrollTop)list.scrollTop=item.offsetTop
      if(item.offsetTop+item.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=item.offsetTop+item.offsetHeight-list.clientHeight
    }
  },[page,language])
  async function download(){
    if(busy)return
    setBusy(true)
    try{
      const blob=await makePdf(d)
      saveFile(blob,d.code+'-Tech-Pack.pdf')
      toast(t('Downloading the 5-page tech pack','已发起下载 · 5 页打样工艺单'))
    }catch{toast(t('Could not create the PDF. Please try again.','未能生成 PDF，请重试'))}
    finally{setBusy(false)}
  }
  function setSizes(sizes){
    update({sizes:allSizes.filter(s=>s===d.size||sizes.includes(s))})
    select(1)
  }
  function setSample(size){
    const next=forSize(d,size)
    if(d.sizes.length===1) next.sizes=[size]
    update(next)
    select(1)
  }
  return <div className="pr-work">
    <aside className="pr-list">
      <div className="pr-row pr-caption"><h2>{t('Tech pack','打样工艺单')}</h2><span>{t('5 pages','5 页')}</span></div>
      <nav aria-label={t('Tech pack pages','工艺单目录')} className="pr-index" ref={cur}>
        {pages.map((label,i)=><button type="button" aria-current={page===i?'page':undefined} key={i} onClick={()=>select(i)}>
          <Thumbnail d={d} index={i}/>
          <span><small>0{i+1}</small>{label}</span>
        </button>)}
      </nav>
      <div className="pr-list-end">
        <button className="btn" disabled={busy} onClick={download}>{busy?<IconLoader2 className="pr-spin" size={17}/>:<IconDownload size={17}/>}{busy?t('Preparing…','正在生成…'):t('Download PDF','下载 PDF')}</button>
      </div>
    </aside>
    <DocumentViewer d={d} page={page} select={select}/>
    <aside className="pr-panel">
      <div className="pr-row"><h2>{t('Sampling','打样设置')}</h2><span className="pr-tag">{t('For review','待复核')}</span></div>
      <div className="pr-garment">
        <div><ProductPicture d={d} view={4} alt={t('Garment reference','单品参考图')}/></div>
        <div><b title={d.name}>{d.name}</b><small>{colorName(d)} · {fabrics[d.mat].name} · {d.weight} g/m²</small></div>
      </div>
      <div className="pr-row pr-size-head">
        <h3>{t('Sizes to export','输出尺码')}</h3>
        <button onClick={()=>setSizes(allSelected?[d.size]:allSizes)}>
          {allSelected?t('Sample only','仅样衣码'):t('Select all','全选')}
        </button>
      </div>
      <div className="pr-sizes" role="group" aria-label={t('Sizes to export','输出尺码')}>
        {allSizes.map(size=>{
          const locked=size===d.size
          const label=locked?t('Sample size '+size+' is always included','样衣码 '+size+' 始终保留'):size
          return <button type="button" key={size} title={label} aria-label={label}
            aria-pressed={d.sizes.includes(size)} disabled={locked}
            onClick={()=>setSizes(d.sizes.includes(size)?d.sizes.filter(s=>s!==size):[...d.sizes,size])}>
            {locked&&<IconLock size={12} aria-hidden="true"/>}{size}
          </button>
        })}
      </div>
      {gradeWarnings(d).map(w=><p key={w.message} className="grade-note">{w.message}</p>)}
      <label className="pr-row pr-sample">
        <span>{t('US sample size','美版样衣码')}<small>{t('Always included','始终导出')}</small></span>
        <select value={d.size} onChange={e=>setSample(e.target.value)} aria-label={t('US sample size','美版样衣码')}>
          {allSizes.map(size=><option key={size}>{size}</option>)}
        </select>
      </label>
      <div className="pr-row pr-qty"><h3>{t('Quantity','询价数量')} <small>{t('pcs','件')}</small></h3>
        <Numeric label={t('Order quantity','询价数量')} value={d.qty} min={1} max={9999} step={1} decimal={0} change={qty=>{update({qty});select(2)}}/>
      </div>
      <div className="pr-cost">
        <div className="pr-row"><h3>{t('Cost estimate','成本估算')} <small>CNY</small></h3><button onClick={()=>select(2)}>{t('Details','查看明细')}<IconArrowRight size={14}/></button></div>
        <div className="pr-row"><span>{requiresQuote(d)?t('Unit subtotal','单件小计'):t('Unit cost','单件成本')}</span><b>{price(cost(d))}</b></div>
        <div className="pr-row"><span>{requiresQuote(d)?t('Order subtotal','订单小计'):t('Est. total','预计合计')}</span><strong>{price(cost(d)*d.qty)}</strong></div>
        <small>{t('Based on size '+d.size+'. Excludes tax and shipping.','按 '+d.size+' 码估算，不含税费及物流。')}{quoteNote(d)}</small>
      </div>
      <label className="pr-memo">
        <span className="pr-row"><b>{t('Factory notes','工厂备注')}</b><small>{d.instructions.length} / 150</small></span>
        <textarea value={d.instructions} maxLength={150} onFocus={()=>select(3)} onChange={e=>update({instructions:e.target.value})}
          placeholder={t('Send a size '+d.size+' sample with the wash shrinkage report.','例如，先寄一件 '+d.size+' 码样衣，附洗后缩率测试结果。')}/>
      </label>
      <DraftNote d={d}/>
    </aside>
  </div>
}

export function ExportDialog({d,close,go}) {
  const options=exportOptions(d)
  const fileKeys=options.map(([key])=>key)
  const [keys,setKeys]=useState(fileKeys)
  const [busy,setBusy]=useState(false),[failed,setFailed]=useState(false),[archive,setArchive]=useState(null)
  const error=failed&&t('Could not export files. Please try again.','未能导出资料包，请重试。')
  const alive=useRef(true)
  const name=d.code+'-Sample.zip'
  useEffect(()=>{alive.current=true;return()=>{alive.current=false}},[])
  function toggle(key){
    setKeys(current=>current.includes(key)?current.filter(k=>k!==key):[...current,key])
  }
  async function download(){
    if(!keys.length||busy)return
    setFailed(false)
    setBusy(true)
    try {
      const blob=archive??await makePack(d,keys)
      if(!alive.current)return
      saveFile(blob,name)
      setArchive(blob)
    } catch {setFailed(true)}
    finally {if(alive.current)setBusy(false)}
  }
  const count=keys.length+(keys.includes('pattern')?d.sizes.length-1:0)
  const allSelected=keys.length===fileKeys.length
  const size=archive&&(archive.size>=1048576?(archive.size/1048576).toFixed(1)+' MB':Math.max(1,Math.ceil(archive.size/1024))+' KB')
  return <Modal title={archive?t('Export complete','导出结果'):t('Export sample files','导出打样资料包')} cls="pr-export" close={close}>
    {archive?<div className="pr-saved">
      <IconCircleCheck size={58} stroke={1.45}/>
      <h3 role="status">{t('Your files are ready','资料包已生成')}</h3>
      <p>{t('Check your browser downloads for the ZIP file.','浏览器已发起下载，请在下载列表中查看。')}</p>
      <div className="pr-file">
        <IconFileZip size={28}/>
        <div><b>{name}</b><small>{fileCount(count)} · {size}</small></div>
        <button onClick={download}><IconDownload size={16}/>{t('Download again','再次下载')}</button>
      </div>
      <DraftNote d={d}/>
      {error&&<p className="pr-error" role="alert">{error}</p>}
      <div className="pr-actions"><button className="btn" onClick={()=>go(0)}>{t('Back home','回到首页')}</button><button className="btn primary" onClick={close}>{t('Back to project','返回项目')}</button></div>
    </div>:<>
      <div className="pr-export-caption pr-row">
        <span title={d.name}>{d.code} · {d.name}</span>
        <button disabled={busy} onClick={()=>setKeys(allSelected?[]:fileKeys)}>{allSelected?t('Clear all','取消全选'):t('Select all','全选')}</button>
      </div>
      <p className="pr-export-sizes">{t('US sizes','美版尺码')} · {d.sizes.join(' / ')}</p>
      <div className="pr-choices">
        {options.map(([key,Icon,format,label,desc])=><label key={key}>
          <input type="checkbox" disabled={busy} checked={keys.includes(key)} onChange={()=>toggle(key)}/>
          <Icon size={22}/>
          <span><b>{label}</b><small>{desc}</small></span>
          <em>{format}</em>
        </label>)}
      </div>
      <DraftNote d={d}/>
      {error&&<p className="pr-error" role="alert">{error}</p>}
      <div className="pr-actions">
        <span aria-live="polite">{count?t(fileCount(count)+' selected','已选 '+count+' 份文件'):t('Select at least one item','请至少选择一项')}</span>
        <button className="btn primary" onClick={download} disabled={busy||!count}>
          {busy?<><IconLoader2 size={17} className="pr-spin"/>{t('Preparing…','生成中…')}</>:<><IconDownload size={17}/>{t('Download ZIP','下载 ZIP')}</>}
        </button>
      </div>
    </>}
  </Modal>
}
