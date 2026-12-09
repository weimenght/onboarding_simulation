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

## Demo V3.8.4 — projection and mobile remote review

Stage 0 contains three presentation cues (welcome, create identity, find group) with no map artwork. With the additive presentation-cue migration installed, Admin Previous/Next advances the shared cues before entering the existing 25-stage programme; without it the Big Screen has local arrival controls. Ordinary slides use vertical header/sub-header/main text/visual/footer zones. Opening, explicit Shared map, blackout and finale retain cinematic exceptions.

Original synthesized instrumental loops: Meet & Move (team finding and introductions), Bright Steps (game break), Sunny Terrace (lunch), Golden Hour (dinner). Admin explicitly plays/pauses projected audio; music stops on stage/arrival cue change, non-programme display or connection loss. A local projection-computer gesture may be required by browser autoplay policy. Music does not replace finale audio. The phone Live Studio mirrors the authorized controls with compact navigation, screen modes, music, timer and contextual action; More controls opens existing advanced panels, Setup and Insights remain separate. The additive migration preserves existing super-admin RLS and stage indices; apply separately before deployment.

Verification: inline and external JavaScript syntax checked; static arrival/loop/remote checks only. Database migration, full repository tests, device/projector rehearsal and deployed revision not verified.

### V3.8.4 visual source audit

The landscape and portrait atlas SVGs use the same architectural palette and corresponding social landmark models. The phone embedded a duplicate of the portrait atlas; it now references the shared asset. Big Screen retained an older avatar renderer; both use the participant's existing illustrated avatar generator in shared/visuals.js (same paths, ordering, 72 variants per shape, unchanged IDs). Arrival and group introduction use shared illustrated identity and dice imagery; participant Home uses matching atlas portraits after opening. Participant dice and avatar picker surfaces adopt the same sage/teal and dark shell treatment. Existing D-Rush canvas art, personalized map decorations, illumination and interactions are unchanged; their stylized forms serve distinct gameplay roles and retain the atlas palette. No pixel-level or projector inspection was completed; browser and printed map verification remain release gates.

### Owner decisions: phone-operated projection and browser appearance

The owner requires Full Screen to be the only local Big Screen control; all other controls belong to authenticated phone Admin. This supersedes the previous local arrival fallback described above. Existing local arrival controls, keyboard navigation, finale sound toggle and room-audio unlock button are known implementation conflicts pending correction; the documentation request alone does not remove these controls. See PROJECT and AGENTS for the permanent design rule. Browser autoplay must be accommodated through Full Screen interaction rather than an extra presentation control.

Admin and Participant follow the device's browser/system light-dark preference (CSS prefers-color-scheme), with browser-local clock display and no change to event timestamps or programme phases. The Big Screen retains its authored palette. Browser appearance switching and contrast need device verification.

### V3.8.4 database deployment — 2026-12-08

Applied the repository's db/demo-v38-presentation-cues.sql to A1 Orientation, migration 20261208085202 (demo_v384_presentation_cues). Existing finale and social-visit migrations were already installed. Read-back confirmed both new columns and defaults, arrival page range constraint, enabled trigger, unchanged super-admin UPDATE policy and RLS, anonymous read/no update and no public execution of the private trigger function. Existing demo stage and revision were unchanged; no event reset or participant write. No active programme transitions or browser/audio rehearsal were performed; frontend merge and deployment remain separate. This supersedes earlier statements that the presentation migration is pending.

### Projection refinement — owner decisions, 2026-12-08

Full Screen is now the only local control, including blackout; its gesture unlocks both audio contexts, subject to browser policy. Removed finale sound chip, separate ambient unlock, local arrival buttons and keyboard navigation. Admin controls arrival, ambient music, presentation modes, timer, opening and finale through existing authenticated state and RPCs. The closing cue retains its original soundtrack. The phone shows music play requested, not verified projector playback. The shared state migration is already installed; no new DB change.

