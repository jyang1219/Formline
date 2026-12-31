import test from 'node:test'
import assert from 'node:assert/strict'
import {create,kinds,measuresFor} from '../src/model.js'
import {drawPattern} from '../src/geometry.js'
import {beginResize,resizeAt} from '../src/fit3d/dragMeasure.js'

const canvas={width:450,height:510,getContext:()=>new Proxy({
  measureText:()=>({width:36})
},{get:(o,k)=>o[k]??(()=>{})})}

test('Every CAD measurement can be dragged along its own axis for all four cuts',()=>{
  const vertical=['length','sleeve','hood','band','rise','inseam']
  for(const kind of kinds){
    const d=create('','','M',kind)
    const view=drawPattern(canvas,d)
    assert.equal(view.resizePoint(0,0),undefined)
    const found=new Set()
    for(let y=0;y<canvas.height;y+=4)for(let x=0;x<canvas.width;x+=4){
      const p=view.resizePoint(x,y)
      if(!p||found.has(p.field))continue
      found.add(p.field)
      assert.equal(p.field,view.field(x,y))
      assert.equal(p.piece,view.pick(x,y))
      assert.equal(!!p.dy,vertical.includes(p.field))
      assert.equal(Math.hypot(p.dx,p.dy),1)
      const start=beginResize(d,p)
      const forward=resizeAt(start,p.dx*6,p.dy*6)
      const backward=resizeAt(start,-p.dx*6,-p.dy*6)
      assert.ok(forward.delta>=0&&backward.delta<=0&&forward.delta>backward.delta)
      assert.equal(resizeAt(start,p.dy*6,-p.dx*6).delta,0)
    }
    assert.deepEqual(found,new Set(Object.keys(measuresFor(d))))
  }
})
