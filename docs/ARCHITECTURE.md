# System architecture

## System context

```text
Browser (participant phone / staff device / projected screen)
  | HTTPS
Cloudflare DNS and proxy for projectsunrise.win
  |
GitHub Pages origin (inferred from www CNAME and repository CNAME)
  | static HTML, CSS, JS, assets
Browser application
  | Supabase client: Auth / REST / RPC / conditional Realtime
Project Sunrise PostgreSQL
```

Repository: weimenght/onboarding_simulation, main branch. Domain: projectsunrise.win and www.projectsunrise.win. Supabase project name: Project Sunrise, separate from other backend projects. Do not copy credentials or account identifiers into documentation.

Cloudflare inspection on 2026-12-03 confirmed an active proxied domain, apex A records and www CNAME to weimenght.github.io. Repository CNAME contains www.projectsunrise.win. No Pages project or Worker route attached to this domain was observed. GitHub Pages publishing settings and current live revision were not independently verified; treat origin and deployment flow as inferred, not a release certificate.

## Repository shape

- index.html: start/staff application shell, role-based routes, consent and global language.
- A1/index.html: participant shell and lifecycle/navigation logic; A1/info.txt: participant copy/moderation configuration; A1/manifest.json: install metadata.
- m/: self-contained cache-versioned HTML modules, shared language JS and CSS.
- info.txt: Sunrise scenario data and fallback settings, including legacy fields; public static content must never be treated as a secret.
- Legacy entry directories: stable redirects; assets/: station QR images; CNAME and robots.txt: site configuration.

At the original baseline no root package.json, conventional build pipeline, or automated test directory was present. Phase 1 adds dependency-free Node regression checks and shared shell runtime/route manifest; see [FOUNDATIONS](FOUNDATIONS.md). Do not introduce a framework or rewrite all modules as part of a small change.

## Runtime model

The shells route to modules and manage shared language/session context. Modules use browser state for local UI and Supabase for shared event state. Staff auth uses Supabase password sign-in and database role resolution. State shared among participant devices and staff displays must be governed by the database, with server-side validation where required. Browser UI locks and local state are not authoritative security guarantees.

Realtime is conditional: the backend publication had no public tables enabled at baseline; code includes polling and controls for enabling Knowledge Clash updates. Do not assume a persistent subscription or enable Realtime broadly as a performance fix. Verify event switches, request volume, polling recovery and server clock synchronization in an approved test.

## Deployment and recovery

Commit changes to a reviewable revision; check hosting configuration, then verify the public domain, stable entry routes and active module URLs. Versioned module names are a cache invalidation convention. Keep a known-good revision and record the commit in the release log. If regression occurs, revert the affected code revision and verify public content; do not roll back the database automatically. Database changes require their own compatible migration and recovery plan.

See [DATA](DATA.md) for data model and [OPERATIONS](OPERATIONS.md) for verification.
