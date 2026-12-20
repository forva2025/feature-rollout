import {check,find,qty} from '../core/db.js'
export default {seed:{exposures:[],totals:[]},actions:{
 record(s,a){
  if(s.exposures.some(x=>x.request===a.request&&x.flag===a.flag&&(x.environment||'production')===(a.environment||'production')))return
  s.exposures.push(a)
  const r=s.totals.find(x=>(x.environment||'production')===(a.environment||'production')&&x.flag===a.flag&&x.variant===a.variant&&x.revision===a.revision)
  if(r)r.count++;else s.totals.push({environment:a.environment||'production',flag:a.flag,variant:a.variant,revision:a.revision,count:1})
 }
}}
