import {unit} from '../i18n.js'
import {allSizes,create,parseBrief,styleName} from '../model.js'
import {names} from '../kinds.js'
import {details,finishIntent} from './cutIntent.js'
import {generateCuts} from './brief.js'

export const batchSize=4
export function newSeed(){
 const value=crypto.getRandomValues(new Uint32Array(1))[0]
 return 1+value%2147483647
}
export function beginDesign(d,seed=newSeed()){
 if(d.design)return d
 return generateCuts(d,seed,1)[0]
}
export function selection(d){
 const seed=d.design?.seed??(Number(d.id)%2147483646||1)
 return {seed,index:d.design?.index||0}
}
// The saved cut is authoritative, including local changes and custom grading.
// Recreate the remaining previews from the same prompt and random sequence.
export function choices(d,seed,start=0){
 const here=selection(d),take=generateCuts(d,seed,start+batchSize).slice(start)
 return take.map((candidate,i)=>here.seed===seed&&here.index===i+start?d:candidate)
}

// A reworded brief may still repeat the original sample's color, GSM or
// size. Only newly requested values should replace choices from the editor.
export function revisedDesign(d,brief){
 const old=parseBrief(d.brief,d.specUnit,d.kind)
 const parsed=parseBrief(brief,d.specUnit,d.kind)
 const sameKind=parsed.kind===d.kind
 const newSize=parsed.size&&parsed.size!==old.size
 const size=newSize?parsed.size:d.size
 const sameSpec=sameKind&&Object.keys(old.dims).some(k=>old.dims[k]===parsed.dims[k])
 const fresh=beginDesign({...create(brief,d.ref,size,d.kind),qty:d.qty,seam:d.seam,ratio:d.ratio,
  specUnit:sameSpec?d.specUnit:unit(),specSize:sameSpec&&!newSize?d.specSize:size})
 const before=finishIntent(d.brief),after=finishIntent(brief)
 const primary=({primary,accent},r)=>primary?.colorHex??primary?.color??(accent?null:r.colorHex??r.color)
 const color=primary(after,parsed)
 const keepColor=color==null||color===primary(before,old)
 const keepFabric=parsed.mat==null||parsed.mat===old.mat
 const newWeight=parsed.weight!=null&&parsed.weight!==old.weight
 // A category change starts a separate project. Keep explicit dye and
 // textile selections, but never import measurements from another pattern.
 const dye=keepColor&&(sameKind||d.matchDye)?{color:d.color,colorHex:d.colorHex,matchDye:d.matchDye}:
  {color:fresh.color,colorHex:fresh.colorHex,matchDye:undefined}
 const textile=keepFabric&&(sameKind||d.matchFabric||d.fabricTemplate!=null)?
  {mat:d.mat,weight:newWeight?parsed.weight:d.weight,matchFabric:d.matchFabric}:
  {mat:fresh.mat,weight:fresh.weight,matchFabric:undefined}
 const automaticName=d.name===styleName(d.variant,d.kind)||names[d.kind].includes(d.name)
 const name=automaticName?fresh.name:d.name
 if(!sameKind){
  // A second project can be created in the same millisecond.
  const id=fresh.id===d.id?String(Number(fresh.id)+1):fresh.id
  return {...fresh,...dye,...textile,name,id,code:'FL-'+id.slice(-5)}
 }
 const design={...fresh.design}
 if(d.design?.accent&&(!after.accent||after.accent===before.accent)){
  const panel=details(fresh,parsed).panel
  if(!panel&&d.design.panel!=='plain')design.panel=d.design.panel
  if(panel!=='plain')design.accent=d.design.accent
 }
 const trim=key=>after[key]==null||after[key]===before[key]?d[key]:fresh[key]
 const next={...d,...fresh,...dye,...textile,design,
  id:d.id,code:d.code,name,sizes:allSizes.filter(s=>s===size||d.sizes.includes(s)),
  notes:d.notes,instructions:d.instructions,body:d.body,bodyWaist:d.bodyWaist,
  bodyHip:d.bodyHip,bodyCustom:d.bodyCustom,pocket:trim('pocket'),embroidery:trim('embroidery'),
  fabricTemplate:undefined,photoCrop:undefined}
 // Reapply pocket clearance if a manual switch superseded the text.
 if(next.pocket===fresh.pocket)return next
 return {...generateCuts(next,design.seed,1)[0],design}
}
