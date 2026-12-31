import {colorName} from '../colorway.js'
import React,{useEffect,useRef,useState} from 'react'
import {IconArrowUp,IconCheck,IconChevronDown,IconChevronUp,IconX,IconArrowBackUp,IconArrowForwardUp,IconSparkles,IconArrowsLeftRight,IconLoader2,IconMessagePlus,IconDownload} from '@tabler/icons-react'
import {t,lang} from '../i18n.js'
import {sameProject} from '../cloudMerge.js'
import {kindName,localizedProject} from '../model.js'
import {PhotoFlat} from '../design/PhotoFlat.jsx'
import {beginDesign} from '../design/choices.js'
import {starters,plan,describeChanges} from './plan.js'
import {installNative,checkNative,askNative} from './native.js'
import './panel.css'

const empty={log:[],undo:[],redo:[],draft:'',memory:{},pending:null}
const button=(Icon,title,click,disabled=false)=><button type="button" className="ib" aria-label={title} title={title} onClick={click} disabled={disabled}><Icon size={18}/></button>
const system=text=>({role:'assistant',text})
const unchanged=(a,b)=>a===b||!!(a&&b&&sameProject(a,b))
const stale=()=>t('The design changed since this preview. Please send the request again so I can use the latest version.','预览后设计已被修改。请重新发送指令，我会根据最新版本调整。')
function Preview({change,cancel,commit,staleDraft}){
 const [original,compare]=useState(false)
 const {next,base,created,all}=change
 const details=describeChanges(created?null:base,next,all)
 // New previews already show the garment, size and color beside the picture.
 const rows=created?details.slice(2):details
 const before=!created&&base
 const visible=original&&before?before:next
 return <section className="assist-preview" aria-label={t('Design preview','设计预览')}>
  <div className="assist-visual">
   <div className="picture flat-thumb"><PhotoFlat small d={visible} alt={kindName(visible.kind)+' · '+colorName(visible)+' · US '+visible.size}/></div>
   <div>
    <span className="assist-state">{created?t('New design','新款预览'):original?t('Before','原版'):t('Preview','修改预览')}</span>
    <h3>{visible.name}</h3>
    <p>{colorName(visible)} · US {visible.size}</p>
    {before&&<button type="button" aria-pressed={original} onClick={()=>compare(!original)}><IconArrowsLeftRight size={14}/>{original?t('Show preview','查看修改'):t('Show original','查看原版')}</button>}
   </div>
  </div>
  <dl>{rows.map(({label,from,to})=><div key={label}><dt>{label}</dt><dd>{from&&<><span>{from}</span> → </>}{to}</dd></div>)}</dl>
  {staleDraft&&<p className="assist-warning">{stale()}</p>}
  <div className="assist-decide"><button type="button" className="btn" onClick={cancel}>{t('Discard','放弃')}</button>
   <button type="button" className="btn primary" disabled={staleDraft||!rows.length} onClick={commit}><IconCheck size={17}/>{created?t('View 2D designs','查看 2D 方案'):t('Apply changes','应用修改')}</button></div>
 </section>
}
function suggestionsFor(d,page){
 if(!d)return starters(null)
 const fit=starters(d)[0]
 const color=d.color===2?t('Change to ivory','换成米白色'):t('Change to navy','改成藏蓝色')
 switch(page){
  case 2:return [fit,t('Compare M and L','对比 M 和 L 码'),t('Open Fitting','打开试穿')]
  case 3:return [color,t('Which fabric would you recommend?','推荐哪种面料？'),t('What does it cost?','成本是多少？')]
  case 5:return [color,t('Open Fitting','打开试穿'),t('Open Production','打开生产资料')]
  case 6:return [t('What does it cost?','成本是多少？'),t('Set quantity to 100','订量改为 100 件'),t('Export pack','导出资料包')]
  default:return [fit,t('How much ease is there?','松量是多少？'),color]
 }
}

