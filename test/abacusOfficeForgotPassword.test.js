'use strict';

// A forgotten password in the A2B office (Tom, 29 November 2026: "We need a
// forget password button that tells them to escalate to a manager, then the
// manager needs to be notified"). The button on the sign-in page tells a
// manager and changes nothing. A manager gives a new one-off password, shown
// once; the person chooses their own at next sign in. The first half tests
// who may give whom a password. The second runs the office over HTTP, needs
// ABACUS_OFFICE_TEST_DATABASE_URL and works in its own schema.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const help = require('../abacus-office/lib/passwordHelp');

const BRANDS = [{ id: 'abacus', name: 'Abacus & Falmouth Taxis' }, { id: 'coastline', name: 'Coastline Travel' }, { id: 'a2b', name: 'A2B Cornwall' }];
const who = (id, role, brand = '', active = true) => ({ id, role, brand, active });

test('who may give whom a new password', () => {
  const owner = who(1, 'owner');
  const megAll = who(2, 'manager');
  const miaAbacus = who(3, 'manager', 'abacus');
  const abby = who(4, 'operator', 'abacus');
  const cole = who(5, 'operator', 'coastline');
  const ollyAll = who(6, 'operator');
  // The owner: anybody but themselves.
  for (const t of [megAll, miaAbacus, abby, cole, ollyAll]) assert.equal(help.canGive(owner, t), true);
  assert.equal(help.canGive(owner, owner), false);
  assert.equal(help.canGive(megAll, owner), false, "the owner's is reset from the server");
  // A manager who sees every company: any operator, no manager.
  for (const t of [abby, cole, ollyAll]) assert.equal(help.canGive(megAll, t), true);
  assert.equal(help.canGive(megAll, miaAbacus), false, "a manager's is the owner's to give");
  assert.equal(help.canGive(megAll, megAll), false);
  // A manager of one company: that company's operators only. Giving a
  // password is being able to sign in as them, so never one who sees more.
  assert.equal(help.canGive(miaAbacus, abby), true);
  assert.equal(help.canGive(miaAbacus, cole), false);
  assert.equal(help.canGive(miaAbacus, ollyAll), false);
  // An operator: nobody. A login that is switched off: nobody, and not for it.
  for (const t of [abby, cole, megAll]) assert.equal(help.canGive(ollyAll, t), false);
  assert.equal(help.canGive(who(7, 'manager', '', false), abby), false);
  assert.equal(help.canGive(megAll, who(8, 'operator', 'abacus', false)), false);
  assert.equal(help.canGive(null, abby), false);
  // The list a person sees is cut by the same rule.
  const asks = [{ id: 1, user_id: 4, role: 'operator', brand: 'abacus', active: true }, { id: 2, user_id: 5, role: 'operator', brand: 'coastline', active: true }, { id: 3, user_id: 3, role: 'manager', brand: 'abacus', active: true }];
  assert.deepEqual(help.forHelper(miaAbacus, asks).map((r) => r.id), [1]);
  assert.deepEqual(help.forHelper(megAll, asks).map((r) => r.id), [1, 2]);
  assert.deepEqual(help.forHelper(owner, asks).map((r) => r.id), [1, 2, 3]);
  assert.deepEqual(help.forHelper(abby, asks), []);
});

test('the button changes nothing itself, and the new password is never kept or sent', () => {
  const app = read('abacus-office/app.js');
  const forgot = app.slice(app.indexOf("app.post('/forgot'"), app.indexOf('const requireUser = '));
  assert.doesNotMatch(forgot, /setPassword|temporaryPassword/, 'asking never changes a password');
  assert.match(forgot, /res\.render\('forgot', \{ title: 'Forgotten your password', section: 'login', asked: true, error: null \}\)/, 'one answer, whoever asked');
  const give = app.slice(app.indexOf("app.post('/password-help/:id/give'"), app.indexOf("app.post('/password-help/:id/dismiss'"));
  assert.match(give, /requireRole\('manager'\)/);
  assert.match(give, /res\.render\('password-given'/, 'shown on the page the press returns');
  assert.doesNotMatch(give, /flash\([^)]*password\b[^)]*\$\{password\}|addEvent\([^)]*\$\{password\}|console\.log\([^)]*\$\{password\}/, 'never in a flash, an event or the log');
  const mail = read('abacus-office/lib/alerts.js');
  const ask = mail.slice(mail.indexOf('async function sendPasswordAsk'));
  assert.match(ask, /no password is in this email/);
  assert.match(read('abacus-office/views/login.ejs'), /<a href="\/forgot">Forgotten your password\?<\/a>/);
});

const DB = process.env.ABACUS_OFFICE_TEST_DATABASE_URL;

