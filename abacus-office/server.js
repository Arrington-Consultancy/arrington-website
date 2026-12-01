'use strict';

// Production entry point for the Abacus office. Boots the schema, makes
// sure an owner login exists, starts the web app, and runs the two timers:
// pulling the mailbox and the escalation sweep. Every line it prints about
// a secret gives presence and length only.

const { createPool } = require('./lib/db');
const { Store } = require('./lib/store');
const { createApp } = require('./app');
const { createMailbox, describeMailStatus } = require('./lib/mailbox');
const { firm } = require('./lib/firm');
const ai = require('./lib/ai');
const alerts = require('./lib/alerts');
const { describeDispatchStatus } = require('./lib/dispatch');
const crypto = require('crypto');
const notify = require('./lib/notify');

const PORT = Number(process.env.PORT || 3400);
const production = process.env.NODE_ENV === 'production' || Boolean(process.env.RAILWAY_ENVIRONMENT);

async function ensureOwner(store) {
  const username = String(process.env.ABACUS_OFFICE_OWNER_USERNAME || 'owner').trim().toLowerCase();
  let password = String(process.env.ABACUS_OFFICE_OWNER_PASSWORD || '').trim();
  if (await store.userCount()) {
    // The owner already exists. A password set in the variables resets it,
    // so a lost one-time password is recovered from Railway alone: set the
    // variable, deploy, sign in, change the password when asked, remove it.
    if (!password) return;
    const owner = await store.userByName(username);
    if (!owner) { console.log(`Abacus office: ABACUS_OFFICE_OWNER_PASSWORD is set but no login "${username}" exists; nothing changed`); return; }
    if (password.length < 10) { console.log('Abacus office: ABACUS_OFFICE_OWNER_PASSWORD is shorter than 10 characters; nothing changed'); return; }
    await store.setPassword(owner.id, password, true);
    if (!owner.active) await store.setUserActive(owner.id, true);
    await store.addEvent(null, { actor: null, kind: 'password_reset', detail: `Password for "${username}" reset from the deployment variables` }).catch(() => {});
    console.log(`Abacus office: password for "${username}" reset from ABACUS_OFFICE_OWNER_PASSWORD (must be changed at next sign in); remove that variable now`);
    return;
  }
  let generated = false;
  if (password.length < 10) { password = crypto.randomBytes(9).toString('base64url'); generated = true; }
  await store.createUser({ username, displayName: 'Owner', password, role: 'owner', mustChange: true });
  console.log(`Abacus office: first boot, owner login "${username}" created${generated ? `. One-time password (change it at first sign in): ${password}` : ' from ABACUS_OFFICE_OWNER_PASSWORD; remove that variable now'}`);
}

