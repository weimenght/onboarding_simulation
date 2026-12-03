# Baseline, decisions and open verification

Established: 2026-12-03. Application baseline: [2828f41734c52c529e35f7c28c87dfb63de815b6](https://github.com/weimenght/onboarding_simulation/commit/2828f41734c52c529e35f7c28c87dfb63de815b6), dated 2026-12-02 UTC (mobile admin navigation/cache invalidation). This documentation release does not change runtime behavior.

## Decisions and corrections

| Item | Baseline position | Evidence |
| --- | --- | --- |
| Project boundary | Independent project, not part of other owner ecosystem | Explicit owner instruction |
| Naming | DeloitteLand is the broader onboarding environment; Sunrise is flagship simulation and infrastructure label | Root shell, participant config, guide |
| Languages | English, Simplified Chinese, Hong Kong Traditional Chinese; base dictionaries may be bilingual | Root and A1 shared selectors |
| Game rules | Four roles including Commander; three ordered Halt codes; progressive freezes, no added penalty time, free hints | Current guide and terminal |
| Session timing | Official event start managed in Admin; fallback config is not the default operational workflow | Guide, dl_event, admin module |
| Backend inventory | 20 public tables with RLS, 40 public functions, 13 migrations, no Edge Functions; Realtime publication empty at inspection | Read-only database catalog and project inspection |
| Hosting | Cloudflare proxy/DNS, GitHub Pages origin inferred | CNAME and Cloudflare DNS |
| Documentation | Public Markdown; no runtime changes or protected data | Owner request and public repo visibility |

## Sources and evidence

- [Repository tree at baseline](https://github.com/weimenght/onboarding_simulation/tree/2828f41734c52c529e35f7c28c87dfb63de815b6)
- [Root shell](../index.html), [participant shell](../A1/index.html), [participant text](../A1/info.txt), [Sunrise config](../info.txt), [domain config](../CNAME)
- Baseline guide: m/sunriseguide.b75d000a4b.html; terminal: m/sunrise.78efea1a2b.html; admin: m/admin.f098ace791.html; hub: m/hub.285642f4aa.html; inspect routing before editing.
- Supabase read-only system catalogs, migration inventory and Edge Function list; Cloudflare zone, DNS and route inventory observed on 2026-12-03.

## Open items (not changed by this documentation release)

| Priority | Item | Required next step |
| --- | --- | --- |
| High | Participant data deletion commitment | Confirm retention owner, scope and execution; do not delete speculatively |
| High | Validation/configuration fallback | At inspection several configuration tables had no rows. Rehearse current validated flow and check safe failure modes without using production data |
| High | Authorization and data integrity | Review grants, policy predicates, public and privileged functions, session binding and score publication; keep sensitive findings private |
| High | Live-event reliability | Test concurrency, duplicate actions, recovery and network degradation with isolated approved data |
| Medium | Production revision | Verify Pages publishing configuration and actual deployed revision; no live browser smoke test performed |
| Medium | Legacy config | Reconcile obsolete hint/strike fields and fallback session comments against current rules before changing |
| Medium | Migration reproducibility | Establish versioned migration history in repository after review |
| Medium | PWA manifest | A1 manifest start_url points to participant.html, absent from baseline tree; test installation and correct in a separate change |
| Medium | Automated regression checks | No test/build infrastructure observed; establish route, locale, permissions and event-flow tests |
| Medium | Programme governance | Confirm learning objectives, brand/usage approval, accessibility standards and privacy procedure with owner |

The working principles and operations checklist are maintainer interpretations; owner approval of those principles, exact event procedures and governance is still outstanding. Do not represent this baseline as certification or as an official corporate policy. Keep this record current when decisions or behavior change.

## Phase 1 technical foundations (review branch)

Shared shell runtime and route inventory extracted without changing individual script bodies, event logic, database or hosting. Added static regression tests; browser verification and production deployment remain separate release gates. See [FOUNDATIONS](FOUNDATIONS.md). This does not resolve the wider reliability/security items above.
