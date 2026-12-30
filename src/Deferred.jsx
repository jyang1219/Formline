import React,{lazy,Suspense} from 'react'
import {t} from './i18n.js'

// Keep 3D and PDF generation out of the initial design page. A failed
// network request should leave navigation and all local projects available.
class DownloadBoundary extends React.Component{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){
  if(!this.state.failed)return this.props.children
  return <div role="alert" className="module-status">
   <p>{t('This view could not open. Check your connection and reload.','此视图未能打开，请检查网络后重新加载。')}</p>
   <button type="button" className="btn" onClick={()=>location.reload()}>{t('Reload','重新加载')}</button>
  </div>
 }
}
export function deferred(load,name,thumbnail=false){
 const View=lazy(()=>load().then(m=>({default:m[name]})))
 return function Deferred(props){
  const loading=thumbnail?<div className={'picture '+(props.className||'')} aria-busy="true"/>:
   <div role="status" className="module-status"><span aria-hidden="true"/>{t('Opening workspace…','正在打开工作台…')}</div>
  return <DownloadBoundary><Suspense fallback={loading}><View {...props}/></Suspense></DownloadBoundary>
 }
}