async function main() {
  const pool = createPool();
  const store = new Store(pool);
  await store.ensureSchema();
  await ensureOwner(store);
  const secret = String(process.env.SESSION_SECRET ?? '').trim();
  console.log(`Abacus office: session secret ${secret ? `set (${secret.length} chars)` : 'MISSING'}`);
  const f = firm();
  console.log(`Abacus office: firm "${f.name}", ${f.town}; ${f.demo ? 'MADE-UP DATA ONLY' : String(process.env.ABACUS_OFFICE_MAIL_DRIVER || '').trim().toLowerCase() === 'none' ? 'no mailbox connected' : 'real mailbox configured'}`);
  console.log(ai.describeAiStatus());
  console.log(alerts.describeAlertStatus());
  console.log(describeDispatchStatus());
  console.log(notify.describeNoticeStatus());
  console.log(`Abacus office brands: ${f.brands.map((b) => `${b.id} (${b.name}${b.logo ? ', logo' : ', no logo yet'})`).join(', ')}; the mailbox is ${f.mailboxBrand}; logo ${f.logo || 'none, lettered square'}`);
  // A case or user still carrying a company that is no longer set up goes
  // to the mailbox's company (cases) or to every company (users), so
  // nothing is stranded where nobody can see it.
  const known = f.brands.map((b) => b.id);
  const moved = await pool.query('UPDATE cases SET brand = $1 WHERE NOT (brand = ANY($2::text[])) RETURNING id', [f.mailboxBrand, known]);
  const freed = await pool.query("UPDATE users SET brand = '' WHERE brand <> '' AND NOT (brand = ANY($1::text[])) RETURNING id", [known]);
  if (moved.rowCount || freed.rowCount) console.log(`Abacus office: ${moved.rowCount} case(s) moved to ${f.mailboxBrand} and ${freed.rowCount} user(s) set to every company, because their company is no longer set up`);
  const limited = (await store.users()).filter((u) => u.active && u.role === 'manager' && u.brand);
  console.log(`Abacus office: managers set to one company: ${limited.length ? limited.map((u) => `${u.username} (${(f.brands.find((b) => b.id === u.brand) || {}).name || u.brand})`).join(', ') : 'none'}`);
  // No mailbox (Tom, 10 November 2026: disconnect the current emails): the
  // made-up emails, and everything recorded against them, are cleared so
  // the office starts empty. Only the invented ones: their message ids are
  // all <demo-...@example.invalid>, which no real email can carry.
  // The same goes for any driver but the made-up inbox itself (12 November
  // 2026): invented emails never sit beside a real mailbox, connected or
  // waiting to be. Clearing only under "none" left a gap: a container still
  // running the made-up inbox during a changeover put them straight back,
  // and the next boot, on a real driver, left them there.
  const mailDriver = String(process.env.ABACUS_OFFICE_MAIL_DRIVER || 'demo').trim().toLowerCase() || 'demo';
  if (mailDriver !== 'demo') {
    const cleared = await pool.query("DELETE FROM cases WHERE message_id LIKE '<demo-%@example.invalid>' RETURNING id");
    if (cleared.rowCount) console.log(`Abacus office: ${cleared.rowCount} made-up email(s) cleared, because the made-up inbox is not in use`);
  }
  // A council fare card for every company that has no tariff yet, when the
  // server is told which one (ABACUS_OFFICE_FARE_CARD, for example
  // carrick-2024-04-01). It never replaces a tariff a manager has set, and
  // without the variable nothing is loaded.
  const wantedCard = String(process.env.ABACUS_OFFICE_FARE_CARD || '').trim();
  if (wantedCard) {
    const fares = require('./lib/fares');
    const t = fares.cardTariff(wantedCard);
    if (!t) console.log(`Abacus office: ABACUS_OFFICE_FARE_CARD names a fare card the office does not hold ("${wantedCard.slice(0, 40)}"); nothing loaded`);
    else {
      const loaded = [];
      for (const b of f.brands) {
        if (await store.tariff(b.id)) continue;
        await store.setTariff(b.id, t);
        await store.addEvent(null, { actor: null, kind: 'tariff_set', detail: `Tariff for ${b.name}: ${fares.cardFor(t).name}, from ${fares.longDate(fares.cardFor(t).effective)}, loaded by the server` });
        loaded.push(b.name);
      }
      console.log(`Abacus office: fare card ${wantedCard}: ${loaded.length ? `loaded for ${loaded.join(', ')}` : 'every company already has a tariff, nothing changed'}`);
    }
  }
  // Where staff can sign in from: say at every start who is held to a list,
  // so a release shows it and a lock nobody meant is seen at once.
  const listed = await store.allowedAddresses();
  const byCompany = f.brands.map((b) => ({ name: b.name, n: listed.filter((a) => f.brands.length < 2 || a.brand === b.id).length })).filter((x) => x.n);
  console.log(`Abacus office addresses: ${byCompany.length ? `operators are held to listed addresses for ${byCompany.map((x) => `${x.name} (${x.n})`).join(', ')}; managers and the owner sign in from anywhere` : 'none listed, so nobody is held to an address'}${String(process.env.ABACUS_OFFICE_ADDRESS_LOG || '').trim() === 'true' ? '; ABACUS_OFFICE_ADDRESS_LOG is on' : ''}`);
  console.log(`Abacus office fleet: ${require('./lib/fleet').sourceOf(process.env) === 'example' ? 'EXAMPLE cars are shown on the Council page, labelled as examples (ABACUS_OFFICE_FLEET=example); they are made up and are never given to the AI' : 'no fleet list (it comes from iCabbi once connected)'}`);
  const prunedVisits = await store.pruneVisits();
  if (prunedVisits) console.log(`Abacus office: ${prunedVisits} visit(s) older than 90 days deleted`);
  const mailbox = createMailbox(process.env, { store });
  if (mailbox.reload) await mailbox.reload();
  console.log(describeMailStatus(process.env, mailbox));
  const { app, office, room } = createApp({ pool, mailbox, firm: f, sessionSecret: secret, production });
  // The mailboxes the owner added in Settings, one per company.
  await room.reload();
  if (room.describe()) console.log(room.describe());
  app.listen(PORT, () => console.log(`Abacus office running on port ${PORT}`));

  if (ai.aiEnabled()) ai.probe().then((r) => console.log(`Abacus office AI probe: ${r.ok ? 'ok, ' : 'FAILED, '}${r.message}`)).catch(() => {});
  // A one-off look at what the real AI writes (lib/writeCheck.js). Does
  // nothing unless ABACUS_OFFICE_WRITE_CHECK is set, and only with the AI on.
  if (ai.aiEnabled() && require('./lib/writeCheck').labelOf()) {
    const wcBrand = (f.brands || []).find((b) => b.id === 'a2b') || (f.brands || [])[0];
    office.firmFor({ brand: wcBrand ? wcBrand.id : '' }).then((firmFor) => require('./lib/writeCheck').run({ today: office.today(), firm: firmFor, company: wcBrand ? wcBrand.name : f.name })).catch(() => {});
  }

  const baseUrl = String(process.env.ABACUS_OFFICE_PUBLIC_URL || '').replace(/\/$/, '');
  const guarded = (name, fn) => async () => { try { await fn(); } catch (e) { console.error(`Abacus office: ${name} failed`, e.message); } };
  // Pull the mailbox and read what is new (the app also does this on its
  // own two-minute timer and on page views; this first pull is so the
  // inbox is ready before anyone opens it), then look for anything overdue
  // and any complaint past the nudge time.
  const tick = guarded('mail poll', async () => { await app.locals.settle(); });
  const sweep = guarded('escalation sweep', async () => {
    const r = await office.sweep(alerts, baseUrl);
    if (r.escalated) console.log(`Abacus office: ${r.escalated} case(s) escalated${r.emailed ? ', manager emailed' : ', no email configured'}`);
    const n = await office.nudge(alerts, baseUrl);
    if (n.nudged) console.log(`Abacus office: ${n.nudged} complaint(s): a manager told (the operators keep them)${n.emailed ? ', manager emailed' : ', no email configured'}`);
    // A visit with 20 quiet minutes is closed and written to the log.
    notify.closed(await store.closeVisits({ idleOnly: true, how: 'idle' }));
  });
  setTimeout(() => { tick().then(sweep); }, 5000);
  setInterval(sweep, 5 * 60 * 1000).unref();
  // Live dispatch: read the status of bookings still moving every three
  // minutes and note changes on their cases. Read only.
  const statuses = guarded('dispatch status check', async () => {
    const r = await office.refreshStatuses();
    if (r.changed) console.log(`Abacus office: ${r.changed} dispatch status change(s) noted from ${r.checked} live booking(s)`);
  });
  setInterval(statuses, 3 * 60 * 1000).unref();
}

process.on('unhandledRejection', (e) => console.error('Abacus office: unhandled rejection', e));
main().catch((e) => { console.error('Abacus office: FATAL', e); process.exit(1); });
