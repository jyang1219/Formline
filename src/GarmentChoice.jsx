import React from 'react'
import {IconChevronDown} from '@tabler/icons-react'
import {kinds,kindName} from './model'
import {t} from './i18n'
export function GarmentChoice({d,switchKind}){
 return <label className="garment-choice" title={t('Each garment is saved separately','每种服装单独保存')}>
  <select value={d.kind} aria-label={t('Garment type','服装品类')} onChange={e=>switchKind(e.target.value)}>
   {kinds.map(kind=><option value={kind} key={kind}>{kindName(kind)}</option>)}
  </select><IconChevronDown size={14}/>
 </label>
}
