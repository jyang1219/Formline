import test from 'node:test'
import assert from 'node:assert/strict'
import {create,adjustSize,stylesFor,kinds,localizedProject,fabricBrief} from '../src/model.js'
import {lang,setLanguage} from '../src/i18n.js'
import {projectFile} from '../src/projectFile.js'
import {mergeCloud,sameProject,sameProjects} from '../src/cloudMerge.js'

const design=(id='1',kind='hoodie')=>({...create(kind),id,updated:10,stage:2})
const edit=(p,delta)=>adjustSize(p,'chest',p.dims.chest+delta)
const change=(p,patch)=>({...p,...patch,updated:p.updated+1})

test('First pairing combines existing projects and restores a cloud-only library',()=>{
 const here=design('1','tee'),there=design('2','pants')
 const result=mergeCloud([],[here],[there])
 assert.equal(result.conflicts,0)
 assert.ok(sameProjects(result.projects,[there,here]))
 assert.ok(sameProjects(mergeCloud([],[],result.projects).projects,result.projects))
 assert.ok(sameProjects(mergeCloud([],result.projects,[]).projects,result.projects))
 assert.ok(sameProjects(mergeCloud([],[here],[here]).projects,[here]))
})

test('Independent offline edits merge without trusting device clocks or changing the local step',()=>{
 const a=design('1'),b=design('2','sweater')
 const left=change(a,{instructions:'Reinforce seams'})
 const right={...edit(b,1.25),stage:4,updated:1}
 const result=mergeCloud([a,b],[left,b],[a,right])
 assert.equal(result.conflicts,0)
 assert.deepEqual(result.projects,[left,{...right,stage:b.stage}])
 assert.equal(result.projects[0],left)
 assert.equal(right.stage,4)
})

test('Deletion on either side propagates when the other side merely viewed the project',()=>{
 const p=design(),viewed=change(p,{stage:5})
 for(const [left,right] of [[[viewed],[]],[[],[viewed]],[[],[]]]){
  assert.deepEqual(mergeCloud([p],left,right),{projects:[],conflicts:0})
 }
})

test('Translated names, briefs, key order and navigation do not trigger a cloud write',t=>{
 const initial=lang()
 t.after(()=>setLanguage(initial))
 setLanguage('en')
 const cases=kinds.flatMap(kind=>stylesFor(kind).map(style=>create(style.text)))
 for(let i=0;i<7;i++)cases.push({...create(fabricBrief(i)),fabricTemplate:i})
 const english=cases.map((p,i)=>({...p,id:String(i+1)}))
 setLanguage('zh')
 const chinese=english.map(d=>({...localizedProject(d),updated:83,stage:6,
  dims:Object.fromEntries(Object.entries(d.dims).reverse()),bodyCustom:false,photoCrop:undefined,offsets:{XL:{}}}))
 assert.notEqual(english[0].brief,chinese[0].brief)
 assert.ok(sameProjects(english,chinese))
 const result=mergeCloud(english,chinese,english)
 assert.equal(result.conflicts,0)
 assert.ok(result.projects.every(p=>p===chinese[+p.id-1]))
 setLanguage('en')
 assert.ok(sameProjects(chinese,english))
})

test('Changes to an unselected size, crop, body, image, user text and instructions remain significant',()=>{
 const p=design()
 for(const patch of [{offsets:{XL:{chest:0.635}}},{photoCrop:{zoom:125,x:-.02,y:0}},{body:p.body+2},
  {name:'One-off style'},{brief:'A warmer front panel'},{ref:'other image'},{notes:'2nd fitting'},{instructions:'Topstitch'},
  {sizes:['M','XL']},{specUnit:p.specUnit==='cm'?'in':'cm'},{weight:p.weight+1}]){
  const next=change(p,patch)
  assert.equal(sameProject(p,next),false)
  assert.ok(sameProjects(mergeCloud([p],[p],[next]).projects,[next]))
 }
})

