'use strict';

// Where staff can use the A2B office from (Tom, 29 November 2026: "Can we
// lock this so it only works from fixed IP addresses?"). Operators of a
// company with an address listed can only use the office from that list;
// managers and the owner sign in from anywhere; a company with nothing
// listed is not locked. The first half tests the rules alone. The second
// runs the office over HTTP, needs ABACUS_OFFICE_TEST_DATABASE_URL and works
// in its own schema.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const addr = require('../abacus-office/lib/addresses');

const BRANDS = [{ id: 'abacus', name: 'Abacus & Falmouth Taxis' }, { id: 'coastline', name: 'Coastline Travel' }, { id: 'a2b', name: 'A2B Cornwall' }];
const OFFICE = '81.2.69.160';
const HOME = '82.44.10.9';
const V6 = '2a02:c7f:1234:5678::/64';
const op = (brand) => ({ id: 1, role: 'operator', brand });
const LIST = [{ brand: 'abacus', address: OFFICE }, { brand: 'coastline', address: V6 }];

test('an address is kept in one form, and only a public one counts', () => {
  assert.equal(addr.keyOf(' 81.2.69.160 '), OFFICE);
  assert.equal(addr.keyOf('::ffff:81.2.69.160'), OFFICE, 'an IPv4 address written the IPv6 way');
  assert.equal(addr.keyOf('81.2.69.160:51234'), OFFICE);
  assert.equal(addr.keyOf('2A02:C7F:1234:5678:ABCD:EF01:2345:6789'), V6, 'IPv6 is matched on its first half');
  assert.equal(addr.keyOf('2a02:c7f:1234:5678::1'), V6);
  assert.equal(addr.keyOf(V6), V6, 'the kept form reads back as itself');
  assert.notEqual(addr.keyOf('2a02:c7f:1234:5679::1'), V6, 'the next line along is a different office');
  for (const junk of ['', 'office', '81.2.69', '81.2.69.160.1', '999.1.1.1', '<script>']) assert.equal(addr.keyOf(junk), '', junk);
  for (const inside of ['10.1.2.3', '192.168.1.20', '172.16.0.9', '172.31.255.1', '127.0.0.1', '100.64.3.4', '169.254.1.1', '0.0.0.0', '::1', 'fe80::1', 'fd12:3456::1']) assert.equal(addr.isPublic(addr.keyOf(inside)), false, inside);
  for (const out of [OFFICE, '172.32.0.1', '100.63.1.1', '2a02:c7f::1']) assert.equal(addr.isPublic(addr.keyOf(out)), true, out);
  assert.equal(addr.isPublic(''), false);
});

test('what the owner types is refused unless it is a public address', () => {
  assert.deepEqual(addr.parseEntry('81.2.69.160'), { key: OFFICE });
  assert.deepEqual(addr.parseEntry('2a02:c7f:1234:5678:1:2:3:4'), { key: V6 });
  assert.match(addr.parseEntry('the office').error, /not an internet address/);
  assert.match(addr.parseEntry('192.168.1.20').error, /inside a building/);
  assert.match(addr.parseEntry('10.0.0.1').error, /inside a building/);
});

test('only operators are held, and only once their company has an address', () => {
  const at = (user, address, list = LIST) => addr.check({ user, address, list, brands: BRANDS });
  // Managers and the owner: anywhere, whatever is listed.
  for (const role of ['manager', 'owner']) for (const brand of ['', 'abacus']) assert.deepEqual([at({ role, brand }, HOME).locked, at({ role, brand }, HOME).allowed], [false, true], `${role} ${brand}`);
  // Nothing listed: nobody is held.
  assert.equal(at(op('abacus'), HOME, []).locked, false);
  assert.equal(at(op(''), HOME, []).locked, false);
  // A company with nothing listed is not locked while another is.
  assert.equal(at(op('a2b'), HOME).locked, false);
  // An operator of a listed company: on the list or not.
  assert.deepEqual([at(op('abacus'), OFFICE).locked, at(op('abacus'), OFFICE).allowed], [true, true]);
  assert.deepEqual([at(op('abacus'), HOME).locked, at(op('abacus'), HOME).allowed], [true, false]);
  assert.equal(at(op('abacus'), HOME).company, 'abacus');
  assert.equal(at(op('abacus'), HOME).key, HOME, 'the address they are at is reported, to be read out');
  // Another company's office is not theirs.
  assert.equal(at(op('abacus'), '2a02:c7f:1234:5678:9:9:9:9').allowed, false);
  assert.equal(at(op('coastline'), '2a02:c7f:1234:5678:9:9:9:9').allowed, true);
  assert.equal(at(op('coastline'), OFFICE).allowed, false);
  // An operator who sees every company: any listed address, once any exists.
  assert.deepEqual([at(op(''), HOME).locked, at(op(''), HOME).allowed], [true, false]);
  assert.equal(at(op(''), OFFICE).allowed, true);
  assert.equal(at(op(''), '2a02:c7f:1234:5678::7').allowed, true);
});

