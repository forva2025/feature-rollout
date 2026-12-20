# Local verification · Feature rollout

## Latest local verification

The application code at `5e17f15932c3` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:23:48.954Z |
| `npm.cmd test` | 0 | 2026-12-20T09:24:17.792Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:24:43.724Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:14:20.735Z

    Done in 67ms

## npm.cmd test

Exit 0 · 2026-12-20T09:14:45.505Z

    ✔ sticky inclusion over 10000 users (26.8165ms)
    ✔ ignore stale revision, prevent self approval and deduplicate visits (2.6494ms)
    ✔ staging overrides are isolated and preview has no exposure (0.4446ms)
    ✔ workers require IPC and relay routes are private (107.3673ms)
    ✔ external database settings cannot start a demo (0.8809ms)
    ✔ service connection scopes reject shared databases (1.8071ms)
    ✔ command limits reset and isolate principals (0.2001ms)
    ✔ feature-rollout contract maps public commands to actual handlers (2.7133ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (5251.021ms)
    ✔ malformed event and changed rows roll back together (3178.8514ms)
    ✔ stable key survives changed business state but not a different payload or caller (4754.8728ms)
    ✔ each protected retry authenticates again including revocation (5.4655ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (1.079ms)
    ✔ token expiry, audience, revocation and private child environment (10.8597ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (4075.3775ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (3907.2627ms)
    ✔ React dashboard feature-rollout (244.5402ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 23936.972

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:15:02.502Z

    PASS Feature rollout preview

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:15:21.416Z

    UI draft Saved
    UI publish Saved
    UI evaluate Express checkout
    PASS browser Feature rollout desktop + mobile

## Captured screenshots

- dashboard.png · 69833 bytes · SHA-256 957103019093f50d78577f4837dbee23353198e232cf13febfb0af356c7e633f
- mobile.png · 45922 bytes · SHA-256 63ea46443d4d69c74872d3c84767d6dce9dc0c80ad9413482c1acb4545cc6415

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
