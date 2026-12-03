# Data model, permissions and lifecycle

Read-only baseline inspection: 2026-12-03. Supabase Project Sunrise: 20 public tables, all with RLS enabled; 40 public functions; 13 recorded migrations; no deployed Edge Functions reported. No public views and no public tables in the supabase_realtime publication at inspection. Counts are snapshots, not permanent limits. No participant records or secret values are included.

## Table catalogue

| Table | Responsibility |
| --- | --- |
| dl_event | Active event session and official start time |
| portal_announcements | Shared announcements and display settings |
| portal_visibility | Participant activity visibility settings |
| portal_links | Staff-pushed participant links |
| fastpass_config | Venue and time-slot configuration |
| signal_config | Decoding rounds and timer defaults |
| knowledge_config | Question bank and timer defaults |
| leaderboard | D-Rush scores and career rank |
| station_leaderboards | Score grid, totals and published ranking snapshot |
| participant_messages | Participant community wall |
| sunrise_nodes | Server-side node validation configuration |
| sunrise_override_codes | Server-side Halt answer configuration |
| sunrise_clues | Role-specific clue and station content |
| sunrise_events | Session/group event telemetry and progress |
| sunrise_leads | One Commander claim per session/group |
| kc_settings | Live quiz configuration |
| kc_live | Current round/question state and timings |
| kc_secret | Protected quiz answer/join configuration |
| kc_joins | Team/device participation |
| kc_answers | Submitted quiz responses, timing and scores |

The event row and several settings tables are singleton-style; Sunrise events and Commander claims use session/group context. Do not assume all datasets have event/session scoping: scoreboards and message state require separate lifecycle handling. Inspect primary keys, constraints, function behavior and grants before changing them.

## Access model

- Participants use public browser entry, permitted reads and explicitly allowed submissions/RPCs. They are not staff.
- Hosts and super administrators sign in; the root shell resolves a role via dl_my_role. Host routes cover event facilitation, scoring, tools and participant preview; super administrators have broader control.
- Role classification, RLS, SQL grants and function authorization are the authoritative enforcement layers. Hiding buttons or routes does not protect data.
- Function families: dl_* (event/roles/publishing/realtime), kc_* (quiz lifecycle, join/status/submission), sunrise_* (validation, progress, role coordination). Privileged administration is distinct from participant RPCs.
- All exposed SECURITY DEFINER functions require explicit review of privileges, input constraints and authorization. RLS enabled does not certify security. Do not expose secret keys, protected content, or staff identity data to browsers.
- Distinguish live scores from the published participant ranking; publication is an intentional staff action. Verify that hidden data cannot be retrieved through alternate authorized paths.

## Privacy and lifecycle

The facilitator guide states participant data is deleted one week after an event. Treat this as an existing participant-facing commitment; confirm the responsible operator, approved scope, retention exceptions and actual deletion procedure before the next event. Automated enforcement was not verified. Use nicknames rather than real identity where appropriate, avoid contact information, and restrict exports. Some records are retained from prior sessions at baseline; their purpose and retention status require owner review rather than speculative deletion.

## Change control

Record any schema changes as reproducible versioned migrations with rollback/forward compatibility. The 13 live migrations are recorded in Supabase but no local migration directory was visible. Recover and review migration history separately before modifying schema. Never reset real event data for testing. Validate participant/host/super authorization positively and negatively, with isolated approved fixtures. This document is an inventory, not a full access/security audit.

The virtual opening uses a private singleton ceremony row and the opening_action RPC defined in db/virtual-opening.sql. Apply the SQL before releasing the portal routes. Phones can read the current state and contribute one tap to the matching round. Only hosts and super administrators can start or finish a round. Reads are polled while the ceremony is visible. The database serializes taps and calculates decay with its own clock. This feature stores no participant identifiers.
