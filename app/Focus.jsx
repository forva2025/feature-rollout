import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.control.releases
 const allowed=forms.some(f=>f[0]==="evaluation"&&f[1]==="preview")
 return <article className="focus">
  <h2>Release history</h2>
  {!records.length&&<p>Draft a rollout to begin the review process.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{r.flag+" · "+(r.environment||"production")}</strong><div>{r.revision?"Published v"+r.revision+" by "+r.reviewer:r.discarded?"Discarded":"Waiting for review"}</div></div>
   {allowed&&(!!r.revision)&&<button onClick={()=>submit({to:'evaluation',op:'preview',args:{flag:r.flag,environment:r.environment||"production",user:"Sam"}})}>Preview as Sam</button>}
  </div>)}
 </article>
}
