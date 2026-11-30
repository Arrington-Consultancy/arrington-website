'use strict';

// Cars coming up for MOT and plate renewal, on the Council page (Tom, 30
// November 2026). The real dates come from iCabbi once it is connected;
// until then the office can show example cars, labelled as examples, only
// where the server says so, and never to the AI. The first half runs
// everywhere; the second needs ABACUS_OFFICE_TEST_DATABASE_URL and works in
// a schema of its own. Every car here is made up.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const fleet = require('../abacus-office/lib/fleet');
const ai = require('../abacus-office/lib/ai');

const DB = process.env.ABACUS_OFFICE_TEST_DATABASE_URL;
const BRANDS = [{ id: 'abacus', name: 'Abacus & Falmouth Taxis' }, { id: 'coastline', name: 'Coastline Travel' }];
const car = (number, mot_due, plate_due, brand = 'abacus') => ({ number, mot_due, plate_due, brand, type: 'Saloon' });

test('days are whole calendar days, said in plain words', () => {
  assert.equal(fleet.daysTo('2026-11-30', '2027-01-01'), 32);
  assert.equal(fleet.daysTo('2026-11-30', '2026-11-30'), 0);
  assert.equal(fleet.daysTo('2026-11-30', '2026-11-28'), -2);
  assert.equal(fleet.daysTo('2027-03-27', '2027-03-29'), 2, 'across the clocks changing');
  assert.equal(fleet.inWords(32), 'due in 32 days');
  assert.equal(fleet.inWords(1), 'due tomorrow');
  assert.equal(fleet.inWords(0), 'due today');
  assert.equal(fleet.inWords(-1), 'was due yesterday');
  assert.equal(fleet.inWords(-5), 'was due 5 days ago');
  // Red under 7 days or overdue, yellow under 14, plain otherwise.
  assert.deepEqual([-1, 0, 6, 7, 13, 14, 40].map((d) => fleet.urgency(d).key), ['bad', 'bad', 'bad', 'warn', 'warn', 'soon', 'soon']);
  assert.equal(fleet.urgency(-1).label, 'Overdue');
});

test('a car is listed from 28 days before its MOT, the nearest MOT at the top, one company at a time', () => {
  const cars = [car('232', '2026-12-21', '2026-12-23'), car('9', '2026-12-29', '2026-12-30'), car('118', '2026-11-28', '2026-12-01'), car('50', '2026-12-28', '2027-01-02', 'coastline'), car('7', '2026-12-05', '2026-12-06')];
  const list = fleet.comingUp(cars, '2026-11-30');
  assert.equal(fleet.WINDOW_DAYS, 28);
  assert.deepEqual(list.map((v) => v.number), ['118', '7', '232', '50'], 'by MOT; the car whose MOT is 29 days off is not on the list yet');
  const c232 = list.find((v) => v.number === '232');
  assert.equal(c232.motWords, 'due in 21 days');
  assert.equal(c232.plateWords, 'due in 23 days');
  assert.equal(list[0].urgency.label, 'Overdue');
  assert.deepEqual([list[1].motUrgency, list[1].plateUrgency], ['bad', 'bad'], '5 and 6 days: both red');
  assert.deepEqual([list[3].motDays, list[3].motUrgency], [28, 'soon'], 'the 28th day is on the list');
  assert.deepEqual(fleet.comingUp(cars, '2026-11-30', { brand: 'coastline' }).map((v) => v.number), ['50']);
  assert.deepEqual(fleet.comingUp(cars, '2026-11-30', { days: 3 }).map((v) => v.number), ['118']);
  assert.deepEqual(fleet.comingUp([], '2026-11-30'), []);
});

test('example cars move with today, belong to the firm\'s own companies, and are marked as examples', () => {
  for (const today of ['2026-11-30', '2027-02-27', '2028-02-29']) {
    const cars = fleet.exampleFleet(today, BRANDS);
    assert.equal(cars.length, 10, 'ten cars');
    assert.ok(cars.every((c) => Number(c.number) >= 1 && Number(c.number) <= 350), 'numbered inside the firm\'s own range');
    assert.equal(fleet.comingUp(cars, today).length, 10, 'all ten are coming up');
    assert.ok(cars.every((c) => c.example === true));
    assert.ok(cars.every((c) => BRANDS.some((b) => b.id === c.brand)));
    assert.ok(cars.every((c) => c.plate_due > c.mot_due), 'every MOT falls before its plate date');
    assert.ok(fleet.comingUp(cars, today).every((v) => v.motDays <= 28), 'nothing further off than 28 days');
    const c = fleet.comingUp(cars, today).find((v) => v.number === '232');
    assert.deepEqual([c.motWords, c.plateWords], ['due in 21 days', 'due in 23 days'], today);
  }
  assert.equal(new Set(fleet.exampleFleet('2026-11-30', BRANDS).map((c) => c.number)).size, fleet.exampleFleet('2026-11-30', BRANDS).length, 'no car number twice');
});

