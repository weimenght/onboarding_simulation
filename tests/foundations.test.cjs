// Run: node --test tests/foundations.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const entry = p => read(p);
const source = (p, re) => {
  const m = entry(p).match(re);
  assert.ok(m, 'missing shared script in ' + p);
  return path.posix.normalize(path.posix.join(path.posix.dirname(p), m[1]));
};
const staff = 'index.html', participant = 'A1/index.html';
const sharedPattern = /<script src="([^"]*shell\.[a-f0-9]+\.js)"><\/script>/;
const routePattern = /<script src="([^"]*routes\.[a-f0-9]+\.js)" data-shell="(?:staff|participant)"><\/script>/;
test('both shells load one identical synchronous shared runtime before head closes', () => {
  const a = source(staff, sharedPattern), b = source(participant, sharedPattern);
  assert.equal(a, b);
  new vm.Script(read(a));
  for (const p of [staff, participant]) {
    const html = entry(p);
    assert.ok(html.search(sharedPattern) < html.indexOf('</head>'));
    assert.ok(html.search(routePattern) > html.indexOf('</head>'));
    assert.equal((html.match(sharedPattern) || []).length, 2);
  }
});
const loadMap = (entryPath, shell) => {
  const win = {};
  const document = { currentScript: { getAttribute: k => k === 'data-shell' ? shell : null } };
  vm.runInNewContext(read(source(entryPath, routePattern)), { window: win, document });
  return JSON.parse(JSON.stringify(win.DL_SPLIT));
};
test('route manifest resolves all files and retains distinct shell subsets', () => {
  assert.equal(source(staff, routePattern), source(participant, routePattern));
  const s = loadMap(staff, 'staff'), p = loadMap(participant, 'participant');
  assert.equal(s.base, 'm/'); assert.equal(p.base, '../m/');
  assert.deepEqual(Object.keys(p.files), ['hub','game','sunrise','clue1','clue2','clue3']);
  assert.deepEqual(Object.keys(s.files).sort(), ["admin","bc","clue1","clue2","clue3","fastpass24","fastpass36","fastpass48","game","hub","kclive","knowledge","leaderboard","qr","signal","sunrise","sunriseguide","sunrisesandbox"]);
  for (const [id, file] of Object.entries(p.files)) assert.equal(file, s.files[id]);
  for (const file of Object.values(s.files)) assert.ok(fs.statSync(path.join(root, 'm', file)).isFile());
});
test('printed node entry routes remain directed to participant Sunrise', () => {
  for (const node of ['diyiguan','niveldos','sankyu']) {
    assert.ok(read(node + '/index.html').includes('/A1/#/sunrise?scan=' + node));
  }
});
