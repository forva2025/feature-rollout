import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "control.draft": "operator",
 "control.publish": "admin",
 "evaluation.evaluate": "operator",
 "control.rollback": "admin",
 "control.discard": "operator",
 "control.target": "operator",
 "evaluation.preview": "operator",
 "evaluation.decide": "operator"
}
const cols={
 "control": [
  "counter",
  "releases"
 ],
 "evaluation": [
  "snapshots",
  "storefront"
 ],
 "analytics": [
  "exposures",
  "totals"
 ]
}
import {requireValue} from '../core/access.js'
const owners={discard:['releases','author']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='control')data.releases=data.releases.filter(x=>x.revision||x.author===user.name).map(x=>x.author===user.name?x:{id:x.id,flag:x.flag,revision:x.revision,percent:x.percent,environment:x.environment})
 if(service==='evaluation'){data.storefront=[];data.snapshots=data.snapshots.map(({flag,environment,percent,revision})=>({flag,environment,percent,revision}))}
 if(service==='analytics')data.exposures=[]
 return data
}

const sharedOperations=new Set([
 "control.draft",
 "control.target",
 "evaluation.evaluate",
 "evaluation.decide",
 "evaluation.preview"
])
