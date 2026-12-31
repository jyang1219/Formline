import {build} from 'esbuild'
import {execFileSync} from 'node:child_process'
import {deflateSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {decodeSheet} from '../src/design/appearance.js'

const root=fileURLToPath(new URL('../',import.meta.url))
const outfile=resolve(process.argv[2]||'dist/cloud/index.js')
function atlas(side){
 const path=resolve(root,'src/art/atlas',side+'.webp')
 const image=execFileSync('dwebp',[path,'-quiet','-ppm','-o','-'],{maxBuffer:7e6})
 const n=1254*1254,skip=image.length-n*3
 if(!/^P6\s+1254\s+1254\s+255\s$/.test(image.subarray(0,skip).toString()))throw Error('Invalid sheet dimensions')
 const rgba=new Uint8Array(n*4)
 for(let p=0,i=skip;p<rgba.length;p+=4){
  rgba[p]=image[i++];rgba[p+1]=image[i++];rgba[p+2]=image[i++]
 }
 const {lum,alpha}=decodeSheet(rgba)
 return JSON.stringify(deflateSync(Buffer.concat([lum,alpha]),{level:9}).toString('base64'))
}
await build({absWorkingDir:root,entryPoints:['cloud/worker.js'],bundle:true,format:'esm',target:'es2022',
 platform:'browser',outfile,minify:true,legalComments:'inline',
 define:{__FRONT__:atlas('front'),__BACK__:atlas('back')}})
console.log('Built '+outfile)
