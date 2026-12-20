import control from './control.js'
import evaluation from './evaluation.js'
import analytics from './analytics.js'
export default {title:"Feature rollout",services:{control,evaluation,analytics},tools:[["control","discard","Discard unpublished draft",{"id":"1"}],
  [
    "control",
    "target",
    "Create targeted draft",
    {
      "environment": [
        "staging",
        "production"
      ],
      "flag": "newCheckout",
      "percent": "10",
      "author": "Ari",
      "alwaysOn": "Sam",
      "excluded": "Lee"
    }
  ],
  [
    "evaluation",
    "preview",
    "Preview without exposure",
    {
      "environment": [
        "staging",
        "production"
      ],
      "flag": "newCheckout",
      "user": "Lee"
    }
  ],
  [
    "evaluation",
    "decide",
    "Evaluate environment",
    {
      "environment": [
        "staging",
        "production"
      ],
      "flag": "newCheckout",
      "user": "Sam",
      "request": "visit2"
    }
  ]
],forms:[
  [
    "control",
    "draft",
    "Draft rollout",
    {
      "flag": "newCheckout",
      "percent": "30",
      "author": "Ari",
      "alwaysOn": "Sam"
    }
  ],
  [
    "control",
    "publish",
    "Approve and publish",
    {
      "id": "1",
      "reviewer": "Rae"
    }
  ],
  [
    "evaluation",
    "evaluate",
    "Evaluate storefront",
    {
      "flag": "newCheckout",
      "user": "Sam",
      "request": "visit1"
    }
  ],
  [
    "control",
    "rollback",
    "Restore old rules",
    {
      "id": "1",
      "reviewer": "Rae"
    }
  ]
]}
