import {create,stylesFor,kinds,allSizes} from './model.js'

// These links only encode built-in garment templates. User designs,
// measurements and reference images never go into the URL.
export function tryOn(hash){
 const [,prefix,kind,size='M']=/^#(try)\/([a-z]+)(?:\/([A-Z]+))?$/.exec(hash)||[]
 if(prefix!=='try'||!kinds.includes(kind)||!allSizes.includes(size))return null
 return {...create(stylesFor(kind)[0].text,'',size),stage:4}
}
