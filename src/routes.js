import {roseProject} from './design/rose.js'
import {beginDesign} from './design/choices.js'
import {create,stylesFor,kinds,allSizes} from './model.js'

// These links only encode built-in garment templates. User designs,
// measurements and reference images never go into the URL.
export function tryOn(hash){
 if(hash==='#collection/rose')return roseProject()
 const [,prefix,kind,size='M']=/^#(try|studio|design)\/([a-z]+)(?:\/([A-Z]+))?$/.exec(hash)||[]
 if(!prefix||!kinds.includes(kind)||!allSizes.includes(size))return null
 const d=create(stylesFor(kind)[0].text,'',size)
 if(prefix==='design')return beginDesign(d)
 return prefix==='studio'?{...d,stage:5,photo:4,studioMode:'3d'}:{...d,stage:4}
}

// Opening the collection never creates a project. Only "Edit fit" clones
// the US M sample, grading the clothes on the same form used for preview.
const destinations=['home','projects','materials','lookbook/hoodie']
export const publicPath=page=>destinations[-page]||'home'
export function publicPage(hash){
 const index=destinations.indexOf(hash.slice(1))
 return index>0?-index:0
}
