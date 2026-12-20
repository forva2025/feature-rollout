import React,{useState} from 'react'
function Dashboard({s,submit}){
const current=s.evaluation.storefront[0]
return <article><small>Sample storefront · {current?.user||'Guest'}</small><h2>Trail mug · 15 credits</h2>
{current?.variant==='Express checkout'?<button onClick={()=>alert('Demo purchase complete')}>Express checkout</button>:<details><summary>Classic checkout</summary><p>Review your order · 1 trail mug</p><button onClick={()=>alert('Demo purchase complete')}>Confirm order</button></details>}
{s.analytics.totals.map((x,i)=><p key={i}>{x.flag} v{x.revision} · {x.variant} · {x.count} visits</p>)}</article>
}

export default function View({s,submit}){return <><article><h2>Environment status</h2>{s.evaluation.snapshots.map(r=><p key={r.revision}>{r.environment||'production'} · {r.flag} · v{r.revision} <progress max="100" value={r.percent}/> {r.percent}%</p>)}</article><Dashboard s={s} submit={submit}/></>}
