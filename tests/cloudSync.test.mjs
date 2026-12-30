import test from 'node:test'
import assert from 'node:assert/strict'
import {create,kinds,stylesFor,allSizes,adjustSize} from '../src/model.js'
import {newCode,keysFor,seal,unseal,reconcile,validatedProjects} from '../src/cloudProtocol.js'
import {sameProject} from '../src/cloudMerge.js'
import {createCloudEngine,readLibrary} from '../src/cloudEngine.js'

function remote(){
 const files=new Map()
 let next=0
 const send=async({access,op,rev,body})=>{
  const file=files.get(access)
  if(op==='pull'){
   if(!file)throw Error('missing')
   return file.rev===rev?{rev,unchanged:true}:file
  }
  if(op==='create'?!!file:!file||file.rev!==rev)throw Error('changed')
  if(op==='revoke'){files.delete(access);return {}}
  const version={rev:String(++next),body}
  files.set(access,version)
  return version
 }
 return {send,files,get writes(){return next}}
}

test('Randomized authenticated snapshots round trip 96 template and size combinations without exposing designs',async()=>{
 const code=newCode(),{key,access}=await keysFor(code)
 const items=[]
 for(const kind of kinds)for(const style of stylesFor(kind))for(const size of allSizes){
  const d=create(style.text,'',size)
  items.push({...d,id:String(100+items.length),family:'123',notes:'private sample'})
 }
 assert.equal(items.length,96)
 const a=await seal(key,items),b=await seal(key,items)
 assert.notEqual(a,b)
 assert.ok(!a.includes('private sample')&&!a.includes(code)&&!access.includes(code.slice(4)))
 const restored=await unseal((await keysFor(code)).key,a)
 assert.ok(items.every((item,index)=>sameProject(item,restored[index])))
 await assert.rejects(unseal((await keysFor(newCode())).key,a),/invalid/)
 await assert.rejects(unseal(key,a.slice(0,55)+(a[55]==='A'?'B':'A')+a.slice(56)),/invalid/)
 await assert.rejects(keysFor('bad'),/wrong/)
})
test('Untrusted rows, malformed local state and duplicate IDs cannot become implicit deletions',()=>{
 const d=create('tee')
 for(const rows of [[d,d],[{...d,id:'bad'}],[{...d,body:1000}],[{...d,updated:-1}]]){
  assert.throws(()=>validatedProjects(rows),/invalid/)
 }
 for(const raw of ['[{}]','{','[]{}','null','[{"id":"123"}]'])assert.throws(()=>readLibrary({getItem:()=>raw}),/invalid/)
 assert.equal(readLibrary({getItem:()=>null}),null)
})
test('Two clients racing on one ETag retain both edits, and do not write on a read-only poll',async()=>{
 const service=remote(),code=newCode()
 const connect=options=>reconcile({send:service.send,code,...options})
 const p=create('sweater')
 const root=await connect({create:true,local:[p]})
 const opts={rev:root.rev,base:root.projects}
 const [a,b]=await Promise.all(['first','second'].map(notes=>connect({...opts,local:[{...p,notes}]})))
 const read=await connect({local:[]})
 assert.deepEqual(read.projects.map(x=>x.notes).sort(),['first','second'])
 assert.equal(a.conflicts+b.conflicts,1)
 assert.equal(service.writes,3)
 await connect({local:read.projects,base:read.projects,rev:read.rev})
 assert.equal(service.writes,3)
})
function device(t,service,rows){
 let checkpoint
 const d={rows,online:true}
 const db=async (op,value)=>{
  if(op==='put')checkpoint=structuredClone(value)
  if(op==='drop')checkpoint=undefined
  return checkpoint
 }
 const engine=createCloudEngine({
  read:()=>d.rows,apply:rows=>{if(d.full)throw Error('storage');d.rows=rows},
  publish:s=>d.s=s,db,online:()=>d.online,run:f=>f(),
  exchange:options=>reconcile({...options,send:async payload=>{
   const result=await service.send(payload)
   d.interrupt?.(payload)
   return result
  }}),
  remove:async(code,rev)=>service.send({op:'revoke',access:(await keysFor(code)).access,rev})
 })
 t.after(()=>engine.stop())
 return Object.assign(d,engine)
}
test('No upload before opt-in, pairing, offline recovery, conflict handling, deletion and disconnect',async t=>{
 const service=remote(),p=create('hoodie')
 const a=device(t,service,[p]),b=device(t,service,[])
 await a.load()
 a.changed()
 assert.equal(await a.retry(),false)
 assert.equal(service.writes,0)
 assert.ok(await a.start())
 assert.equal(await b.join(newCode()),false)
 assert.equal(b.s.active,false)
 assert.ok(await b.join(a.s.code))
 assert.equal(b.rows[0].id,p.id)
 b.online=false
 b.rows=[{...b.rows[0],name:'My new style'}]
 assert.equal(await b.retry(),false)
 assert.equal(b.s.state,'offline')
 a.rows=[adjustSize(p,'chest',p.dims.chest+2)]
 await a.retry()
 b.online=true
 assert.ok(await b.retry())
 assert.equal(b.s.conflicts,1)
 assert.equal(b.rows.length,2)
 await a.retry()
 assert.equal(a.rows.length,2)
 a.rows=[]
 await a.retry()
 await b.retry()
 assert.deepEqual(b.rows,[])
 await b.disconnect()
 assert.equal(b.s.active,false)
 assert.equal(service.files.size,1)
 await a.revoke()
 assert.equal(service.files.size,0)
})
test('An edit made during a write is queued and reaches the next device',async t=>{
 const service=remote(),p=create('pants')
 const a=device(t,service,[p]),b=device(t,service,[])
 await a.start()
 a.rows=[{...p,notes:'new value'}]
 a.interrupt=payload=>{if(payload.op==='push')a.rows=[{...p,notes:'newer value'}]}
 await a.retry()
 assert.equal(a.s.state,'pending')
 a.interrupt=undefined
 await a.retry()
 await b.join(a.s.code)
 assert.deepEqual(b.rows.map(x=>x.notes),['newer value'])
})
test('Failed local writes leave a recoverable cloud version. Missing browser data restores rather than wiping.',async t=>{
 const service=remote(),p=create('pants')
 const a=device(t,service,[p]),b=device(t,service,[])
 await a.start()
 b.full=true
 assert.equal(await b.join(a.s.code),false)
 assert.equal(b.s.error,'storage')
 b.full=false
 assert.ok(await b.join(a.s.code))
 b.rows=null
 assert.ok(await b.retry())
 assert.equal(b.rows[0].id,p.id)
 assert.equal(service.writes,1)
})
test('Removing a stale cloud copy requires another sync before confirmation',async t=>{
 const service=remote(),p=create('sweater')
 const a=device(t,service,[p]),b=device(t,service,[])
 await a.start()
 await b.join(a.s.code)
 b.rows=[{...p,notes:'review'}]
 await b.retry()
 assert.equal(await a.revoke(),false)
 assert.equal(a.s.error,'changed')
 assert.equal(service.files.size,1)
 await a.retry()
 assert.equal(a.rows[0].notes,'review')
 assert.ok(await a.revoke())
 assert.equal(a.s.active,false)
 assert.equal(a.rows[0].notes,'review')
})

test('Losing the initial upload reply reopens the same library without duplicating an edit',async t=>{
 const service=remote(),d=create('tee'),a=device(t,service,[d])
 a.interrupt=payload=>{if(payload.op==='create')throw Error('network')}
 assert.equal(await a.start(),false)
 assert.equal(a.s.state,'offline')
 const saved=a.s.code
 assert.equal(service.files.size,1)
 a.interrupt=null
 a.rows=[{...d,name:'Edited while offline'}]
 await a.load()
 assert.equal(a.s.code,saved)
 assert.ok(await a.retry())
 const b=device(t,service,[])
 assert.ok(await b.join(saved))
 assert.equal(service.files.size,1)
 assert.deepEqual(b.rows.map(p=>p.name),['Edited while offline'])
})
