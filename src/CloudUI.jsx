import React,{useEffect,useRef,useState} from 'react'
import {
 IconAlertTriangle,IconCheck,IconCloud,IconCloudCheck,IconCloudExclamation,IconCloudLock,IconCloudOff,
 IconCloudUp,IconCopy,IconEye,IconEyeOff,IconLoader2,IconRefresh,IconTrash
} from '@tabler/icons-react'
import {Modal} from './kit.jsx'
import {t} from './i18n.js'
import './cloud.css'

const title=()=>t('Cloud sync','云同步')
function status(cloud){
 if(cloud.busy||cloud.state==='working')return ['working',IconLoader2,t('Syncing…','正在同步…')]
 if(!cloud.active)return ['off',IconCloud,title()]
 if(cloud.state==='offline')return ['offline',IconCloudOff,t('Offline','已离线')]
 if(cloud.error||cloud.state==='error')return ['error',IconCloudExclamation,t('Sync paused','同步暂停')]
 if(cloud.state==='synced'&&cloud.conflicts>0)return ['review',IconCloudExclamation,t('Review copies','核对副本')]
 if(cloud.state==='synced')return ['synced',IconCloudCheck,t('Synced','已同步')]
 return ['pending',IconCloudUp,t('Changes pending','等待同步')]
}

function errorText(key){
 return ({
  wrong:t('Paste the entire private code, including FL1. at the start.','请粘贴完整的私密同步码，包括开头的 FL1.。'),
  missing:t('No cloud library was found for this code. Check it on a connected device.','未找到此同步码对应的云端项目库。请在已连接的设备上核对。'),
  revoked:t('This code has been revoked. Local copies are still available.','此同步码已作废。本机副本仍可使用。'),
  full:t('This library exceeds the sync limit of about 4.5 MiB before encryption. Back up large projects before removing them.','此项目库超过了加密前约 4.5 MiB 的同步上限。请先备份较大的项目，再移除它们。'),
  storage:t('This browser could not save your data. Download your projects and check your storage settings.','此浏览器无法保存数据。请下载项目备份并检查存储设置。'),
  invalid:t('The project data could not be verified. Check your saved copies before retrying.','项目数据未通过验证。请检查已保存的副本后再重试。'),
  network:t('Could not reach the cloud. Check your connection and try again.','无法连接云端。请检查网络后重试。'),
  unsupported:t('Use a current browser and open the secure HTTPS website to sync.','请用新版浏览器打开 HTTPS 安全网址进行同步。'),
  changed:t('The library changed during sync. Retry to merge the latest edits.','同步期间项目库有新的更改。请重试以合并最新内容。')
 })[key]||t('Sync paused. Please try again.','同步已暂停，请重试。')
}

function detail(cloud){
 if(cloud.state==='offline')return t('Sync will resume when you reconnect.','网络恢复后将继续同步。')
 if(cloud.state==='pending')return t('Waiting to sync your latest changes.','正在等待同步最新修改。')
 if(!cloud.last)return t('All projects and reference images sync automatically.','所有项目和参考图都会自动同步。')
 const date=new Date(cloud.last).toLocaleString(t('en-US','zh-CN'),{dateStyle:'medium',timeStyle:'short'})
 return t('Last synced '+date,'上次同步于 '+date)
}

export function CloudButton({cloud,open,compact=false}){
 const [state,Icon,text]=status(cloud)
 const label=state==='off'?title():title()+' · '+text
 return <button type="button" className={'cloud-button cloud-'+state+(compact?' is-compact':'')} onClick={open}
   title={label} aria-label={label} aria-haspopup="dialog">
  <Icon size={19} aria-hidden="true"/><span>{text}</span>
 </button>
}

export function CloudLibrary({cloud,open,count}){
 const [state,Icon,text]=status(cloud)
 const hint=cloud.error?errorText(cloud.error):state==='review'?
  t('Conflicting edits were saved as separate projects. Compare the copies below.','有冲突的修改已分别保存。请在下方核对各版本。'):detail(cloud)
 const total=t(count+' project'+(count===1?'':'s'),count+' 个项目')
 return <div className={'cloud-library cloud-'+state}>
  <Icon size={23} aria-hidden="true"/>
  <div><strong>{total} · {cloud.active?text:t('On this device','保存在本机')}</strong>
   <p>{cloud.active?hint:
    t('Keep projects in sync across devices or download individual .formline files.','开启云同步可在多台设备上继续设计，也可以单独下载 .formline 项目文件。')}</p>
  </div>
  <button type="button" className="btn" aria-haspopup="dialog" onClick={open}>
   {cloud.active?t('Manage sync','管理云同步'):t('Set up cloud sync','设置云同步')}
  </button>
 </div>
}

