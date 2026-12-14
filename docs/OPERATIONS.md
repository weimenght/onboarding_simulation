# Event operations and release checklist

This is a baseline operational checklist derived from the current interfaces and facilitator guide. Actual programme owners, rehearsal timing, reset approvals and retention responsibilities must be agreed before use.

## Before the event

- Confirm date, time zone and team count (24/36/48 schedule variant as appropriate), station venues, timings and facilitator roles.
- Use staff sign-in to verify host and super-admin access. Confirm participant view, released activities, announcements, scores publication setting and desired language.
- Validate actual printed QR codes and public entry routes on a phone; open the projection tools and check readability from the room.
- Rehearse FastPass, D.Signal and both Knowledge Clash modes; verify correct question bank, timers and answer/score behavior with approved test data.
- Rehearse Sunrise in the Sandbox first. Confirm official session/start time, role allocation, node materials, guide, live board, validation configuration and Commander replacement procedure. Do not use live answer values in shared docs.
- Verify recovery plan, known-good code revision and event owner authorization before any reset or destructive action. Confirm the retention commitment and responsible operator.

## During the event

- Use the participant hub for announcements, released activities and pushed links. Staff enter station scores; publish rankings only when appropriate.
- For Knowledge Clash Live, configure the round/team settings, enable the activity when needed, verify join/clock behavior, present and start questions, reveal results, and close the activity when finished. Keep it disabled when unused as intended by existing controls.
- For Sunrise, set the real official start in Admin (Scale & Reset / Start new session), open the live board, brief one Commander per team and role-specific scanning. At approximately 45 minutes remind participants that hints are free. If a Commander device fails, use Admin Sunrise Release; verify another device can claim. For a stalled phone, try a normal reload before escalation; local progress recovery is not guaranteed across cleared storage or different devices.
- If network or score synchronization fails, pause affected activities with the facilitator, avoid repeated destructive retries, record the problem and use a programme-approved manual contingency. Do not silently fabricate scores or bypass validation.

## After the event

- Confirm final scores, reconcile discrepancies and run the Sunrise debrief.
- Turn off temporary live activities. Review links and participant visibility for the next event.
- Follow the approved data retention procedure. The guide promises participant data deletion one week after the event; verify scope, ownership, execution and any authorized exception. Do not assume a reset satisfies retention.
- Keep only approved aggregate learning/operational evidence; avoid publishing raw records. Record incidents and follow-up decisions in the appropriate restricted location.

## Development release gate

Record revision, scope, operator and evidence; mark checks pass/fail/not run.

- [ ] All changed route/module references resolve; existing QR and legacy redirects still work.
- [ ] Fresh and previously cached browser reach intended version.
- [ ] Phone portrait, staff desktop/mobile and projected-screen layouts tested.
- [ ] English, Simplified Chinese, Hong Kong Traditional Chinese tested on affected interfaces.
- [ ] Consent, staff sign-in, host/super roles and participant permissions tested.
- [ ] Event start/session, clocks, visibility, published rankings and applicable activity flow verified.
- [ ] Reconnect, refresh, duplicate submissions and Commander recovery tested where affected.
- [ ] Sandbox and test session do not affect production data.
- [ ] Database changes, if any, reviewed, migrated and verified separately with a recovery plan.
- [ ] Public domain checked after deployment; rollback revision recorded.
- [ ] Documentation updated; unresolved failures disclosed before event use.

For documentation-only releases, verify Markdown links, scope and commit diff; do not claim runtime tests or production readiness.

### A1 Demo projection setup

Select Full Screen on the projection computer once before the event to permit browser audio; verify audible room music and finale during an isolated rehearsal. All programme actions are operated through authenticated Admin on a phone, including shared map, blackout, timer, navigation, opening and closing. If browser audio remains blocked, exit/re-enter Full Screen to retry; never add an audience-facing local sound toggle. Use the documented manual contingency if the connection or browser fails.

### Music and opening recovery (#27/#28)

