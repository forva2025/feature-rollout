export const portDefault=4190
export const project={
  "id": "feature_rollout",
  "race": 0,
  "collection": "releases",
  "base": 0,
  "denial": [
    "control",
    "discard",
    {
      "id": "1"
    }
  ],
  "services": [
    "control",
    "evaluation",
    "analytics"
  ],
  "delay": 500
}
export const edges={
  "analytics": [],
  "control": [
    "evaluation.apply"
  ],
  "evaluation": [
    "analytics.record"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
