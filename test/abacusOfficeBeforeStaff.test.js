'use strict';

// The pass before staff started on 30 November 2026 (Tom's brief of 29
// November: test every part and make it look its best). Each test is
// something that pass found or changed. The first half reads the files; the
// second needs ABACUS_OFFICE_TEST_DATABASE_URL and works in its own schema.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const DB = process.env.ABACUS_OFFICE_TEST_DATABASE_URL;
const read = (f) => fs.readFileSync(path.join(__dirname, '..', 'abacus-office', f), 'utf8');
const css = read('public/office.css');
const polish = css.slice(css.indexOf('Before staff start (29 November 2026)'));

test('the phone bar shows who is signed in, and the menu wraps instead of running off the side', () => {
  assert.ok(polish.length > 500, 'the pass has its own block at the end of the stylesheet');
  assert.match(polish, /\.to-user \{ display: inline;[^}]*color: var\(--on-night\)/, 'the name is shown at every width, in a colour that reads on the night bar');
  assert.doesNotMatch(polish, /\.to-user \{[^}]*display: none/);
  assert.match(polish, /\.to-nav \{ flex-wrap: wrap; overflow: visible; \}/);
  assert.match(read('views/partials/top.ejs'), /class="to-user" href="\/account"/);
});

test('nothing in the stylesheet is set smaller than 14 pixels once the pass has run', () => {
  // The last size given to each selector wins; the pass lists every small one.
  const last = new Map();
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const size = /font-size:\s*([\d.]+)rem/.exec(m[2]);
    if (!size) continue;
    for (const sel of m[1].split(',').map((x) => x.trim()).filter(Boolean)) last.set(sel, Number(size[1]));
  }
  const small = [...last].filter(([, rem]) => rem < 0.875);
  assert.deepEqual(small, [], 'every text size the office uses is 0.875rem (14 pixels) or more');
});

