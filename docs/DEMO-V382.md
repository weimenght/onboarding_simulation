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