export function Assistant({active,close,d,page,go,exportPack,stages,home}){
 const [sessions,write]=useState({})
 const [left,move]=useState(false),[wide,expand]=useState(false)
 const [busy,working]=useState(false),[native,nativeStatus]=useState('unavailable'),[progress,download]=useState(null)
 const log=useRef(),input=useRef(),request=useRef(),composing=useRef(false)
 const id=d?.id||'home',s=sessions[id]||empty
 const pending=s.pending,invalid=!!pending&&!unchanged(pending.base,d)
 const append=(patch,key=id)=>write(all=>({...all,[key]:{...(all[key]||empty),...patch}}))
 const propose=entries=>entries.slice(-40)
 const previous=s.log.at(-1)
 // Anchor the preview to the edit that produced it so later replies stay
 // below it, even if the user asks questions before accepting the change.
 const cardIndex=pending?s.log.findLastIndex(m=>m.preview):-1
 const card=pending&&!busy?<Preview change={pending} cancel={()=>discard()} commit={()=>apply()} staleDraft={invalid}/>:null
 const suggestions=previous?.suggestions?.length?previous.suggestions:s.log.length?[]:suggestionsFor(d,page)
 const context=d?kindName(d.kind)+' · US '+d.size+' · '+stages[page-1]:t('Design workspace','设计工作台')
 useEffect(()=>{
  if(!active)return
  const el=log.current
  if(el)el.scrollTop=el.scrollHeight
 },[s.log,pending,active,id,busy,invalid])
 useEffect(()=>{
  if(!active)return
  let live=true
  if(matchMedia('(min-width:761px)').matches)input.current?.focus({preventScroll:true})
  checkNative().then(status=>{if(live)nativeStatus(status)})
  return ()=>{live=false;request.current?.abort();request.current=null;working(false)}
 },[active,id])
 useEffect(()=>{
  if(!active)return
  const key=e=>{if(e.key==='Escape'&&!e.isComposing&&!document.querySelector('dialog[open]'))close()}
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[active,close])
 if(!active)return null
 function clear(){
  request.current?.abort()
  append(empty)
  input.current?.focus()
 }
 function discard(entries=s.log){
  append({pending:null,draft:'',log:propose([...entries,system(t('Preview discarded. Your saved design is unchanged.','已放弃预览，没有修改已保存的设计。'))])})
 }
 function apply(entries=s.log){
  if(!pending||invalid){
   append({pending:null,draft:'',log:propose([...entries,system(invalid?stale():t('There is no pending change.','没有待应用的修改。'))])})
   return
  }
  const {base,next,created}=pending
  const target=localizedProject(next)
  const stage=created||page===1?1:pending.stage||4
  const label=created?t('Created','已创建'):t('Applied','已应用')
  const summary=created?target.name+' · US '+target.size:describeChanges(base,target,pending.all).map(r=>r.label+' '+r.to).join(t(', ','，'))
  const reply=label+' · '+summary
  const entry={...s,draft:'',pending:null,redo:[],undo:created?[]:[...s.undo,{before:base,after:target}].slice(-10),
   log:propose([...entries,{...system(reply),suggestions:[t('How much ease is there?','松量是多少？'),stage===6?t('Export pack','导出资料包'):t('Compare M and L','对比 M 和 L 码')]}])}
  write(all=>({...all,...(created?{[id]:{...s,pending:null,draft:'',log:[]}}:{}),[target.id]:entry}))
  go(stage,target)
  expand(false)
 }
 function historyBack(reverse,entries=s.log){
  if(pending){discard(entries);return}
  const stack=reverse?s.redo:s.undo,action=stack.at(-1)
  if(!action||!unchanged(reverse?action.before:action.after,d)){
   append({draft:'',log:propose([...entries,system(action?stale():t('There is no assistant edit to undo or redo.','当前没有可撤销或重做的助手修改。'))])})
   return
  }
  const target=localizedProject(reverse?action.after:action.before)
  append({draft:'',undo:reverse?[...s.undo,action]:stack.slice(0,-1),redo:reverse?stack.slice(0,-1):[...s.redo,action],
   log:propose([...entries,system(reverse?t('Applied the edit again.','已重新应用修改。'):t('Restored the previous design.','已恢复到修改前的设计。'))])})
  go(page,target)
 }
 async function send(raw){
  const text=raw.trim()
  if(!text||busy||composing.current)return
  const incoming=[...s.log,{role:'user',text}]
  const result=(reply,patch={},suggestions=[])=>append({draft:'',...patch,log:propose([...incoming,{...system(reply),suggestions}])})
  if(/FL1\.[A-Za-z0-9_-]{20,}|sk-[A-Za-z\d_-]{14,}/.test(text)){
   append({draft:'',log:[...s.log,system(t('Keep private codes out of chat. Use Projects for cloud sync.','请勿在聊天里粘贴私密凭据。云同步请前往「我的项目」。'))]});return
  }
  const current=invalid?d:pending?.next||d
  try{
   const res=plan(text,current,s.memory,home)
   const memory={...s.memory,follow:res.follow,...(res.lastKey?{lastKey:res.lastKey}:{}),...(res.brief?{brief:res.brief}:{})}
   if(res.created||res.type==='cancel')delete memory.brief
   if(res.type==='undo'||res.type==='redo')return historyBack(res.type==='redo',incoming)
   if(res.type==='apply')return apply(incoming)
   if(res.type==='cancel')return pending?discard(incoming):result(t('Nothing is waiting for confirmation.','没有待确认的修改。'),{memory})
   if(res.type==='navigate'){
    if(pending)return result(t('Apply or discard this preview before switching views.','请先应用或放弃预览，再切换页面。'))
    append({draft:'',log:propose([...incoming,system(t('Opened the requested view.','已打开所需页面。'))])})
    if(res.dest==='export')exportPack()
    else go(res.dest)
    close();return
   }
   if(res.type==='proposal'){
    const created=!!res.created||(!invalid&&pending?.created)||!d
    const next={...res,base:d,next:created?beginDesign(res.next):res.next,created,all:res.all||(!invalid&&pending?.all)}
    if(!created&&unchanged(next.next,d))return result(t('That brings you back to the original design.','这样就回到了原来的设计。'),{pending:null,memory})
    const refining=!invalid&&pending&&!res.created
    const edits=refining?describeChanges(current,res.next,res.all):[]
    const reply=edits.length?edits.map(r=>r.label+' '+(r.from?r.from+' → ':'')+r.to).join('\n'):res.reply
    return append({draft:'',pending:next,memory,log:propose([...incoming,{...system(reply),preview:true}])})
   }
   if(res.reply)return result(res.reply,{memory},res.suggestions)
   let response=''
   if(native==='available'&&lang()==='en'){
    const ctl=new AbortController()
    request.current=ctl
    working(true);append({draft:'',log:propose(incoming)})
    response=await askNative({text,d:current,history:s.log,signal:ctl.signal})
    if(ctl.signal.aborted)return
    working(false)
    request.current=null
   }
   result(response||t('I can help with fit, fabric, sizes or a sample pack. Which part should we work on?','我能帮你调版、选面料、比较尺码或准备打样资料。你想先改哪里？'),{},response?[]:starters(current))
  }catch{
   working(false)
   result(t('I couldn’t read that request. Try one change at a time. Your project is unchanged.','没能识别这条指令，请一次描述一处改动。项目未更改。'))
  }
 }
 async function install(){
  download(0)
  const ok=await installNative(download)
  download(null)
  nativeStatus(ok?'available':await checkNative())
  if(!ok)append({log:[...s.log,system(t('On-device AI is unavailable. You can still use design commands and fit guidance.','设备端 AI 暂不可用。你仍可直接改衣和查询版型。'))]})
 }
 const label=t('Ask Formline','问问 Formline')
 const canUndo=!!s.undo.length&&unchanged(s.undo.at(-1).after,d)
 const canRedo=!!s.redo.length&&unchanged(s.redo.at(-1).before,d)
 return <aside className={'design-agent'+(left?' on-left':'')+(wide?' enlarged':'')+(d?' during-edit':'')} role="dialog" aria-label={label} id="formline-agent">
  <div className="assist-head">
   <span className="assist-emblem"><IconSparkles size={20}/></span>
   <div><h2>{label}</h2><p>{context}</p></div>
   {s.log.length>0&&button(IconMessagePlus,t('Clear conversation','清空对话'),clear,busy)}
   <div className="assist-move">{button(IconArrowsLeftRight,t('Move panel','移动面板'),()=>move(!left))}</div>
   <div className="assist-expand">{button(wide?IconChevronDown:IconChevronUp,wide?t('Reduce panel','缩小面板'):t('Expand panel','展开面板'),()=>expand(!wide))}</div>
   {button(IconX,t('Close assistant','关闭助手'),close)}
  </div>
  <div className="assist-body" ref={log} role="log" aria-live="polite">
   {!s.log.length&&<div className="assist-welcome"><h3>{d?t('What would you change?','这款想怎么改？'):t('What are we making?','想做一件什么衣服？')}</h3>
    <p>{d?t('Ask about the fit, compare sizes or tell me what to adjust. You can review each edit first.','问我上身效果、对比尺码，或者直接告诉我怎么改。每次改动都可以先预览。'):
    t('Describe a T-shirt, hoodie, sweater or pair of pants. I’ll prepare a design you can try on and refine.','说一说你想要的 T 恤、卫衣、毛衣或裤子。我会先做出样衣预览，你可以边试边调。')}</p></div>}
   {cardIndex===-1&&card}
   {s.log.map((m,i)=><React.Fragment key={i}>
    <div className={'assist-turn '+m.role}>{m.role==='assistant'&&<IconSparkles size={16}/>}<p>{m.text}</p></div>
    {i===cardIndex&&card}
   </React.Fragment>)}
   {busy&&<div className="assist-turn assistant" role="status"><IconLoader2 size={16}/>{t('Thinking…','思考中…')}</div>}
   {!busy&&suggestions.length>0&&<div className="assist-prompts">{suggestions.map(q=><button key={q} type="button" onClick={()=>send(q)}>{q}</button>)}</div>}
   {!s.log.length&&lang()==='en'&&['downloadable','downloading'].includes(native)&&<button className="assist-install" disabled={progress!==null} onClick={install}><IconDownload size={14}/>{progress===null?'Install optional on-device AI for design advice':Math.round(progress*100)+'%'}</button>}
  </div>
  <div className="assist-bottom">
   {(canUndo||canRedo)&&!pending&&<div className="assist-undo">
    <button disabled={!canUndo||busy} type="button" onClick={()=>historyBack(false)}><IconArrowBackUp size={16}/>{t('Undo','撤销')}</button>
    <button disabled={!canRedo||busy} type="button" onClick={()=>historyBack(true)}><IconArrowForwardUp size={16}/>{t('Redo','重做')}</button>
   </div>}
   <form onSubmit={e=>{e.preventDefault();send(s.draft)}}>
    <textarea ref={input} aria-label={t('Message Formline','给 Formline 发消息')} rows={2} value={s.draft} maxLength={600}
     onChange={e=>append({draft:e.target.value})} onCompositionStart={()=>{composing.current=true}} onCompositionEnd={()=>{composing.current=false}}
     onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!composing.current&&!e.nativeEvent.isComposing){e.preventDefault();send(s.draft)}}}
     placeholder={pending?t('Any other changes?','还想调整哪里？'):d?t('Shorten the sleeves by 1 inch…','比如，袖长缩短 2 厘米…'):t('Describe your idea…','描述你的设计想法…')}/>
    <button type="submit" className="assist-send" aria-label={t('Send message','发送消息')} disabled={busy||!s.draft.trim()}><IconArrowUp size={21}/></button>
   </form>
   <div className="assist-foot">{native==='available'&&lang()==='en'?'On-device AI · ':''}{t('Chat history is temporary','聊天记录仅本次有效')} <span>·</span> {t('Review before applying','确认后再修改')}</div>
  </div>
 </aside>
}
