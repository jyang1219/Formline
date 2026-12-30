const read=key=>{try{return localStorage.getItem('formline:'+key)}catch{return null}}
const persist=(key,v)=>{try{localStorage.setItem('formline:'+key,v)}catch{/* Private browsing */}}
let locale=read('language')==='zh'?'zh':'en'
let units=['cm','in'].includes(read('units'))?read('units'):null
export const lang=()=>locale
export const t=(en,zh)=>locale==='en'?en:zh
export const unit=()=>units||t('in','cm')
export const toDisplay=cm=>unit()==='in'?cm/2.54:cm
export const fromDisplay=n=>unit()==='in'?Number(n)*2.54:Number(n)
export const fmt=cm=>toDisplay(cm).toFixed(unit()==='in'?2:1)
export const signed=cm=>Math.abs(cm)<1e-6?'0':(cm>0?'+':'−')+fmt(Math.abs(cm))
const listeners=new Set()
export const onLocale=fn=>listeners.add(fn)
export function setLanguage(l){
 locale=l==='zh'?'zh':'en'
 persist('language',locale)
 if(typeof document!=='undefined')document.documentElement.lang=t('en','zh-CN')
 for(const fn of listeners)fn()
}
export function setUnit(u){
 if(!['in','cm'].includes(u))return
 units=u
 persist('units',units)
}
if(typeof document!=='undefined')document.documentElement.lang=t('en','zh-CN')
