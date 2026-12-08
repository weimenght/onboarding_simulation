# V3.8.2 — layout and navigation refinement (review candidate)

Owner direction: remove the redundant Participant Home button; make Admin Live Studio, Setup and Insights three independent tabs.

- Participant: no persistent bottom navigation or one-item Home bar; the main journey is the default experience. A contextual back-to-journey action appears only in map/community subviews; D-Rush retains its contextual back action and original return target. The header tools wrap on narrow screens, Home hero/spacing is more compact, Community is a subordinate section within the main journey. Existing registration, programme context, reflection reveals, map and peer encounters are unchanged.
- Admin: mutually exclusive accessible workspace panels, default Live Studio; arrow keys, Home/End and standard button activation supported. Auth, server status and links remain visible across tabs. Live Studio prioritizes current/next section and projection controls; jump and station spotlight are subordinate disclosures. Opening, D-Rush and announcement remain live controls. Setup contains registration, group configuration and advanced reset with the existing confirmation. Insights contains aggregate evaluation. Tabs are local-only and do not mutate shared state, reset fields or interrupt polling. All controls and authorization gates remain.
- Version coordinated across demo routes. Big Screen runtime and V3.8.1 atlas are unchanged except cache/version references. No production routes or backend changes.

Validation: syntax, source invariants, stubbed projection regression, local workspace tab behavior (including keyboard wrap), unique control IDs and atlas determinism to be recorded with review. Real-browser/mobile layout, tap targets, keyboard focus and connected rehearsal remain release gates.

## V3.8.2 projection and operation polish (cache revision v382-a2)

Owner's four follow-up requirements: conventional projection slides use exactly five editorial content regions (small day header, bilingual primary message, concise bilingual body, one visual, quiet identity footer); timer and announcement appear only as needed, fullscreen control fades when fullscreen and returns on focus/hover. Opening ceremony, collective world, conclusion, spotlight and blackout remain distinct. The standard slide surface and text-over-map backing are opaque. Contrast ratios below use WCAG relative luminance on specified solid colours, not a physical projector measurement.

| Text | Foreground | Background | Ratio |
|---|---|---|---:|
| Main title | #ffffff | #101c20 | 17.37:1 |
| Chinese title / map Chinese labels | #f2dfb2 | #101c20 | 13.21:1 |
| Body text | #e2ebe7 | #101c20 | 14.29:1 |
| Header, footer, secondary labels | #c9d9d2 | #101c20 | 11.86:1 |
| Fullscreen button | #ffffff | #20352f | 13.03:1 |
| Connection status | #c9d9d2 | #122321 | 11.13:1 |
| Map English labels | #ffffff | #101c20 | 17.37:1 |

Next Section advances one stage directly, with unchanged authorization, busy/revision, learning release and timer semantics; Previous, explicit jump and reset retain confirmation. Launcher cards explain the three roles and recommended rehearsal order. No backend changes. Real browser overflow, projector readability, and live rehearsal remain release gates; no physical contrast measurement is claimed.

## Cache revision v382-a3 — journey rhythm and phase colours

- Preserve the existing five phase mappings and accent colours (green, blue, lime, deep blue, green). Projection now uses contrast-tested opaque phase-specific tints; Participant Home hero follows the same existing phase tint. No changes to phase boundaries.
- Explanatory captions on keynote, Day 2 welcome, end-of-day and Sunrise slides fade after a reading interval of 10–22 seconds based on bilingual text length. Ongoing arrival, team, break and station instructions remain visible. A stable stage/spotlight/text key prevents polling from restarting the reading period; timer, announcements and special scenes remain independent. Reduced motion respected.
- A real programme-stage change returns passive map/community browsing and read-only map sheets to Home, showing the latest section. Active drafts, games and registration are not forcibly interrupted; map-originating active dialogs return to the journey after dismissal. Same-stage polls do not navigate.
- Atlas retouch: graded meadow bands, terrace shading, water reflections and consistent architectural ground shadows. Existing semantic anchors, crop geometry, illumination and self-contained export retained. Visual review remains required.

