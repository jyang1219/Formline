import React,{useState} from 'react'
import {IconCheck,IconChevronDown,IconSearch,IconColorPicker} from '@tabler/icons-react'
import {t} from './i18n.js'
import {fabrics} from './model.js'
import {fabricGroup} from './fabricLibrary.js'
import {garmentHex} from './fit3d/dye.js'
import {palette,finishPatch} from './colorway.js'
import {designAccent} from './fit3d/designColors.js'
import './finish.css'

const groups=()=>({Knit:t('Knits','针织布'),Fleece:t('Fleece','绒布'),Sweater:t('Sweater knits','毛衫针织'),Woven:t('Wovens','梭织布')})
export function FabricList({children}){
 const [query,type]=useState(''),[group,select]=useState('')
 const options=fabrics.map((f,i)=>({f,i})).filter(({f,i})=>(!group||fabricGroup(i)===group)&&
  [f.name,f.code,f.composition,f.weight,f.feel].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 return <>
  <div className="fabric-filter">
   <label><IconSearch size={16}/><input type="search" value={query} aria-label={t('Find fabrics','搜索面料')} placeholder={t('Name, fiber, GSM','名称、成分或克重')} onChange={e=>type(e.target.value)}/></label>
   <select value={group} onChange={e=>select(e.target.value)} aria-label={t('Fabric category','面料类别')}>
    <option value="">{t('All fabrics','全部面料')} ({fabrics.length})</option>
    {Object.entries(groups()).map(([k,label])=><option key={k} value={k}>{label} ({fabrics.filter((_,i)=>fabricGroup(i)===k).length})</option>)}
   </select>
  </div>
  {options.length?children(options):<div className="fabric-empty">{t('No matching fabrics','未找到匹配面料')}<button type="button" onClick={()=>{type('');select('')}}>{t('Clear filters','清除筛选')}</button></div>}
 </>
}

export function DyePicker({d,update}){
 const [draft,write]=useState(null)
 const hex=garmentHex(d).toUpperCase(),picks=palette(d.kind)
 function choose(value){
  const preset=picks.find(p=>p.hex.toUpperCase()===value.toUpperCase())
  const patch=preset?.color!=null?{color:preset.color,colorHex:undefined}:{colorHex:value.toUpperCase()}
  update(finishPatch(d,patch))
 }
 const label=t('Custom color','自定义颜色')
 function type(raw){
  const cleaned=raw.trim().replace(/^#/,'').toUpperCase()
  write(cleaned)
  if(/^[A-F\d]{6}$/.test(cleaned))choose('#'+cleaned)
 }
 function commit(){
  if(draft&&/^[A-F\d]{3}$/.test(draft))choose('#'+draft.replace(/./g,'$&$&'))
  write(null)
 }
 return <div className="dye-picker" role="group" aria-label={t('Garment color','成衣配色')}>
  <div className="dye-swatches">{picks.map(({name,hex:h})=>{
   const active=h.toUpperCase()===hex
   return <button type="button" key={h} aria-pressed={active} title={name+' · '+h.toUpperCase()} aria-label={name} onClick={()=>choose(h)} style={{background:h}}>
    {active&&<IconCheck size={13} stroke={2.5}/>}
   </button>
  })}</div>
  <div className="dye-custom">
   <label title={label}><IconColorPicker size={14}/><input type="color" value={hex} aria-label={label} onChange={e=>choose(e.target.value)}/></label>
   <span style={{background:hex}}/>
   <label>#<input type="text" aria-label={t('HEX color','HEX 色值')} spellCheck={false} autoComplete="off" maxLength={7} value={draft??hex.slice(1)}
    onChange={e=>type(e.target.value)} onFocus={e=>e.target.select()} onBlur={commit}
    aria-invalid={draft!==null&&!/^(?:[A-F\d]{3}|[A-F\d]{6})$/.test(draft)}
    onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur();if(e.key==='Escape'){write(null);e.preventDefault()}}}/></label>
  </div>
  {d.design&&d.design.panel!=='plain'&&<label className="secondary-dye" title={designAccent(d)}>
   <span style={{background:designAccent(d)}}/>{t('Accent','拼色')}
   <input type="color" aria-label={t('Accent color','拼接颜色')} value={designAccent(d)}
    onChange={e=>update(finishPatch(d,{matchDye:true,design:{...d.design,accent:e.target.value.toUpperCase()}}))}/>
  </label>}
 </div>
}

export function FinishBar({d,update,children}){
 const f=fabrics[d.mat]
 return <div className="finish-bar">
  <label className="fabric-menu">
   <span>{f.name} · {d.weight} g/m²</span><IconChevronDown size={15}/>
   <select aria-label={t('Change fabric','更换面料')} value={d.mat} onChange={e=>{
    const mat=Number(e.target.value)
    update(finishPatch(d,{mat,weight:fabrics[mat].weight}))
   }}>
    {Object.entries(groups()).map(([group,label])=><optgroup key={group} label={label}>
     {fabrics.map((m,i)=>fabricGroup(i)===group&&<option key={i} value={i}>{m.name} · {m.weight} g/m²</option>)}
    </optgroup>)}
   </select>
  </label>
  <DyePicker d={d} update={update}/>
  {children}
 </div>
}