test('there is a list only where the server says example, and the AI is never given it', () => {
  assert.equal(fleet.sourceOf({}), '');
  assert.equal(fleet.sourceOf({ ABACUS_OFFICE_FLEET: ' Example ' }), 'example');
  assert.equal(fleet.sourceOf({ ABACUS_OFFICE_FLEET: 'true' }), '');
  assert.equal(fleet.sourceOf({ ABACUS_OFFICE_FLEET: 'icabbi' }), '', 'nothing claims an iCabbi fleet before one is connected');
  for (const file of ['lib/ai.js', 'lib/compose.js', 'lib/cases.js', 'lib/councilRecord.js']) {
    assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '..', 'abacus-office', file), 'utf8'), /require\('\.\/fleet'\)|fleetLib|exampleFleet/, `${file} must not reach the example cars`);
  }
  assert.doesNotMatch(ai.councilSystem('2026-11-30', { name: 'Cornwall Taxis', short: 'Cornwall', town: 'Falmouth', county: 'Cornwall', signature: 'Cornwall Taxis', facts: [] }), /Car 232|MOT due in/);
});

test('over HTTP: example cars show on the Council page, labelled, for managers of their own company; with nothing set there is no list', { skip: DB ? false : 'set ABACUS_OFFICE_TEST_DATABASE_URL to a throwaway database' }, async (t) => {
  const { Pool } = require('pg');
  const SCHEMA = 'office_fleet_test';
  const admin = new Pool({ connectionString: DB });
  await admin.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
  await admin.end();
  const pool = new Pool({ connectionString: DB, options: `-c search_path=${SCHEMA}` });
  const { Store } = require('../abacus-office/lib/store');
  const { createApp } = require('../abacus-office/app');
  const store = new Store(pool);
  await store.ensureSchema();
  for (const [username, role, brand] of [['meg', 'manager', ''], ['cora', 'manager', 'coastline'], ['sam', 'operator', 'abacus']]) await store.createUser({ username, displayName: username, password: `${username}-pass-123456`, role, brand });
  const none = { name: 'none', label: 'No mailbox connected', demo: false, none: true, configured: () => true, missing: () => [], account: async () => null, listInbox: async () => [], saveReplyDraft: async () => ({}), saveNewDraft: async () => ({}) };
  const firm = { name: 'Cornwall Taxis', short: 'Cornwall', town: 'Falmouth', county: 'Cornwall', phone: '', signature: 'Cornwall Taxis', facts: [], demo: false, logo: '', mailboxBrand: 'abacus', brands: BRANDS };
  const servers = [];
  const start = async (fleetSource) => {
    const { app } = createApp({ pool, mailbox: none, firm, sessionSecret: 'test-secret-for-the-abacus-office', production: false, aiOn: () => false, alertsEnv: {}, fleetSource });
    const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
    servers.push(server);
    return `http://127.0.0.1:${server.address().port}`;
  };
  t.after(async () => { servers.forEach((s) => s.close()); await pool.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`); await pool.end(); });
  const client = (base) => {
    const jar = new Map();
    const cookie = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
    const absorb = (res) => { for (const c of res.headers.getSetCookie()) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); } };
    const get = async (p) => { const res = await fetch(base + p, { headers: { cookie: cookie() }, redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text() }; };
    const login = async (u) => { const page = await get('/login'); const token = (page.text.match(/name="_csrf" value="([^"]+)"/) || [])[1]; const res = await fetch(`${base}/login`, { method: 'POST', headers: { cookie: cookie(), 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ _csrf: token, username: u, password: `${u}-pass-123456` }), redirect: 'manual' }); absorb(res); };
    return { get, login };
  };

  const shown = await start('example');
  const meg = client(shown); await meg.login('meg');
  let page = (await meg.get('/council')).text;
  assert.match(page, /id="fleet"/);
  assert.match(page, /These are example cars, not your fleet\./);
  assert.match(page, /come from iCabbi once it is connected/);
  assert.match(page, /<strong>Car 232<\/strong>/);
  assert.match(page, /<span>MOT<\/span> <strong>due in 21 days<\/strong>/);
  assert.match(page, /<span>Plate<\/span> <strong>due in 23 days<\/strong>/);
  assert.match(page, /Overdue/);
  assert.equal((page.match(/class="to-fleet-car/g) || []).length, 10, 'ten cars');
  assert.ok(page.indexOf('Car 118') < page.indexOf('Car 61') && page.indexOf('Car 61') < page.indexOf('Car 232') && page.indexOf('Car 232') < page.indexOf('Car 304'), 'the nearest MOT at the top');
  assert.match(page, /to-fleet-car to-car-bad">\s*<span class="to-fleet-head"><strong>Car 215<\/strong>/, 'under 7 days is red');
  assert.match(page, /to-fleet-car to-car-warn">\s*<span class="to-fleet-head"><strong>Car 330<\/strong>/, 'under 14 days is yellow');
  assert.match(page, /to-fleet-car to-car-soon">\s*<span class="to-fleet-head"><strong>Car 232<\/strong>/);
  const megCars = (page.match(/class="to-fleet-car/g) || []).length;
  // A manager of one company sees that company's cars only.
  const cora = client(shown); await cora.login('cora');
  page = (await cora.get('/council')).text;
  const coraCars = (page.match(/class="to-fleet-car/g) || []).length;
  assert.ok(coraCars > 0 && coraCars < megCars, `${coraCars} of ${megCars}`);
  assert.doesNotMatch(page, /Abacus &amp; Falmouth Taxis<\/span>\s*<span class="to-fleet-line/);
  // An operator has no Council page at all.
  const sam = client(shown); await sam.login('sam');
  assert.equal((await sam.get('/council')).status, 404);

  // Nothing set on the server: no list, no example, no promise.
  const plain = await start('');
  const meg2 = client(plain); await meg2.login('meg');
  page = (await meg2.get('/council')).text;
  assert.doesNotMatch(page, /id="fleet"|example cars|Car 232/);
});
