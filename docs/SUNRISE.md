# Project Sunrise — scenario and game rules

Authority: current routed Sunrise terminal and current facilitator guide at baseline, reconciled with the scenario configuration where consistent. Do not publish solution codes, clue answers or confidential facilitator material in this document.

## Scenario

New associates on Summit & Co.'s FitVision engagement discover a suspicious payment and an attempt to erase the trail. The team must determine who performed the unauthorized data scrub, which transaction is the illegal wire, and how to halt it using the emergency protocol before the settlement deadline. The scenario is fictional and does not operate real financial systems.

## Roles and physical sequence

- Forensic IT: server logs and infrastructure/access evidence.
- Finance: ledger, purchase orders and vendor master.
- Compliance: policies, change tickets, enhanced due diligence and action protocol.
- Commander: coordination, node passwords and ordered Halt codes; no role evidence on the Commander interface.

Brief each team to designate one Commander. The owning role locates the physical NPC/station, scans the QR, answers the node question and unlocks the relevant evidence. Coordinate findings with the Commander. The three nodes are server logs, offshore ledger and emergency protocol. The current guide describes the Commander as the phone whose progress counts on the live board; other roles gather and exchange evidence. The exact device/network behavior must be tested against the live revision.

## Current scoring and timing

- One official event start time is set by Operations; settlement duration defaults to 120 minutes.
- The Commander enters three Halt codes in order. Completion occurs on correct code 3, before settlement. Fastest completed team wins; incomplete teams are not counted as finishers.
- Wrong Halt answers freeze the panel for 15, 30, 60, 120 and then 300 seconds for successive errors. No separate penalty time is added to the finish time under current guide rules.
- Hints are free and secrets are not ranking criteria. The live board displays progress and finish order.
- If the Commander device fails, the facilitator can release the Commander claim in Admin and allow a replacement device to claim it. Test recovery without disrupting other groups.

The root info.txt contains legacy strike/hint penalty fields and old fallback session settings. Do not treat them as current scoring policy; reconcile active terminal, guide and RPC behavior before removing or changing them.

## Debrief

Use the completion-screen debrief to connect evidence gathering and escalation to Audit, Tax and Consulting perspectives. Encourage reflection on what was observed, what was inferred, when different disciplines needed to collaborate, and what control might have prevented the incident. This is a learning conversation, not a real performance assessment.

## Sandbox

Use the separate demonstration module for training and walk-throughs; it is intended to use fictional test codes, no role restriction/freeze and no game-data writes. Verify isolation before a live demo. Never put production answer values in documentation.
