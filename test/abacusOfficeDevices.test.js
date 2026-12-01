'use strict';

// Approved computers (Tom, 30 November 2026: "approved devices only is the
// way as well as offering fixed IP if they have it"; "We will approve
// computer and limit logins"). A held person gets in from a listed address,
// from an office computer approved for their company, or from a device
// approved for them alone. Who is held is set on each person; the owner
// never is. The first half tests the rule alone. The second runs the office
// over HTTP, needs ABACUS_OFFICE_TEST_DATABASE_URL and works in its own
// schema. Every name here is made up.

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('crypto');
const addr = require('../abacus-office/lib/addresses');

const BRANDS = [{ id: 'abacus', name: 'Abacus & Falmouth Taxis' }, { id: 'coastline', name: 'Coastline Travel' }];
const OFFICE = '81.2.69.160';
const HOME = '82.44.10.9';
const H = (n) => String(n).repeat(64).slice(0, 64);
const office = (id, brand, token) => ({ id, kind: 'office', brand, user_id: null, token_hash: token });
const own = (id, userId, token) => ({ id, kind: 'person', brand: '', user_id: userId, token_hash: token });

test('who is held: operators unless freed, managers only if set, the owner never', () => {
  assert.equal(addr.isHeld({ role: 'operator' }), true);
  assert.equal(addr.isHeld({ role: 'operator', held: null }), true);
  assert.equal(addr.isHeld({ role: 'operator', held: false }), false);
  assert.equal(addr.isHeld({ role: 'manager' }), false);
  assert.equal(addr.isHeld({ role: 'manager', held: true }), true);
  assert.equal(addr.isHeld({ role: 'owner', held: true }), false, 'the owner can always get in');
  assert.equal(addr.isHeld(null), false);
});

test('an approved office computer locks its company and lets its held staff in; a person\'s own device is theirs alone', () => {
  const devices = [office(1, 'abacus', H('a')), own(2, 7, H('b'))];
  const at = (user, deviceHash, extra = {}) => addr.check({ user, address: HOME, list: [], brands: BRANDS, devices, deviceHash, ...extra });
  const abby = { id: 7, role: 'operator', brand: 'abacus' };
  const ben = { id: 8, role: 'operator', brand: 'abacus' };
  const cole = { id: 9, role: 'operator', brand: 'coastline' };
  // No device in the browser: locked and away.
  assert.deepEqual([at(abby, '').locked, at(abby, '').allowed, at(abby, '').byDevice], [true, false, true]);
  // The office computer: anyone held at that company.
  assert.deepEqual([at(abby, H('a')).allowed, at(abby, H('a')).via, at(abby, H('a')).deviceId], [true, 'office', 1]);
  assert.equal(at(ben, H('a')).allowed, true);
  // Her own device: hers, not a colleague's.
  assert.deepEqual([at(abby, H('b')).allowed, at(abby, H('b')).via], [true, 'person']);
  assert.equal(at(ben, H('b')).allowed, false, 'somebody else\'s device does not open the office');
  // Another company's office computer is not theirs, and that company is not locked by it.
  assert.equal(at(cole, H('a')).locked, false, 'Coastline has nothing listed');
  const both = [...devices, office(3, 'coastline', H('c'))];
  assert.equal(addr.check({ user: cole, address: HOME, brands: BRANDS, devices: both, deviceHash: H('a') }).allowed, false);
  assert.equal(addr.check({ user: cole, address: HOME, brands: BRANDS, devices: both, deviceHash: H('c') }).allowed, true);
  // A person's own device locks nobody by itself.
  assert.equal(addr.check({ user: abby, address: HOME, brands: BRANDS, devices: [own(2, 7, H('b'))], deviceHash: '' }).locked, false);
  // Someone who sees every company: any office computer.
  assert.equal(addr.check({ user: { id: 5, role: 'operator', brand: '' }, address: HOME, brands: BRANDS, devices: both, deviceHash: H('c') }).allowed, true);
  // A token that is not one, or an unknown one: away.
  for (const bad of ['', 'x', H('z'), H('d'), `${H('a')}0`, H('a').toUpperCase()]) assert.equal(at(abby, bad).allowed, false, bad);
  // A held manager is held; a freed operator is not; the owner never.
  assert.equal(at({ id: 3, role: 'manager', brand: 'abacus', held: true }, '').allowed, false);
  assert.equal(at({ id: 3, role: 'manager', brand: 'abacus' }, '').locked, false);
  assert.equal(at({ id: 7, role: 'operator', brand: 'abacus', held: false }, '').locked, false);
  assert.equal(at({ id: 1, role: 'owner', brand: '', held: true }, '').locked, false);
  // A listed address is still a way in beside the computers.
  const withAddress = addr.check({ user: ben, address: OFFICE, list: [{ brand: 'abacus', address: OFFICE }], brands: BRANDS, devices, deviceHash: '' });
  assert.deepEqual([withAddress.allowed, withAddress.via], [true, 'address']);
});

