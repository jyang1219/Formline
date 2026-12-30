import {migrate,localizedProject} from './model.js'
export const storeKey='formline-v01-local-flow'

export function storedProjects(value){
 const data=JSON.parse(value||'[]')
 if(!Array.isArray(data))throw Error('Invalid project list')
 return data.flatMap(item=>{
  if(!item?.dims||!item.id)return []
  try{
   const d=migrate(item)
   return [{...d,stage:Number.isInteger(d.stage)&&d.stage>=1&&d.stage<=6?d.stage:1}]
  }catch{return []}
 })
}

// Merge only this tab's edits into the latest saved list. A null explicitly
// removes a design. An older draft cannot overwrite a newer one on disk.
export function mergedProjects(records,changes){
 const byId=new Map(records.map(p=>[p.id,p]))
 for(const [id,next] of changes){
  const prev=byId.get(id)
  if(!next)byId.delete(id)
  else if(!prev||next.updated>=prev.updated)byId.set(id,next)
 }
 return [...byId.values()].sort((a,b)=>b.updated-a.updated).map(localizedProject)
}
