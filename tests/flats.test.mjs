import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {createElement as h} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {allSizes,kinds,stylesFor,option} from '../src/model.js'

test('Four garments show three distinct wrinkle-free cuts on one scale at all sizes, on both faces',async t=>{
 const server=await createServer({configFile:false,logLevel:'error',server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
 t.after(()=>server.close())
 const {FlatGarment,flatBounds}=await server.ssrLoadModule('/src/FlatGarment.jsx')
 for(const kind of kinds)for(const size of allSizes){
  const designs=stylesFor(kind).map((style,i)=>option(style.text,i,size,'cm',kind))
  const faces=['front','back'].map(view=>{
   const bounds=flatBounds(designs,view)
   const sheet=renderToStaticMarkup(h('div',null,...designs.map((d,i)=>h(FlatGarment,{key:i,view,d,bounds,hex:'#715992'}))))
   assert.doesNotMatch(sheet,/NaN|undefined|Infinity|<image|<canvas/)
   const frames=[...sheet.matchAll(/<svg [^>]*viewBox="([^"]+)"/g)].map(m=>m[1])
   assert.equal(frames.length,3)
   assert.equal(new Set(frames).size,1)
   const ids=[...sheet.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
   assert.equal(new Set(ids).size,ids.length)
   const parts=sheet.split('<svg ').slice(1).map(part=>part.split('</svg>')[0].replace(/flat[a-z0-9]+-/gi,'flat-'))
   assert.equal(new Set(parts).size,3)
   return parts
  })
  faces[0].forEach((front,i)=>assert.notEqual(front,faces[1][i]))
 }
})