const DB = process.env.ABACUS_OFFICE_TEST_DATABASE_URL;

test('over HTTP: the owner approves an office computer, staff ask from their own, a manager decides, and each way in opens only what it should', { skip: DB ? false : 'set ABACUS_OFFICE_TEST_DATABASE_URL to run the office over HTTP' }, async (t) => {
  const { Pool } = require('pg');
  const SCHEMA = 'office_devices_test';
  const admin = new Pool({ connectionString: DB });
  await admin.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
  await admin.end();
  const pool = new Pool({ connectionString: DB, options: `-c search_path=${SCHEMA}` });
  const { Store } = require('../abacus-office/lib/store');
  const { createApp } = require('../abacus-office/app');
  const store = new Store(pool);
  await store.ensureSchema();
  const people = [['owner', 'owner', ''], ['meg', 'manager', ''], ['mia', 'manager', 'abacus'], ['cora', 'manager', 'coastline'], ['abby', 'operator', 'abacus'], ['ben', 'operator', 'abacus'], ['cole', 'operator', 'coastline'], ['olly', 'operator', '']];
  for (const [username, role, brand] of people) await store.createUser({ username, displayName: username[0].toUpperCase() + username.slice(1), password: `${username}-pass-123456`, role, brand });
  const firm = { name: 'Cornwall Taxis', short: 'Cornwall', town: 'Falmouth', county: 'Cornwall', phone: '', signature: 'Cornwall Taxis', facts: [], demo: false, logo: '', mailboxBrand: 'abacus', brands: BRANDS };
  const none = { name: 'none', label: 'No mailbox connected', demo: false, none: true, configured: () => true, missing: () => [], account: async () => null, listInbox: async () => [], saveReplyDraft: async () => ({}), saveNewDraft: async () => ({}) };
  const { app } = createApp({ pool, mailbox: none, firm, sessionSecret: 'test-secret-for-the-abacus-office', production: false, aiOn: () => false, alertsEnv: {}, baseUrl: 'https://office.example', devicesOn: true });
  const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  t.after(async () => { server.close(); await pool.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`); await pool.end(); });

  // One browser on one computer: its cookies stay when people sign in and out.
  const browser = (at = HOME) => {
    const jar = new Map();
    const raw = [];
    const headers = (more) => ({ cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; '), 'x-real-ip': at, 'user-agent': 'Mozilla/5.0 (Windows NT 10.0) Chrome/130.0 Safari/537.36', ...more });
    const absorb = (res) => { for (const c of res.headers.getSetCookie()) { raw.push(c); const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); } };
    const get = async (p) => { const res = await fetch(base + p, { headers: headers(), redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    const tokenOf = (html) => (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
    const send = async (p, fields, from) => { const page = typeof from === 'string' ? await get(from) : from; const res = await fetch(base + p, { method: 'POST', headers: headers({ 'content-type': 'application/x-www-form-urlencoded' }), body: new URLSearchParams({ _csrf: tokenOf(page.text), ...fields }), redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    const login = async (u) => send('/login', { username: u, password: `${u}-pass-123456` }, '/login');
    const logout = async () => send('/logout', {}, '/');
    return { get, send, login, logout, jar, raw };
  };
  const rows = async () => (await pool.query('SELECT id, state, kind, brand, user_id, label, token_hash FROM devices ORDER BY id')).rows;
  const events = async (kind) => (await pool.query('SELECT detail, actor_name FROM case_events WHERE kind = $1 ORDER BY id', [kind])).rows;
  const flashOn = async (b, p) => ((await b.get(p)).text.match(/class="to-flash[^"]*"[^>]*>([\s\S]*?)<\/(?:p|div)>/) || [, ''])[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").trim();
  const idOf = async (u) => (await pool.query('SELECT id FROM users WHERE username = $1', [u])).rows[0].id;

  // Nothing approved or listed: nobody is held.
  const laptop = browser();
  assert.equal((await laptop.login('abby')).status, 302);
  assert.equal((await laptop.get('/')).status, 200);
  await laptop.logout();

  // The owner, sitting at the Abacus front desk, approves that computer.
  const desk = browser();
  await desk.login('owner');
  let page = (await desk.get('/settings')).text;
  assert.match(page, /Approve the computer I am on/);
  assert.match(page, /You are on Chrome on a Windows computer/);
  await desk.send('/settings/devices', { label: 'Front desk' }, '/settings');
  assert.match(await flashOn(desk, '/settings'), /Choose the company/);
  assert.deepEqual(await rows(), []);
  await desk.send('/settings/devices', { brand: 'abacus', label: 'Front desk' }, '/settings');
  assert.match(await flashOn(desk, '/settings'), /This computer is approved for Abacus & Falmouth Taxis/);
  let all = await rows();
  assert.deepEqual(all.map((d) => `${d.state} ${d.kind} ${d.brand} ${d.label}`), ['approved office abacus Front desk']);
  // Only the hash of the browser's token is kept, and the cookie cannot be read by a page.
  const token = desk.jar.get('abacus.device');
  assert.match(token, /^[0-9a-f]{64}$/);
  assert.equal(all[0].token_hash, crypto.createHash('sha256').update(token).digest('hex'));
  assert.notEqual(all[0].token_hash, token);
  const set = desk.raw.find((c) => c.startsWith('abacus.device='));
  assert.match(set, /HttpOnly/i); assert.match(set, /SameSite=Lax/i); assert.match(set, /Max-Age=\d{7,}/);
  page = (await desk.get('/settings')).text;
  assert.match(page, /Locked to 1 computer/);
  assert.match(page, /This computer/);
  await desk.send('/settings/devices', { brand: 'abacus' }, '/settings');
  assert.match(await flashOn(desk, '/settings'), /already an office computer/);
  assert.equal((await rows()).length, 1);

  // Abacus is locked now. The front desk opens it for any Abacus operator.
  await desk.logout();
  assert.equal((await desk.login('abby')).status, 302);
  assert.equal((await desk.get('/')).status, 200);
  await desk.logout();
  assert.equal((await desk.login('ben')).status, 302);
  await desk.logout();
  // Coastline has nothing, so its operator is not held; nor does the front desk hold him out.
  const coleAway = browser(); assert.equal((await coleAway.login('cole')).status, 302);
  // Someone who sees every company is held as soon as any company is locked.
  assert.equal((await browser().login('olly')).status, 403);

  // Abby on her own laptop: the right password, turned away, and offered the ask.
  let r = await laptop.login('abby');
  assert.equal(r.status, 403);
  assert.match(r.text, /The office does not open from here/);
  assert.match(r.text, /firm's own offices and approved computers/);
  assert.match(r.text, /Ask for this computer to be approved/);
  assert.equal((await laptop.get('/')).status, 302, 'nobody is signed in');
  // She asks. It lets her in nowhere; a manager is told.
  r = await laptop.send('/device/ask', { label: 'My laptop' }, r);
  assert.equal(r.status, 200);
  assert.match(r.text, /A manager has been told\./);
  assert.doesNotMatch(r.text, /Ask for this computer to be approved<\/button>/);
  assert.equal((await laptop.get('/')).status, 302, 'asking signed nobody in');
  all = await rows();
  assert.deepEqual(all.slice(1).map((d) => `${d.state} ${d.kind}|${d.label}`), ['pending |My laptop']);
  // Signing in again while it waits says so, and a second ask makes no second request.
  r = await laptop.login('abby');
  assert.match(r.text, /This computer is waiting to be approved\./);
  await laptop.send('/device/ask', { label: 'Again' }, r);
  assert.equal((await rows()).length, 2);
  assert.equal((await events('device_asked')).length, 1);
  assert.match((await events('device_asked'))[0].detail, /Abby \(abby\) asked for Chrome on a Windows computer \(My laptop\) to be approved, at 82\.44\.10\.9/);

  // Without the password there is nothing to ask with.
  const stranger = browser();
  r = await stranger.send('/device/ask', { label: 'Let me in' }, '/login');
  assert.equal(r.status, 302); assert.equal(r.location, '/login');
  assert.equal((await rows()).length, 2);
  // A made-up token opens nothing.
  const forger = browser(); forger.jar.set('abacus.device', 'f'.repeat(64));
  assert.equal((await forger.login('abby')).status, 403);

  // Coastline's manager is not shown an Abacus request and cannot decide it.
  const cora = browser(); await cora.login('cora');
  assert.doesNotMatch((await cora.get('/')).text, /Computers waiting to be approved/);
  const askId = (await rows())[1].id;
  await cora.send(`/device-help/${askId}/approve`, { kind: 'person' }, '/');
  assert.equal((await rows())[1].state, 'pending');
  // An operator cannot decide anything.
  assert.equal((await coleAway.send(`/device-help/${askId}/approve`, { kind: 'person' }, '/')).status, 404);

  // Abacus's manager sees it on Today, and under the menu elsewhere.
  const mia = browser(); await mia.login('mia');
  page = (await mia.get('/')).text;
  assert.match(page, /Computers waiting to be approved/);
  assert.match(page, /which they call "My laptop"/);
  assert.match((await mia.get('/complaints')).text, /Abby has asked for a computer to be approved/);
  // No kind chosen: nothing approved.
  await mia.send(`/device-help/${askId}/approve`, {}, '/');
  assert.equal((await rows())[1].state, 'pending');
  // She approves it for Abby alone.
  await mia.send(`/device-help/${askId}/approve`, { kind: 'person', label: 'Abby\'s laptop' }, '/');
  assert.match(await flashOn(mia, '/'), /Approved for Abby only\. Abby can sign in on it now\./);
  all = await rows();
  assert.deepEqual(`${all[1].state} ${all[1].kind} ${all[1].brand}|${all[1].label}`, 'approved person |Abby\'s laptop');
  // Somebody else pressing afterwards is told it has been dealt with.
  const meg = browser(); await meg.login('meg');
  await meg.send(`/device-help/${askId}/refuse`, {}, '/');
  assert.match(await flashOn(meg, '/'), /already been dealt with/);
  assert.equal((await rows())[1].state, 'approved');

  // Abby is in on her laptop. Ben, on that same laptop, is not: it is hers alone.
  assert.equal((await laptop.login('abby')).status, 302);
  assert.equal((await laptop.get('/inbox')).status, 200);
  await laptop.logout();
  r = await laptop.login('ben');
  assert.equal(r.status, 403);
  // Ben asks from it, and a manager who sees every company approves it as an office computer.
  await laptop.send('/device/ask', {}, r);
  const benAsk = (await rows())[2].id;
  await meg.send(`/device-help/${benAsk}/approve`, { kind: 'office' }, '/');
  assert.match(await flashOn(meg, '/'), /Approved as an office computer for Abacus & Falmouth Taxis/);
  assert.equal((await laptop.login('ben')).status, 302);
  await laptop.logout();

  // A request can be refused, and then it is gone from the list and opens nothing.
  const olly = browser();
  r = await olly.login('olly');
  await olly.send('/device/ask', { label: 'Olly phone' }, r);
  const ollyAsk = (await rows()).find((d) => d.label === 'Olly phone').id;
  // Olly sees every company: Abacus's own manager cannot decide for him, the all-company manager can.
  assert.doesNotMatch((await mia.get('/')).text, /Olly phone/);
  await meg.send(`/device-help/${ollyAsk}/refuse`, {}, '/');
  assert.equal((await rows()).find((d) => d.id === ollyAsk).state, 'refused');
  assert.equal((await olly.login('olly')).status, 403);
  assert.equal((await events('device_refused')).length, 1);

  // Who is held is set on each person, by the owner.
  const boss = browser(); await boss.login('owner');
  page = (await boss.get('/users')).text;
  assert.match(page, /Signs in from/);
  assert.match(page, /Usual for operators \(the offices only\)/);
  // A manager held to the offices is turned away like anyone else held.
  assert.equal((await mia.get('/inbox')).status, 200);
  await boss.send(`/users/${await idOf('mia')}`, { action: 'held', held: 'yes' }, '/users');
  assert.equal((await mia.get('/inbox')).status, 403);
  await boss.send(`/users/${await idOf('mia')}`, { action: 'held', held: '' }, '/users');
  assert.equal((await mia.get('/inbox')).status, 200);
  // An operator freed can sign in anywhere.
  await boss.send(`/users/${await idOf('ben')}`, { action: 'held', held: 'no' }, '/users');
  assert.equal((await browser().login('ben')).status, 302);
  // The owner is never held, whatever is posted.
  await boss.send(`/users/${await idOf('owner')}`, { action: 'held', held: 'yes' }, '/users');
  assert.equal((await pool.query("SELECT held FROM users WHERE username = 'owner'")).rows[0].held, null);
  assert.equal((await browser().login('owner')).status, 302);
  assert.equal((await events('user_held')).length, 3);
  // A manager cannot change who is held.
  assert.equal((await meg.send(`/users/${await idOf('abby')}`, { action: 'held', held: 'no' }, '/')).status, 404);

  // Settings lists both kinds. Removing the front desk closes it; Abby's own laptop still opens for her.
  page = (await boss.get('/settings')).text;
  assert.match(page, /Locked to 2 computers/);
  assert.match(page, /People's own devices/);
  assert.match(page, /Abby&#39;s laptop/);
  assert.equal((await meg.send(`/settings/devices/${all[0].id}/remove`, {}, '/')).status, 404, 'only the owner removes');
  await boss.send(`/settings/devices/${all[0].id}/remove`, {}, '/settings');
  assert.match(await flashOn(boss, '/settings'), /Removed\./);
  assert.equal((await desk.login('abby')).status, 403, 'the front desk no longer opens the office');
  assert.equal((await laptop.login('abby')).status, 302);
  await boss.send(`/settings/devices/${all[0].id}/remove`, {}, '/settings');
  assert.match(await flashOn(boss, '/settings'), /already been removed/);
  // A listed address is still a way in for someone with no approved computer.
  await boss.send('/settings/addresses', { brand: 'abacus', address: OFFICE }, '/settings');
  assert.equal((await browser(OFFICE).login('abby')).status, 302);
  assert.match((await boss.get('/settings')).text, /Locked to 1 address and 1 computer/);

  // Every decision is in Activity under the name of whoever made it.
  const approved = await events('device_approved');
  assert.deepEqual(approved.map((e) => e.actor_name), ['Owner', 'Mia', 'Meg']);
  assert.match(approved[1].detail, /asked for by Abby \(abby\), approved for Abby only/);
  assert.equal((await events('device_removed')).length, 1);
});