## Cache revision v382-a4 — contextual tools and connection state

Home highlights only current or immediately previous released, unfinished learning; older pending moments remain available in the private journal via a compact My journey disclosure. Social encounter cards appear during break, lunch and dinner, with quiet access to the other Community features. Itinerary is prominent during lunch/learning rounds and the rotation hero; otherwise a quiet link. Final evaluation is prominent only at conclusion when released and unfinished; an earlier release remains accessible quietly. Map, letters and optional encounters retain secondary access. The main programme hero remains dominant. No change to server gates or personal records.

Both Admin and Participant have a small labelled status based on actual shared programme polling: connecting, connected or connection lost. Admin status is separate from authorization and command feedback; Participant's status is localized across all three languages and explicitly states that the last known section is shown when disconnected. This monitors shared programme connectivity, not every individual service or physical internet connection.

### Avatar retouch
The same 4320 existing numeric avatar slots now render richer collectible illustrations, with layered silhouette shadows, highlights, muted natural material-inspired colours, more expressive faces and distinct miniature accessories. Original silhouette/index, palette-index, accessory-index and expression-index mapping, 40×40 viewBox, stored identity, and nested map rendering remain intact. No network fonts/images or SVG ID dependencies. A 24-sample gallery is included for visual review. Deterministic markup uniqueness is tested; recognition and rendering at small sizes require browser review.

## Cache revision v382-a5 — Big Screen slide transitions

Conventional slides enter with a restrained 450 ms fade, new programme colour phases use a slower 900 ms fade, and collective map/conclusion scenes use a 700 ms reveal. Effects apply to the persistent projection root, keyed by actual presentation identity (stage, relevant spotlight, display mode and phase). Polling, timer, announcement, participation and same-map progress updates do not restart effects. Entering opening and blackout is immediate; the existing curtain remains independent. Reduced motion disables entrances. Transient captions receive the full previously defined reading window plus the entrance duration. No new controls or backend changes. Real projector motion and contrast during fades remain review gates.

## Cache revision v382-a6 — canonical station translations

Owner-approved station names; preserve English labels, semantic IDs, routes and backend rules. Both active demo name dictionaries use the following exact triplets. Admin remains English-only. Standalone architectural artwork is language-neutral; runtime map labels use the dictionary.

| English | 简体中文 | 香港繁體 |
|---|---|---|
| Ethical Tree | 道德之树 | 道德之樹 |
| The AI Era | AI纪元 | AI紀元 |
| Knowledge Clash | 勤业智库 | 勤業智庫 |
| D.Signal | 信号解密 | 信號解密 |
| EQ Matrix | 情商罗盘 | 情商羅盤 |
| Piece by Piece | 共拼未来 | 共拼未來 |

Regression checks cover all six name triplets in both active dictionaries, actual bilingual spotlights and shared station-map labels. Production/legacy modules remain outside this demo-only revision.

## Cache revision v382-a7 — architectural assembly, avatar expression and operator clocks

Landmark keynote and station spotlight artwork assembles from bottom to top over 1.8 seconds, using three clipped bands of the exact atlas landmark geometry above unchanged terrain. Non-landmark slides retain cinematic entrances; same-scene updates use the elapsed animation time, and reduced motion shows the completed model. The ordinary static atlas is byte-identical. This is a layered architectural reveal, not a physical construction simulation.

Object/symbol avatars no longer have a separate face badge or forced expressions; only selected naturally face-bearing silhouettes retain expressions. Existing IDs and all 4,320 unique variants are preserved. The sample gallery is updated.

Live Studio shows the local device time and elapsed time in the currently observed programme section. Confirmed stage changes reset the elapsed clock; other writes and polling do not. The clock is persisted in session storage for same-tab reloads, is labelled since observed, and is not a server-authoritative historical start time; an offline interval can hide intervening transitions. No backend change. Actual animation, clock display and projector readability require browser/rehearsal review.

V3.8.3 follows with [social scenes and closing ceremony](DEMO-V383.md).
