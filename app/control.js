import {check,find,qty} from '../core/db.js'
function publish(s,r,e,reviewer){
 check(r.author!==reviewer&&!r.revision&&!r.discarded,'Use another reviewer and an unpublished draft')
 r.reviewer=reviewer;r.revision=++s.counter.value;e('evaluation','apply',r)
}
export default {seed:{counter:{value:0},releases:[]},actions:{
 target(s,a){
  check(/^\d+$/.test(a.percent)&&+a.percent<=100&&a.excluded!==a.alwaysOn)
  s.releases.push({...a,id:String(s.releases.length+1)})
 },
 discard(s,a){const r=find(s.releases,a.id);check(!r.revision&&!r.discarded);r.discarded=true},
 draft(s,a){check(/^\d+$/.test(a.percent)&&+a.percent<=100);s.releases.push({...a,id:String(s.releases.length+1)})},
 publish(s,a,e){publish(s,find(s.releases,a.id),e,a.reviewer)},
 rollback(s,a,e){const r=find(s.releases,a.id);check(r.revision);const copy={...r,id:String(s.releases.length+1),revision:null};publish(s,copy,e,a.reviewer);s.releases.push(copy)}
}}
