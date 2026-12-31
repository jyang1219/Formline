import test from 'node:test'
import assert from 'node:assert/strict'
import {create,stylesFor} from '../src/model.js'
import {frameFor,synthesize} from '../src/design/appearance.js'
import {chestPrint} from '../src/fit3d/artwork.js'

// Use a uniform atlas to isolate the centimetre map from the photographed
// illumination. A stripe or print must not depend on the source brightness.
const sheet={alpha:new Uint8Array(1254**2).fill(255),lum:new Uint8Array(1254**2).fill(110)}
function garment(kind,changes={},size='M'){
 const d=create(stylesFor(kind)[0].text,'',size)
 const design={seed:3,index:0,panel:'plain',closure:'pullover',cord:false,accent:'#DF2131',...changes}
 return {...d,colorHex:'#171717',embroidery:false,design}
}
function flat(d,back=false,res=4,atlas=sheet){
 const frame=frameFor([d]),width=Math.round(frame.width*res),scale=width/frame.width
 const {data}=synthesize(atlas,d,back,frame,width)
 return (x,y)=>{
  const i=4*(width*Math.floor((y+frame.up)*scale)+Math.floor(width/2+x*scale))
  return [...data.slice(i,i+4)]
 }
}
function mark(width,height,alpha=255){
 const pixels=new Uint8Array(4*width*height)
 for(let i=0;i<pixels.length;i+=4)pixels.set([22,235,37,alpha],i)
 return {id:'green',pixels,width,height}
}
const green=([r,g])=>g-r>120
const accent=([r,g])=>r-g>100

test('Front artwork uses the physical size, left chest anchor and stripe clearance of the live material',()=>{
 const live=chestPrint({addEventListener(){}})
 for(const kind of ['hoodie','tee','sweater'])for(const size of ['XXS','XXXL']){
  const stripe=size==='XXS'
  const d=garment(kind,{panel:stripe?'stripe':'plain'},size)
  d.artwork=stripe?mark(48,96):mark(96,48)
  assert.equal(live.update(d),true)
  const {x,y,z,w}=live.placement
  const width=1/z*d.artwork.width/(d.artwork.width+2)
  const height=1/w*d.artwork.height/(d.artwork.height+2)
  const front=flat(d),back=flat(d,true)
  assert.ok(green(front(x,y)))
  assert.ok(!green(front(-x,y)))
  assert.ok(!green(back(x,y)))
  for(const sign of [-1,1]){
   assert.ok(green(front(x+sign*(width/2-.4),y)))
   assert.ok(!green(front(x+sign*(width/2+.4),y)))
   assert.ok(green(front(x,y+sign*(height/2-.4))))
   assert.ok(!green(front(x,y+sign*(height/2+.4))))
  }
  if(stripe){
   assert.ok(accent(front(x,d.dims.length*.33)))
   assert.ok(accent(back(x,d.dims.length*.33)))
   assert.ok(!accent(front(x,y+height/2+.8)))
  }
 }
})

test('Transparent art replaces the stock emblem, mixes in linear light and stays off pants',()=>{
 const d=garment('hoodie')
 const x=d.dims.chest*.085,y=d.dims.length*.32
 const plain=flat(d),transparent=flat({...d,embroidery:true,artwork:mark(1,1,0)})
 const stock=flat({...d,embroidery:true}),semi=flat({...d,artwork:mark(1,1,128)})
 const seam=d.dims.length*6.12/21
 assert.notDeepEqual(stock(x,seam),plain(x,seam))
 assert.deepEqual(transparent(x,seam),plain(x,seam))
 assert.ok(semi(x,y)[1]>165&&semi(x,y)[1]<185)
 const pants=garment('pants')
 assert.deepEqual(flat({...pants,artwork:mark(4,4)})(x,y),flat(pants)(x,y))
})

test('Chest bands terminate at sleeve joins and jacket zips and cord tips stay on the front',()=>{
 const d=garment('hoodie',{panel:'stripe',closure:'halfZip',cord:true}),m=d.dims
 const front=flat(d,false,6),back=flat(d,true,6)
 const center=.33*m.length,eye=22*(m.length-m.band)/(524-93)
 for(const view of [front,back]){
  assert.ok(accent(view(12,center+2.7)))
  assert.ok(!accent(view(12,center+3.3)))
  assert.ok(!accent(view(.25*m.chest+6,center)))
 }
 assert.ok(front(0,center)[1]>45)
 assert.ok(accent(back(0,center)))
 assert.ok(front(0,m.length*.55)[1]<45)
 assert.ok(front(-5,eye+21.2)[1]>100)
 assert.ok(front(5,eye+21.2)[1]<45)
 assert.ok(back(-5,eye+21.2)[1]<45)
 const full=flat({...d,design:{...d.design,closure:'zip'}},false,6)
 assert.ok(full(0,m.length*.75)[1]>45)
})

test('Pocket width controls the sewn patch independently of body grading',()=>{
 const atlas={...sheet,lum:sheet.lum.slice()}
 atlas.lum.fill(155,1254*358,1254*523)
 const d=garment('hoodie'),m=d.dims
 function withPocket(pocket){
  return flat({...d,pocket:true,dims:{...m,pocket}},false,4,atlas)
 }
 const end=m.length-m.band-.78
 const narrow=withPocket(28),wide=withPocket(40)
 assert.ok(wide(17,end-3)[0]>narrow(17,end-3)[0]+12)
 assert.ok(wide(0,end-20)[0]>narrow(0,end-20)[0]+12)
})

test('An uncorded hood continues the neckline underneath the original drawstrings',()=>{
 const d=garment('hoodie'),m=d.dims
 const clean={alpha:sheet.alpha,lum:sheet.lum.slice()}
 for(let y=96;y<152;y++)for(let x=270;x<366;x++){
  // A dark seam crosses the masked cord at the angle of the hood.
  clean.lum[1254*y+x]=Math.abs(y-129-.42*(x-297))<2.7?50:121
 }
 const source={alpha:sheet.alpha.slice(),lum:clean.lum.slice()}
 for(let y=114;y<303;y++)for(let x=293;x<=301;x++){
  source.lum[1254*y+x]=166
  source.alpha[1254*y+x]=0
 }
 const view=flat(d,false,6,source)
 const x=(297-318)*(m.chest/4)/178
 const y=(129-93)*(m.length-m.band)/(524-93)
 assert.equal(view(x,y)[3],255)
 assert.ok(view(x,y)[0]+15<view(x,y+.97)[0])
})

test('Each half of a four-centimetre leg tape starts below the elastic waistband',()=>{
 const d=garment('pants',{panel:'stripe'}),m=d.dims
 const y=m.rise+m.inseam*.48,outer=m.knee*.5+4*.48
 for(const back of [true,false]){
  const view=flat(d,back)
  for(const side of [-1,1]){
   assert.ok(!accent(view(side*(m.waist*.25-.6),m.band/2)))
   assert.ok(accent(view(side*(outer-1),y)))
   assert.ok(!accent(view(side*(outer-2.5),y)))
  }
 }
 const waist=flat({...d,design:{...d.design,panel:'contrast'}})
 assert.ok(accent(waist(8,m.band-.5)))
 assert.ok(!accent(waist(8,m.band+.5)))
 const wider=flat({...d,dims:{...m,thigh:m.thigh+10}})
 const thigh=.5*m.thigh-.66*Math.max(0,.5*m.thigh-.25*m.hip)
 assert.ok(!accent(flat(d)(thigh+1,m.rise)))
 assert.ok(accent(wider(thigh+1,m.rise)))
})
