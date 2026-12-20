# Feature rollout

Start with the [repository README](../README.md).

Draft a percentage rule, provide a different reviewer and evaluate a user. Change request IDs for new visits. Sam is explicitly included by default. Restore an earlier release as a higher revision. The storefront result records the selected checkout variant. Reviewer names are simulated identities.

## Service commands

- **control** · `draft` — Draft rollout flag, percent, author, alwaysOn
- **control** · `publish` — Approve and publish id, reviewer
- **evaluation** · `evaluate` — Evaluate storefront flag, user, request
- **control** · `rollback` — Restore old rules id, reviewer

## Verification

Run `npm test` from this repository.


## Extended workflow

Target creates a draft scoped to staging or production. Publish requires a second identity. Exclusions win over percentage allocation. Preview returns the rule source and revision without recording an exposure. Existing unscoped flags are treated as production simulations. Verify rollback within the original environment.

### Create targeted draft

POST /v1/control/target

    {"environment":"staging","flag":"newCheckout","percent":"10","author":"Ari","alwaysOn":"Sam","excluded":"Lee"}

### Preview without exposure

POST /v1/evaluation/preview

    {"environment":"staging","flag":"newCheckout","user":"Lee"}

### Evaluate environment

POST /v1/evaluation/decide

    {"environment":"staging","flag":"newCheckout","user":"Sam","request":"visit2"}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Preview matching users in staging and production. Confirm previews leave analytics unchanged. After rollback check that a newer revision is serving the restored rules.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Run independent evaluator replicas, test delayed propagation and scope flags to distinct projects.
