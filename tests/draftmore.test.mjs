import test from 'node:test'
import assert from 'node:assert/strict'
import {create,allSizes,kinds,forSize,option,measuresFor,adjustSize,measureBounds,usSizes,recommendPants,operations,bomRows,sizeRows} from '../src/model.js'
import {layout,pieceIds,pieceName,defaultMeasure,drawPattern,dxf} from '../src/geometry.js'
import {setLanguage,setUnit,fmt} from '../src/i18n.js'

const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' differs from '+b)
const arc=points=>points.slice(1).reduce((n,[x,y],i)=>n+Math.hypot(x-points[i][0],y-points[i][1]),0)

function checkContour(points,context){
  const n=points.length
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
  let area=0
  for(let i=0;i<n;i++){
    const a=points[i],b=points[(i+1)%n]
    area+=a[0]*b[1]-a[1]*b[0]
    for(let j=i+2;j<n;j++){
      if(i===0&&j===n-1)continue
      const c=points[j],d=points[(j+1)%n]
      if(cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0)
        assert.fail(context+' intersects at '+i+' and '+j)
    }
  }
  assert.ok(Number.isFinite(area)&&area>0,context+' has invalid area')
  return area/2
}

function validate(d){
  const m=d.dims,{pieces,width,height}=layout(d)
  const context=[d.kind,d.variant,d.size].join('/')
  const ids=pieceIds(d)
  for(const id of ids){
    assert.ok(pieceName(id))
    assert.ok(defaultMeasure[id] in m)
  }
  const rects=[]
  for(const p of Object.values(pieces)){
    assert.ok(ids.includes(p.key))
    assert.ok(pieceName(p.id))
    const label=context+' '+p.id
    const area=checkContour(p.outline,label+' stitch')
    const cutArea=checkContour(p.cut,label+' cut')
    if(d.seam)assert.ok(cutArea>area,label)
    const [x,y]=p.xy
    const r={l:x+p.box.l,r:x+p.box.r,t:y+p.box.t,b:y+p.box.b}
    assert.ok(r.l>-.001&&r.r<=width+.001&&r.t>-.001&&r.b<=height+.001,label)
    for(const q of rects)assert.ok(q.r<r.l||q.l>r.r||q.b<r.t||q.t>r.b,label+' overlaps')
    rects.push(r)
  }
  if(d.kind==='pants'){
    const {pantFront:f,pantBack:b,waistband:w,elastic:e}=pieces
    assert.deepEqual(Object.keys(pieces),['pantFront','pantBack','waistband','elastic'])
    close(arc(f.centerSeam)+m.band,m.rise)
    close(arc(b.inner),m.inseam)
    close(arc(f.inner),m.inseam)
    close(arc(f.outer),arc(b.outer))
    close(2*arc(f.coords.slice(0,2))+2*arc(b.coords.slice(0,2)),m.hip)
    for(const [i,j,k] of [[2,9,'hip'],[3,8,'thigh'],[4,7,'knee'],[5,6,'opening']]){
      const span=p=>p.coords[i][0]-p.coords[j][0]
      close((span(f)+span(b))*(k==='hip'?2:1),m[k])
    }
    close(e.coords[1][0],m.waist)
    close(w.coords[1][0]*2,m.hip)
    close(w.coords[2][1],2*m.band)
    return
  }
  const {front,back,sleeve,neckband,cuff,hem,hood,pocket}=pieces,tee=d.kind==='tee'
  close(front.edges[3].length,sleeve.edges[4].length)
  close(back.edges[3].length,sleeve.edges[0].length)
  close(sleeve.edges[1].length,sleeve.edges[3].length)
  close(sleeve.edges[2].length,m.cuff*2*(tee?1:1.28))
  close(sleeve.coords[2][1]+(tee?0:m.band),m.sleeve)
  close(front.coords[5][1]+(tee?0:m.band),m.length)
  close(front.edges[5].length+back.edges[5].length,m.hem)
  if(tee||d.kind==='sweater'){
    assert.ok(!hood&&!pocket)
    close(front.coords[2][0]-front.coords[0][0],m.neck)
    close(neckband.coords[2][1],2*(tee?m.band:2))
    close(neckband.coords[1][0],.89*2*(front.edges[0].length+back.edges[0].length))
  }else{
    assert.ok(hood&&!neckband)
    assert.equal(Boolean(pocket),d.pocket)
  }
  if(tee)assert.ok(!cuff&&!hem)
  else{
    close(cuff.coords[1][0],2*m.cuff)
    close(cuff.coords[2][1],2*m.band)
    close(hem.coords[1][0],m.hem*.86)
  }
}