After the presentation migration, room music starts on entering a music-enabled cue and fades over five seconds. Phone Admin can pause/resume; a new music-enabled cue resets to automatic play. Blackout/connection loss stops audio immediately. Before the event, use Full Screen on the projector to unlock audio. If collective opening stalls or the curtain remains partly closed despite completion, select Programme display and tap Force open curtain / Emergency open curtain in Admin. The command bypasses the contribution threshold and re-renders the final curtain independently. The same opening phrase is used for normal and emergency reveal, once per observed round. Verify music transitions, rapid cue changes, manual pause, duplicate recovery, actual projection and sound during isolated rehearsal. Do not use production data. A total connectivity outage requires the separate backup presentation (#29).

### Automatic six-station timetable

After migration, verify the six FastPass times, arm the schedule with the correct Day 1 date and venue zone, and advance to Lunch normally. No host interaction is needed for rounds or movement; the shared timer appears on the Big Screen in this block. Check actual cron runs and connected Participant/Big Screen timing during isolated rehearsal; nominal ten-second server tick plus device polling delay. Outside stations use host timer controls only. Pause automation for manual navigation or a delay; re-arm explicitly to catch up to the original timetable. At the end of Round 6 proceed to Dinner manually. Do not arm a real event as a test.

### A1 staff workspaces

Admin prepares event settings, invitation and group count, verifies the FastPass date/zone, arms automation and reviews aggregate evaluation. Host signs in using an existing staff account and opens the Host launcher link; only live controls appear. Host may pause and resume the prepared timetable without altering its date/zone/slots; Admin retains Host access for contingency. Apply db/demo-v45-roles.sql after v43 and verify both roles with isolated accounts before release. Do not give Host a super-admin credential. Existing roles elsewhere in Project Sunrise are unchanged.

### Starting a new A1 cohort

In Host → Session & visitor invitation, choose a memorable event-specific code and share privately (case, spaces and hyphens ignored). Open/change keeps registered participants; Close prevents new registrations. Start new session requires typing START NEW SESSION and permanently clears the previous demo cohort and connected feedback; save required aggregates first. It resets all shared A1 demo screens to Arrival and opens registration. Existing group count/FastPass settings are retained; Admin must re-arm the station schedule for the new event. Never test this on an active cohort. Apply db/demo-v45-roles.sql and db/demo-v46-session.sql in order; verify with isolated fixture accounts. Participant devices reconnect and reload when session generation changes. Old pages must refresh for the new session.

### V1.1.0 release

Apply db/demo-v47-fastpass.sql after v46. Admin → Setup → FastPass: save all six start/end pairs and bilingual station venues, confirm gaps, event date and zone, then arm. Host → Live: confirm context action, automatic navigation and timer, pause/resume, advanced recovery and new session. Verify participant itinerary and both atlas layouts, especially the entrance roof, plus six learning rounds and five transitions on projector. Do not edit legacy FastPass settings while rotation is armed; legacy permissions are unchanged. No live reset as part of migration.

Verify automatic day/night switching on launcher, Host, Admin and Participant, including narrow screens and browser appearance changes. Verify one identity shuffle, manual nickname edits and participant consent link; preserve group assignment.

V1.1.0: Admin saves Event preparation (opening target, memorable invitation, D-Rush availability, announcement). Host checks prepared settings, opens registration or explicitly starts a new cohort, operates context actions, and uses Announcement, Session and Recovery shortcuts. If changing code while entry is open, Host closes/reopens to activate the prepared code. Apply db/demo-v48-preparation.sql after v47; rehearse actual separate staff accounts and verify private configuration is inaccessible to guests. No live reset during installation.

Apply db/demo-v49-opening-calibration.sql after v48. Rehearse with actual foreground devices at small and large cohort sizes; check online snapshot, 5–10-second design target and recovery. No manual threshold field. New presence column is private; no active session reset.

Apply db/demo-v50-registration-qr.sql after v49. With Admin-prepared invitation activated by Host, navigate to Create your identity; scan QR with a phone and verify invitation-linked registration and explicit consent. Confirm QR disappears on other cues, blackout/map, connection loss and closed registration. Verify old scans cannot register after close/reopen or new cohort; manual code entry remains available. The QR is publicly shareable while shown. Test actual projector and phone cameras; no external generator required.


V1.1.0 presentation refinement: Launcher participation details are grouped in an information card; the Participant consent-screen information opens in a localized modal without leaving registration. Verify open/close, Escape, focus return, consent and the three languages on phones. The registration QR occupies its own slide column on landscape screens and a separate row on portrait screens; the slide title, description and illustration remain separate. Rehearse at actual projector size, with announcements, scan distance, cue changes and reconnects. No additional migration or cohort reset is required.

### Application credential notice (V1.3.1)

All staff account/password forms must visibly explain before entry that the credentials are application-specific, not firm credentials, and direct users to their programme contact if unsure. Check the launcher, integrated Admin/Host, and standalone Admin, Knowledge, QR and D.Signal forms in all supported languages. Passwordless participant flows must not request firm passwords. No authentication or database rule changes.
