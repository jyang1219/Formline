import {spawnSync} from 'node:child_process'
import {readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('../',import.meta.url))
const files=readdirSync(new URL('../tests/',import.meta.url))
 .filter(name=>name.endsWith('.test.mjs')).sort().map(name=>'tests/'+name)
const env={...process.env}
if(process.argv.includes('--stress'))env.FORMLINE_CONTACT_STRESS='1'
if(process.argv.includes('--folds')){
 env.FORMLINE_CONTACT_STRESS='1'
 env.FORMLINE_FOLD_STRESS='1'
 env.FORMLINE_TRIM_STRESS='1'
}
const result=spawnSync(process.execPath,['--test',...files],{stdio:'inherit',cwd:root,env})
if(result.error)throw result.error
process.exitCode=result.status??1
