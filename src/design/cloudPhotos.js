export const garmentEndpoint='https://formline-cloud-1219.keenghost65537.chatgpt.site/v2/garment'
const maxBytes=4*1024*1024

// Reject stale renders and intermediary error pages before publishing an
// object URL. Each request is keyed by all of the render inputs, not the slot.
export async function requestPhoto(body,dims,signal,send=fetch){
 const response=await send(garmentEndpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
  headers:{'Content-Type':'text/plain;charset=UTF-8'},body,cache:'no-store',signal})
 if(!response.ok||response.headers.get('Content-Type')?.split(';')[0]!=='image/png')throw Error('Image unavailable')
 const cut=JSON.parse(response.headers.get('X-Formline-Cut'))
 if(!cut||Object.keys(cut).length!==Object.keys(dims).length||
  !Object.entries(dims).every(([k,v])=>Number.isFinite(cut[k])&&Math.abs(cut[k]-v)<.0001))throw Error('Cut mismatch')
 const blob=await response.blob()
 if(blob.size>maxBytes||blob.size<45)throw Error('Image length')
 const head=new Uint8Array(await blob.slice(0,24).arrayBuffer())
 const bytes=new DataView(head.buffer)
 if(![137,80,78,71,13,10,26,10].every((n,i)=>head[i]===n)||bytes.getUint32(12)!==0x49484452||
  ![16,20].every(i=>bytes.getUint32(i)>0&&bytes.getUint32(i)<=965))throw Error('Invalid image')
 return blob
}
