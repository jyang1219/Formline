import {test} from 'node:test'
import assert from 'node:assert/strict'
import {studioSettings,changeStudioMode,normalizeCrop,frameSize,drawStudioFrame} from '../src/studio.js'
import {create as newDesign,migrate} from '../src/model.js'
import {setLanguage} from '../src/i18n.js'

test('New designs open in 3D and older hoodie projects keep their reference shots',()=>{
  for(const brief of ['tee','hoodie','pants','sweater']){
    const d=newDesign(brief)
    assert.equal(d.studioMode,'3d')
    assert.equal(migrate(d).studioMode,'3d')
    const legacy={...d,photo:3}
    delete legacy.studioMode
    const restored=migrate(legacy)
    assert.equal(studioSettings(restored).reference,brief==='hoodie')
    assert.equal(studioSettings(restored).view,3)
    assert.ok(!('studioMode' in legacy))
  }
})

test('Every garment has a 3D side, angle and product shot, with hoodie references optional',()=>{
  for(const kind of ['tee','hoodie','pants','sweater']){
    const settings=studioSettings({kind,photo:4})
    assert.deepEqual(settings.views,['front','angle','back','side','product'])
    assert.equal(settings.view,settings.product)
    assert.equal(studioSettings({kind,studioMode:'reference'}).reference,kind==='hoodie')
  }
  const old=studioSettings({kind:'hoodie',studioMode:'reference',photo:3})
  assert.deepEqual(old.views,['front','side','back','product'])
  assert.equal(old.view,old.product)
  assert.equal(studioSettings({...old,photo:NaN}).view,0)
  assert.equal(studioSettings({ratio:'0:0'}).ratio,'4:5')
})

test('Changing a hoodie image source preserves named views, not array offsets',()=>{
  for(const [from,to] of [[0,0],[1,3],[2,2],[3,4]]){
    const old={kind:'hoodie',studioMode:'reference',photo:from,photoCrop:{zoom:175,x:.1,y:.2}}
    const next={...old,...changeStudioMode(old,'3d')}
    assert.equal(next.photo,to)
    assert.equal(next.photoCrop,undefined)
    assert.equal(changeStudioMode(next,'reference').photo,from)
  }
  assert.equal(changeStudioMode({kind:'hoodie',studioMode:'3d',photo:1},'reference').photo,0)
})

test('View names localize without changing the selected studio source or angle',()=>{
  const d={kind:'hoodie',studioMode:'3d',photo:3}
  try {
    setLanguage('en')
    assert.equal(studioSettings(d).angles[3],'Side')
    setLanguage('zh')
    assert.equal(studioSettings(d).angles[3],'侧面')
    assert.equal(studioSettings({...d,studioMode:'reference'}).angles[3],'单品')
  }finally{setLanguage('en')}
})

test('Crop math uses exact aspect ratios, disallows empty borders and scales with the output frame',()=>{
  const full={zoom:100,x:0,y:0}
  assert.deepEqual(normalizeCrop({zoom:0,x:9,y:-2}),full)
  assert.deepEqual(normalizeCrop({zoom:Infinity,x:NaN,y:1}),full)
  assert.deepEqual(normalizeCrop({zoom:300,x:-2,y:2}),{zoom:225,x:-.625,y:.625})
  const source={width:687,height:859}
  assert.deepEqual(frameSize(source,'4:5'),{width:684,height:855})
  let rect
  const ctx={drawImage:(...args)=>{rect=args}}
  const canvas={getContext:()=>ctx}
  for(const ratio of ['1:1','3:4','4:5']){
    const [rw,rh]=ratio.split(':').map(Number)
    for(const zoom of [100,125,150,175,200,225])for(const offset of [-1,0,1]){
      drawStudioFrame(canvas,source,ratio,{zoom,x:offset,y:-offset})
      const [original,x,y,w,h,dx,dy,width,height]=rect
      assert.equal(original,source)
      assert.equal(width*rh,height*rw)
      assert.ok(x>=0&&y>=0&&x+w<=source.width+1e-7&&y+h<=source.height+1e-7)
      assert.deepEqual([dx,dy,width,height],[0,0,canvas.width,canvas.height])
      assert.ok(Math.abs(w/h-rw/rh)<1e-7)
    }
  }
  const square={width:500,height:500}
  drawStudioFrame(canvas,square,'1:1',{zoom:200,x:.25,y:-.25})
  assert.deepEqual(rect.slice(1,5),[62.5,187.5,250,250])
})

test('3D hoodie studio uses the fitted mesh, separates product and model layers, and follows size edits',async t=>{
  const {garmentPhoto}=await import('../src/fit3d/snapshot.js')
  const {create,adjustSize}=await import('../src/model.js')
  const previous=globalThis.document
  t.after(()=>{
    if(previous)globalThis.document=previous
    else delete globalThis.document
  })
  // Keep the renderer's raw alpha mask before the studio backdrop is filled.
  globalThis.document={createElement(){
    const canvas={}
    const ctx={
      createImageData:(width,height)=>({data:new Uint8ClampedArray(4*width*height)}),
      putImageData:image=>{canvas.pixels=image.data},
      createLinearGradient:()=>({addColorStop(){}}),fillRect(){}
    }
    canvas.getContext=()=>ctx
    return canvas
  }}
  const d=create('hoodie')
  const [front,product,same]=await Promise.all([garmentPhoto(d),garmentPhoto(d,4),garmentPhoto(d)])
  assert.equal(same,front)
  const delta=(a,b)=>a.pixels.reduce((n,v,i)=>n+Number(Math.abs(v-b.pixels[i])>16),0)
  assert.ok(delta(front,product)>front.width*front.height*.1)
  const wider=await garmentPhoto(adjustSize(d,'chest',d.dims.chest+14))
  assert.ok(delta(front,wider)>front.width*front.height*.01)
})