for(const kind of kinds)test(kind+' stitch lengths, cuts, grade set and 1:1 mm DXF',()=>{
  for(let v=0;v<3;v++){
    const seed={...create('','','M',kind),...option('',v,'M','cm',kind)}
    for(const size of allSizes){
      const d=forSize(seed,size)
      validate(d)
      const file=dxf(d)
      assert.ok(file.includes('$INSUNITS\r\n70\r\n4\r\n'))
      assert.ok(file.includes('US '+size+'     '))
      assert.doesNotMatch(file,/NaN|Infinity|undefined/)
      for(const p of Object.values(layout(d).pieces)){
        const id=p.id.toUpperCase()
        for(const layer of ['CUT','STITCH','GRAIN'])assert.ok(file.includes(id+'_'+layer+'\r\n'))
        const xs=[...file.matchAll(new RegExp('VERTEX\\r\\n8\\r\\n'+id+'_CUT\\r\\n10\\r\\n([.0-9-]+)','g'))].map(m=>Number(m[1]))
        assert.ok(Math.abs(Math.max(...xs)-Math.min(...xs)-10*p.box.w)<.002)
      }
    }
  }
})
test('Legacy projects still produce the hoodie pattern',()=>{
  const d=create('hoodie')
  assert.equal(dxf({...d,kind:undefined}),dxf(d))
})
test('Changing any finished dimension updates the pattern and keeps seams balanced',()=>{
  for(const kind of kinds){
    const seed=create('','','M',kind)
    for(const key of Object.keys(measuresFor(seed))){
      if(key==='pocket'&&!seed.pocket)continue
      for(const bound of measureBounds(seed,key)){
        const d=adjustSize(seed,key,bound)
        validate(d)
        if(d.dims[key]!==seed.dims[key])assert.ok(dxf(d)!==dxf(seed),kind+' '+key)
      }
    }
  }
})

function context(){
  return new Proxy({
    measureText(label){return {width:String(label).length*6}},
  },{get(target,key){return target[key]??((...args)=>{
    for(const value of args)if(typeof value==='number'&&!Number.isFinite(value))assert.fail(String(key)+' '+value)
  })}})
}
test('Bilingual pattern labels, measurement overlays and piece picking',()=>{
  const canvas={width:900,height:1020,getContext:context}
  for(const lang of ['en','zh']){
    setLanguage(lang)
    setUnit(lang==='zh'?'cm':'in')
    for(const kind of kinds){
      const d=create('','','M',kind)
      const {pieces,width,height}=layout(d),keys=measuresFor(d)
      for(const key of Object.keys(keys))drawPattern(canvas,d,pieceIds(d)[0],1,true,true,{},key)
      const view=drawPattern(canvas,d)
      const k=Math.min((canvas.width-120)/width,(canvas.height-120)/height)
      for(const p of Object.values(pieces)){
        const x=(p.xy[0]+p.center[0]-width/2)*k+450,y=(p.xy[1]+p.center[1]-height/2)*k+510
        assert.equal(view.pick(x,y),p.key)
        assert.ok(view.field(x,y) in keys)
      }
    }
  }
})

test('Pants recommendation accommodates both measurements across all 64 waist/hip pairs',()=>{
  for(const [i,w] of allSizes.entries())for(const [j,h] of allSizes.entries()){
    assert.equal(recommendPants(usSizes[w].waist,usSizes[h].hip),allSizes[Math.max(i,j)])
  }
  assert.equal(recommendPants(usSizes.XXS.waistMin,usSizes.XXXL.hipMax),'XXXL')
  assert.equal(recommendPants(usSizes.M.waist,usSizes.XXXL.hipMax+1),undefined)
  assert.equal(recommendPants(usSizes.XXS.waistMin-1,usSizes.M.hip),undefined)
})

test('Tech-pack tables use the selected block, locale, units and edited sample measurement',()=>{
  for(const locale of ['en','zh'])for(const units of ['cm','in']){
    setLanguage(locale)
    setUnit(units)
    for(const kind of kinds){
      const seed=create('','','M',kind)
      const key=kind==='pants'?'hip':kind==='hoodie'?'hood':'neck'
      const d=adjustSize(seed,key,seed.dims[key]+1.5)
      const rows=sizeRows(d),label=measuresFor(d)[key][0]
      const edited=rows.find(row=>row[0]===label)
      assert.equal(edited[rows[0].indexOf('M')],fmt(d.dims[key]))
      assert.equal(edited[rows[0].indexOf('S')],fmt(forSize(seed,'S').dims[key]))
      const all=JSON.stringify([rows,operations(d),bomRows(d)])
      assert.doesNotMatch(all,/NaN|Infinity|undefined/)
      if(locale==='en')assert.doesNotMatch(all,/\p{Script=Han}/u)
      if(kind!=='hoodie')assert.doesNotMatch(all,/hood|kangaroo|embroid|帽片|连帽|装帽|袋鼠|绣花/i)
      if(kind==='pants')assert.doesNotMatch(all,/neck|chest|sleeve|领标|胸围|袖口/i)
    }
  }
})