Editorial slides use a quiet two-day progress bar, consistent rounded 16:9 visual frame and aligned three-column footer. Individual section visuals use only the corresponding original atlas model on a simplified landscape, not a crop of neighbouring buildings. Break courtyard, lunch terrace and dinner pavilion feature continuously animated miniature people; reduced-motion disables loops. Multi-station rotations/movement use neutral six-point imagery unless an Admin station spotlight is selected. Arrival welcome remains map-free and visual-free; full campus is reserved for opening, explicit Shared map and conclusion. Shared map title moved into a separate bottom band. Source and JavaScript checks only; projector layout and audio/animation rehearsal remain release gates.

### Arrival visual narrative

Welcome remains centred sentence-only, with no map. Three social illustration scenes use the existing participant avatar artwork and the shared architectural palette: choose an illustrated identity; discover a group by rolling the configured 4/6/8 dice (illustrative group 12, never real assignment); meet six illustrative teammates around a table, with a blank name/leader planning card and conversation cues. The same fictional characters recur across the sequence. The third illustration is on the existing Meet your group stage (“Strangers, for now”), after the collective opening; no stage order or database changes. All scenes use the same centred rounded 16:9 visual frame, static SVG with no external assets. Source validation only; projector rehearsal remains outstanding.

### Projection full-width layout correction — owner feedback

Ordinary slide content uses a shared 5vw horizontal inset (4vw on portrait displays); header/progress, English/Chinese title, body, large rounded visual and footer share the same left/right edges. The welcome slide remains centred and sentence-only. Replaced the former 45dvh-based width cap/fixed aspect ratio and reserved title/body bands with a full-width, remaining-height visual frame; titles/copy are left-aligned, compact and content-sized. The viewport adapts to the actual visual-frame aspect ratio using an expanded SVG viewBox: decorative landscape fills the frame while the foreground landmark/people remain undistorted and fully visible. Fixed overly broad SVG sizing rules that also targeted nested avatar badges. Shared campus map remains uncropped and is framed at the same margins, maximising the available height. Cinematic opening/finale remain separate. No data or stage changes. Geometry and JavaScript checks only; browser/projector verification remains outstanding.

### English-first bilingual projection — owner-approved design principle

English is the primary reading language on A1 Demo Big Screen; Simplified Chinese is a complementary translation, presented after or beneath English with smaller type, lighter weight, a distinct muted-sage colour and subordinate spacing. Maintain sufficient projection contrast and complete meaning in both languages. Apply the hierarchy consistently to editorial slides, progress labels, footers, illustrated captions, live counts, announcements and opening/map/finale. Do not change Participant/Admin language selection or remove Chinese.

Implemented a white/near-white English hierarchy and sage translation hierarchy, with distinct font sizes/weights and explicit `lang="zh-Hans"` markup. English leads every fixed bilingual label; Chinese remains legible and semantically complete. Admin announcement lines keep their authored order and are styled by script without rewriting content. Live ceremony/discovery counts update separate English and Chinese spans. Group-card captions and map labels use an appropriate light/dark surface palette. Gold remains available for programme timing and ceremonial accents, not a competing translation hierarchy. Layout margins, Full Screen-only operation, 25 programme stages and DB schema unchanged. Source/contrast checks only; projected readability still requires rehearsal.

### Mobile live remote refinement — V3.8.4

Phone Admin keeps current/next section, local and observed-section clocks, large Previous/Next, confirmed display mode, context-specific release/reveal/close, and eligible room-music toggle in the core remote. Timer is a named native disclosure with live remaining time; programme options, screen settings, collective opening, D-Rush and announcement are independent labelled disclosure panels. Setup and Insights remain separate tabs. Removed ambiguous More controls / duplicated dashboard. Primary navigation buttons are 66px minimum, other remote actions 48px; selected mode comes from confirmed shared state. All remote commands proxy the same privileged actions, disabled while disconnected/unauthorized/busy. Music shows play requested, not projector telemetry. Native disclosures are open on desktop where required; the mobile core can scroll on short screens or with expansions. Browser/system colour preference is retained through existing theme variables. No schema or authorization changes. Source and isolated logic checks performed; physical phone and end-to-end rehearsal not performed.

