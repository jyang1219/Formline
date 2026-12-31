// A conservative local transfer for small, contrasting breast motifs. Stay
// inside the central chest and reject edges, long bands, zippers and noise.
const {min,max,round,abs}=Math
const average=(r,g,b)=>(r+2*g+b)*.25
const median=a=>a.sort((x,y)=>x-y)[a.length>>1]
export const asksForPrint=d=>d.kind!=='pants'&&d.design&&
 /embroider|left[ -]?(?:chest|breast)|graphic|artwork|logo|badge|emblem|motif|print|胸标|左胸|胸口|胸前|图案|刺绣|印花|徽章|绣花/i.test(d.brief)&&
 !/no (?:logos?|embroider|print|graphics)|without (?:a )?(?:logo|print)|无刺绣|不要刺绣|无印花|无图案|无标/i.test(d.brief)

export function chestPrint(rgba,w,h){
 if(w<128||h<128||rgba.length!==w*h*4)return null
 const x0=round(.554*w),x1=round(.716*w),y0=round(.295*h),y1=round(.553*h)
 const W=x1-x0,H=y1-y0
 const samples=[[],[],[]]
 for(let y=y0;y<y1;y+=3)for(let x=x0;x<x1;x+=3){
  const p=(y*w+x)*4
  for(let c=0;c<3;c++)samples[c].push(rgba[p+c])
 }
 const [R,G,B]=samples.map(median)
 const mask=new Uint8Array(W*H)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const p=((y+y0)*w+x+x0)*4
  const r=rgba[p]-R,g=rgba[p+1]-G,b=rgba[p+2]-B
  const l=average(r,g,b)
  // The median approximates nearby cloth. A change in hue is more
  // reliable than a change in lightness under the hood.
  const delta=max(max(r,g,b)-min(r,g,b),abs(l)*.72)
  const weight=(delta-24)/35
  mask[y*W+x]=round(255*max(0,min(1,weight)))
 }
 const seen=new Uint8Array(mask.length)
 let best=null
 for(let start=0;start<mask.length;start++){
  if(seen[start]||mask[start]<150)continue
  let l=W,r=0,t=H,b=0,strong=0
  const queue=[start]
  seen[start]=1
  for(let j=0;j<queue.length;j++){
   const i=queue[j],x=i%W,y=i/W|0
   l=min(l,x);t=min(t,y);r=max(r,x);b=max(b,y)
   if(mask[i]>195)strong++
   for(let v=max(0,y-1);v<=min(H-1,y+1);v++)for(let u=max(0,x-1);u<=min(W-1,x+1);u++){
    const k=v*W+u
    if(!seen[k]&&mask[k]>55){seen[k]=1;queue.push(k)}
   }
  }
  const width=r-l+1,height=b-t+1
  if(l<2||t<2||r>=W-2||b>=H-2||width<5||height<5||max(width,height)>min(84,w*.14)
     ||width>height*3.5||height>width*3||strong<18||strong<width*height*.12)continue
  const score=strong/(1+abs((l+r)/W-1)+abs((t+b)/H-1))
  if(!best||score>best.score)best={l,t,r,b,score}
 }
 if(!best)return null
 const l=best.l-2,t=best.t-2,width=best.r-l+3,height=best.b-t+3
 const pixels=new Uint8Array(width*height*4)
 for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
  const p=((t+y+y0)*w+x0+l+x)*4,i=(y*width+x)*4
  const a=mask[(t+y)*W+l+x]
  if(!a)continue
  pixels.set(rgba.subarray(p,p+3),i)
  pixels[i+3]=a
 }
 return {width,height,pixels}
}
export async function readPrint(url){
 if(!url?.startsWith('blob:'))return null
 const img=new Image()
 img.src=url
 await img.decode()
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d')
 ctx.drawImage(img,0,0,512,512)
 const clip=chestPrint(ctx.getImageData(0,0,512,512).data,512,512)
 return clip&&{...clip,id:url}
}
