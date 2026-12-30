// Only dist/client is published. Keep the code and the package notices together.
import {existsSync,readFileSync as read,readdirSync,writeFileSync as write} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
const root=fileURLToPath(new URL('../',import.meta.url))
const client=join(root,'dist/client')
const bundled=['@tabler/icons-react','@fontsource-variable/inter','react-dom','react','jspdf','html2canvas','fflate']
const notices=[read(join(root,'THIRD_PARTY_NOTICES.md'),'utf8'),read(join(root,'src/native/LICENSE'),'utf8')]
const seen=new Set()
function include(name,optional=false){
 if(seen.has(name))return
 seen.add(name)
 const dir=join(root,'node_modules',name)
 if(optional&&!existsSync(dir))return
 const pkg=JSON.parse(read(join(dir,'package.json')))
 const file=readdirSync(dir).find(f=>/^licen[cs]e($|[.-])/i.test(f))
 if(!file)throw new Error('No license notice found for '+name)
 notices.push(name+' '+pkg.version+'\n\n'+read(join(dir,file),'utf8'))
 for(const dep of Object.keys(pkg.dependencies||{}))include(dep)
 for(const dep of Object.keys(pkg.optionalDependencies||{}))include(dep,true)
}
bundled.forEach(name=>include(name))
write(join(client,'THIRD-PARTY-NOTICES.txt'),notices.join('\n\n----------------------------------------\n\n'))
write(join(client,'.nojekyll'),'')
const html=read(join(client,'index.html'),'utf8')
write(join(client,'index.html'),html.replace('</head>','<link rel="help" type="text/plain" title="Third-party notices" href="./THIRD-PARTY-NOTICES.txt">\n  </head>'))