test('Conflicting size edits keep both coherent, editable garments with stable independent IDs',()=>{
 const base={...design(),family:'100'}
 const local={...edit(base,-1.5),instructions:'Reduce',photoCrop:{zoom:125,x:.1,y:0}}
 const remote={...edit(base,2.5),instructions:'Enlarge'}
 const inputs=[[base],[local],[remote]]
 const untouched=structuredClone(inputs)
 const result=mergeCloud(...inputs)
 assert.deepEqual(inputs,untouched)
 assert.equal(result.conflicts,1)
 assert.equal(result.projects.length,2)
 const copy=result.projects.find(p=>p.id!==base.id)
 assert.match(copy.id,/^\d{16}$/)
 assert.ok(Number.isSafeInteger(+copy.id))
 assert.equal(copy.family,undefined)
 assert.equal(copy.code,local.code)
 assert.deepEqual(copy.dims,local.dims)
 assert.deepEqual(copy.offsets,local.offsets)
 assert.deepEqual(copy.photoCrop,local.photoCrop)
 assert.equal(copy.instructions,local.instructions)
 assert.doesNotThrow(()=>projectFile(copy))
 assert.deepEqual(result.projects.find(p=>p.id===base.id),remote)
 assert.deepEqual(mergeCloud(...inputs),result)
 assert.deepEqual(mergeCloud([base],[local],result.projects),{...result,conflicts:0})
 assert.deepEqual(mergeCloud([base],result.projects,[remote]),{...result,conflicts:0})
})

test('Edit versus deletion recovers the edited garment separately in either direction',()=>{
 const base=design(),modified=edit(base,5)
 for(const [left,right] of [[[],[modified]],[[modified],[]]]){
  const result=mergeCloud([base],left,right)
  assert.equal(result.conflicts,1)
  assert.equal(result.projects.length,1)
  assert.notEqual(result.projects[0].id,base.id)
  assert.deepEqual(result.projects[0].offsets,modified.offsets)
  assert.deepEqual(mergeCloud([base],left,result.projects),{...result,conflicts:0})
 }
})

test('A retried first pairing across languages reuses the conflict copy after a lost acknowledgement',t=>{
 const initial=lang()
 t.after(()=>setLanguage(initial))
 setLanguage('en')
 const local=design(),remote=edit(local,1)
 const accepted=mergeCloud([],[local],[remote])
 assert.equal(accepted.conflicts,1)
 setLanguage('zh')
 const repeated=mergeCloud([],[localizedProject(local)],accepted.projects)
 assert.equal(repeated.conflicts,0)
 assert.ok(sameProjects(accepted.projects,repeated.projects))
})

test('Conflict IDs skip existing records and preserve full-length custom names',()=>{
 const a={...design(),name:'M'.repeat(64)}
 const b=edit(a,2)
 const occupied=mergeCloud([],[a],[b]).projects.find(d=>d.id!==a.id).id
 const other=design(occupied,'sweater')
 const result=mergeCloud([],[a,other],[b])
 assert.equal(result.conflicts,1)
 assert.equal(new Set(result.projects.map(d=>d.id)).size,3)
 assert.ok(result.projects.includes(other))
 const copy=result.projects.find(d=>d.id!==a.id&&d.id!==other.id)
 assert.equal(copy.name,a.name)
 assert.doesNotThrow(()=>projectFile(copy))
})

test('Replaying either side of a successful merge never duplicates or loses revisions',()=>{
 const p=design()
 const revisions=[[],[p],[change(p,{notes:'A'})],[change(p,{notes:'B'})],[edit(p,.5)]]
 for(const base of [[],[p]])for(const here of revisions)for(const there of revisions){
  const {projects}=mergeCloud(base,here,there)
  for(const [local,remote] of [[here,projects],[projects,there],[projects,projects]]){
   const replay=mergeCloud(base,local,remote)
   assert.equal(replay.conflicts,0)
   assert.ok(sameProjects(replay.projects,projects))
   if(local===remote)assert.equal(replay.projects,local)
  }
 }
})
