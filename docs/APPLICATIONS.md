# Application catalogue and interaction conventions

Baseline: 2026-12-03. Module names below describe the logical application; filenames in m/ are cache-versioned and may change. Inspect the active entry router before editing.

| Application | Entry or logical module | Responsibility |
| --- | --- | --- |
| Staff/start shell | / and root index.html | Landing, staff login, role-based tools, language, navigation |
| Participant shell | /A1/ and A1/index.html | Participant entry, consent, navigation, released content |
| Participant Hub | hub.*.html | Team/profile, schedule, announcements, published rankings, community wall |
| FastPass | fastpass24.*, fastpass36.*, fastpass48.* | Rotation schedule variants |
| Business Chemistry | bc.* | Pioneer, Driver, Integrator, Guardian and flex guidance |
| D-Rush | game.* | Pixel runner, career-themed game and shared high scores |
| D.Signal | signal.* | Three timed decoding rounds; facilitator tool |
| Knowledge Clash Classic | knowledge.* | Facilitator-led quiz with up to three attempts |
| Knowledge Clash Live | kclive.* and hub | Projected questions, timed phone answering and scoring |
| QR station tool | qr.* and assets/ | Six station scan-in materials |
| Operations Admin | admin.* | Station scoring, configuration, results, Sunrise operations |
| Push links / Switches | root shell with admin integration | Staff control of links and participant feature visibility |
| Sunrise Terminal | sunrise.* | Role-based forensic investigation, nodes, ordered Halt and debrief |
| Sunrise clue cards | clue1.*, clue2.*, clue3.* | Role/station-specific clue content |
| Sunrise Live Board | leaderboard.*; sunrise/leaderboard.html exists | Shared team progress and finish order; verify active route |
| Sunrise Guide | sunriseguide.* | Projectable briefing and facilitator instructions |
| Sunrise Sandbox | sunrisesandbox.* | Demonstration without saving game data |

## Physical entry and compatibility

Keep public redirects /admin/, /admin/m/, /journey/, /game/, /bc/, /qr/, /signal/, /knowledge/, /fastpass/24/, /fastpass/36/, /fastpass/48/ and /sunrise/. The participant shell uses hash routes. Existing node QR redirects /diyiguan/, /niveldos/, /sankyu/ enter the Sunrise participant route with scan context. Do not break printed materials. Do not treat a direct module URL as a permission boundary.

## Languages and visual identity

The shared language selector supports EN, Simplified Chinese (zh-Hans) and Traditional Chinese (zh-Hant, Hong Kong). Some older modules contain two base dictionaries and rely on shared conversion/replacement behavior; test language changes across embedded pages, not merely the shell. A1/info.txt is a bilingual participant text and moderation configuration, not the sole translation source. The shared m/rt.*.js contains DOM language conversion support. Preserve established Deloitte green (#86BC25), dark surfaces and time-of-day variants; this is a convention observed in code, not a newly approved brand manual. Preserve distinct participant, facilitator and operational interaction modes.

## Change checklist

Verify active module resolution, deep links, back navigation, staff access, release switches, all affected locales, small-screen scrolling and big-screen readability. When replacing a versioned module, update all loaders/references and confirm a fresh and an already-open browser obtain the intended version. Do not infer that every module under m/ is an active route.

## Virtual opening

Staff open **Opening controls** or **Opening big screen** under Stations. The participant hub links to **Virtual opening** at /A1/#/opening. Start a round to enable phone taps. Effort decays until the target is reached. The curtain then opens fully and stays open until staff restart. The projector operator can enable the adaptive soundtrack and enter fullscreen.

The curtain reveals the FY27 A1 program map. Staff choose the projected map language and toggle 17 individual participant map pieces in the dedicated Program Map staff tool (/#/programmap). After the reveal, phones show the grayscale map with their own EN/中文 selector. Staff can choose Modern campus, Heritage atlas, Tech blueprint or Future campus from Map style. The selection applies to phones and projection at the current lighting progress. The projector, staff preview and participant map show the same lighting progression. Each selected landmark fades into color. Selecting all 17 restores color to the terrain. Restarting a round clears its lighting.
