# Local verification · Feature rollout

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

## npm.cmd run build

Exit 0 · 2026-12-20T08:44:07.698Z

    Done in 323ms

## npm.cmd test

Exit 0 · 2026-12-20T08:49:28.391Z

    ✔ sticky inclusion over 10000 users (103.9802ms)
    ✔ ignore stale revision, prevent self approval and deduplicate visits (7.2102ms)
    ✔ staging overrides are isolated and preview has no exposure (2.6565ms)
    ✔ workers require IPC and relay routes are private (430.5472ms)
    ✔ external database settings cannot start a demo (1.4967ms)
    ✔ service connection scopes reject shared databases (5.4811ms)
    ✔ command limits reset and isolate principals (0.6789ms)
    ✔ feature-rollout contract maps public commands to actual handlers (32.0614ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (17241.3024ms)
    ✔ malformed event and changed rows roll back together (8685.6479ms)
    ✔ token expiry, audience, revocation and private child environment (103.9708ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (12006.1862ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (6470.6682ms)
    ✔ React dashboard feature-rollout (245.8672ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 50252.9519

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:49:44.758Z

    PASS feature_rollout 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:51:47.831Z

    PASS Feature rollout preview

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:44:44.788Z

    UI draft Saved
    UI publish Saved
    UI evaluate Express checkout
    PASS browser Feature rollout desktop + mobile

## Captured screenshots

- dashboard.png · 69833 bytes · SHA-256 957103019093f50d78577f4837dbee23353198e232cf13febfb0af356c7e633f
- mobile.png · 45922 bytes · SHA-256 63ea46443d4d69c74872d3c84767d6dce9dc0c80ad9413482c1acb4545cc6415

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