test('being unsure counts as away, and a company that is gone locks nobody', () => {
  const at = (user, address, list) => addr.check({ user, address, list, brands: BRANDS });
  for (const unknown of ['', 'unknown', '10.0.0.5', '127.0.0.1']) assert.equal(at(op('abacus'), unknown, LIST).allowed, false, unknown);
  // An inside address on the list (it cannot be added, but if it were there) lets nobody in.
  assert.equal(at(op('abacus'), '10.0.0.5', [{ brand: 'abacus', address: '10.0.0.5' }]).allowed, false);
  // Addresses left behind by a company no longer set up hold nobody.
  assert.equal(at(op('abacus'), HOME, [{ brand: 'oldco', address: OFFICE }]).locked, false);
  assert.equal(at(op(''), HOME, [{ brand: 'oldco', address: OFFICE }]).locked, false);
  // A firm with one company: every operator is held to the one list.
  const one = [{ id: 'abacus', name: 'Abacus Taxis' }];
  assert.equal(addr.check({ user: op(''), address: HOME, list: [{ brand: 'abacus', address: OFFICE }], brands: one }).allowed, false);
  assert.equal(addr.check({ user: op('abacus'), address: OFFICE, list: [{ brand: 'abacus', address: OFFICE }], brands: one }).allowed, true);
  assert.equal(addr.check({ user: op(''), address: HOME, list: [], brands: one }).locked, false);
});

test('the owner is shown how many operators a list would hold', () => {
  const users = [
    { role: 'operator', brand: 'abacus', active: true }, { role: 'operator', brand: 'abacus', active: true }, { role: 'operator', brand: 'abacus', active: false },
    { role: 'operator', brand: 'coastline', active: true }, { role: 'operator', brand: '', active: true }, { role: 'manager', brand: 'abacus', active: true }, { role: 'owner', brand: '', active: true }
  ];
  assert.deepEqual(addr.heldCounts(users, BRANDS), { every: 1, byBrand: { abacus: 2, coastline: 1 } });
});

test('the office reads the visitor from the header Railway sets, and "where I am now" from the request', () => {
  const app = read('abacus-office/app.js');
  assert.match(app, /const addressOf = \(req\) => String\(req\.get\('x-real-ip'\) \|\| ''\)\.trim\(\) \|\| String\(req\.ip \|\| ''\)/);
  assert.match(app, /addresses\.parseEntry\(req\.body\.here === '1' \? addressOf\(req\) : req\.body\.address\)/);
  assert.match(app, /app\.post\('\/settings\/addresses', requireRole\('owner'\)/);
  assert.match(app, /app\.post\('\/settings\/addresses\/:id\/remove', requireRole\('owner'\)/);
  // The check runs before a visit is recorded, and sign-out is always allowed.
  assert.ok(app.indexOf('if (where.locked && !where.allowed) return turnAway(req, res, req.user, where);') < app.indexOf('store.touchVisit(req.user, visits.describe'));
  assert.match(app, /req\.method === 'POST' && \(req\.path === '\/logout' \|\| req\.path === '\/device\/ask'\)\)\) return next\(\)/);
});

const DB = process.env.ABACUS_OFFICE_TEST_DATABASE_URL;

