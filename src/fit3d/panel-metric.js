import {fabricBase} from '../fabricLibrary.js'
import {isFT400,terryRatio} from './terry.js'
import {layout} from '../geometry.js'

// Pattern space is in centimetres on the stitch line. A sewn vertex can
// belong to two charts, including both edges of the same closed sleeve.
// Keep both UVs. Subtracting coordinates across a seam would turn a short
// edge into a spring with the length of almost the entire circumference.
const {abs,min,max,sqrt,sin,PI}=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=t=>min(1,max(0,t))
// On a half-ellipse equal angular steps cover more cloth near its centre.
const oval=t=>t-.023*sin(2*PI*t)
function atHeight(points,y){
  let k=1
  while(k<points.length-1&&points[k][1]<y)k++
  const a=points[k-1],b=points[k]
  return mix(a[0],b[0],clamp((y-a[1])/(b[1]-a[1]||1)))
}

// Armhole and cap have matching arc lengths, but the two Bézier curves
// are parameterized differently. Sample by stitch distance from the start of each cap half.
function station({pts,length},t){
  let distance=t*length
  for(let k=1;k<pts.length;k++){
    const a=pts[k-1],b=pts[k],span=Math.hypot(b[0]-a[0],b[1]-a[1])
    if(distance<=span&&span>0)return [mix(a[0],b[0],distance/span),mix(a[1],b[1],distance/span)]
    distance-=span
  }
  return pts.at(-1)
}

function tops(chart,s,p,tee){
  // The first continuous body ring is at the underarm. The last three
  // intervals are either a 2 cm turn-up or a separate folded rib strip.
  const hem=s.torso.length-4
  for(const [piece,start] of [[p.front,36],[p.back,12]]){
    const under=piece.coords[4][1],end=piece.coords[5][1],turn=tee?2:0
    const put=chart()
    for(let r=10;r<=(tee?hem+3:hem);r++){
      const y=r<=hem?mix(under,end-turn,(r-10)/(hem-10)):end-turn+turn*(r-hem)/3
      const half=atHeight(piece.edges[4].pts,y)
      for(let k=0;k<=24;k++){
        const u=oval(k/24)
        put(s.torso[r][(start+k)%48],k,half*(2*u-1),y,k===0||k===24,r===hem,
            clamp((r-10)/3))
      }
    }
  }
  if(!tee)strip(chart,s.torso,hem,36,p.hem)
  if(s.collar.length)strip(chart,s.collar.slice().reverse(),0,24,p.neckband)

  // Interpolate from the actual front and back sleeve cap curves down to
  // the opening. The warp fans out slightly from the crown on tapered cuts.
  const {edges,coords}=p.sleeve
  for(const rows of s.sleeves){
    const put=chart(),wrist=rows.length-(tee?3:4),turn=tee?2:0
    for(let k=0;k<=32;k++){
      const [x,y]=k<16?station(edges[4],k/16):station(edges[0],(k-16)/16)
      const end=mix(coords[3][0],coords[2][0],k/32),height=coords[2][1]
      for(let r=0;r<=(tee?wrist+2:wrist);r++){
        const t=min(1,r/wrist),v=mix(y,height-turn,t)+turn*max(0,r-wrist)/2
        put(rows[r][(k+21)%32],k,mix(x,end,t),v,k===0||k===32,r===wrist||r===0,
            .47*clamp((r-1)/4))
      }
    }
    if(!tee)strip(chart,rows,wrist,21,p.cuff)
  }
}

// Folded strips have grain along the long edge. Use the doubled pattern
// height only once and rotate the chart into the same weft/warp frame.
function strip(chart,rows,start,join,piece){
  const count=rows[0].length,put=chart(true)
  for(let r=start;r<rows.length;r++){
    const height=.5*piece.coords[2][1]*(r-start)/(rows.length-1-start)
    for(let k=0;k<=count;k++)
      put(rows[r][(join+k)%count],k,height,piece.coords[1][0]*k/count,k===0||k===count,r===start,.55)
  }
}

