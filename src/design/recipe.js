// Version both the wire format and the client photo cache together.
import {fitVector} from './brief.js'
import {decode} from './decoder.js'
import {motifRecipe} from './motifs.js'
import {garmentHex} from '../fit3d/dye.js'
import {designAccent} from '../fit3d/designColors.js'

export const recipeVersion=2
const n=x=>Number(x.toFixed(6))
// The worker runs the shared decoder. Grading, constraints and local fit
// changes are sparse residuals relative to its raw predicted US M cut.
export function photoRecipe(d,back,frame){
 const {kind,mat,weight,pocket,embroidery}=d
 const {seed=1,index=0,panel='plain',closure='pullover',cord=true}=d.design||{}
 const vector=fitVector(d,seed,index),base=decode(kind,vector),adjust={}
 for(const field in base){
  const delta=n(d.dims[field]-base[field])
  if(delta)adjust[field]=delta
 }
 return {version:recipeVersion,renderer:3,kind,vector,adjust,mat,weight,hex:garmentHex(d),
  design:{seed,index,panel,closure,cord,accent:designAccent(d)},pocket:!!pocket,embroidery:!!embroidery,
  motif:back?null:motifRecipe(d),back,frame:{width:n(frame.width),height:n(frame.height),up:n(frame.up)}}
}
