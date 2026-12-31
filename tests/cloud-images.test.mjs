import test from 'node:test'
import assert from 'node:assert/strict'
import {inflateSync} from 'node:zlib'
import worker from '../cloud/worker.js'
import {reconstruct,renderGarment} from '../cloud/render.js'
import {allSizes,adjustSize,create,fabrics,forSize,kinds,stylesFor} from '../src/model.js'
import {generateCuts} from '../src/design/brief.js'
import {frameFor} from '../src/design/appearance.js'
import {designArtwork} from '../src/design/motifs.js'
import {photoRecipe} from '../src/design/recipe.js'
import {garmentHex} from '../src/fit3d/dye.js'
import {designAccent} from '../src/fit3d/designColors.js'

const origin='https://jyang1219.github.io'
const endpoint='https://service.test/v2/garment'
const request=(body,headers={})=>new Request(endpoint,{method:'POST',headers:{Origin:origin,'Content-Type':'text/plain;charset=UTF-8',...headers},body})
const draft=brief=>generateCuts(create(brief),731,1)[0]
const recipe=(d,back=false,frame=frameFor([d]))=>JSON.parse(JSON.stringify(photoRecipe(d,back,frame)))

test('Cloud cut matches edited front and back, including later proposals and XXS–XXXL grading',()=>{
 for(const kind of kinds){
  const start=create(stylesFor(kind)[0].text)
  const designs=generateCuts(start,2147483647,64).slice(-4)
  const key=kind==='pants'?'hip':'chest'
  for(const size of allSizes){
   const batch=designs.map(d=>{
    const graded=forSize(d,size)
    return adjustSize(graded,key,graded.dims[key]+1.25)
   })
   const frame=frameFor(batch)
   for(const d of batch)for(const back of [false,true]){
    const image=reconstruct(recipe(d,back,frame))
    assert.deepEqual(image.dims,d.dims,kind+' '+size)
    assert.deepEqual(image.design,{...d.design,accent:designAccent(d)})
    assert.equal(image.colorHex,garmentHex(d))
    for(const k of ['kind','mat','weight','embroidery','pocket'])assert.equal(image[k],d[k],kind+' '+k)
   }
  }
 }
})

test('Only render parameters and requested motif travel to the worker',()=>{
 const base=draft('Black oversized zip hoodie with red rose embroidery on the left chest. PrivateBrief922')
 const d={...base,ref:'data:image/png;base64,PrivateImage',notes:'PrivateNotes',id:'PrivateId',
  body:97.4321,instructions:'PrivateInstructions',name:'PrivateName',colorHex:'#566aae',
  design:{...base.design,accent:'#123abc',notes:'PrivateTrim'}}
 const wire=recipe(d),front=reconstruct(wire)
 assert.doesNotMatch(JSON.stringify(wire),/Private|data:image|97\.4321/)
 assert.deepEqual(Object.keys(wire).sort(),
  ['adjust','back','design','embroidery','frame','hex','kind','mat','motif','pocket','renderer','vector','version','weight'])
 assert.deepEqual(Object.keys(wire.design).sort(),['accent','closure','cord','index','panel','seed'])
 assert.ok(wire.vector.length===9&&wire.vector.every(v=>Number.isFinite(v)&&Math.abs(v)<=1))
 assert.equal(wire.motif.kind,'rose')
 assert.equal(wire.motif.text,'')
 assert.equal(front.colorHex,'#566AAE')
 assert.equal(front.design.accent,'#123ABC')
 assert.deepEqual(front.artwork,designArtwork(d))
 const back=recipe(d,true)
 assert.equal(back.motif,null)
 assert.equal(reconstruct(back).artwork,undefined)
})

test('Invalid controls, garment measurements, artwork and frame bounds fail before rendering',()=>{
 const r=recipe(draft('Black hoodie with a red rose embroidered on the left chest'))
 const tee=recipe(draft('plain T-shirt'))
 const invalid=[
  null,[],{...r,version:1},{...r,kind:'unknown'},{...r,mat:fabrics.length},{...r,weight:601},
  {...r,hex:'red'},{...r,back:1},{...r,pocket:'yes'},{...r,embroidery:null},
  {...r,vector:r.vector.slice(1)},{...r,vector:[1.01,...r.vector.slice(1)]},
  {...r,adjust:{inseam:1}},{...r,adjust:{chest:'2'}},{...r,adjust:{chest:200}},
  {...tee,design:{...tee.design,closure:'zip'}},
  ...[{seed:0},{index:64},{cord:1},{panel:'unknown'},{accent:'#abc'}].map(p=>({...r,design:{...r.design,...p}})),
  ...[{height:171},{up:0},{width:r.frame.width-1}].map(p=>({...r,frame:{...r.frame,...p}})),
  {...r,back:true},...['unknown','text'].map(kind=>({...r,motif:{...r.motif,kind}})),
  {...r,motif:{...r.motif,variant:16}}
 ]
 for(const input of invalid)assert.throws(()=>reconstruct(input),/Unsupported design/)
})

