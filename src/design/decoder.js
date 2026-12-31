import models from './cutModel.js'
const dot=(w,x)=>x.reduce((a,b,i)=>a+b*w[i],w[x.length])
export function decode(kind,x){
 const {hidden,outputs}=models[kind]
 const h=hidden.map(row=>Math.tanh(dot(row,x)))
 return Object.fromEntries(Object.entries(outputs).map(([key,w])=>[key,Math.round(dot(w,h)*10)/10]))
}
