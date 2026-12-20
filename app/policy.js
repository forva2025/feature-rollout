import {requireValue} from '../core/access.js'
const owners={discard:['releases','author']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 if(!user||user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule)return
 const [collection,field]=rule
 const record=state[collection].find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='control')data.releases=data.releases.filter(x=>x.revision||x.author===user.name)
 if(service==='evaluation')data.storefront=[]
 if(service==='analytics')data.exposures=[]
 return data
}
