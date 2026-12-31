import test from 'node:test'
import assert from 'node:assert/strict'
import {setLanguage} from '../src/i18n.js'
import {allSizes,adjustSize,create,fabrics,forSize,kinds,migrate,sizeRows,stylesFor} from '../src/model.js'
import {projectFile,readProject} from '../src/projectFile.js'

const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
const file=value=>new Blob([JSON.stringify(value)])
const data=async d=>JSON.parse(await projectFile(d).text())
const restore=async d=>readProject(projectFile(d),[d.id])

test('Project files round-trip twelve templates at every US size, retaining independent edits',async()=>{
 for(const kind of kinds)for(const style of stylesFor(kind))for(const size of allSizes){
  let d=create(style.text,'',size)
  const field=kind==='pants'?'inseam':'length'
  d=adjustSize(d,field,d.dims[field]+.635,true)
  d=adjustSize(d,field,d.dims[field]-.3175)
  const p=await restore(d)
  assert.notEqual(p.id,d.id)
  assert.match(p.id,/^\d+$/)
  for(const key of ['code','name','variant','kind','brief','size','specSize','specUnit','base','offsets','mat','weight','color','pocket','embroidery','body','bodyWaist','bodyHip']){
   assert.deepEqual(p[key],d[key],kind+' '+size+' '+key)
  }
  assert.deepEqual(sizeRows(p),sizeRows(d))
  for(const compare of allSizes)assert.deepEqual(forSize(p,compare).dims,forSize(d,compare).dims)
 }
})

test('Cross-device imports preserve a cropped photo, private edits and references without family links',async()=>{
 let d=create('Custom pants with a high waist',png,'XL')
 d=forSize(adjustSize(d,'waist',d.dims.waist+3),'M')
 const edits={code:'FL-2026_A',name:'Curve 原版',stage:6,brief:'Pants · 客户版',ref:png,
  sizes:['S','M','L'],notes:'Fit A\n试穿 B',instructions:'Inside seam\n检查线迹',qty:376,seam:1.27,
  weight:415,color:2,bodyCustom:true,bodyWaist:80,bodyHip:108.5,studioMode:'3d',photo:4,
  photoCrop:{zoom:180,x:.4,y:-.211},ratio:'3:4'}
 d={...d,...edits,family:'local',privateInfo:'ignored'}
 const envelope=await data(d)
 for(const key of ['id','updated','family','privateInfo'])assert.ok(!(key in envelope.project))
 const p=await readProject(file(envelope),[d])
 for(const [key,value] of Object.entries(edits))assert.deepEqual(p[key],value,key)
 assert.deepEqual(forSize(p,'XL').dims,forSize(d,'XL').dims)
 assert.ok(!p.sizes.includes('XL'))
 const clone=await readProject(file(envelope),new Set([p.id]))
 assert.notEqual(p.id,clone.id)
 assert.notEqual(d.id,clone.id)
})

test('Localized defaults adapt on import while custom names, notes, briefs and spec units survive',async()=>{
 const d=create(stylesFor('sweater')[1].text)
 const samples=projectFile(d)
 const custom=projectFile({...d,name:'My sweater',brief:'Sweater v2',notes:'Check hem'})
 try{
  setLanguage('zh')
  const p=await readProject(samples)
  assert.equal(p.name,stylesFor('sweater')[1].title)
  assert.equal(p.brief,stylesFor('sweater')[1].text)
  assert.equal(p.specUnit,'in')
  assert.deepEqual(p.dims,d.dims)
  const q=await readProject(custom)
  assert.deepEqual([q.name,q.brief,q.notes],['My sweater','Sweater v2','Check hem'])
  await assert.rejects(()=>readProject(file({})),/请选择有效/)
 }finally{setLanguage('en')}
})

