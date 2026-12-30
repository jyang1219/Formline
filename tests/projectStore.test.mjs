import test from 'node:test'
import assert from 'node:assert/strict'
import {create} from '../src/model.js'
import {mergedProjects,storedProjects} from '../src/projectStore.js'

test('Pending edits from different tabs preserve both designs and later updates',()=>{
 const older={...create('T-shirt'),id:'1',updated:5},recent={...older,name:'Changed',updated:10}
 const pants={...create('pants'),id:'2',updated:12}
 const merged=mergedProjects([recent],new Map([['1',older],['2',pants]]))
 assert.deepEqual(merged.map(p=>p.id),['2','1'])
 assert.equal(merged[1].name,'Changed')
 const removed=mergedProjects(merged,new Map([['2',null]]))
 assert.deepEqual(removed.map(p=>p.id),['1'])
})
test('Invalid neighbours do not prevent a local project from reopening',()=>{
 const saved=create('sweater')
 const items=storedProjects(JSON.stringify([null,{id:2},{...saved,stage:102}]))
 assert.equal(items.length,1)
 assert.equal(items[0].id,saved.id)
 assert.equal(items[0].stage,1)
 assert.throws(()=>storedProjects('{'))
})
