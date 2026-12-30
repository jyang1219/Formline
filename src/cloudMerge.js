import {localizedProject} from './model.js'
import {t} from './i18n.js'

// The same project can be serialized in a different key order, and JSON
// omits optional properties whose value is undefined.
function equal(a,b){
 if(a===b)return true
 if(!a||!b||typeof a!=='object'||typeof b!=='object')return false
 if(Array.isArray(a)||Array.isArray(b)){
  return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>equal(v,b[i]))
 }
 const keys=Object.keys(a).filter(k=>a[k]!==undefined)
 return keys.length===Object.keys(b).filter(k=>b[k]!==undefined).length&&
  keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]))
}

function content(project){
 // Normalize only names and briefs the editor itself translates. User-written
 // text, the reference image and all grading adjustments remain significant.
 const {updated,stage,...data}=localizedProject(project)
 if(data.offsets){
  data.offsets=Object.fromEntries(Object.entries(data.offsets).filter(([,row])=>Object.keys(row).length))
 }
 if(data.bodyCustom===false)delete data.bodyCustom
 return data
}

export function sameProject(a,b){
 return a===b||!!(a&&b&&equal(content(a),content(b)))
}

const byId=items=>new Map(items.map(p=>[p.id,p]))

export function sameProjects(a,b){
 if(a===b)return true
 if(a.length!==b.length)return false
 const records=byId(b)
 return a.every(item=>sameProject(item,records.get(item.id)))
}

const suffixes=[' (conflict)','（冲突副本）']

// A retry after a lost acknowledgement may already have saved the copy.
// Match it in either language, without coalescing independent user duplicates.
function matchesCopy(existing,source){
 if(!existing||!existing.name)return false
 const original={...existing,id:source.id}
 if(sameProject(original,source))return true
 return suffixes.some(suffix=>original.name.endsWith(suffix)&&
  sameProject({...original,name:original.name.slice(0,-suffix.length)},source))
}

// Preserve the deleted ID or the accepted remote revision. A second project
// has its own family so switching garments cannot modify the original set.
function addCopy(projects,reserved,item){
 const {family,...source}=localizedProject(item)
 // Keep conflict IDs in a separate safe-integer range from timestamp IDs.
 const tail=String(item.id).slice(-15)
 let n=6e15+(/^\d+$/.test(tail)?Number(tail):0)
 while(reserved.has(String(n))){
  if(matchesCopy(projects.get(String(n)),source))return false
  n++
 }
 const id=String(n),label=source.name+t(...suffixes)
 const name=label.length<=64?label:source.name
 reserved.add(id)
 projects.set(id,{...source,id,name})
 return true
}

// Use the last acknowledged snapshot as the ancestor. Device clocks are
// only for display order. Treat a garment as a unit: pattern, size offsets,
// rendered measurements and material choices must remain internally coherent.
export function mergeCloud(base,local,remote){
 if(sameProjects(local,remote)||sameProjects(base,remote))return {projects:local,conflicts:0}
 const previous=byId(base),device=byId(local),cloud=byId(remote)
 const ids=new Set([...device.keys(),...cloud.keys()])
 const projects=new Map(),copies=[]
 for(const id of ids){
  const before=previous.get(id),here=device.get(id),there=cloud.get(id)
  if(sameProject(here,there)||sameProject(before,there)){
   if(here)projects.set(id,here)
   continue
  }
  if(sameProject(before,here)){
   if(there){
    const incoming=localizedProject(there)
    if(here?.stage)incoming.stage=here.stage
    projects.set(id,incoming)
   }
   continue
  }
  // Concurrent edits keep both complete versions. A deletion concurrent
  // with an edit removes the old ID and recovers the edit under a new ID.
  if(here&&there)projects.set(id,localizedProject(there))
  copies.push(here||there)
 }
 const reserved=new Set([...previous.keys(),...ids])
 let conflicts=0
 for(const source of copies)if(addCopy(projects,reserved,source))conflicts++
 return {projects:[...projects.values()].sort((a,b)=>b.updated-a.updated),conflicts}
}
