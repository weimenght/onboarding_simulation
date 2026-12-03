/* DeloitteLand module manifest. One map; each shell retains its own route subset. */
(function () {
  'use strict';
  var files = {
  "hub": "hub.285642f4aa.html",
  "admin": "admin.f098ace791.html",
  "bc": "bc.056acb4c8a.html",
  "clue1": "clue1.7065f55350.html",
  "fastpass24": "fastpass24.9bd8d4e474.html",
  "fastpass36": "fastpass36.2e9ed65e83.html",
  "fastpass48": "fastpass48.977c3c7595.html",
  "game": "game.5ba5d443d3.html",
  "knowledge": "knowledge.88953a06cd.html",
  "clue2": "clue2.472b76012c.html",
  "qr": "qr.872cb1e108.html",
  "clue3": "clue3.60c8573343.html",
  "signal": "signal.42fb77755e.html",
  "kclive": "kclive.13f7a4fb38.html",
  "sunriseguide": "sunriseguide.b75d000a4b.html",
  "sunrise": "sunrise.78efea1a2b.html",
  "sunrisesandbox": "sunrisesandbox.d3eb7073a7.html",
  "leaderboard": "leaderboard.3ba836962d.html"
};
  var participantIds = ["hub","game","sunrise","clue1","clue2","clue3"];
  var script = document.currentScript;
  var shell = script && script.getAttribute('data-shell');
  if (shell !== 'staff' && shell !== 'participant') throw new Error('Unknown DeloitteLand shell');
  var selected = {};
  (shell === 'participant' ? participantIds : Object.keys(files)).forEach(function (id) {
    selected[id] = files[id];
  });
  window.DL_SPLIT = { base: shell === 'participant' ? '../m/' : 'm/', files: selected };
})();
