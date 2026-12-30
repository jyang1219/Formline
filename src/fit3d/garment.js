import {hoodieSpec} from './hoodie.js'
import {pantsSpec} from './pants.js'

export function garmentSpec(d,profile) {
  return d.kind==='pants'?pantsSpec(d,profile):hoodieSpec(d,profile)
}
