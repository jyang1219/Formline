// Workers provide streaming zlib. Emit standard RGBA PNG scanlines with
// a horizontal predictor so each cloud response is also a portable download.
const table=Uint32Array.from({length:256},(_,k)=>{
 for(let i=0;i<8;i++)k=(k>>>1)^((k&1)?0xedb88320:0)
 return k
})
function chunk(type,data){
 const bytes=new Uint8Array(12+data.length),view=new DataView(bytes.buffer)
 view.setUint32(0,data.length)
 for(let i=0;i<4;i++)bytes[4+i]=type.charCodeAt(i)
 bytes.set(data,8)
 let c=-1
 for(let i=4;i<bytes.length-4;i++)c=table[(c^bytes[i])&255]^(c>>>8)
 view.setUint32(bytes.length-4,c^-1)
 return bytes
}
export async function png({width,height,data}){
 const header=new Uint8Array(13),view=new DataView(header.buffer)
 view.setUint32(0,width)
 view.setUint32(4,height)
 header[8]=8
 header[9]=6
 const stride=width*4,raw=new Uint8Array(height*(stride+1))
 for(let y=0;y<height;y++){
  const offset=y*(stride+1),p=y*stride
  raw[offset]=1
  for(let i=0;i<4;i++)raw[offset+i+1]=data[p+i]
  for(let i=4;i<stride;i++)raw[offset+i+1]=data[p+i]-data[p+i-4]
 }
 const zip=new Response(raw).body.pipeThrough(new CompressionStream('deflate'))
 const compressed=new Uint8Array(await new Response(zip).arrayBuffer())
 return new Blob([new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',header),
  chunk('IDAT',compressed),chunk('IEND',new Uint8Array())],{type:'image/png'})
}
