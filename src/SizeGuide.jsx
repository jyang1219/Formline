import React,{useState} from 'react'
import {IconCheck} from '@tabler/icons-react'
import {Modal} from './kit'
import {fmt,t,unit,fromDisplay} from './i18n'
import {sizeValue,recommend,recommendPants,allSizes,usSizes,sizeSource,measuresFor} from './model'
import './sizeguide.css'

function cm(raw,reference){
  if(!raw.trim())return undefined
  // Reopening the guide should not accumulate rounding from display units.
  for(const value of [reference,54,66,165])if(+raw===+fmt(value))return value
  return +fromDisplay(raw).toFixed(6)
}

function BodyInput({label,reference,value,onChange,valid}){
  return <label>
    <span>{label}</span>
    <input aria-label={label} aria-invalid={!valid} type="number" inputMode="decimal" step="any" min="0"
      value={value} placeholder={fmt(reference)} onChange={e=>onChange(e.target.value)} onFocus={e=>e.target.select()}/>
    {unit()}
  </label>
}

const range=(a,b)=>fmt(a)+'–'+fmt(b)

export function SizeGuide({d,setSize,close}){
 const pants=d.kind==='pants',measures=measuresFor(d),ref=usSizes[d.size]
 const waistRef=d.bodyWaist??ref.waist,hipRef=d.bodyHip??ref.hip
 const [waistRaw,typeWaist]=useState(()=>fmt(waistRef))
 const [hipRaw,typeHip]=useState(()=>fmt(hipRef))
 const [chestRaw,typeChest]=useState(d.bodyCustom?fmt(d.body):'')
 const [field,choose]=useState(pants?'waist':'chest')
 const waist=cm(waistRaw,waistRef),hip=cm(hipRaw,hipRef),chest=cm(chestRaw,d.body)
 const validWaist=waist>=54&&waist<=165,validHip=hip>=66&&hip<=165
 const validChest=!chestRaw||chest>=66&&chest<=165
 const valid=pants?validWaist&&validHip:validChest
 const suggestion=pants?recommendPants(waist,hip):recommend(chest)
 let status=suggestion?t('Suggested ','建议 ')+suggestion:t('Outside this range','超出尺码表范围')
 if(!pants&&!chestRaw)status=t('Measure around the fullest part.','沿胸部最丰满处量一圈。')
 if(!valid){
   const min=pants&&!validWaist?54:66
   const label=pants?(!validWaist?t('Waist','腰围'):t('Hip','臀围')):t('Chest','胸围')
   status=label+' · '+range(min,165)+' '+unit()
 }
 const cols=pants?['waist','hip','inseam']:['chest','length','shoulder','sleeve']
 if(!cols.includes(field))cols[cols.length-1]=field
 const names=pants?{waist:t('Pant waist','成衣腰围'),hip:t('Pant hip','成衣臀围')}:
   {chest:t('Garment chest','成衣胸围'),length:t('Length','衣长'),shoulder:t('Shoulder','肩宽'),sleeve:t('Sleeve','袖长')}
 const options=Object.keys(measures).filter(k=>d.pocket||k!=='pocket')
 function select(s){
   if(!valid)return
   const changed=waist!==waistRef||hip!==hipRef
   const values=pants?(changed||d.bodyCustom?{bodyWaist:waist,bodyHip:hip}:undefined):chest
   setSize(s,values)
   close()
 }
 const sizeTitle=pants?t('US unisex pants size guide','美版中性裤装尺码表'):t('US unisex size guide','美版中性上装尺码表')
 return <Modal title={sizeTitle} close={close} cls={'sizeguide'+(pants?' sg-pants':'')}>
  <div className="sg-find">
   {pants?<>
    <BodyInput label={t('Your waist','你的净腰围')} reference={waistRef} valid={validWaist} value={waistRaw} onChange={typeWaist}/>
    <BodyInput label={t('Your hip','你的净臀围')} reference={hipRef} valid={validHip} value={hipRaw} onChange={typeHip}/>
   </>:<BodyInput label={t('Your chest','你的净胸围')} reference={d.body} valid={validChest} value={chestRaw} onChange={typeChest}/>}
   <strong className={suggestion?'sg-suggestion':''} aria-live="polite">{status}</strong>
  </div>
  <p>{pants?t('Choose a size for its matching form. Edit your waist or hips to keep a custom form across sizes.',
    '点选尺码会同步切换对应人台。填写自己的净腰围或净臀围后，换码时会保留个人围度。'):
    chestRaw?t('Choose a size to use this chest measurement for fitting.','选择下方尺码后，试穿时将使用这个净胸围。'):
    t('Choose a row to switch both garment and form. Enter your chest above to keep a custom form.','点选尺码同步切换样衣和人台。填写个人净胸围后，换码时会保留个人围度。')}</p>
  <label className="sg-compare">{t('Compare','对比部位')}<select value={field} onChange={e=>choose(e.target.value)}>
   {options.map(k=><option key={k} value={k}>{names[k]||measures[k][0]}</option>)}
  </select></label>
  <div className="sg-table">
   <div className="sgcols">
    <span>{t('Size','尺码')}</span>
    {pants?<><span className="sg-waist">{t('Body waist','净腰围')}</span><span className="sg-hip">{t('Body hip','净臀围')}</span></>:<span>{t('Body chest','净胸围')}</span>}
    {cols.map(k=><span key={k} className={k===field?'sg-key':'sg-other'}>{names[k]||measures[k][0]}</span>)}
   </div>
   {allSizes.map(s=>{
    const r=usSizes[s]
    return <button type="button" key={s} className={'sgcols'+(suggestion===s?' suggested':'')} disabled={!valid}
      aria-pressed={s===d.size} onClick={()=>select(s)}>
     <b>{s}{s===d.size&&<IconCheck size={14}/>}</b>
     {pants?<><span className="sg-waist">{range(r.waistMin,r.waistMax)}</span><span className="sg-hip">{range(r.hipMin,r.hipMax)}</span></>:<span>{range(r.min,r.max)}</span>}
     {cols.map(k=><span className={(field===k?'sg-key ':'sg-other ')+(d.offsets?.[s]?.[k]?'modified':'')} key={k}>{fmt(sizeValue(d,k,s))}</span>)}
    </button>
   })}
  </div>
  <p className="note">{t('All values in '+unit()+'. Body ranges follow the ','当前单位为 '+unit()+'。人体尺寸参考 ')}
   <a href={sizeSource} target="_blank" rel="noreferrer">{t('Nike US unisex chart','Nike 美版中性尺码表')}</a>
   {pants?t('. When waist and hip suggest different sizes, the larger size is shown. Compare with your edited garment measurements.',
    '。腰围和臀围对应不同尺码时，推荐其中较大一码。请同时参考调整后的成衣尺寸。'):
    t('. Fit varies by brand. The suggested size is based on body chest only.','。不同品牌的版型可能不同。建议码仅依据净胸围计算。')}</p>
 </Modal>
}
