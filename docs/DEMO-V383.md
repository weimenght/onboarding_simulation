# V3.8.3 — social scenes and closing ceremony

Owner direction: Break, Lunch and Dinner have distinct visuals. Conclusion has an explicit one-tap closing curtain cue.

- Big Screen: original vector courtyard arcade and coffee kiosk (break), outdoor communal meal (lunch), warmly illuminated pavilion and dinner tables (dinner). Same oblique architectural vocabulary and five-region layout; existing bilingual text and phase palette preserved.
- Conclusion starts on the fully revealed collective map, not the final slogan. Live Studio shows Close the curtain only on Conclusion. One tap publishes an authorized, revision-guarded, idempotent server-timestamped cue. Curtains close for ~1.45 s, collapse to a thin vertical light by ~3 s, then the light fades and "This is only the beginning" / "这只是开始" appears by 5.2 s. No automatic advance or audio. Reduced motion shows the final message immediately. Same cue is not replayed by ordinary polling; late/reloaded clients catch up to its timestamp; blackout is immediate and returning resumes the same finale. Leaving Conclusion clears the cue for a future visit. Device clock skew and polling latency affect synchronization.
- Additive migration: `db/demo-v38-finale.sql` must be reviewed and applied to the isolated demo backend before enabling the cue. It adds a read-only public state timestamp, a stage guard, and a super-admin-only RPC with row lock and revision guard. Does not alter opening curtain, registration, participant records or other production modules. Existing frontend remains compatible with migration; new frontend disables closing cue if timestamp column absent.
- Deployment gate: apply migration only with authorization, validate with fictional rehearsal data, verify all screens, clock alignment, network recovery and physical projection. No live migration or deployment performed by this implementation. Backend SQL is source-reviewed, not executed.

Cache revision: v383-a1. Prior V3.8.2 features preserved.