test('over HTTP: off until an address is added, then operators only from the list', { skip: DB ? false : 'set ABACUS_OFFICE_TEST_DATABASE_URL to run the office over HTTP' }, async (t) => {
  const { Pool } = require('pg');
  const SCHEMA = 'office_address_lock_test';
  const admin = new Pool({ connectionString: DB });
  await admin.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
  await admin.end();
  const pool = new Pool({ connectionString: DB, options: `-c search_path=${SCHEMA}` });
  const { Store } = require('../abacus-office/lib/store');
  const { createApp } = require('../abacus-office/app');
  const store = new Store(pool);
  await store.ensureSchema();
  const people = [['owner', 'owner', ''], ['meg', 'manager', ''], ['mia', 'manager', 'abacus'], ['abby', 'operator', 'abacus'], ['cole', 'operator', 'coastline'], ['olly', 'operator', '']];
  for (const [username, role, brand] of people) await store.createUser({ username, displayName: username[0].toUpperCase() + username.slice(1), password: `${username}-pass-123456`, role, brand });

  const firm = { name: 'Cornwall Taxis', short: 'Cornwall', town: 'Falmouth', county: 'Cornwall', phone: '', signature: 'Cornwall Taxis', facts: [], demo: false, logo: '', mailboxBrand: 'abacus', brands: BRANDS };
  const none = { name: 'none', label: 'No mailbox connected', demo: false, none: true, configured: () => true, missing: () => [], account: async () => null, listInbox: async () => [], saveReplyDraft: async () => ({}), saveNewDraft: async () => ({}) };
  const { app } = createApp({ pool, mailbox: none, firm, sessionSecret: 'test-secret-for-the-abacus-office', production: false, aiOn: () => false, alertsEnv: {}, baseUrl: 'https://office.example' });
  const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  t.after(async () => { server.close(); await pool.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`); await pool.end(); });

  // A browser at an address. at: the X-Real-IP header Railway's edge sets.
  const browser = (at, extra = {}) => {
    const jar = new Map();
    const where = { at };
    const headers = (more) => ({ cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; '), ...(where.at ? { 'x-real-ip': where.at } : {}), ...extra, ...more });
    const absorb = (res) => { for (const c of res.headers.getSetCookie()) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); } };
    const get = async (p) => { const res = await fetch(base + p, { headers: headers(), redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    const tokenOf = (html) => (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
    const send = async (p, fields, from) => { const page = await get(from); const res = await fetch(base + p, { method: 'POST', headers: headers({ 'content-type': 'application/x-www-form-urlencoded' }), body: new URLSearchParams({ _csrf: tokenOf(page.text), ...fields }), redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    const login = async (u) => send('/login', { username: u, password: `${u}-pass-123456` }, '/login');
    return { get, send, login, move: (to) => { where.at = to; } };
  };
  const listed = async () => (await pool.query('SELECT brand, address, label, added_by FROM allowed_addresses ORDER BY id')).rows.map((r) => `${r.brand} ${r.address}`);
  const events = async (kind) => (await pool.query('SELECT detail, actor_name FROM case_events WHERE kind = $1 ORDER BY id', [kind])).rows;
  const flashOf = async (b) => ((await b.get('/settings')).text.match(/class="to-flash[^"]*"[^>]*>([\s\S]*?)<\/(?:p|div)>/) || [, ''])[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").trim();

  // Nothing listed: an operator signs in from home, as before.
  const abby = browser(HOME);
  assert.equal((await abby.login('abby')).status, 302);
  assert.equal((await abby.get('/')).status, 200);

  // A manager cannot see or change the list.
  const meg = browser(HOME); await meg.login('meg');
  assert.doesNotMatch((await meg.get('/settings')).text, /id="addresses"/);
  assert.equal((await meg.send('/settings/addresses', { brand: 'abacus', here: '1' }, '/settings')).status, 404);
  assert.equal((await meg.send('/settings/addresses/1/remove', {}, '/settings')).status, 404);

  // The owner, on a computer in the Abacus office.
  const owner = browser(OFFICE); await owner.login('owner');
  let page = (await owner.get('/settings')).text;
  assert.match(page, /id="addresses"/);
  assert.match(page, /You are at <code>81\.2\.69\.160<\/code> now/);
  assert.equal((page.match(/Not locked/g) || []).length, 3);
  assert.match(page, /1 operator sees every company/);

  // No company chosen: nothing added. An inside address typed: refused.
  await owner.send('/settings/addresses', { here: '1' }, '/settings');
  assert.match(await flashOf(owner), /Choose the company/);
  await owner.send('/settings/addresses', { brand: 'abacus', address: '192.168.1.20' }, '/settings');
  assert.match(await flashOf(owner), /inside a building.*Nothing was added/);
  await owner.send('/settings/addresses', { brand: 'nosuch', here: '1' }, '/settings');
  assert.deepEqual(await listed(), []);

  // "The address I am at now" is the request's own, whatever the form says.
  let r = await owner.send('/settings/addresses', { brand: 'abacus', here: '1', address: HOME, label: 'Falmouth office' }, '/settings');
  assert.equal(r.location, '/settings#addresses');
  assert.deepEqual(await listed(), [`abacus ${OFFICE}`]);
  assert.match(await flashOf(owner), /81\.2\.69\.160 added\. Abacus & Falmouth Taxis operators can now use the office only from the addresses on its list\./);
  await owner.send('/settings/addresses', { brand: 'abacus', address: OFFICE }, '/settings');
  assert.match(await flashOf(owner), /already on the list/);
  assert.deepEqual(await listed(), [`abacus ${OFFICE}`]);
  page = (await owner.get('/settings')).text;
  assert.match(page, /Locked to 1 address/);
  assert.match(page, /Falmouth office/);
  assert.match(page, /You are here/);

  // Abby is already signed in at home: her next page turns her away, and
  // shows the address she is at. Sign out still works.
  r = await abby.get('/');
  assert.equal(r.status, 403);
  assert.match(r.text, /The office does not open from here/);
  assert.match(r.text, /Abby, your password is right, but Abacus &amp; Falmouth Taxis staff/);
  assert.match(r.text, /<code>82\.44\.10\.9<\/code>/);
  assert.doesNotMatch(r.text, /href="\/inbox"/, 'no menu on the page');
  assert.equal((await abby.get('/inbox')).status, 403);
  assert.equal((await abby.get('/live.json')).status, 403);
  assert.equal((await abby.send('/case/1/approve', {}, '/')).status, 403, 'nothing can be pressed from away');
  assert.equal((await events('address_refused')).length, 1, 'recorded once, not once a page');
  assert.match((await events('address_refused'))[0].detail, /Abby \(abby\) was turned away at 82\.44\.10\.9, which is not on Abacus & Falmouth Taxis's list/);
  r = await abby.send('/logout', {}, '/');
  assert.equal(r.status, 302);

  // Signing in from home: the right password, turned away, and no session.
  const visitCount = async () => (await pool.query("SELECT count(*)::int AS n FROM visits WHERE lower(user_name) = 'abby'")).rows[0].n;
  const visitsBefore = await visitCount();
  assert.ok(visitsBefore >= 1, 'her earlier sign-in is on record');
  r = await abby.login('abby');
  assert.equal(r.status, 403);
  assert.match(r.text, /The office does not open from here/);
  assert.match(r.text, /Back to sign in/);
  abby.move(OFFICE);
  assert.equal((await abby.get('/')).status, 302, 'the refused sign-in left nobody signed in');
  assert.equal(await visitCount(), visitsBefore, 'and opened no visit');
  // A wrong password from home says only that, never that the address is wrong.
  abby.move(HOME);
  r = await abby.send('/login', { username: 'abby', password: 'not-her-password' }, '/login');
  assert.equal(r.status, 401);
  assert.doesNotMatch(r.text, /does not open from here/);

  // In the office she signs in and works.
  abby.move(OFFICE);
  assert.equal((await abby.login('abby')).status, 302);
  assert.equal((await abby.get('/')).status, 200);
  assert.equal((await abby.get('/live.json')).status, 200);

  // Managers and the owner: from anywhere, a manager of the locked company included.
  const mia = browser(HOME); assert.equal((await mia.login('mia')).status, 302); assert.equal((await mia.get('/inbox')).status, 200);
  assert.equal((await meg.get('/inbox')).status, 200);
  const ownerAway = browser(HOME); assert.equal((await ownerAway.login('owner')).status, 302); assert.equal((await ownerAway.get('/settings')).status, 200);

  // Coastline has nothing listed, so its operator is not held.
  const cole = browser(HOME); assert.equal((await cole.login('cole')).status, 302); assert.equal((await cole.get('/')).status, 200);
  // An operator who sees every company must be at a listed address.
  const olly = browser(HOME); assert.equal((await olly.login('olly')).status, 403);
  olly.move(OFFICE); assert.equal((await olly.login('olly')).status, 302); assert.equal((await olly.get('/')).status, 200);

  // A made-up forwarding header is not the visitor's address.
  const faker = browser(HOME, { 'x-forwarded-for': OFFICE, forwarded: `for=${OFFICE}`, 'x-client-ip': OFFICE });
  assert.equal((await faker.login('abby')).status, 403);
  // No address at all (nothing the office can read as public): away.
  const blank = browser('');
  assert.equal((await blank.login('abby')).status, 403);
  const inside = browser('10.0.0.8');
  assert.equal((await inside.login('abby')).status, 403);

  // Coastline's office is on an IPv6 line: typed by the owner, matched on its first half.
  await ownerAway.send('/settings/addresses', { brand: 'coastline', address: '2a02:c7f:1234:5678::1', label: 'Coastline depot' }, '/settings');
  assert.deepEqual(await listed(), [`abacus ${OFFICE}`, `coastline ${V6}`]);
  assert.equal((await cole.get('/')).status, 403, 'held from his next page');
  cole.move('2a02:c7f:1234:5678:aaaa:bbbb:cccc:dddd');
  assert.equal((await cole.get('/')).status, 200);
  cole.move(OFFICE);
  assert.equal((await cole.get('/')).status, 403, 'another company\'s office is not his');
  olly.move('2a02:c7f:1234:5678:1::9');
  assert.equal((await olly.get('/')).status, 200, 'any listed office, for someone who sees every company');

  // Removing the last address unlocks the company, and says so.
  const id = (await pool.query("SELECT id FROM allowed_addresses WHERE brand = 'abacus'")).rows[0].id;
  r = await ownerAway.send(`/settings/addresses/${id}/remove`, {}, '/settings');
  assert.equal(r.location, '/settings#addresses');
  assert.match(await flashOf(ownerAway), /no addresses listed now, so its operators can sign in from anywhere/);
  const abbyHome = browser(HOME);
  assert.equal((await abbyHome.login('abby')).status, 302);
  assert.equal((await abbyHome.get('/')).status, 200);
  await ownerAway.send(`/settings/addresses/${id}/remove`, {}, '/settings');
  assert.match(await flashOf(ownerAway), /already been removed/);

  // Approved devices are unfinished: with nothing set on the server every
  // device route is Not found, for the owner too, and nothing is stored.
  for (const [p, f] of [['/device/ask', {}], ['/settings/devices', { brand: 'abacus' }], ['/settings/devices/1/remove', {}], ['/device-help/1/approve', { kind: 'office' }], ['/device-help/1/refuse', {}]]) assert.equal((await ownerAway.send(p, f, '/settings')).status, 404, p);
  assert.equal((await pool.query('SELECT count(*)::int AS n FROM devices')).rows[0].n, 0);
  const abbyId = (await pool.query("SELECT id FROM users WHERE username = 'abby'")).rows[0].id;
  await ownerAway.send(`/users/${abbyId}`, { action: 'held', held: 'no' }, '/users');
  assert.equal((await pool.query('SELECT held FROM users WHERE id = $1', [abbyId])).rows[0].held, null, 'who is held cannot be changed yet');

  // Every change is in Activity under the owner's name.
  const added = await events('address_added');
  assert.deepEqual(added.map((e) => e.actor_name), ['Owner', 'Owner']);
  assert.match(added[0].detail, /81\.2\.69\.160 \(Falmouth office\) added to the addresses Abacus & Falmouth Taxis operators can sign in from/);
  assert.match((await events('address_removed'))[0].detail, /none are left, so they are no longer locked/);
});