### Separate shared and personal campus illumination — owner decision

**Distinct map experiences.** The shared Big Screen campus is always fully illuminated, with all programme and social locations labelled in a restrained English-first bilingual hierarchy on the standalone reference map. When the map is used as a cinematic background, including the opening and closing curtains, omit labels and discovery ornaments entirely. It is a spatial orientation reference, not a progress indicator. Participant maps retain progressive grey-to-colour lighting and personal discoveries; the full-colour artwork is revealed only at Conclusion, including keepsake/export previews. Do not change learning completion data to achieve illumination.

Projection uses the original full-colour wall atlas without grey filters or progression masks, with 16 persistent bilingual labels and restrained leader lines: eleven programme landmarks, Entrance, Timesheet and three social locations. The existing discovery ornaments and count remain. Label rectangles checked for bounds and pairwise overlap. Participant retains existing individual/shared masks and personal decorations before Conclusion; full-colour artwork is gated centrally by the current programme stage (also applies to book, export and finale preview). At Conclusion all locations are visible while actual completion and interaction records remain unchanged. No database migration, stage changes or live reset. Source/geometry checks only; actual browser/projector and phone rehearsal pending.

### Map annotation refinement

Standalone reference map retains all 16 bilingual labels; smaller medium-weight English and smaller Chinese, compact translucent backplates without borders, and quieter leader lines reduce clutter. Opening/finale backgrounds use the same fully illuminated atlas without labels or discovery ornaments. Participant progressive illumination unchanged. No migration or stage changes.

### Persistent Admin announcement chatbox — V3.8.4

Big Screen renders the existing shared announcement as an independent lower-right bilingual chatbox, outside the stage renderer and caption expiration. No automatic removal or local dismiss button; published text survives ordinary stage changes and reconnects. Blackout hides the overlay while preserving shared state; restoring the programme shows it again. Admin has explicit Publish/Replace (editing then Publish) and Remove announcement actions, confirmed shared message status and a quick Remove button on the phone remote while a message is published. Uses the existing authorized announcement field (240 characters); removal also clears the existing Participant notice. No DB migration, data reset or new permission path. Source/isolated state checks only; browser, projector and authenticated end-to-end rehearsal remain outstanding.

### Next iteration — room music and opening contingency (#27 / #28)

Room music uses existing cue assignments and an automatic five-second linear fade to the original .35 gain, plus a five-second outro. Same-cue manual pause persists through unrelated state writes and screen mode changes; a new eligible cue defaults to play. Blackout and connection loss stop immediately; the opening reveal takes priority over room music. Opening emergency recovery is a separate authorized round-guarded cue, with an independent transform animation and fully open endpoint even when normal completion is already reported. Both normal and manual reveal use the same finite orchestral phrase drawn from the original opening.v7 score (E-flat harmony and original instruments; not the entire adaptive buildup). Full Screen remains the sole projection control. Apply db/demo-v40-audio-opening.sql separately before release. Source-level checks only at preparation; SQL, browser audio, real device and full regression rehearsal pending.

### Big Screen day-boundary visual continuity — 2026-12-08

End of Day 1 and Day 2 welcome now share the original atlas entrance model with distinct programme-driven illustrations: moonlit blue-green landscape, stars and warm windows at night; bright blue morning sky, sun, clouds and fresh green landscape at Day 2 welcome. Preserves existing bilingual copy, responsive frame, Full Screen-only operation, stages and audio. No time-zone, participant or database changes. Syntax and isolated artwork/routing assertions checked; projector review pending.

### Admin-led participant transitions and landmark illumination — owner decision, 2026-12-08

