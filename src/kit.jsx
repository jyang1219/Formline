import React,{useRef,useState,useEffect} from 'react'
import {t} from './i18n'
import {logo} from './native/icons'
import {clamp,colors,swatches} from './model'
export function Brand({home,compact=false}){
 return <button className={'brand '+(compact?'compact':'')} onClick={home} title={t('Back to design','回到设计首页')} aria-label={t('Formline home','Formline 首页')}><span className="mark" dangerouslySetInnerHTML={{__html:logo}}/><strong>Formline</strong></button>
}
export function IB({icon:Icon,label,size=19,active=false,className='',...p}){
 return <button className={'ib '+className+(active?' on':'')} title={label} aria-label={label} {...p}><Icon size={size}/></button>
}
import {IconX,IconMinus,IconPlus,IconCheck} from '@tabler/icons-react'
export function Modal({close,title,children,cls=''}) {
 const ref=useRef()
 useEffect(()=>{const cur=ref.current;cur.showModal();return()=>cur.close()},[])
 return <dialog className={'dialog '+cls} ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}>
 <section><div className="modalhead"><h2>{title}</h2><IB icon={IconX} label={t('Close','关闭')} onClick={close}/></div>{children}</section></dialog>
}
export function Numeric({value,change,label,min,max,step=.5,decimal=1}){
 const [raw,write]=useState(null)
 const clean=v=>clamp(+Number(v).toFixed(decimal),min,max)
 function finish(e){const s=e.target.value;if(raw!==null&&s!==''&&Number.isFinite(+s)&&clean(s)!==value)change(clean(s));write(null)}
 return <div className="num">
 <button aria-label={t('Decrease ','减少')+label} disabled={value<=min} onClick={()=>change(clean(value-step))}><IconMinus size={15}/></button>
 <input type="number" step={step} min={min} max={max} aria-label={label} value={raw??Number(value).toFixed(decimal)} onFocus={e=>e.target.select()} onChange={e=>{write(e.target.value);const v=+e.target.value;if(e.target.value.trim()&&v>=min&&v<=max&&v!==value&&clean(v)===v)change(v)}} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}} onBlur={finish}/>
 <button aria-label={t('Increase ','增加')+label} disabled={value>=max} onClick={()=>change(clean(value+step))}><IconPlus size={15}/></button></div>
}
export function Colors({value,choose}){
 return <div className="colors">{colors.map((k,i)=><button key={k} title={k} aria-label={k} aria-pressed={value===i} className={value===i?'picked':''} style={{backgroundColor:swatches[i],color:i===1?'#222':'white'}} onClick={()=>choose(i)}>{value===i&&<IconCheck size={15} stroke={2.2}/>}</button>)}<span>{colors[value]}</span></div>
}
export function Switch({value,change,label}){
 return <button className="switch" role="switch" aria-label={label} aria-checked={value} onClick={()=>change(!value)}><i/></button>
}
export function Tabs({labels,value,onSelect,className=''}){return <div className={'seg '+className}>{labels.map((n,i)=><button key={i} aria-pressed={i===value} className={i===value?'selected':''} onClick={()=>onSelect(i)}>{n}</button>)}</div>}
