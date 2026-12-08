# V3.6 — Visual experience, increment A1
Owner decisions: simple /demo launcher; full-screen eased curtain; landscape DeloitteLand; projection imagery aligned to map. Base 5f575ff7da1f4961d67b166255958fb81856efca, PR #8 merged.
- /demo/index.html: three direct choices (Admin, Big Screen, Participant), no backend or additional login bypass.
- Projection uses the existing repository's 840×473 campus-wall.svg landscape artwork (same canonical landmark IDs mapped to V3.5 chapter IDs). All 13 active landmarks use the original polygons. The participant's portrait illustration remains unchanged, so exact illustration style between portrait and wall is not yet unified.
- Opening is an edge-to-edge, viewport-filling curtain with fabric-fold gradients, eased width transitions, reduced-motion fallback, live shared contribution count, and exact zero curtain width at 100%. The browser fullscreen button requires a user gesture; admin controls progression and manual reveal. No new soundtrack or timing hold introduced; operator controls when to advance.
- Opening and final/shared world use the wide map without stretching. Keynotes, Sunrise, station spotlights and transition/social screens reuse landmark crops from that same map. Six stations and rotations highlight actual station regions. Meal/break visuals use a Main Street scene as a narrative atmosphere, not an asserted physical venue. Team intro uses entrance. Final/shared mode fills the display with map and concise overlay. Existing blackout and languages preserved.
- Participant Campus gets a wider desktop/landscape two-column composition, retaining portrait map and personal decorations. No identity, release, privacy, activity scoring or database changes. Community/letters remain local previews (missing increment 6). 
- Verification: script parsing; stage/locale render tests with DOM stub; map crop bounds and landmark mapping; full-open mapping. Browser layout, artwork loading at deployed domain, physical projection, actual synchronization, positive admin login, concurrent capacity and retention still require rehearsal. No production deployment or infrastructure changes.

Executed: 75 stage/locale renders with DOM stub, 18 station spotlight/locale renders, 13 crop bounds, four curtain mappings and inline script parsing passed. No browser visual test or network verification.

Follow-up: opening reveals the same progressive shared campus state (entrance illuminated, existing discoveries retained) rather than prematurely completing the map. All 13 crop rectangles were also checked to contain their entire original landmark polygons. Repeated stage/locale rendering passed after this refinement.

V3.7 supersedes the light visual system; see [DEMO-V37.md](DEMO-V37.md).
