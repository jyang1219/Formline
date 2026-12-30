// A median-split box tree with a contiguous preorder layout. Coordinates are
// never rounded to Float32. A refit is a bottom-up union of the actual boxes,
// so arbitrarily large displacements never invalidate the broad phase.
export function boxTree(box,n){
 const ids=Uint32Array.from({length:n},(_,i)=>i)
 const size=Math.max(0,2*n-1),bounds=new Float64Array(6*size)
 const skip=new Int32Array(size),leaf=new Int32Array(size),lowest=new Int32Array(size)
 let used=0
 const center=(id,k)=>box[id*6+k]+box[id*6+k+3]
 function split(lo,hi,mid,k){
  let a=lo,b=hi-1
  while(a<b){
   const pivot=center(ids[(a+b)>>>1],k)
   let i=a,j=b
   while(i<=j){
    while(center(ids[i],k)<pivot)i++
    while(center(ids[j],k)>pivot)j--
    if(i<=j){const t=ids[i];ids[i++]=ids[j];ids[j--]=t}
   }
   if(mid<=j)b=j
   else if(mid>=i)a=i
   else break
  }
 }
 function build(lo,hi){
  const node=used++
  if(hi-lo===1)lowest[node]=leaf[node]=ids[lo]
  else{
   leaf[node]=-1
   let axis=0,extent=-1
   for(let d=0;d<3;d++){
    let l=Infinity,h=-Infinity
    for(let j=lo;j<hi;j++){
     const c=center(ids[j],d)
     l=Math.min(l,c);h=Math.max(h,c)
    }
    if(h-l>extent){axis=d;extent=h-l}
   }
   const mid=(lo+hi)>>>1
   split(lo,hi,mid,axis)
   build(lo,mid);build(mid,hi)
   lowest[node]=Math.min(lowest[node+1],lowest[skip[node+1]])
  }
  skip[node]=used
 }
 function refit(){
  if(!used&&n)build(0,n)
  for(let i=used-1;i>=0;i--){
   const k=i*6,l=leaf[i]
   if(l>=0){
    for(let d=0;d<6;d++)bounds[k+d]=box[l*6+d]
   }else{
    const a=k+6,b=skip[i+1]*6
    for(let d=0;d<3;d++){
     bounds[k+d]=Math.min(bounds[a+d],bounds[b+d])
     bounds[k+3+d]=Math.max(bounds[a+3+d],bounds[b+3+d])
    }
   }
  }
 }
 // exclusive upper bound on the target id; used to visit unordered pairs once
 function visit(src,k,source,test,upper=n,eps=0){
  const x=src[k],y=src[k+1],z=src[k+2],u=src[k+3]+eps,v=src[k+4]+eps,w=src[k+5]+eps
  for(let i=0;i<used;){
   const b=6*i
   if(lowest[i]>=upper||bounds[b]>u||bounds[b+1]>v||bounds[b+2]>w||
      bounds[b+3]+eps<x||bounds[b+4]+eps<y||bounds[b+5]+eps<z){i=skip[i];continue}
   const id=leaf[i++]
   if(id>=0&&test(source,id)===false)return false
  }
  return true
 }
 return {refit,visit}
}
