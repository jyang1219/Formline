import test from 'node:test'
import assert from 'node:assert/strict'
import {create,stylesFor,adjustSize} from '../src/model.js'
import {layout} from '../src/geometry.js'
import {bodyProfile} from '../src/fit3d/body.js'
import {garmentSpec} from '../src/fit3d/garment.js'
import {panelMetric,panelResponse} from '../src/fit3d/panel-metric.js'
import {createSolver} from '../src/fit3d/solver.js'

function fixture(kind){
  const d=create(stylesFor(kind)[0].text)
  const form=bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind)
  const spec=garmentSpec(d,form)
  return {d,form,spec,read:panelMetric(spec,d)}
}

function measure(read,row,start=0,count=row.length,dir=1){
  let sum=0
  const edge={},index=k=>row[(start+dir*k+row.length)%row.length]
  for(let i=0;i<count;i++){
    assert.ok(read(index(i),index(i+1),edge))
    assert.ok(edge.length>0&&edge.length<10,'edge crossed the pattern instead of its seam')
    sum+=edge.length
  }
  return sum
}

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' vs '+b)

for(const kind of ['tee','hoodie','sweater','pants']){
  test(kind+' sewn rings unfold to the actual draft widths without seam allowances',()=>{
    const {d,spec,read}=fixture(kind),m=d.dims
    const {pieces}=layout({...d,seam:2})
    if(kind==='pants'){
      near(measure(read,spec.seat[0]),m.waist)
      near(measure(read,spec.seat[10]),m.hip)
      for(const rows of spec.legs){
        const knee=rows[13]
        near(measure(read,knee),m.knee)
        near(measure(read,rows.at(-1)),m.opening)
        for(const [piece,dir] of [[pieces.pantFront,-1],[pieces.pantBack,1]])
          near(measure(read,knee,12,18,dir),piece.coords[4][0]-piece.coords[7][0])
      }
    }else{
      // Row 10 contains shared armscye stitches. Check a full, unbroken
      // cross-section against the straight-sided version of this pattern.
      const straight=panelMetric(spec,{...d,dims:{...m,hem:m.chest}})
      near(measure(straight,spec.torso[11]),m.chest)
      near(measure(read,spec.torso.at(-1)),kind==='tee'?m.hem:pieces.hem.coords[1][0])
      for(const sleeve of spec.sleeves)near(measure(read,sleeve.at(-1)),2*m.cuff)
    }
  })

  test(kind+' cut changes move simulated cloth even when the fitted guide is held fixed',()=>{
    const {d,spec,form}=fixture(kind)
    const original=spec.rest.slice(),field=kind==='pants'?'opening':'hem'
    const changed=adjustSize(d,field,d.dims[field]+9)
    const a=createSolver(spec,form,d),b=createSolver(spec,form,d)
    b.retarget(spec,form,changed)
    for(let i=0;i<9;i++){a.step();b.step()}
    const ids=(kind==='pants'?spec.legs[0]:spec.torso).at(-1)
    const delta=ids.reduce((sum,id)=>sum+Math.abs(a.positions[id*3]-b.positions[id*3]),0)
    assert.ok(delta>.001)
    assert.deepEqual(spec.rest,original)
  })
}

test('Grain follows the cut and rotates across a folded cuff. A stitched side resists more than the panel',()=>{
  const {spec,read}=fixture('sweater'),body=spec.torso,arm=spec.sleeves[0]
  function sample(i,j,kind){
    const edge={}
    assert.ok(read(i,j,edge))
    panelResponse(edge,kind,edge.length,5,1.3)
    return edge
  }
  const across=sample(body[17][0],body[17][1],'bend')
  const down=sample(body[17][0],body[18][0],'bend')
  const side=sample(body[17][12],body[18][12],'bend')
  const cuff=sample(arm.at(-1)[20],arm.at(-1)[21],'stretch')
  near(across.warp,0)
  near(down.warp,1)
  near(cuff.warp,1)
  assert.equal(cuff.folded,true)
  assert.equal(side.seam,true)
  assert.equal(down.seam,false)
  assert.ok(side.compliance<down.compliance&&down.compliance<across.compliance)
  const diagonal=sample(body[17][0],body[18][1],'shear')
  assert.ok(diagonal.warp>0&&diagonal.warp<1)
})

test('Extreme drafts keep finite, symmetric rest metrics and leave the saddle stitches explicit',()=>{
  for(const kind of ['tee','hoodie','sweater','pants']){
    for(const value of [0,500]){
      let d=create(stylesFor(kind)[0].text,'',value?'XXXL':'XXS')
      for(const field of Object.keys(d.dims))d=adjustSize(d,field,value)
      const spec=garmentSpec(d,bodyProfile(d.body,d.bodyWaist,d.bodyHip,d.kind))
      const read=panelMetric(spec,d),a={},b={},p=spec.rest
      let mapped=0
      for(const [i,j,type] of spec.links){
        const match=read(i,j,a)
        if(type==='seam'){if(match)near(a.weight,0);continue}
        if(!match)continue
        mapped++
        assert.ok(read(j,i,b))
        near(a.length,b.length)
        near(a.warp,b.warp)
        const u=3*i,v=3*j,length=Math.hypot(p[u]-p[v],p[u+1]-p[v+1],p[u+2]-p[v+2])
        const target=panelResponse(a,type,length,d.mat,1)
        assert.ok(a.compliance>0&&Number.isFinite(a.compliance))
        assert.ok(target>=.96*length&&target<=1.01*length)
      }
      assert.ok(mapped>spec.links.length*.6)
    }
  }
})
