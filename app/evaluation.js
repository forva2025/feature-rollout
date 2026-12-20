import {check,find,qty} from '../core/db.js'
import {createHash} from 'node:crypto'
export function enabled(r,user){
 if(r.excluded===user)return false
 const bucket=createHash('sha256').update(JSON.stringify([r.flag,user])).digest().readUInt32BE(0)%10000
 return r.alwaysOn===user||bucket<Number(r.percent)*100
}
function resolve(s,a){
 return s.snapshots.find(x=>x.flag===a.flag&&(x.environment||'production')===(a.environment||'production'))
}
function evaluate(s,a,e){
 const r=resolve(s,a)
 const variant=r&&enabled(r,a.user)?'Express checkout':'Classic checkout'
 const row={...a,variant,revision:r?.revision||0}
 s.storefront=[row];e('analytics','record',row);return variant
}
export default {seed:{snapshots:[],storefront:[]},actions:{
 apply(s,a){const r=resolve(s,a);if(!r)s.snapshots.push(a);else if(r.revision<a.revision)Object.assign(r,a)},
 evaluate,decide:evaluate,
 preview(s,a){
  const r=resolve(s,a)
  if(!r)return 'Classic · no published rules'
  return (enabled(r,a.user)?'Express':'Classic')+' · '+([r.excluded,r.alwaysOn].includes(a.user)?'override':'percentage')+' · v'+r.revision
 }
}}