test('a long word cannot push a phone sideways, and every Users control has a name', () => {
  assert.match(polish, /\.to-case-meta > span \{ min-width: 0; \}/);
  assert.match(polish, /\.to-case-meta > span,[^{]*\{ overflow-wrap: anywhere; \}/);
  const users = read('views/users.ejs');
  assert.equal((users.match(/data-label="/g) || []).length, 7, 'each cell is labelled for the phone layout, the Signs in from cell included');
  assert.match(users, /aria-label="Level for <%= u.username %>"/);
  assert.match(users, /aria-label="Temporary password for <%= u.username %>"/);
  assert.match(polish, /\.to-users td::before \{ content: attr\(data-label\)/);
});

test('over HTTP: a Today box opens exactly what it counts, day one says what can be done, Settings speaks plainly', { skip: DB ? false : 'set ABACUS_OFFICE_TEST_DATABASE_URL to a throwaway Postgres' }, async (t) => {
  const { Pool } = require('pg');
  const SCHEMA = 'office_before_staff_test';
  const admin = new Pool({ connectionString: DB });
  await admin.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
  await admin.end();
  const pool = new Pool({ connectionString: DB, options: `-c search_path=${SCHEMA}` });
  const { Store } = require('../abacus-office/lib/store');
  const { createApp } = require('../abacus-office/app');
  const store = new Store(pool);
  await store.ensureSchema();
  await store.createUser({ username: 'owner', displayName: 'Dan', password: 'owner-pass-123456', role: 'owner' });
  await store.createUser({ username: 'abby', displayName: 'Abby', password: 'abby-pass-123456', role: 'operator' });
  const firm = { name: 'Cornwall Taxis', short: 'Cornwall', town: 'Falmouth', county: 'Cornwall', phone: '', signature: 'Cornwall Taxis', facts: [], demo: false, logo: '', mailboxBrand: '', brands: [] };
  // No mailbox, as on the day staff started.
  const none = { name: 'none', label: 'No mailbox connected', demo: false, none: true, configured: () => true, missing: () => [], account: async () => null, listInbox: async () => [], saveReplyDraft: async () => ({}), saveNewDraft: async () => ({}) };
  const { app } = createApp({ pool, mailbox: none, firm, sessionSecret: 'test-secret-for-the-abacus-office', production: false, aiOn: () => false, alertsEnv: {} });
  const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  t.after(async () => { server.close(); await pool.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`); await pool.end(); });

  const browser = () => {
    const jar = new Map();
    const cookie = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
    const absorb = (res) => { for (const c of res.headers.getSetCookie()) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); } };
    const get = async (p) => { const res = await fetch(base + p, { headers: { cookie: cookie() }, redirect: 'manual' }); absorb(res); return { status: res.status, type: res.headers.get('content-type') || '', text: await res.text(), location: res.headers.get('location') }; };
    const tokenOf = (html) => (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
    const send = async (p, fields, from) => { const page = await get(from); const res = await fetch(base + p, { method: 'POST', headers: { cookie: cookie(), 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ _csrf: tokenOf(page.text), ...fields }), redirect: 'manual' }); absorb(res); return { status: res.status, location: res.headers.get('location') }; };
    const login = async (u) => { await send('/login', { username: u, password: `${u}-pass-123456` }, '/login'); };
    return { get, send, login };
  };
  const rows = (html) => [...html.matchAll(/class="to-case-row[^"]*" href="\/case\/(\d+)"/g)].map((m) => Number(m[1]));

  // The tab icons are real files, answered to anyone.
  const anon = browser();
  for (const [p, type] of [['/favicon.svg', /svg/], ['/favicon-32.png', /png/], ['/favicon.ico', /png/], ['/apple-touch-icon.png', /png/]]) {
    const r = await anon.get(p);
    assert.equal(r.status, 200, p);
    assert.match(r.type, type, p);
  }

  const abby = browser(); await abby.login('abby');
  const owner = browser(); await owner.login('owner');

  // Day one, nothing in the office: Today says what can be done now.
  let today = await abby.get('/');
  assert.match(today.text, /What you can do now/);
  assert.match(today.text, /href="\/complaints#log-a-complaint"/);
  assert.match(today.text, /href="\/write"/);
  assert.match(today.text, /href="\/fares"/);
  assert.doesNotMatch(today.text, /Write to the council/, 'the council is not offered to an operator');
  assert.match((await owner.get('/')).text, /Write to the council/);
  assert.doesNotMatch(today.text, /Everything new has been taken/, 'with no mailbox there is nothing "new" to have been taken');

  // Three complaints typed in; Abby takes one, so one is being dealt with.
  const ids = [];
  for (const n of [1, 2, 3]) {
    const row = await store.insertLoggedComplaint({ brand: '', channel: 'phone', name: `Caller ${n}`, contact: '', subject: `Phone call: complaint ${n}`, text: `The car was late, complaint ${n}.`, receivedAt: new Date(), logId: `before-staff-${n}` });
    await store.updateCase(row.id, { kind: 'complaints', status: 'new', seriousness: 'minor', reading: { intent: 'complaint', summary: `Complaint ${n}`, journey: {}, missing: [] } });
    ids.push(row.id);
  }
  const took = await abby.send(`/case/${ids[0]}/take`, {}, `/case/${ids[0]}`);
  assert.equal(took.status, 302);

  today = await abby.get('/');
  const boxes = [...today.text.matchAll(/class="to-stat" href="([^"]+)"><span class="to-stat-n">(\d+)<\/span><span class="to-stat-l">([^<]+)/g)].map((m) => ({ href: m[1], n: Number(m[2]), label: m[3] }));
  assert.equal(boxes.length, 4);
  for (const b of boxes) {
    const list = await abby.get(b.href);
    assert.equal(rows(list.text).length, b.n, `"${b.label}" says ${b.n} and opens ${b.href}`);
  }
  const dealt = boxes.find((b) => /being dealt with/.test(b.label));
  assert.equal(dealt.href, '/inbox?show=progress');
  assert.equal(dealt.n, 1);
  assert.deepEqual(rows((await abby.get('/inbox?show=progress')).text), [ids[0]], 'only the email being dealt with, not every open one');
  assert.match((await abby.get('/inbox?show=progress')).text, /href="\/inbox\?show=progress" aria-current="page">Being dealt with</);

  // Settings says what the office is connected to in words, not in the
  // server's variable names.
  const settings = await owner.get('/settings');
  assert.equal(settings.status, 200);
  assert.doesNotMatch(settings.text, /ABACUS_OFFICE_|ANTHROPIC_API_KEY|ENABLE_/);
  assert.match(settings.text, /None connected\. No emails come in/);
  assert.match(settings.text, /On screen only\. No alert email is set up/);
  assert.match(settings.text, /By hand\. Staff key each job into/);
});
