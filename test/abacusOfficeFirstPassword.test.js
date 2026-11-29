'use strict';

// Choosing your own password at first sign in (Tom, 29 November 2026: "I
// can't sign in which we need to fix"). The office asked for the password
// just given a second time, and an iPhone filled that box with an old saved
// one, so the step refused three times. Someone made to choose a password is
// no longer asked for the one they were given; a change somebody chooses to
// make still needs the current one. The first half reads the page and the
// script. The second runs the office over HTTP, needs
// ABACUS_OFFICE_TEST_DATABASE_URL and works in its own schema.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

test('the first password page asks only for the new one, and typing can be shown', () => {
  const view = read('abacus-office/views/account.ejs');
  const form = (user) => { const html = ejs.render(view.replace(/<%- include\([^)]*\) %>/g, ''), { user, error: null, csrfToken: 't' }); return html; };
  const first = form({ username: 'jo.bloggs', role: 'operator', must_change_password: true });
  assert.doesNotMatch(first, /name="current"/, 'not asked for the one they were given');
  assert.match(first, /Choose your own password/);
  assert.match(first, /name="password"[^>]*autofocus/);
  assert.match(first, /Save my password/);
  const later = form({ username: 'jo.bloggs', role: 'operator', must_change_password: false });
  assert.match(later, /name="current" type="password" autocomplete="current-password" required/, 'a change of their own choosing still asks');
  for (const page of [first, later, read('abacus-office/views/login.ejs')]) assert.match(page, /<button type="button" class="to-btn to-btn-quiet" data-show-passwords aria-pressed="false" hidden>Show what I typed<\/button>/);
  const js = read('abacus-office/public/office.js');
  assert.match(js, /box\.type = show \? 'text' : 'password'/);
  assert.match(js, /form\.addEventListener\('submit', function \(\) \{ boxes\.forEach\(function \(box\) \{ box\.type = 'password'; \}\); \}\)/, 'never sent while readable');
  assert.match(js, /if \(\/password\/\.test\(el\.getAttribute\('autocomplete'\) \|\| ''\)\) return false;/, 'a shown password is never kept with typed text');
});

const DB = process.env.ABACUS_OFFICE_TEST_DATABASE_URL;

test('over HTTP: a one-off password is typed once, and a chosen change still needs the current one', { skip: DB ? false : 'set ABACUS_OFFICE_TEST_DATABASE_URL to run the office over HTTP' }, async (t) => {
  const { Pool } = require('pg');
  const SCHEMA = 'office_first_password_test';
  const admin = new Pool({ connectionString: DB });
  await admin.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
  await admin.end();
  const pool = new Pool({ connectionString: DB, options: `-c search_path=${SCHEMA}` });
  const { Store } = require('../abacus-office/lib/store');
  const { createApp } = require('../abacus-office/app');
  const store = new Store(pool);
  await store.ensureSchema();
  await store.createUser({ username: 'owner', displayName: 'Owner', password: 'given-by-railway-1', role: 'owner', mustChange: true });
  await store.createUser({ username: 'sam', displayName: 'Sam', password: 'sam-pass-123456', role: 'operator' });

  const firm = { name: 'Cornwall Taxis', short: 'Cornwall', town: 'Falmouth', county: 'Cornwall', phone: '', signature: 'Cornwall Taxis', facts: [], demo: false, logo: '', mailboxBrand: '', brands: [{ id: 'abacus', name: 'Abacus Taxis' }] };
  const none = { name: 'none', label: 'No mailbox connected', demo: false, none: true, configured: () => true, missing: () => [], account: async () => null, listInbox: async () => [], saveReplyDraft: async () => ({}), saveNewDraft: async () => ({}) };
  const { app } = createApp({ pool, mailbox: none, firm, sessionSecret: 'test-secret-for-the-abacus-office', production: false, aiOn: () => false, alertsEnv: {}, baseUrl: 'https://office.example' });
  const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  t.after(async () => { server.close(); await pool.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`); await pool.end(); });

  const browser = () => {
    const jar = new Map();
    const cookie = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
    const absorb = (res) => { for (const c of res.headers.getSetCookie()) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); } };
    const get = async (p) => { const res = await fetch(base + p, { headers: { cookie: cookie() }, redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    const tokenOf = (html) => (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
    const send = async (p, fields, from) => { const page = await get(from); const res = await fetch(base + p, { method: 'POST', headers: { cookie: cookie(), 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ _csrf: tokenOf(page.text), ...fields }), redirect: 'manual' }); absorb(res); return { status: res.status, text: await res.text(), location: res.headers.get('location') }; };
    return { get, send, login: (u, password) => send('/login', { username: u, password }, '/login') };
  };

  // The owner signs in with the password they were given and is taken to
  // choose their own. The page does not ask for the given one again.
  const owner = browser();
  assert.equal((await owner.login('owner', 'given-by-railway-1')).location, '/account');
  let page = (await owner.get('/account')).text;
  assert.match(page, /Choose your own password/);
  assert.doesNotMatch(page, /name="current"/);

  // What a phone did to Tom: an old saved password in the "current" box.
  // It no longer matters. The slips that do matter each say what is wrong.
  let r = await owner.send('/account/password', { current: 'an-old-saved-password', password: 'short', again: 'short' }, '/account');
  assert.equal(r.status, 400);
  assert.match(r.text, /needs 10 characters or more/);
  r = await owner.send('/account/password', { password: 'my-own-password-1', again: 'my-own-pasword-1' }, '/account');
  assert.match(r.text, /do not match\. Press Show to see what you typed/);
  r = await owner.send('/account/password', { password: 'given-by-railway-1', again: 'given-by-railway-1' }, '/account');
  assert.match(r.text, /Choose a password of your own, not the one you were given/);
  assert.equal((await owner.get('/')).location, '/account', 'still held at the step');
  r = await owner.send('/account/password', { current: 'an-old-saved-password', password: 'my-own-password-1', again: 'my-own-password-1' }, '/account');
  assert.equal(r.location, '/');
  assert.equal((await owner.get('/')).status, 200);
  assert.equal((await browser().login('owner', 'given-by-railway-1')).status, 401, 'the given password is spent');
  assert.equal((await browser().login('owner', 'my-own-password-1')).location, '/');

  // Now it is a change of their own choosing: the current one is needed.
  page = (await owner.get('/account')).text;
  assert.match(page, /name="current"/);
  r = await owner.send('/account/password', { password: 'another-of-my-own-2', again: 'another-of-my-own-2' }, '/account');
  assert.equal(r.status, 400);
  assert.match(r.text, /Your current password is not right/);
  r = await owner.send('/account/password', { current: 'wrong-current-pass', password: 'another-of-my-own-2', again: 'another-of-my-own-2' }, '/account');
  assert.equal(r.status, 400);
  r = await owner.send('/account/password', { current: 'my-own-password-1', password: 'my-own-password-1', again: 'my-own-password-1' }, '/account');
  assert.match(r.text, /the password you already have/);
  r = await owner.send('/account/password', { current: 'my-own-password-1', password: 'another-of-my-own-2', again: 'another-of-my-own-2' }, '/account');
  assert.equal(r.location, '/');

  // Somebody not made to change theirs cannot skip the current one.
  const sam = browser();
  assert.equal((await sam.login('sam', 'sam-pass-123456')).location, '/');
  r = await sam.send('/account/password', { password: 'sam-new-password-9', again: 'sam-new-password-9' }, '/account');
  assert.equal(r.status, 400);
  assert.equal((await browser().login('sam', 'sam-pass-123456')).status, 302, 'unchanged');
});
