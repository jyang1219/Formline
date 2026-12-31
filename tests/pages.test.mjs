import assert from 'node:assert/strict'
import test from 'node:test'
import {readFile,access} from 'node:fs/promises'
import {tryOn} from '../src/routes.js'
import {allSizes,kinds} from '../src/model.js'

test('Built assets and their font/image URLs resolve under a project path',async()=>{
 const dist=new URL('../dist/client/',import.meta.url)
 const page=await readFile(new URL('index.html',dist),'utf8')
 const assets=Array.from(page.matchAll(/(?:src|href)="([^"]+)"/g),m=>m[1]).filter(a=>!a.startsWith('data:'))
 assert.ok(assets.some(x=>x.endsWith('.js')))
 for(const file of assets){
  assert.equal(new URL(file,'https://example.org/Formline/').pathname.startsWith('/Formline/'),true,file)
  await access(new URL(file,dist))
  if(file.endsWith('.css')){
   const css=await readFile(new URL(file,dist),'utf8')
   for(const [,path] of css.matchAll(/url\(([^)]+)\)/g)){
    if(!path.startsWith('data:'))await access(new URL(path.replace(/['"]/g,''),new URL(file,dist)))
   }
  }
 }
})
test('Public 3D entry links open only named templates with a valid US size',()=>{
 for(const kind of kinds)for(const size of allSizes){
  const d=tryOn('#try/'+kind+'/'+size)
  assert.equal(d.kind,kind)
  assert.equal(d.size,size)
  assert.equal(d.stage,4)
  assert.equal(d.ref,'')
 }
 assert.equal(tryOn('#try/tee').size,'M')
 for(const hash of ['#try','xx#try/tee','#try/pants/4XL','#try/__proto__','#try/tee/XS/1','#projects','#1234/4'])assert.equal(tryOn(hash),null)
})

test('Studio links start in a real product view with the requested grade',()=>{
 for(const kind of kinds)for(const size of allSizes){
  const d=tryOn('#studio/'+kind+'/'+size)
  assert.deepEqual([d.kind,d.size,d.stage,d.photo,d.studioMode,d.ref],[kind,size,5,4,'3d',''])
 }
 assert.equal(tryOn('#studio/hoodie').size,'M')
 for(const hash of ['#studio','x#studio/tee','#studio/pants/4XL','#studio/__proto__','#studio/tee/XS/1'])assert.equal(tryOn(hash),null)
})

test('Browsing the hoodie set has a stable public link and cannot create a project',async()=>{
 const {publicPage,publicPath}=await import('../src/routes.js')
 for(const [name,id] of [['home',0],['projects',-1],['materials',-2],['lookbook/hoodie',-3]]){
  assert.equal(publicPage('#'+name),id)
  assert.equal(publicPath(id),name)
  assert.equal(tryOn('#'+name),null)
 }
 for(const hash of ['#lookbook/hoodie/L','#lookbook/other','#lookbook','#unknown',''])assert.equal(publicPage(hash),0)
})

test('All six individual sample views are shipped as full-resolution WebP images',async()=>{
 const {readdir}=await import('node:fs/promises')
 const dir=new URL('../dist/client/assets/',import.meta.url)
 const assets=await readdir(dir)
 for(const subject of ['flat','worn'])for(const angle of ['front','side','back']){
  const name=subject+'-'+angle
  const file=assets.find(s=>s.startsWith(name+'-')&&s.endsWith('.webp'))
  assert.ok(file,name)
  const b=await readFile(new URL(file,dir))
  assert.equal(b.toString('ascii',8,12),'WEBP')
  const offset=b.indexOf(Buffer.from([0x9d,0x01,0x2a]))
  assert.ok(offset>0)
  assert.equal(b.readUInt16LE(offset+3),1122)
  assert.equal(b.readUInt16LE(offset+5),1402)
 }
})
