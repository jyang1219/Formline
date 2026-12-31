// Shared brief and seed. All four garments go through the regular renderer.
import {create} from '../model.js'
import {beginDesign} from './choices.js'

const seed=1133954363
const brief='Oversized black hoodie with a double hood, 400 GSM French terry, no drawcords. Small embroidered red rose at the left chest.'
export const roseProject=()=>beginDesign(create(brief,'','M'),seed)