test('Legacy hoodie projects keep their reference photo and edits, including pre-grading records',async()=>{
 const old=create('Hoodie')
 delete old.kind
 delete old.studioMode
 delete old.size
 delete old.offsets
 delete old.base.hem
 old.dims.chest+=5
 old.photo=3
 const p=await restore(old)
 assert.equal(p.kind,'hoodie')
 assert.equal(p.studioMode,'reference')
 assert.equal(p.photo,3)
 assert.equal(p.dims.chest,old.dims.chest)
 assert.deepEqual(p.dims,migrate(old).dims)
 const q=await restore({...p,studioMode:'3d',photo:4})
 assert.equal(q.studioMode,'3d')
 assert.equal(q.photo,4)
})

test('Reverse graded brief dimensions and hidden size corrections are checked separately',async()=>{
 for(const brief of ['XXS tee chest 210 cm','XXXL pants waist 54 cm','XXXL hoodie length 40 cm']){
  const d=create(brief)
  const p=await restore(d)
  assert.deepEqual(p.base,d.base)
  assert.deepEqual(p.dims,d.dims)
 }
 const seam=.5/2.54*2.54
 assert.equal((await restore({...create('T-shirt'),seam})).seam,seam)
 const current=await data(create('Sweater'))
 current.project.sizes=['M']
 current.project.offsets={XXS:{chest:-200}}
 await assert.rejects(()=>readProject(file(current)),/measurement/)
})

test('Malformed, oversized or unsupported files are rejected before importing a project',async()=>{
 let read=false
 const huge={size:4*1024*1024+1,text(){read=true}}
 await assert.rejects(()=>readProject(huge),/4 MB/)
 assert.equal(read,false)
 for(const invalid of [null,new Blob(['{']),file([]),file({format:'other'}),file({format:'formline',version:9})]){
  await assert.rejects(()=>readProject(invalid),/project/i)
 }
 const envelope=await data(create('pants'))
 for(const patch of [
  {mat:fabrics.length},{colorHex:'#FFF'},{colorHex:'red'},{matchDye:20},{color:-1},{weight:10000},{kind:'coat'},{variant:3},{size:'12XL'},{sizes:['M','M']},
  {sizes:['S']},{specUnit:'pt'},{qty:0},{stage:0},{seam:'1'},{brief:'a'.repeat(261)},
  {code:'../file'},{notes:'x'.repeat(121)},{instructions:'x'.repeat(151)},{name:[]},
  {body:null},{bodyHip:200},{bodyWaist:'88'},{embroidery:true},{studioMode:'reference'},
  {photo:5},{ratio:'1:0'},{photoCrop:{zoom:180,x:.41,y:0}},{photoCrop:{zoom:99,x:0,y:0}},
  {dims:{...envelope.project.dims,hip:127}},{base:{...envelope.project.base,waist:-100}},
  {offsets:{M:{rogue:1}}},{offsets:{XS:{hip:'0'}}},{offsets:{S:{hip:200}}}
 ]){
  await assert.rejects(()=>readProject(file({...envelope,project:{...envelope.project,...patch}})),Error,JSON.stringify(patch))
 }
})

test('Untrusted project fields cannot inject local identity, external content or prototype keys',async()=>{
 const env=await data(create('T-shirt'))
 const raw=JSON.stringify(env).replace('"project":{','"project":{"__proto__":{"marked":true},"id":"9","family":"999","updated":1,"unknown":"ignored",')
 const p=await readProject(new Blob([raw]))
 assert.notEqual(p.id,'9')
 assert.ok(p.updated>1)
 for(const key of ['family','unknown','__proto__','marked'])assert.equal(Object.hasOwn(p,key),false)
 const huge=Buffer.from(png.split(',')[1],'base64')
 huge.writeUInt32BE(4096,16)
 for(const ref of ['https://example.invalid/ref.jpg','data:image/svg+xml;base64,PHN2Zy8+','data:image/jpeg;base64,AAAA','data:image/png;base64,'+huge.toString('base64')]){
  await assert.rejects(()=>readProject(file({...env,project:{...env.project,ref}})),/reference image/)
 }
})