function PrivateCode({code}){
 const [revealed,show]=useState(null),[feedback,notify]=useState('')
 const visible=revealed===code
 useEffect(()=>{show(null);notify('')},[code])
 useEffect(()=>{
  const hide=()=>{if(document.hidden){show(null);notify('')}}
  document.addEventListener('visibilitychange',hide)
  return ()=>document.removeEventListener('visibilitychange',hide)
 },[])
 useEffect(()=>{
  if(!feedback)return
  const timer=setTimeout(()=>notify(''),feedback==='copied'?2500:7000)
  return ()=>clearTimeout(timer)
 },[feedback])
 async function copy(){
  try{await navigator.clipboard.writeText(code);notify('copied')}
  catch{notify('error')}
 }
 const Toggle=visible?IconEyeOff:IconEye,Copy=feedback==='copied'?IconCheck:IconCopy
 const label=t('Private sync code','私密同步码')
 return <section className="cloud-secret">
  <h3>{label}</h3>
  <p>{t('Save this code in a safe place to connect another device. Anyone with it can read, change or delete all synced projects.','请妥善保存此码，用于连接其他设备。持码人可查看、修改或删除所有已同步项目。')}</p>
  {visible?<textarea autoFocus aria-label={label} className="field" readOnly value={code} dir="ltr" rows={2}
    spellCheck={false} onFocus={e=>e.currentTarget.select()}/>:<div className="cloud-mask" aria-hidden="true">•••• •••• •••• ••••</div>}
  <div className="cloud-controls">
   <button type="button" className="btn" aria-pressed={visible} onClick={()=>show(visible?null:code)}>
    <Toggle size={16}/>{visible?t('Hide code','隐藏同步码'):t('Show code','查看同步码')}
   </button>
   <button type="button" className="btn dark" onClick={copy} aria-live="polite">
    <Copy size={16}/>{feedback==='copied'?t('Copied','已复制'):t('Copy code','复制同步码')}
   </button>
  </div>
  {feedback==='error'&&<p className="cloud-warning" role="status">{t('Clipboard unavailable. Show the code and copy it manually.','无法访问剪贴板。请查看同步码并手动复制。')}</p>}
 </section>
}

function Connect({busy,run}){
 const [input,write]=useState('')
 return <>
  <div className="cloud-lead">
   <IconCloudLock size={24} aria-hidden="true"/>
   <div><h3>{t('One library across your devices','多台设备共用一个项目库')}</h3>
    <p>{t('Formline encrypts all projects and reference images in this browser before uploading them. Edits and deletions sync automatically.','此浏览器内的所有项目和参考图会先在本机加密，再上传到云端。编辑和删除会自动同步。')}</p>
   </div>
  </div>
  <button type="button" className="btn primary cloud-start" disabled={busy} onClick={()=>run('start')}>
   <IconCloudUp size={18}/>{t('Enable cloud sync','开启云同步')}
  </button>
  <form className="cloud-join" autoComplete="off" onSubmit={e=>{e.preventDefault();if(input.trim())run('join',input.trim())}}>
   <h3>{t('Already syncing on another device?','已在其他设备开启同步？')}</h3>
   <p id="sync-join-hint">{t('Use your own private code. Connecting merges every project and reference image on this device with the cloud library.','请使用你自己的私密同步码。连接后，本机的所有项目和参考图都会与云端项目库合并。')}</p>
   <label>{t('Private sync code','私密同步码')}
    <input type="password" className="field" dir="ltr" aria-describedby="sync-join-hint"
     autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
     placeholder={t('Paste code from your other device','粘贴另一台设备上的同步码')}
     disabled={busy} value={input} onChange={e=>write(e.target.value)}/>
   </label>
   <button type="submit" disabled={busy||!input.trim()} className="btn">{t('Connect & merge','连接并合并项目')}</button>
  </form>
 </>
}

