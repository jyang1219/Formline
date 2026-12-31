// The deploy build substitutes compressed luminance sheets. Materialize
// only the requested side, sharing the decoded, immutable data in an isolate.
const encoded=[typeof __FRONT__==='string'?__FRONT__:null,typeof __BACK__==='string'?__BACK__:null]
const sheets=[]
export async function loadSheet(back){
 const id=Number(back)
 if(sheets[id])return sheets[id]
 const raw=atob(encoded[id]),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 const stream=new Response(bytes).body.pipeThrough(new DecompressionStream('deflate'))
 const values=new Uint8Array(await new Response(stream).arrayBuffer())
 const count=1254*1254
 if(values.length!==count*2)throw Error('Invalid sheet')
 // Do not share in-flight streams or promise state across requests.
 return sheets[id]={lum:values.subarray(0,count),alpha:values.subarray(count)}
}