test('Image endpoint admits the site preflight and rejects incompatible or oversized requests',async()=>{
 const send=req=>worker.fetch(req,{})
 const preflight=await send(new Request(endpoint,{method:'OPTIONS',headers:{Origin:origin,'Access-Control-Request-Method':'POST'}}))
 assert.equal(preflight.status,204)
 assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),origin)
 assert.match(preflight.headers.get('Access-Control-Allow-Methods'),/POST/)
 assert.match(preflight.headers.get('Access-Control-Allow-Headers'),/Content-Type/i)
 assert.match(preflight.headers.get('Vary'),/Origin/i)
 for(const [req,status] of [
  [request('{}',{Origin:'https://elsewhere.test'}),403],
  [new Request(endpoint,{method:'POST',body:'{}'}),403],
  [new Request(endpoint,{headers:{Origin:origin}}),405],
  [new Request(endpoint+'?x=1',{headers:{Origin:origin}}),404],
  [request('{}',{'Content-Type':'application/json'}),415],
  [request('{"version":2'),400],[request('null'),400],[request('{}'),400],
  [request('{}',{'Content-Length':'4097'}),413],
  [request('衣'.repeat(1366)),413] // Undeclared length. Count UTF-8 bytes, not characters.
 ]){
  const res=await send(req)
  assert.equal(res.status,status)
  assert.equal(res.headers.get('Access-Control-Allow-Origin'),origin)
  assert.match(res.headers.get('Cache-Control'),/no-store/)
 }
})

// Decode the worker's RGBA8 / Sub-filtered PNG to check actual pixels, not
// just the media type. The stub replaces only the deployed compressed atlas.
function countColors(png){
 assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
 assert.equal(png.toString('ascii',12,16),'IHDR')
 const width=png.readUInt32BE(16),height=png.readUInt32BE(20),stride=width*4+1
 assert.equal(Math.max(width,height),960)
 assert.equal(png[24],8)
 assert.equal(png[25],6)
 const chunks=[]
 for(let i=8;i<png.length;){
  const size=png.readUInt32BE(i)
  if(png.toString('ascii',i+4,i+8)==='IDAT')chunks.push(png.subarray(i+8,i+8+size))
  i+=12+size
 }
 assert.equal(png.subarray(-8,-4).toString(),'IEND')
 const raw=inflateSync(Buffer.concat(chunks))
 assert.equal(raw.length,stride*height)
 let blue=0,red=0,clear=0
 for(let row=0;row<raw.length;row+=stride){
  assert.equal(raw[row],1)
  for(let i=row+5;i<row+stride;i++)raw[i]+=raw[i-4]
  for(let i=row+1;i<row+stride;i+=4){
   if(!raw[i+3])clear++
   else if(raw[i+2]>raw[i]+50)blue++
   else if(raw[i]>raw[i+2]+50)red++
  }
 }
 return {blue,red,clear}
}

test('Rendering returns a dyed PNG, a front-only motif and the exact live fit in a readable response header',async()=>{
 const d=draft('Red T-shirt with a blue star on the left chest')
 const sheet={lum:new Uint8Array(1254**2).fill(130),alpha:new Uint8Array(1254**2).fill(255)}
 const calls=[]
 const loadSheet=async back=>{calls.push(back);return sheet}
 const headers={'Access-Control-Allow-Origin':origin,'Cache-Control':'no-store, private'}
 for(const back of [false,true]){
  const req=request(JSON.stringify(recipe(d,back)))
  const res=await renderGarment(req,headers,loadSheet)
  assert.equal(res.status,200)
  assert.equal(res.headers.get('Content-Type'),'image/png')
  assert.equal(res.headers.get('Access-Control-Allow-Origin'),origin)
  assert.match(res.headers.get('Access-Control-Expose-Headers'),/X-Formline-Cut/i)
  assert.deepEqual(JSON.parse(res.headers.get('X-Formline-Cut')),d.dims)
  const pixels=countColors(Buffer.from(await res.arrayBuffer()))
  assert.ok(pixels.red>10000&&pixels.clear>1000)
  assert.ok(back?pixels.blue===0:pixels.blue>80)
 }
 assert.deepEqual(calls,[false,true])
})
