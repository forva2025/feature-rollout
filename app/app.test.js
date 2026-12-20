import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
import {enabled} from './evaluation.js'
test('sticky inclusion over 10000 users',()=>{
 for(let i=0;i<10000;i++)if(enabled({flag:'X',percent:10},String(i)))assert.ok(enabled({flag:'X',percent:30},String(i)))
})
test('ignore stale revision, prevent self approval and deduplicate visits',()=>{
 const {act,state}=lab(app)
 act('control','draft',{flag:'X',percent:'10',author:'A'})
 assert.throws(()=>act('control','publish',{id:'1',reviewer:'A'}))
 for(const revision of [5,7,6])act('evaluation','apply',{flag:'X',revision,percent:100})
 for(let i=0;i<2;i++)act('evaluation','evaluate',{flag:'X',user:'Y',request:'R'})
 assert.equal(state.analytics.totals[0].revision,7);assert.equal(state.analytics.totals[0].count,1)
})

test('staging overrides are isolated and preview has no exposure',()=>{
 const {act,state}=lab(app)
 const a={flag:'X',environment:'staging',author:'A',alwaysOn:'B',excluded:'C',percent:'100'}
 act('control','target',a);act('control','publish',{id:'1',reviewer:'R'})
 assert.match(act('evaluation','preview',{...a,user:'C'}),/Classic/)
 assert.equal(state.analytics.exposures.length,0)
 assert.equal(act('evaluation','decide',{...a,user:'B'}),'Express checkout')
 assert.equal(act('evaluation','evaluate',{flag:'X',user:'B'}),'Classic checkout')
})