function ConfirmAction({action,run,cancel,busy}){
 const revoke=action==='revoke'
 return <div className="cloud-confirm">
  <h3>{revoke?t('Delete the entire cloud library?','删除整个云端项目库？'):t('Disconnect this device?','断开此设备？')}</h3>
  <p>{revoke?t('This permanently deletes all cloud projects and reference images, invalidates the sync code and stops syncing on every device. Local copies stay on each device. This cannot be undone.','云端的所有项目和参考图都会永久删除，同步码将作废，所有设备都会停止同步。各设备保留本地副本。此操作无法撤销。'):
    t('This browser keeps its local projects and stops syncing. Other devices stay connected. Save the private code before disconnecting so you can reconnect.','此浏览器将保留本地项目并停止同步，其他设备不受影响。请先保存私密同步码，以便重新连接。')}</p>
  <div className="dialogbtn">
   <button type="button" className="btn" autoFocus disabled={busy} onClick={cancel}>{t('Cancel','取消')}</button>
   <button type="button" className={'btn '+(revoke?'cloud-danger':'dark')} disabled={busy} onClick={()=>run(action)}>
    {revoke?t('Delete & revoke code','删除并作废同步码'):t('Disconnect','确认断开')}
   </button>
  </div>
 </div>
}

export function CloudDialog({cloud,close}){
 const [confirm,ask]=useState(''),[notice,say]=useState(''),[waiting,wait]=useState(false)
 const lock=useRef(false)
 const [state,Icon,text]=status(cloud),busy=waiting||state==='working'
 const message=cloud.error?errorText(cloud.error):notice
 async function run(action,arg){
  if(lock.current||busy)return
  lock.current=true
  wait(true)
  say('')
  try{
   const ok=await cloud[action](arg)
   if(ok){
    ask('')
    if(action==='disconnect')say(t('Disconnected. Your local projects are still here.','设备已断开。本机项目已保留。'))
    if(action==='revoke')say(t('Cloud library deleted and sync code revoked. Local projects are still here.','云端项目库已删除，同步码已作废。本机项目已保留。'))
   }
  }catch{say(errorText('network'))}
  finally{lock.current=false;wait(false)}
 }
 useEffect(()=>{ask('')},[cloud.code,cloud.active])
 return <Modal close={close} title={title()} cls="cloud-dialog">
  {message&&!busy&&<p className={cloud.error?'cloud-warning':'cloud-notice'} role={cloud.error?'alert':'status'}>{message}</p>}
  {confirm&&cloud.active?<ConfirmAction action={confirm} run={run} busy={busy} cancel={()=>ask('')}/>:
   !cloud.active?<Connect run={run} busy={busy}/>:
   <>
    <div className={'cloud-status cloud-'+state}>
     <Icon size={25} aria-hidden="true"/>
     <div role="status"><h3>{text}</h3><p>{detail(cloud)}</p></div>
     <button type="button" className="btn" disabled={busy} onClick={()=>run('retry')}>
      <IconRefresh size={16}/>{cloud.error||state==='offline'?t('Retry','重试'):t('Sync now','立即同步')}
     </button>
    </div>
    {cloud.conflicts>0&&<p className="cloud-warning" role="status"><IconAlertTriangle size={16}/> {t('Conflicting edits were saved as separate copies. Check Projects to compare them.','同步冲突的版本已另存为副本。请到「我的项目」中核对。')}</p>}
    {cloud.code&&cloud.error!=='revoked'&&<PrivateCode code={cloud.code}/>}
    <div className="cloud-actions">
     <button type="button" disabled={busy} onClick={()=>ask('disconnect')}>{t('Disconnect this device','断开此设备')}</button>
     {cloud.error!=='revoked'&&<button type="button" disabled={busy} onClick={()=>ask('revoke')}><IconTrash size={15}/>{t('Delete cloud copy','删除云端副本')}</button>}
    </div>
   </>}
  {busy&&(!cloud.active||confirm)&&<p role="status" className="cloud-progress"><IconLoader2 size={18}/>{t('Working…','正在处理…')}</p>}
 </Modal>
}