function trousers(chart,s,p){
  // The elastic governs the relaxed circumference while the two casing
  // pieces supply the folded height. The gathered shell may be wider.
  const belt=chart(true)
  for(let r=0;r<=3;r++)for(let k=0;k<=48;k++)
    belt(s.seat[r][(k+12)%48],k,p.waistband.coords[2][1]*r/6,
         p.elastic.coords[1][0]*k/48,k%24===0,r===3,.55)
  for(const [side,leg] of s.legs.entries()){
    for(const [piece,dir] of [[p.pantFront,-1],[p.pantBack,1]]){
      const a=piece.coords,upper=chart(),lower=chart()
      // Keep the common saddle bridge and its explicit stitches in the
      // fitted frame. Each quarter above it has its own centre seam lift.
      for(let r=3;r<=10;r++){
        const t=(r-3)/7,outerY=mix(a[0][1],a[9][1],t),innerY=mix(a[1][1],a[2][1],t)
        const x=atHeight(piece.outer,outerY),end=atHeight(piece.centerSeam,innerY)
        for(let k=0;k<=12;k++){
          const u=2*oval(k/24),j=(12+dir*k)*(side?1:-1)
          upper(s.seat[r][(48+j)%48],k,mix(x,end,u),mix(outerY,innerY,u),
                k===0||k===12,r===3,.72)
        }
      }
      // Use the drafted knee notch and curved inseam. The front and back
      // have different widths at the same height. Preserve that balance.
      const last=leg.length-1
      for(let r=0;r<=last;r++){
        const y=r<=13?mix(a[3][1],a[4][1],r/13):mix(a[4][1],a[5][1],(r-13)/(last-13))
        const x=atHeight(piece.outer,y),end=atHeight(piece.inner,y)
        for(let k=0;k<=18;k++)
          lower(leg[r][(12+dir*k+36)%36],k,mix(x,end,k/18),y,
                k===0||k===18,r===last-1,clamp(r/5))
      }
    }
  }
}

// Build once per design change. All time steps use the solver's existing
// packed buffers. No pattern lookups, allocations or trig in the sweeps.
export function panelMetric(spec,d){
  if(!d.dims||!spec.torso||!spec.kind||spec.kind!==d.kind)return null
  const {pieces}=layout({kind:d.kind,dims:d.dims,seam:0})
  const ft400=isFT400(d)
  const uv=new Array(spec.rest.length/3)
  function chart(folded=false){
    function put(i,column,u,v,side,band,weight){
      uv[i]={piece:put,column,u,v,side,band,weight,folded,next:uv[i]}
    }
    return put
  }
  if(d.kind==='pants')trousers(chart,spec,pieces)
  else tops(chart,spec,pieces,d.kind==='tee')

  return function read(i,j,out){
    for(let a=uv[i];a;a=a.next)for(let b=uv[j];b;b=b.next){
      if(a.piece!==b.piece||abs(a.column-b.column)>2)continue
      const u=a.u-b.u,v=a.v-b.v,squared=u*u+v*v
      if(!(squared>1e-10&&Number.isFinite(squared)))continue
      out.length=sqrt(squared)
      out.warp=v*v/squared
      out.weight=min(a.weight,b.weight)
      out.seam=(a.side&&b.side&&a.column===b.column)||(a.band&&b.band&&a.column!==b.column)
      out.folded=a.folded
      out.terry=ft400&&!a.folded&&!out.seam
      return true
    }
    return false
  }
}

// Preview anisotropy ratios. Only the merino bend ratio comes from the
// measured wale/course response. Cross-grain stretch of knits and twill,
// diagonal yield and the reinforcement of stitched edges are estimates.
const crossStretch=[1.43,1.57,1.38,1.48,1.73,1.82,1.32]
const crossBend=[1.14,1.18,1.12,1.18,1.26,1,1.24]
export function panelResponse(edge,kind,length,mat,grain){
  const bias=4*edge.warp*(1-edge.warp)
  const base=fabricBase(mat)
  const ratio=kind==='bend'?crossBend[base]*grain
    :kind==='stretch'&&edge.terry?terryRatio:crossStretch[base]
  const gain=ratio**(.5-edge.warp)
  edge.compliance=(kind==='shear'?gain*(.81+.34*bias):gain)
                   *(edge.seam?.72:1)*(edge.folded?.85:1)
  // The guide includes supported body volume and gathers. Limit the change
  // of intrinsic length where a flat cut is incompatible with that volume
  // or a second-neighbour chord spans a bent surface. Resolve less of the
  // excess when the pattern is longer. Compression would otherwise buckle
  // individual cells into points, finer than this mesh can represent.
  const limit=(edge.length>length?.009:.038)*(kind==='bend'?.63:1)
  return length*(1+edge.weight*limit*Math.tanh(.37*(edge.length/length-1)/limit))
}