Every confirmed change of shared programme stage returns joined Participant devices to the current session Home, including active D-Rush and dialogs. Stops unfinished game loops, preserves saved discoveries and text reflection drafts, does not interrupt on same-stage timer/music/announcement writes. Registration remains authoritative; offline/background polling latency applies. Unfinished game attempts and unsubmitted non-text selections may be lost. The contextual Home card is now Illuminate landmark in all three languages. Its form places optional rating before a single illumination action; a reflection or quiz answer is required in the UI, decorative choices alone do not enable illumination. Uses the existing moment RPC followed by the rating RPC only when selected; if rating fails, the confirmed illumination remains and the rating can be retried. No schema or permission changes; backend legacy completion rules unchanged. Syntax and targeted isolated tests passed; full regression suite and connected phone rehearsal pending.

### Admin session persistence — owner decision 2026-12-08

The A1 Admin tab stores the rotating authentication session in sessionStorage, never the password; refresh/reload and ordinary app switching retain the session, access-token refresh and super-admin role verification keep it usable. Explicit Sign out clears the local session and requests server logout of that session. Browser session restoration after force-quit is platform-dependent; a web page cannot reliably detect an OS force-quit. No database changes. Syntax and isolated mocked authentication checks passed; physical phone/browser rehearsal pending.

### Day 1 automatic station rotation and timer — owner decision 2026-12-08

Admin confirms event date and venue zone once; the server snapshots the configured FastPass six slots and runs the shared stage clock via pg_cron every ten seconds while armed. Lunch hands over automatically at the scheduled time. Stations and movement intervals use absolute timetable boundaries; no local phone clock or repeated Next is needed. The Big Screen uses its existing shared timer automatically only during stages 9–19 (six stations and movement), otherwise the host manually starts/pauses/resets it. Pausing automation restores manual controls; re-arming follows the original absolute timetable, not a shifted duration schedule. The final station ends automatically, but Dinner remains host-controlled since FastPass does not schedule Dinner. Participant itinerary reads the same configured/snapshotted timetable. Existing programme RLS preserved; migration and read-only SQL boundary fixture require review and execution before release. JS syntax and isolated contract tests passed; no live database changes or physical rehearsal.

### Admin and Host separation — owner decision 2026-12-09

A1 launcher exposes separate Admin and Host links to role-aware workspaces. Existing database super role is Admin (event setup, registration/group count, station timetable date/zone/arm, aggregate insights, confirmed reset; can switch to Host for emergency coverage). Existing host role has live programme, Big Screen, Participant cues, opening/closing, music, announcement, timer, D-Rush contributions and station pause/resume using the frozen timetable only. No role assignments or non-demo permissions change. UI tabs follow verified staff role; SQL migration adds a Host cue allowlist trigger and authorizes only live RPCs, keeping registration and evaluation super-only. Apply migration before role release; verify actual authenticated host/super denial and success paths in isolated rehearsal. No live schema changes in this build.

### Host session lifecycle and meaningful visitor invitations — owner decision 2026-12-09

Host (and Admin using Host workspace) can open/close/change entry using a chosen event-specific code (8–32 ASCII letters/numbers, both required; case, spaces and hyphens ignored). Only digest stored; invitation is a convenience gate, not high-entropy identity authentication. Close registration when cohort is ready. New session requires exact typed confirmation and matching revision, then atomically clears the previous A1 demo cohort and all connected learning, evaluation, group, encounter, opening and D-Rush records; resets programme to Arrival and disarms station clock; preserves group count and FastPass config. Opens registration using chosen code. Save any required aggregate evaluation first; no archive is created. New public session generation invalidates old participant cache and token namespace; old registration requests rejected after reset. A1 only, no external station/global event reset. Apply v45 then v46 before releasing; migration itself does not execute reset. Old code-opening RPC requires upgraded UI. Targeted syntax/source assertions only; SQL role and reset rehearsal in isolated test required.

### DeloitteLand V1.1.0 — middle upgrade

