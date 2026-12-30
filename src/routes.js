import {create,stylesFor,kinds,allSizes} from './model.js'

// These links only encode built-in garment templates. User designs,
// measurements and reference images never go into the URL.
export function tryOn(hash){
 const [,prefix,kind,size='M']=/^#(try|studio)\/([a-z]+)(?:\/([A-Z]+))?$/.exec(hash)||[]
 if(!prefix||!kinds.includes(kind)||!allSizes.includes(size))return null
 const d=create(stylesFor(kind)[0].text,'',size)
 return prefix==='studio'?{...d,stage:5,photo:4,studioMode:'3d'}:{...d,stage:4}
}