test('over HTTP: the button tells a manager, a manager gives a one-off password, the person sets their own', { skip: DB ? false : 'set ABACUS_OFFICE_TEST_DATABASE_URL to run the office over HTTP' }, async (t) => {
  const { Pool } = require('pg');
  const SCHEMA = 'office_forgot_password_test';
  const admin = new Pool({ connectionString: DB });
  await admin.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
  await admin.end();
  const pool = new Pool({ connectionString: DB, options: `-c search_path=${SCHEMA}` });
  const { Store } = require('../abacus-office/lib/store');
  const { createApp } = require('../abacus-office/app');
  const alerts = require('../abacus-office/lib/alerts');
  const store = new Store(pool);
  await store.ensureSchema();
  const people = [['owner', 'owner', ''], ['meg', 'manager', ''], ['mia', 'manager', 'abacus'], ['mo', 'manager', 'coastline'], ['abby', 'operator', 'abacus'], ['cole', 'operator', 'coastline'], ['olly', 'operator', ''], ['gone', 'operator', 'abacus']];
  for (const [username, role, brand] of people) await store.createUser({ username, displayName: username[0].toUpperCase() + username.slice(1), password: `${username}-pass-123456`, role, brand });
  await store.setUserActive((await store.userByName('gone')).id, false);

  // Alert email is set up in this office, with the transport stood in.
  const mails = [];
  alerts.__setTransportFactoryForTests(() => ({ sendMail: async (m) => { mails.push(m); } }));
  const alertsEnv = { ABACUS_OFFICE_SMTP_HOST: 'smtp.example', ABACUS_OFFICE_SMTP_USER: 'office@example.invalid', ABACUS_OFFICE_SMTP_PASSWORD: 'x', ABACUS_OFFICE_SMTP_FROM: 'office@example.invalid', ABACUS_OFFICE_MANAGER_EMAIL: 'managers@example.invalid', ABACUS_OFFICE_MANAGER_EMAIL_COASTLINE: 'coastline@example.invalid' };

  const firm = { name: 'Cornwall Taxis', short: 'Cornwall', town: 'Falmouth', county: 'Cornwall', phone: '', signature: 'Cornwall Taxis', facts: [], demo: false, logo: '', mailboxBrand: 'abacus', brands: BRANDS };
  const none = { name: 'none', label: 'No mailbox connected', demo: false, none: true, configured: () => true, missing: () => [], account: async () => null, listInbox: async () => [], saveReplyDraft: async () => ({}), saveNewDraft: async () => ({}) };
  const { app } = createApp({ pool, mailbox: none, firm, sessionSecret: 'test-secret-for-the-abacus-office', production: false, aiOn: () => false, alertsEnv, baseUrl: 'https://office.example' });
  const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  t.after(async () => { server.close(); await pool.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`); await pool.end(); });

  let nextAddress = 10;
  const browser = (at = `81.2.69.${nextAddress += 1}`) => {
    const jar = new Map();
    const headers = (more) => ({ cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; '), 'x-real-ip': at, ...more });
    const absorb = (res) => { for (const c of res.headers.getSetCookie()) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); } };
    const get = async (p) => { const res = await fetch(base + p, { headers: headers(), redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    const tokenOf = (html) => (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
    const send = async (p, fields, from) => { const page = await get(from); const res = await fetch(base + p, { method: 'POST', headers: headers({ 'content-type': 'application/x-www-form-urlencoded' }), body: new URLSearchParams({ _csrf: tokenOf(page.text), ...fields }), redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    const login = async (u, password) => send('/login', { username: u, password: password || `${u}-pass-123456` }, '/login');
    const forgot = async (u) => send('/forgot', { username: u }, '/forgot');
    return { get, send, login, forgot };
  };
  const open = async () => (await pool.query("SELECT u.username FROM password_requests r JOIN users u ON u.id = r.user_id WHERE r.done_at IS NULL ORDER BY r.id")).rows.map((r) => r.username);
  const outcomes = async (u) => (await pool.query('SELECT r.outcome, r.done_by FROM password_requests r JOIN users u ON u.id = r.user_id WHERE u.username = $1 ORDER BY r.id', [u])).rows.map((r) => `${r.outcome}:${r.done_by}`);
  const events = async (kind) => (await pool.query('SELECT detail, actor_name FROM case_events WHERE kind = $1 ORDER BY id', [kind])).rows;
  const idFor = async (u) => (await pool.query('SELECT r.id FROM password_requests r JOIN users u ON u.id = r.user_id WHERE u.username = $1 AND r.done_at IS NULL', [u])).rows[0].id;
  const stampOf = async (b) => JSON.parse((await b.get('/live.json')).text).stamp;
  const asksOn = (html) => [...html.matchAll(/action="\/password-help\/(\d+)\/give"/g)].map((m) => Number(m[1]));

  // The sign-in page offers it, and the page says what will happen.
  const anyone = browser();
  assert.match((await anyone.get('/login')).text, /<a href="\/forgot">Forgotten your password\?<\/a>/);
  let r = await anyone.get('/forgot');
  assert.equal(r.status, 200);
  assert.match(r.text, /Type your username and a manager will be told/);
  assert.match(r.text, /Tell a manager/);

  const meg = browser(); await meg.login('meg');
  const mia = browser(); await mia.login('mia');
  const mo = browser(); await mo.login('mo');
  const olly = browser(); await olly.login('olly');
  const owner = browser(); await owner.login('owner');
  const megBefore = await stampOf(meg);
  const ollyBefore = await stampOf(olly);

  // A username that is not ours, the owner's and a switched-off login: the
  // same answer as a real one, and nothing recorded.
  const answers = [];
  for (const u of ['nobody.here', 'owner', 'gone', 'abby']) { r = await anyone.forgot(u); assert.equal(r.status, 200, u); answers.push(r.text.replace(/name="_csrf" value="[^"]+"/g, '')); }
  assert.equal(new Set(answers).size, 1, 'one answer, whoever asked');
  assert.match(answers[0], /A manager has been told, if that username is one of ours/);
  assert.match(answers[0], /Now speak to a manager/);
  assert.match(answers[0], /your password has not been changed yet/);
  assert.deepEqual(await open(), ['abby']);
  // Asked again, capitals and all: still one request, one event, one email.
  await anyone.forgot('  ABBY ');
  await browser().forgot('abby');
  assert.deepEqual(await open(), ['abby']);
  assert.equal((await events('password_asked')).length, 1);
  assert.match((await events('password_asked'))[0].detail, /^Abby \(abby\) has forgotten their password and asked for a manager, from 81\.2\.69\.\d+$/);
  assert.equal(mails.length, 1);
  assert.equal(mails[0].to, 'managers@example.invalid');
  assert.match(mails[0].subject, /Cornwall Taxis office: Abby has forgotten their password/);
  assert.match(mails[0].text, /Check it is really them/);
  assert.match(mails[0].text, /https:\/\/office\.example/);
  assert.equal(await anyone.get('/forgot').then((x) => x.status), 200);

  // Nothing has changed: her old password still signs her in (checked below
  // with Cole, since signing in closes a request).

  // Who is told. Her company's manager, a manager of every company and the
  // owner see it on Today, and as a line on every other page. Another
  // company's manager and an operator do not.
  for (const [b, name] of [[mia, 'mia'], [meg, 'meg'], [owner, 'owner']]) {
    const today = (await b.get('/')).text;
    assert.match(today, /id="password-help"/, name);
    assert.match(today, /<strong>Abby<\/strong>/, name);
    assert.match(today, /Check it is really them first/, name);
    assert.match((await b.get('/inbox')).text, /<a href="\/#password-help">Abby has forgotten their password<\/a> and asked for a manager/, name);
  }
  for (const [b, name] of [[mo, 'mo'], [olly, 'olly']]) {
    assert.doesNotMatch((await b.get('/')).text, /password-help/, name);
    assert.doesNotMatch((await b.get('/inbox')).text, /forgotten their password/, name);
  }
  // A manager's page knows something changed; an operator's does not move.
  assert.notEqual(await stampOf(meg), megBefore);
  assert.equal(await stampOf(olly), ollyBefore);

  // Who can act. An operator gets nothing at that address. Another
  // company's manager is refused, and her password is untouched.
  const abbyAsk = await idFor('abby');
  assert.equal((await olly.send(`/password-help/${abbyAsk}/give`, {}, '/')).status, 404);
  assert.equal((await olly.send(`/password-help/${abbyAsk}/dismiss`, {}, '/')).status, 404);
  r = await mo.send(`/password-help/${abbyAsk}/give`, {}, '/');
  assert.equal(r.status, 302);
  assert.doesNotMatch(r.text, /to-pass/);
  assert.deepEqual(await open(), ['abby']);

  // Two managers press at the same moment: one is shown a password, the
  // other is told it has been dealt with.
  const both = await Promise.all([mia.send(`/password-help/${abbyAsk}/give`, {}, '/'), meg.send(`/password-help/${abbyAsk}/give`, {}, '/')]);
  const shown = both.filter((x) => x.status === 200);
  assert.equal(shown.length, 1, 'one new password, not two');
  assert.equal(both.filter((x) => x.status === 302).length, 1);
  const page = shown[0].text;
  assert.match(page, /New password for Abby/);
  assert.match(page, /This password is shown once/);
  const given = (page.match(/<code class="to-pass">([a-z]+)<\/code>/) || [])[1];
  assert.match(given, /^[abcdefghjkmnpqrstuvwxyz]{12}$/);
  assert.deepEqual(await open(), []);
  assert.match((await outcomes('abby'))[0], /^reset:(Mia|Meg)$/);
  assert.equal((await events('user_password_reset')).length, 1);
  assert.match((await events('user_password_reset'))[0].detail, /^abby, after they said they had forgotten it$/);
  // The password is kept nowhere a person could read it back.
  const kept = JSON.stringify([(await pool.query('SELECT detail FROM case_events')).rows, (await pool.query('SELECT sess FROM session')).rows, (await pool.query('SELECT key, value FROM settings')).rows, (await pool.query('SELECT * FROM password_requests')).rows, (await pool.query('SELECT pages FROM visits')).rows, mails]);
  assert.ok(!kept.includes(given), 'stored only as its hash');
  assert.doesNotMatch((await mia.get('/')).text, /password-help/, 'gone from Today');

  // Her old password no longer works. The new one signs her in, and she is
  // made to choose her own before anything else.
  const abby = browser();
  assert.equal((await abby.login('abby')).status, 401);
  r = await abby.login('abby', given);
  assert.equal(r.location, '/account');
  assert.equal((await abby.get('/inbox')).location, '/account');
  await abby.send('/account/password', { current: given, password: 'abby-chose-this-one', again: 'abby-chose-this-one' }, '/account');
  assert.equal((await abby.get('/inbox')).status, 200);
  assert.equal((await browser().login('abby', given)).status, 401, 'the one-off password is spent');

  // Someone who remembers after all: signing in closes the request, and
  // nothing was changed by asking.
  await anyone.forgot('cole');
  assert.deepEqual(await open(), ['cole']);
  assert.equal(mails.length, 2);
  assert.equal(mails[1].to, 'coastline@example.invalid', "his own company's manager address");
  assert.match((await mo.get('/')).text, /<strong>Cole<\/strong>/);
  assert.doesNotMatch((await mia.get('/')).text, /password-help/, "not another company's manager");
  const cole = browser();
  assert.equal((await cole.login('cole')).status, 302, 'his old password still works');
  await cole.get('/');
  assert.deepEqual(await open(), []);
  assert.deepEqual(await outcomes('cole'), ['signed_in:']);
  assert.doesNotMatch((await mo.get('/')).text, /password-help/);

  // "It was not them": set aside, nothing changed, recorded.
  await anyone.forgot('olly');
  assert.doesNotMatch((await mia.get('/')).text, /password-help/, 'a manager of one company cannot reach someone who sees them all');
  const ollyAsk = await idFor('olly');
  r = await meg.send(`/password-help/${ollyAsk}/dismiss`, {}, '/');
  assert.equal(r.location, '/');
  assert.match((await meg.get('/')).text, /Set aside\. Olly&#39;s password has not been changed\./);
  assert.deepEqual(await outcomes('olly'), ['dismissed:Meg']);
  assert.equal((await olly.get('/')).status, 200, 'still signed in, password untouched');
  assert.equal((await browser().login('olly')).status, 302);
  assert.match((await events('password_ask_dismissed'))[0].detail, /olly: request for a new password set aside, nothing changed/);
  r = await meg.send(`/password-help/${ollyAsk}/give`, {}, '/');
  assert.equal(r.status, 302, 'a request dealt with cannot be used again');

  // A manager's own: only the owner is told, and no manager address is emailed.
  await anyone.forgot('mia');
  assert.equal(mails.length, 3, 'olly made the third; a manager makes none');
  assert.doesNotMatch((await meg.get('/')).text, /password-help/);
  assert.match((await owner.get('/')).text, /<strong>Mia<\/strong> <span class="to-small">mia, manager, Abacus &amp; Falmouth Taxis only<\/span>/);
  r = await owner.send(`/password-help/${await idFor('mia')}/give`, {}, '/');
  assert.equal(r.status, 200);
  const miaNew = (r.text.match(/<code class="to-pass">([a-z]+)<\/code>/) || [])[1];
  assert.equal((await browser().login('mia', miaNew)).location, '/account');

  // The owner's Reset on Users closes a request as well.
  await anyone.forgot('cole');
  assert.deepEqual(await open(), ['cole']);
  const coleId = (await store.userByName('cole')).id;
  await owner.send(`/users/${coleId}`, { action: 'reset', password: 'a-temporary-one-123' }, '/users');
  assert.deepEqual(await open(), []);

  // Too many from one place are refused, and say so.
  const flood = browser('82.44.10.200');
  let last;
  for (let i = 0; i < 11; i += 1) last = await flood.forgot(`nobody.${i}`);
  assert.equal(last.status, 429);
  assert.match(last.text, /a lot of requests from one place/);
  assert.equal((await browser('82.44.10.201').forgot('nobody.x')).status, 200, 'another place is not held up by it');
});