Six-station projection uses distinct atlas landmarks, clear movement/round progression and shared countdown. Roofed entrance and differentiated architectural silhouettes are generated from one atlas for both map layouts and projection portraits. Host uses the same compact remote across viewports, context-sensitive opening/learning/closing actions, automatic rotation status and collapsed advanced/recovery and session settings. Admin edits existing FastPass timings and bilingual venue labels before arming; movement intervals are derived, invalid or overlapping slots rejected. Participant reads the same times and venue labels. New A1 save RPC is super-only and prevents changes when armed/paused; V0 shared table policies remain unchanged, so legacy writers still need operational coordination. No live data changes. Migration v47 required; browser and database rehearsal pending.

V1.1.0 landmark silhouettes: roofed entry, differentiated skyline, vaulted EVP pavilion, angular Future Fantasy, interlocking Piece by Piece, classical Knowledge Clash, EQ amphitheatre, robot AI, twin-tower Sunrise, gabled games arcade and warm arched dinner hall. Architectural interpretation based on current atlas, not an externally verified real building plan. Shared SVG regeneration checks passed; actual projector and phone visual review pending.

V1.1.0 launcher, Host, Admin and Participant follow browser/system appearance automatically, without manual controls or stored overrides. Projection retains authored palettes. No database change.

### V1.1.0 contextual Host / Admin preparation

Admin prepares shared opening target, hashed invitation, D-Rush availability and one bilingual announcement draft; Host activates registration/new cohort, operates opening and rotation, pauses/resumes D-Rush and publishes/removes the saved draft. Host remote shows opening progress only at Opening, station controls during Lunch/rotations and D-Rush on social breaks if enabled. Session, announcement and emergency controls accessible via compact shortcuts at any time. New private preparation table and role-checked RPCs; opening uses saved goal, new/reset uses prepared digest and availability, old invitation remains active until Host opens registration again (close/reopen to activate changed code), D-Rush live update via RPC. Admin must share the code privately; neither role can retrieve its plaintext after save. Migration seeds existing digest and target, does not reset state. Apply v48 after v47. No live changes in build.

V1.1.0 Big Screen Arrival footer omits the page counter on all three arrival cues; navigation, artwork, day progress and footer branding are unchanged. No database change.

V1.1.0 general demonstration and participation information lives on the launcher. Participant retains explicit consent with a link to participation information, plus task-specific privacy and delivery cues; staff retain destructive reset confirmation. Registration offers one dice to refresh avatar and nickname choices and an editable nickname; group assignment remains separate.

V1.1.0 automatic collective opening supersedes manual opening target in v48. Foreground identity refresh updates private last-seen time; server snapshots members seen in prior 25 seconds on Start. Nine taps per online participant, minimum nine (zero presence does not auto-reveal), frozen per round. Five-second minimum from first accepted tap; actual contributions must complete the target. Host may pause/resume or recover if audience participation or network lag prevents completion. 5–10 seconds is a calibration target, not guarantee. Apply v49 after v48. No live cohort or settings changed by installation.

V1.1.0 Opening audio: gentle E-flat harmonic swell follows confirmed collective progress, starts after first contribution, and fades into the existing orchestral reveal. Pause, blackout, connection loss and stage changes stop the swell. Browser audio still requires Full screen activation. Actual timing and musical impact require projector/audio rehearsal.

V1.1.0 automatic registration QR: on Create your identity (Arrival page 2), Programme mode and open registration only, Big Screen requests a cohort-specific UUID invitation alias and locally encodes the current deployed sibling Participant route with #join=... . The alias grants the same entry access as the active Admin-prepared code without revealing its plaintext or hash; no external QR service. Close/new/reopen invalidates previous links; new session still requires consent and identity selection. A previously scanned link may be used while its registration stays open. Manual code entry remains available. QR link endpoint deliberately public during the identity cue; a photographed QR can be shared, so close registration after arrival. Migration v50 required after v49; no existing data reset. Existing active invitations receive a new alias on install. Actual camera/venue rehearsal pending.
