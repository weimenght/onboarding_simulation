# V3.5 increment 7 — integration and rehearsal candidate
Base: 092c1b427331db12c69700e1235720e6343db48f. Increment 6 is not present in the inspected main tree or demo database; Community and letters are explicitly local previews. Do not promote to a completed functional release or real-event use.
## Changes
- Require browser identity confirmation before displaying joined participant content. Bind cached identity to verified member ID; do not transfer mismatched local private state. Legacy cache only resumes when nickname/avatar/group match. Confirmed server records remain recoverable in the same browser.
- Display has no local stage controls or opener-message handler; it waits for shared state. Admin remains the single control surface. Polling defers a revision when the callback is busy, slows after failures, and protects unsaved admin field edits. Versioned script URLs and release markers make cache verification possible.
- Fictional Community/letter preview warning is visible on entry and related sheets; no actual delivery. No schema changes or real event data modifications in this increment.
## Evidence
- DB catalog: all eleven demo tables RLS enabled; two public tables readable; nine private tables inaccessible directly to anon/authenticated. Public demo RPCs use invoker wrappers.
- SQL role fixture: actual Postgres anon and authenticated roles, synthetic claims; public reads; denied anon writes, private reads and admin RPCs; ordinary authenticated writes matched zero rows; admin RPCs denied. Not a JWT or browser login test.
- Empty closed demo only: rollback-only sequential cohorts of 49, 73 and 400 for 24, 36 and 48 groups respectively, unique avatars/names, invalid invitation rejected, duplicates denied, idempotent registration, group sizes differ by at most one, capacity 401 denied. No concurrent or network load certification.
- Public URLs could not be verified from current web environment. GitHub Pages settings endpoint not available through connector. Do not change Cloudflare, domain or publishing settings without separate verification.
## Rehearsal procedure
1. Verify published HTML release marker v35-i7-rc1 on all three URLs and both shared JS cache versions; use new and previously cached browsers. Check /A1 and existing QR route availability without submissions.
2. Owner signs in at /demo/admin/ using existing super-admin account. Choose group count before opening registration, issue invitation privately, use fictional identities, join two or more phones with independent browser storage. Try duplicate avatar/name and reconnect; verify same identity and group.
3. Display at /demo/display/ in fullscreen. Check all 25 stages, EN/简/繁, keynote layout, station spotlight, countdown, blackout. Advance/jump stage; observe phones without losing open reflection.
4. Opening: start small target, tap two phones, pause/resume, restart, test old-round retry, confirm 100% fully opens and manual fallback. Observe projection and timers at room distance.
5. D-Rush: collect first discovery, repeat, answer quiz, offline/reconnect, pause contribution. Verify private local scores and aggregate-only feedback.
6. Learning: save fictional reflection/decoration; independently save or skip rating. Reload; check own map. With five fictional respondents check aggregate report. Final three optional ratings and print/export; no sealed text in printed preview.
7. Community and time capsule are local only; don't demonstrate as delivery. Before actual six-month storage require consent, retention and recovery design.
8. Test poor Wi-Fi and blocked requests with multiple devices; measure p50/p95 latency, failed requests, CPU/DB connections; use approved separate environment for concurrent 400-device load. Do not run load against live orientation. Confirm accessibility and official learning materials.
9. Close registration after rehearsal. Presentation reset does not delete identities, reflections, ratings or discovery history. Confirm authorized demo-data lifecycle before reuse, no real participant data until approved.
## Go/no-go
Internal fictional-data rehearsal only after live route and staff login checks; no stakeholder-ready certification until multi-device checks, privacy/session lifecycle, missing increment 6 and capacity evidence are resolved. Revert code to prior merged revision if needed; no automatic database rollback.

Executed on candidate: JavaScript parse, 75 projection stage/locale renderings using a DOM stub, four curtain mappings and deferred revision polling with mocked transport passed. Node regression file supplied for repeatability; actual Node execution pending. Not a graphical/browser or live-network test.

Additional candidate verification: mocked Admin controller passed draft preservation, saved-field refresh, busy revision deferral, offline disable/recovery and expired-session gating. Supabase security/performance advisors returned demo-related informational notices (private-table RLS without policies, consistent with RPC-only intent; unindexed foreign keys for review before capacity testing). Not a security clearance. Final database recheck confirmed empty, closed demo at arrival; all fixtures rolled back.
