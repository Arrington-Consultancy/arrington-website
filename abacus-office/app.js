'use strict';

// The Abacus office: a standalone staff workspace for a taxi firm's inbox
// (Tom's decision of 9 November 2026: Dan's office runs as its own Railway
// service on Tom's account, with its own database, never inside the
// Arrington site). The AI reads and drafts; staff edit, guide and approve;
// an approved reply is saved as a draft in the firm's mailbox for a person
// to send. Nothing is sent, booked or posted by the AI.
//
// createApp() builds the Express app so a test can start it on a port of
// its own with a stubbed model; server.js is the production entry point.

const path = require('path');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const PgSession = require('connect-pg-simple')(session);
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { doubleCsrf } = require('csrf-csrf');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcrypt');
const morgan = require('morgan');
const fs = require('fs');

const { Store, ROLES } = require('./lib/store');
const { Office, canApprove, canReassign, canSee, scopeFor, caseScope, canSwitchPortal, portalFor, seesEveryCompany, seesCouncil, needsManager, atLeast, label, brandName } = require('./lib/cases');
const ai = require('./lib/ai');
const visits = require('./lib/visits');
const addresses = require('./lib/addresses');
const passwordHelp = require('./lib/passwordHelp');
const councilRecord = require('./lib/councilRecord');
const fleetLib = require('./lib/fleet');
const contractFile = require('./lib/contractFile');
const bulkUsersLib = require('./lib/bulkUsers');
const { CHANNELS, isLogged } = require('./lib/channels');
const notify = require('./lib/notify');
const alerts = require('./lib/alerts');
const dispatchRules = require('./lib/dispatch');
const { createDispatch } = dispatchRules;
const { longDate } = require('./lib/demoInbox');
const mailboxLib = require('./lib/mailbox');
const { createMailRoom, microsoftClient, MS_CLIENT, PROVIDERS } = require('./lib/mailroom');
const graphMailbox = require('./lib/graphMailbox');
const secretBox = require('./lib/secretBox');
const gmailConnect = require('../lib/taxiOffice/mail/gmailConnect');

const ROOT = path.join(__dirname, '..');
const DUMMY_HASH = bcrypt.hashSync(crypto.randomBytes(16).toString('hex'), 12);

function assetVersion(rel) {
  try { return crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'public', rel))).digest('hex').slice(0, 10); } catch { return 'dev'; }
}

function createApp({ pool, mailbox, firm, dispatch, sessionSecret = process.env.SESSION_SECRET, production = process.env.NODE_ENV === 'production', aiOn = ai.aiEnabled, now = () => new Date(), alertsEnv = process.env, mailEnv = process.env, dispatchEnv = process.env, fetchImpl = globalThis.fetch, baseUrl = String(process.env.ABACUS_OFFICE_PUBLIC_URL || '').replace(/\/$/, ''), fleetSource = fleetLib.sourceOf(process.env), devicesOn = String(process.env.ABACUS_OFFICE_DEVICES || '').trim() === 'on', contractOn = contractFile.switchedOn(process.env), contractWith = contractFile.otherSide(process.env) }) {
  if (!sessionSecret || sessionSecret.length < 16) throw new Error('SESSION_SECRET must be set (16 characters or more)');
  const store = new Store(pool);
  if (!dispatch) dispatch = createDispatch({ store, env: dispatchEnv, fetch: fetchImpl, prefix: String(firm.short || 'AB').replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'AB' });
  // Every mailbox the office reads: the one set on the server, and those
  // the owner adds in Settings, one per company (lib/mailroom.js).
  const room = createMailRoom({ primary: mailbox, firm, store, env: mailEnv, fetch: fetchImpl });
  const office = new Office({ store, mailbox, mailroom: room, firm, dispatch, aiOn, now });
  const manyBrandsNow = () => (firm.brands || []).length > 1;
  const app = express();
  app.set('trust proxy', 1);
  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));
  app.disable('x-powered-by');
  app.locals.store = store;
  app.locals.office = office;

  if (production) {
    app.use((req, res, next) => {
      if (req.get('x-forwarded-proto') === 'http' && req.path !== '/health') return res.redirect(301, `https://${req.get('host')}${req.url}`);
      next();
    });
  }
  app.get('/health', async (req, res) => {
    try { await pool.query('SELECT 1'); res.json({ ok: true }); } catch { res.status(503).json({ ok: false, error: 'database unavailable' }); }
  });

  app.use(morgan(production ? 'combined' : 'dev', { skip: (req) => req.path === '/health' }));
  app.use((req, res, next) => { res.locals.nonce = crypto.randomBytes(16).toString('base64'); next(); });
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", (req, res) => `'nonce-${res.locals.nonce}'`],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        fontSrc: ["'self'"],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"]
      }
    },
    hsts: production ? { maxAge: 31536000, includeSubDomains: true } : false,
    crossOriginEmbedderPolicy: false
  }));
  app.use((req, res, next) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    res.set('Cache-Control', 'no-store');
    // What every page needs, set before anything that can fail, so an
    // error page renders whatever went wrong.
    res.locals.user = null;
    res.locals.firm = firm;
    res.locals.csrfToken = '';
    res.locals.ASSET_V = { css: assetVersion('office.css'), js: assetVersion('office.js') };
    res.locals.aiOn = aiOn();
    res.locals.mailboxLabel = mailbox.label;
    res.locals.mailboxDemo = Boolean(mailbox.demo);
    res.locals.mailboxNone = Boolean(mailbox.none);
    res.locals.mailboxOff = Boolean(mailbox.off);
    res.locals.todayLong = longDate(office.today());
    res.locals.flash = null;
    res.locals.label = label;
    res.locals.atLeast = atLeast;
    res.locals.canApprove = canApprove;
    res.locals.canReassign = canReassign;
    res.locals.needsManager = needsManager;
    res.locals.brandName = (id) => brandName(firm, id);
    res.locals.brandLogo = (id) => ((firm.brands || []).find((b) => b.id === id) || {}).logo || '';
    res.locals.barLogo = firm.logo;
    res.locals.manyBrands = (firm.brands || []).length > 1;
    res.locals.devicesOn = devicesOn;
    res.locals.contractOn = contractOn;
    res.locals.portal = '';
    res.locals.defaultBrand = firm.mailboxBrand || '';
    res.locals.canSwitchPortal = false;
    res.locals.channels = CHANNELS;
    res.locals.dispatchLabel = dispatch.label;
    res.locals.dispatchLive = Boolean(dispatch.live);
    // Jobs are keyed into the dispatch system by hand and recorded here.
    res.locals.dispatchManual = Boolean(dispatch.manual);
    res.locals.dispatchSystem = dispatch.system || 'iCabbi';
    // What a job must hold before it can be booked; the rest is asked for.
    res.locals.dispatchNeeds = dispatch.needs || dispatchRules.ENOUGH;
    // Whether an alert email can actually go, so no page says a manager was
    // emailed when nothing could be sent.
    res.locals.alertsReady = Boolean(alerts.smtpConfig(alertsEnv).ready);
    res.locals.counts = null;
    res.locals.section = '';
    next();
  });
  // The same four, counting the mailboxes added in Settings, once they
  // have been loaded. If the database cannot be read the server's own
  // mailbox still stands, so an error page renders whatever went wrong.
  app.use((req, res, next) => {
    room.ready().catch(() => null).then(() => {
      res.locals.mailboxLabel = room.label;
      res.locals.mailboxDemo = room.demo;
      res.locals.mailboxNone = room.none;
      res.locals.mailboxOff = room.off;
      next();
    });
  });
  app.use('/office.css', express.static(path.join(__dirname, 'public', 'office.css'), { maxAge: '1d' }));
  app.use('/office.js', express.static(path.join(__dirname, 'public', 'office.js'), { maxAge: '1d' }));
  app.use('/assets/fonts', express.static(path.join(ROOT, 'taxi-demo', 'public', 'fonts'), { maxAge: '30d' }));
  app.use('/brand', express.static(path.join(__dirname, 'public', 'brand'), { maxAge: '7d' }));
  app.use('/assets', (req, res) => res.status(404).type('text/plain').send('Not found'));
  app.get('/robots.txt', (req, res) => res.type('text/plain').send('User-agent: *\nDisallow: /\n'));
  // A phone asks for these by itself. Answered here, before any session, so
  // they are never a redirect to sign in and never a step on someone's visit.
  const icon = (file, type) => (req, res) => res.set('Cache-Control', 'public, max-age=604800').type(type).sendFile(path.join(__dirname, 'public', file));
  app.get('/favicon.svg', icon('favicon.svg', 'image/svg+xml'));
  app.get(['/favicon.ico', '/favicon-32.png'], icon('favicon-32.png', 'image/png'));
  app.get(['/apple-touch-icon.png', '/apple-touch-icon-precomposed.png'], icon('apple-touch-icon.png', 'image/png'));

  // The one form that carries a file: a staff list as a PDF, sent by the
  // page as text. Everything else keeps the small limit.
  app.use('/users/bulk/read', express.urlencoded({ extended: false, limit: '6mb' }));
  app.use('/contract/items', express.urlencoded({ extended: false, limit: '512kb' }));
  app.use('/contract/import', express.urlencoded({ extended: false, limit: '3mb', parameterLimit: 2000 }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));
  app.use(cookieParser());
  app.use(session({
    store: new PgSession({ pool, createTableIfMissing: true }),
    secret: sessionSecret,
    name: 'abacus.sid',
    resave: false,
    // The CSRF token is tied to the session id, so the sign-in page's
    // session has to exist before the form is posted.
    saveUninitialized: true,
    // Ten hours from the last page, not from signing in: someone working a
    // long shift is not signed out in the middle of a reply.
    rolling: true,
    cookie: { httpOnly: true, secure: production, sameSite: 'lax', maxAge: 10 * 60 * 60 * 1000 }
  }));
  const { doubleCsrfProtection, generateCsrfToken } = doubleCsrf({
    getSecret: () => sessionSecret,
    getSessionIdentifier: (req) => req.session.id,
    cookieName: production ? '__Host-abacus.csrf' : 'abacus.csrf',
    cookieOptions: { httpOnly: true, sameSite: 'lax', secure: production, path: '/' },
    getCsrfTokenFromRequest: (req) => (req.body && req.body._csrf) || req.get('x-csrf-token')
  });
  app.use(doubleCsrfProtection);

  // The signed-in user on every request, from the session.
  app.use(async (req, res, next) => {
    try {
      req.user = req.session.userId ? await store.userById(req.session.userId) : null;
      if (req.user && !req.user.active) { req.user = null; req.session.userId = null; }
      res.locals.user = req.user;
      res.locals.csrfToken = generateCsrfToken(req, res);
      // Which company's portal this page is: an operator's own company, or
      // the one chosen from the bar by someone who sees every company ('' is
      // all companies together, under the group's own name and logo).
      req.portal = req.user ? portalFor(req.user, req.session.portal, firm.brands) : '';
      const pb = (firm.brands || []).find((b) => b.id === req.portal);
      res.locals.portal = req.portal;
      res.locals.currentPath = req.originalUrl;
      res.locals.canSwitchPortal = Boolean(req.user) && canSwitchPortal(req.user) && (firm.brands || []).length > 1;
      res.locals.barLogo = pb ? pb.logo : firm.logo;
      res.locals.barName = pb ? pb.name : firm.name;
      res.locals.barMark = (pb ? pb.name : firm.short).charAt(0);
      // The company a new complaint, email or price is for unless staff say
      // otherwise: the portal they are in.
      res.locals.defaultBrand = req.portal || firm.mailboxBrand || '';
      if (req.session.flash) { res.locals.flash = req.session.flash; delete req.session.flash; }
      res.locals.counts = req.user ? await store.counts(caseScope(req.user, req.portal)) : null;
      // Forgotten passwords this person can deal with (lib/passwordHelp.js):
      // a line under the menu on every page, and the list on Today.
      req.passwordAsks = req.user && atLeast(req.user, 'manager') ? passwordHelp.forHelper(req.user, await store.openPasswordRequests()) : [];
      // Where each was asked from, against the company's listed addresses,
      // as one more thing for the manager to weigh.
      if (req.passwordAsks.length) {
        const list = await listedAddresses();
        req.passwordAsks.forEach((r) => {
          const w = addresses.check({ user: { role: r.role, brand: r.brand }, address: r.asked_from, list, brands: firm.brands || [] });
          r.fromNote = r.asked_from && w.locked ? (w.allowed ? 'an office address on the list' : 'not an office address on the list') : '';
        });
      }
      res.locals.passwordAsks = req.passwordAsks;
      // Computers waiting to be approved that this person can deal with:
      // the same people who could give that person a password.
      req.deviceAsks = devicesOn && req.user && atLeast(req.user, 'manager') ? passwordHelp.forHelper(req.user, await store.pendingDevices()) : [];
      res.locals.deviceAsks = req.deviceAsks;
      next();
    } catch (e) { next(e); }
  });

  // Where staff can use the office from (lib/addresses.js; Tom, 29 November
  // 2026). The visitor's own address is the X-Real-IP header, which
  // Railway's edge sets on every request. req.ip is no use here: it is the
  // edge's own address, the same for everybody who comes through it (read
  // from the live log on 29 November 2026).
  const addressOf = (req) => String(req.get('x-real-ip') || '').trim() || String(req.ip || '');
  let addressCache = { at: 0, rows: [] };
  const listedAddresses = async () => {
    if (Date.now() - addressCache.at > 15000) addressCache = { at: Date.now(), rows: await store.allowedAddresses() };
    return addressCache.rows;
  };
  const forgetAddresses = () => { addressCache = { at: 0, rows: [] }; };
  // Approved devices (Tom, 30 November 2026: approved devices as well as a
  // fixed address where an office has one). A browser carries a random
  // token in a cookie nothing on the page can read; the office keeps only
  // its SHA-256. The cookie is set when someone asks for a computer to be
  // approved, or when the owner approves the one they are sitting at.
  // UNFINISHED (30 November 2026): the screens and tests are not written,
  // so every device route answers Not found and no device counts unless the
  // server says ABACUS_OFFICE_DEVICES=on. It is set nowhere.
  const devicesOff = (req, res, next) => (devicesOn ? next() : res.status(404).type('text/plain').send('Not found'));
  const DEVICE_COOKIE = 'abacus.device';
  const deviceToken = (req) => { const t = String((req.cookies && req.cookies[DEVICE_COOKIE]) || ''); return /^[0-9a-f]{64}$/.test(t) ? t : ''; };
  const hashOf = (token) => (token ? crypto.createHash('sha256').update(token).digest('hex') : '');
  const deviceHashOf = (req) => hashOf(deviceToken(req));
  // The token this browser carries, making one if it has none.
  const ensureDevice = (req, res) => {
    let token = deviceToken(req);
    if (!token) {
      token = crypto.randomBytes(32).toString('hex');
      res.cookie(DEVICE_COOKIE, token, { httpOnly: true, secure: production, sameSite: 'lax', path: '/', maxAge: 400 * 24 * 60 * 60 * 1000 });
      req.cookies = { ...(req.cookies || {}), [DEVICE_COOKIE]: token };
    }
    return hashOf(token);
  };
  const agentOf = (req) => {
    const ua = String(req.get('user-agent') || '');
    const browser = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'A browser';
    const on = /iPhone/.test(ua) ? 'an iPhone' : /iPad/.test(ua) ? 'an iPad' : /Android/.test(ua) ? 'an Android phone or tablet' : /Windows/.test(ua) ? 'a Windows computer' : /Macintosh/.test(ua) ? 'a Mac' : /Linux/.test(ua) ? 'a Linux computer' : 'a device the office could not name';
    return `${browser} on ${on}`;
  };
  let deviceCache = { at: 0, rows: [] };
  const approvedDevices = async () => {
    if (Date.now() - deviceCache.at > 15000) deviceCache = { at: Date.now(), rows: await store.approvedDevices() };
    return deviceCache.rows;
  };
  const forgetDevices = () => { deviceCache = { at: 0, rows: [] }; };
  const seenAt = new Map();
  const sawDevice = (id) => {
    if (!id || Date.now() - (seenAt.get(id) || 0) < 10 * 60 * 1000) return;
    if (seenAt.size > 5000) seenAt.clear();
    seenAt.set(id, Date.now());
    store.touchDevice(id).catch(() => {});
  };
  // What a list page compares to know something changed. For a manager it
  // also moves when someone asks for a password, so Today refreshes.
  const stampFor = async (req, scope) => {
    const stamp = await store.liveStamp(scope);
    return atLeast(req.user, 'manager') ? `${stamp}|${await store.passwordStamp()}|${await store.deviceStamp()}` : stamp;
  };
  const whereIs = async (user, req) => {
    const where = addresses.check({ user, address: addressOf(req), list: await listedAddresses(), brands: firm.brands || [], devices: devicesOn ? await approvedDevices() : [], deviceHash: devicesOn ? deviceHashOf(req) : '' });
    if (where.allowed && where.deviceId) sawDevice(where.deviceId);
    return where;
  };
  // Turned away: a page that says so and shows the address they are at, so
  // it can be read out to the owner. Recorded in Activity, at most once in
  // half an hour for one person at one address.
  const turnedAwayAt = new Map();
  const turnAway = async (req, res, user, where, more = {}) => {
    const key = `${user.id}|${where.key}`;
    if (Date.now() - (turnedAwayAt.get(key) || 0) > 30 * 60 * 1000) {
      if (turnedAwayAt.size > 2000) turnedAwayAt.clear();
      turnedAwayAt.set(key, Date.now());
      const list = where.company ? `${brandName(firm, where.company)}'s list` : 'the list';
      console.log(`Abacus office addresses: ${user.username} turned away at ${where.key || 'an address that could not be read'}, not on ${list}`);
      store.addEvent(null, { actor: null, kind: 'address_refused', detail: `${user.display_name || user.username} (${user.username}) was turned away at ${where.key || 'an address that could not be read'}, which is not on ${list}` }).catch(() => {});
    }
    if (/\.json$/.test(req.path)) return res.status(403).json({ error: 'not from here' });
    const signedIn = Boolean(req.user);
    // Somebody who gave the right password may ask for this computer to be
    // approved. Signed out, that is remembered on this browser's session for
    // a quarter of an hour and nothing else is.
    if (!signedIn && req.session) req.session.deviceAsk = { userId: user.id, at: Date.now() };
    const token = deviceHashOf(req);
    const waiting = more.waiting !== undefined ? more.waiting : Boolean(token && await store.devicePending(user.id, token));
    res.locals.user = null; res.locals.counts = null; res.locals.canSwitchPortal = false; res.locals.passwordAsks = []; res.locals.deviceAsks = [];
    res.status(more.status || 403).render('elsewhere', { title: 'Not from here', section: 'login', who: user, where, signedIn, waiting, justAsked: Boolean(more.justAsked), thisAgent: agentOf(req), companyName: where.company ? brandName(firm, where.company) : firm.name });
  };
  const addressLog = String(process.env.ABACUS_OFFICE_ADDRESS_LOG || '').trim() === 'true';
  app.use(async (req, res, next) => {
    try {
      // Support only, off unless set: what the office is told about where a
      // sign-in page was asked for from.
      if (addressLog && req.method === 'GET' && req.path === '/login') console.log(`Abacus office address check: real-ip="${String(req.get('x-real-ip') || '').slice(0, 80)}" forwarded="${String(req.get('x-forwarded-for') || '').slice(0, 160)}" ip="${req.ip}" probe="${String(req.query.probe || '').slice(0, 40)}"`);
      if (!req.user || (req.method === 'POST' && (req.path === '/logout' || req.path === '/device/ask'))) return next();
      const where = await whereIs(req.user, req);
      if (where.locked && !where.allowed) return turnAway(req, res, req.user, where);
      next();
    } catch (e) { next(e); }
  });

  // Who has been in: every page opened and button pressed by a signed-in
  // person goes on their visit (lib/visits.js). Never awaited, never able
  // to break a page; a visit closed as idle is written to the log.
  const logVisits = (rows) => notify.closed(rows);
  app.use((req, res, next) => {
    if (req.user && !visits.isBackground(req) && req.path !== '/login' && req.path !== '/logout' && !/^\/contract(\/|$)/.test(req.path)) {
      store.touchVisit(req.user, visits.describe(req.method, req.path, req.query)).then(logVisits).catch((e) => console.error('Abacus office: visit not recorded', e.message));
    }
    next();
  });

  const flash = (req, tone, message) => { req.session.flash = { tone, message }; };

  // Same race for every redirect after a change: save the session first.
  app.use((req, res, next) => {
    const redirect = res.redirect.bind(res);
    // redirected marks a redirect already on its way, so an action that
    // redirects itself is not followed by a second one while the save runs.
    res.redirect = (...args) => { res.locals.redirected = true; return req.session ? req.session.save(() => redirect(...args)) : redirect(...args); };
    next();
  });
  // Sign-in limits. Staff in one office share one address, so the limit is
  // on wrong tries for one username from one address, and a sign-in that
  // works is not counted. Counting everyone together, eight sign-ins on a
  // Monday morning locked the ninth person out for a quarter of an hour.
  const ipOf = (req) => (typeof rateLimit.ipKeyGenerator === 'function' ? rateLimit.ipKeyGenerator(req.ip || '') : String(req.ip || ''));
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false, skipSuccessfulRequests: true,
    keyGenerator: (req) => `${ipOf(req)}|${String((req.body && req.body.username) || '').trim().toLowerCase().slice(0, 80)}`,
    handler: (req, res) => res.status(429).render('login', { title: 'Sign in', section: 'login', error: 'Too many wrong tries for that username. Wait 15 minutes, or press Forgotten your password and a manager will be told.', next: safeNext(req.body && req.body.next) })
  });
  // A wide ceiling on one address, against a machine trying many names.
  const loginFlood = rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false, skipSuccessfulRequests: true, keyGenerator: (req) => ipOf(req) });

  app.get('/login', (req, res) => {
    if (req.user) return res.redirect('/');
    res.render('login', { title: 'Sign in', section: 'login', error: null, next: safeNext(req.query.next) });
  });
  app.post('/login', loginFlood, loginLimiter, async (req, res, next) => {
    try {
      const username = String(req.body.username || '').trim();
      const password = String(req.body.password || '');
      const user = await store.userByName(username);
      const ok = user && user.active ? await bcrypt.compare(password, user.password_hash) : (await bcrypt.compare(password, DUMMY_HASH), false);
      if (!ok) return res.status(401).render('login', { title: 'Sign in', section: 'login', error: 'That username and password do not match.', next: safeNext(req.body.next) });
      // An operator held to their company's addresses is told so here, with
      // the right password and nothing else: no session, no visit.
      const where = await whereIs(user, req);
      if (where.locked && !where.allowed) return turnAway(req, res, user, where);
      // The visit opens before the redirect, so the first page after it
      // lands on this visit rather than racing it.
      console.log(`Abacus office: ${user.username} signed in`);
      notify.signedIn(user).catch(() => {});
      await store.touchVisit(user, 'signed in', { fresh: true }).then(logVisits).catch((e) => console.error('Abacus office: visit not recorded', e.message));
      req.session.regenerate((err) => {
        if (err) return next(err);
        req.session.userId = user.id;
        store.touchLogin(user.id).catch(() => {});
        // They remembered it after all: nothing for a manager to do.
        store.closePasswordRequests(user.id, 'signed_in').catch(() => {});
        // Save before redirecting. express-session writes a redirect's
        // headers before its save finishes, and a fast browser then asks
        // for the next page before the login exists in the store.
        req.session.save((err2) => {
          if (err2) return next(err2);
          res.redirect(user.must_change_password ? '/account' : safeNext(req.body.next));
        });
      });
    } catch (e) { next(e); }
  });
  app.post('/logout', async (req, res) => {
    if (req.user) await store.endVisit(req.user, 'signed out').then(logVisits).catch((e) => console.error('Abacus office: visit not recorded', e.message));
    req.session.destroy(() => res.redirect('/login'));
  });

  // Forgotten your password (lib/passwordHelp.js). The page takes a
  // username and tells a manager. It says the same thing whether or not the
  // username is one of ours, changes no password, and sends the person
  // nothing: a manager gives the new one in person or by phone.
  const forgotLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false,
    keyGenerator: (req) => (typeof rateLimit.ipKeyGenerator === 'function' ? rateLimit.ipKeyGenerator(addressOf(req)) : addressOf(req)),
    handler: (req, res) => res.status(429).render('forgot', { title: 'Forgotten your password', section: 'login', asked: false, error: 'That is a lot of requests from one place. Wait an hour, or speak to a manager.' })
  });
  app.get('/forgot', (req, res) => {
    if (req.user) return res.redirect('/');
    res.render('forgot', { title: 'Forgotten your password', section: 'login', asked: false, error: null });
  });
  app.post('/forgot', forgotLimiter, async (req, res, next) => {
    try {
      const username = String(req.body.username || '').trim().toLowerCase().slice(0, 80);
      if (!username) return res.status(400).render('forgot', { title: 'Forgotten your password', section: 'login', asked: false, error: 'Type your username.' });
      const user = await store.userByName(username);
      if (user && user.active && user.role !== 'owner') {
        const from = addresses.keyOf(addressOf(req));
        const row = await store.askForPassword(user.id, from);
        if (row) {
          const name = user.display_name || user.username;
          console.log(`Abacus office: ${user.username} asked for a new password from ${from || 'an address that could not be read'}`);
          await store.addEvent(null, { actor: null, kind: 'password_asked', detail: `${name} (${user.username}) has forgotten their password and asked for a manager${from ? `, from ${from}` : ''}` });
          // An operator's goes to their company's manager address when alert
          // email is set up. A manager's is the owner's, on screen.
          if (user.role === 'operator') alerts.sendPasswordAsk({ name, username: user.username, brand: user.brand || firm.mailboxBrand || '', baseUrl, firmName: firm.name }, alertsEnv).catch((e) => console.error('Abacus office: the manager was not emailed about a forgotten password:', e.message));
        }
      }
      res.render('forgot', { title: 'Forgotten your password', section: 'login', asked: true, error: null });
    } catch (e) { next(e); }
  });

  // "Ask for this computer to be approved", from the turned-away page. Only
  // for somebody who has just given the right password (or is signed in)
  // and is being turned away. It lets nobody in: a manager or the owner
  // sees the request on Today and decides.
  const deviceAskLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false,
    keyGenerator: (req) => (typeof rateLimit.ipKeyGenerator === 'function' ? rateLimit.ipKeyGenerator(addressOf(req)) : addressOf(req)),
    handler: (req, res) => res.status(429).render('login', { title: 'Sign in', section: 'login', error: 'That is a lot of requests from one place. Wait an hour, or speak to a manager.', next: '/' })
  });
  app.post('/device/ask', devicesOff, deviceAskLimiter, async (req, res, next) => {
    try {
      const kept = req.session && req.session.deviceAsk;
      const user = req.user || (kept && Date.now() - kept.at < 15 * 60 * 1000 ? await store.userById(kept.userId) : null);
      if (!user || !user.active) return res.redirect('/login');
      const where = await whereIs(user, req);
      if (!where.locked || where.allowed) return res.redirect('/');
      const tokenHash = ensureDevice(req, res);
      const row = await store.askDevice({ userId: user.id, tokenHash, label: req.body.label, agent: agentOf(req), from: where.key });
      if (row) {
        const name = user.display_name || user.username;
        console.log(`Abacus office devices: ${user.username} asked for ${row.agent} to be approved, at ${where.key || 'an address that could not be read'}`);
        await store.addEvent(null, { actor: null, kind: 'device_asked', detail: `${name} (${user.username}) asked for ${row.agent}${row.label ? ` (${row.label})` : ''} to be approved${where.key ? `, at ${where.key}` : ''}` });
      }
      await turnAway(req, res, user, where, { waiting: true, justAsked: true, status: 200 });
    } catch (e) { next(e); }
  });

  const requireUser = (req, res, next) => {
    if (!req.user) return res.redirect(`/login?next=${encodeURIComponent(req.originalUrl)}`);
    if (req.user.must_change_password && req.path !== '/account' && req.path !== '/account/password') return res.redirect('/account');
    next();
  };
  const requireRole = (role) => (req, res, next) => (atLeast(req.user, role) ? next() : res.status(404).render('missing', { title: 'Not found' }));

  // Where a refused action goes back to: the page the form was on. The
  // office tells browsers to send no referrer, so there is none to read;
  // reading it sent every refusal to Today, away from the email and whatever
  // had been typed (found in the sweep of 26 November 2026). The page is
  // worked out from the address the form was sent to.
  const backFor = (req) => {
    let m = /^\/case\/(\d+)\//.exec(req.path);
    if (m) return `/case/${m[1]}`;
    m = /^\/write\/(\d+)\//.exec(req.path);
    if (m) return `/write/${m[1]}`;
    m = /^\/(settings|users|complaints|write|council|inbox|account|fares|contract)(\/|$)/.exec(req.path);
    return m ? `/${m[1]}` : '/';
  };
  const wrap = (fn) => (req, res, next) => fn(req, res, next).catch((e) => {
    if (e.code === 'REFUSED') { flash(req, 'warn', e.message); return res.redirect(backFor(req)); }
    // The mailbox did not answer or refused a draft: nothing was approved
    // (the claim is let go), so say so plainly and let staff try again.
    if (e.code === 'MAIL_ERROR' || e.code === 'MAILBOX_REFUSED') { flash(req, 'warn', `The mailbox did not take it just now (${String(e.message).slice(0, 160)}). Nothing was approved or saved there. Try again in a minute.`); return res.redirect(backFor(req)); }
    next(e);
  });
  app.use(requireUser);

  // A manager deals with a forgotten password: gives a new one-off password,
  // shown once on the page this returns and kept nowhere else, or sets the
  // request aside. The first person to press has it; a second is told so.
  const askFor = (req) => (req.passwordAsks || []).find((r) => r.id === Number(req.params.id));
  app.post('/password-help/:id/give', requireRole('manager'), wrap(async (req, res) => {
    const ask = askFor(req);
    if (!ask) { flash(req, 'warn', 'That request has already been dealt with.'); return res.redirect('/'); }
    const claimed = await store.claimPasswordRequest(ask.id, 'reset', req.user);
    if (!claimed) { flash(req, 'warn', 'Somebody else has just dealt with that request.'); return res.redirect('/'); }
    const password = bulkUsersLib.temporaryPassword();
    try { await store.setPassword(ask.user_id, password, true); } catch (e) { await store.reopenPasswordRequest(ask.id); throw e; }
    await store.addEvent(null, { actor: req.user, kind: 'user_password_reset', detail: `${ask.username}, after they said they had forgotten it` });
    console.log(`Abacus office: ${req.user.username} gave ${ask.username} a new one-off password`);
    res.locals.passwordAsks = (req.passwordAsks || []).filter((r) => r.id !== ask.id);
    res.render('password-given', { title: 'New password', section: 'today', person: ask, password, signInAt: baseUrl || `${req.protocol}://${req.get('host')}` });
  }));
  app.post('/password-help/:id/dismiss', requireRole('manager'), wrap(async (req, res) => {
    const ask = askFor(req);
    const claimed = ask ? await store.claimPasswordRequest(ask.id, 'dismissed', req.user) : null;
    if (!claimed) { flash(req, 'warn', 'That request has already been dealt with.'); return res.redirect('/'); }
    await store.addEvent(null, { actor: req.user, kind: 'password_ask_dismissed', detail: `${ask.username}: request for a new password set aside, nothing changed` });
    flash(req, 'ok', `Set aside. ${ask.display_name || ask.username}'s password has not been changed.`);
    res.redirect('/');
  }));

  // A manager or the owner deals with a computer waiting to be approved:
  // for the office (any held person of that company may use it), for that
  // one person, or not at all. The first to press has it.
  const deviceAskFor = (req) => (req.deviceAsks || []).find((r) => r.id === Number(req.params.id));
  app.post('/device-help/:id/approve', devicesOff, requireRole('manager'), wrap(async (req, res) => {
    const ask = deviceAskFor(req);
    if (!ask) { flash(req, 'warn', 'That request has already been dealt with.'); return res.redirect('/'); }
    const kind = req.body.kind === 'office' ? 'office' : req.body.kind === 'person' ? 'person' : '';
    if (!kind) { flash(req, 'warn', 'Choose whether it is an office computer or their own device. Nothing was approved.'); return res.redirect('/#device-help'); }
    const all = firm.brands || [];
    const many = all.length > 1;
    let brand = '';
    if (kind === 'office') {
      // A person of one company: that company's office. Somebody who sees
      // every company: the approver says which, and a manager set to one
      // company can only say their own.
      brand = many ? (ask.brand && all.some((b) => b.id === ask.brand) ? ask.brand : String(req.body.brand || '')) : ((all[0] || {}).id || '');
      if (many && !all.some((b) => b.id === brand)) { flash(req, 'warn', 'Choose which company that office computer belongs to. Nothing was approved.'); return res.redirect('/#device-help'); }
      if (many && req.user.role !== 'owner' && req.user.brand && req.user.brand !== brand) { flash(req, 'warn', 'You can only approve an office computer for your own company. Nothing was approved.'); return res.redirect('/#device-help'); }
    }
    const label = String(req.body.label || '').trim().slice(0, 80);
    const done = await store.decideDevice(ask.id, { approve: true, kind, brand, label: label || null, actor: req.user });
    if (!done) { flash(req, 'warn', 'Somebody else has just dealt with that request.'); return res.redirect('/'); }
    forgetDevices();
    const name = ask.display_name || ask.username;
    const what = kind === 'office' ? `as an office computer for ${brandName(firm, brand) || firm.name}` : `for ${name} only`;
    await store.addEvent(null, { actor: req.user, kind: 'device_approved', detail: `${done.agent}${done.label ? ` (${done.label})` : ''}, asked for by ${name} (${ask.username}), approved ${what}` });
    console.log(`Abacus office devices: ${req.user.username} approved device ${done.id} ${what}`);
    flash(req, 'ok', `Approved ${what}. ${name} can sign in on it now.`);
    res.redirect('/');
  }));
  app.post('/device-help/:id/refuse', devicesOff, requireRole('manager'), wrap(async (req, res) => {
    const ask = deviceAskFor(req);
    if (!ask) { flash(req, 'warn', 'That request has already been dealt with.'); return res.redirect('/'); }
    const done = await store.decideDevice(ask.id, { approve: false, actor: req.user });
    if (!done) { flash(req, 'warn', 'Somebody else has just dealt with that request.'); return res.redirect('/'); }
    await store.addEvent(null, { actor: req.user, kind: 'device_refused', detail: `${done.agent}${done.label ? ` (${done.label})` : ''}, asked for by ${ask.display_name || ask.username} (${ask.username}), not approved` });
    flash(req, 'ok', 'Not approved. Nothing changed.');
    res.redirect('/');
  }));

  // Switch portal from the bar's company menu. Only for someone who sees
  // every company; an operator of one company has no menu and this changes
  // nothing for them. Back to the page they were on, if it is one of ours.
  app.post('/portal', wrap(async (req, res) => {
    if (!req.user) return res.redirect('/login');
    if (canSwitchPortal(req.user)) {
      req.session.portal = portalFor(req.user, req.body.brand, firm.brands);
    }
    // Back to the page they were on, if it is a plain path on this office.
    const back = String(req.body.back || '/').slice(0, 200);
    res.redirect(/^\/(?![\/\\])[A-Za-z0-9/_?=&.-]*$/.test(back) ? back : '/');
  }));

  // Every page first makes sure the inbox has been pulled and read once
  // this hour, so a person arriving sees today's emails without a button.
  let lastSync = 0;
  let syncing = false;
  let mailError = '';
  const mailErrorFor = (e, again) => (e.partial
    ? `One mailbox was not read (${String(e.message).slice(0, 200)}). The others were.${again ? ' The office tries again every couple of minutes.' : ''}`
    : e.code === 'MAILBOX_REFUSED' ? `The mailbox was not read: ${e.message}.` : `The mailbox could not be read just now (${String(e.message).slice(0, 160)}).${again ? ' The office tries again every couple of minutes.' : ''}`);
  async function settle() {
    if (syncing || Date.now() - lastSync < 2 * 60 * 1000) return;
    syncing = true;
    try {
      // One mailbox failing while the others were read (partial): what did
      // arrive is still read, and the failure is shown.
      let failed = null;
      try { await office.sync(); } catch (e) { if (!e.partial) throw e; failed = e; }
      mailError = failed ? mailErrorFor(failed, true) : '';
      if (failed) console.error('Abacus office: one mailbox was not read:', failed.message);
      await office.readAllUnread(); lastSync = Date.now();
      // Then whether approved replies have been sent from the mailbox.
      await office.checkSent().catch((e) => console.error('Abacus office: sent check failed', e.message));
    } catch (e) {
      // Shown to staff on the inbox, so a mailbox that stops answering is
      // seen rather than looking like a quiet day.
      mailError = mailErrorFor(e, true);
      console.error('Abacus office: sync failed', e.message);
    } finally { syncing = false; }
  }
  app.use((req, res, next) => { res.locals.mailError = mailError; next(); });
  // A page waits a moment for that, never for long: with a real mailbox the
  // pull and the AI's reading can take minutes, and they carry on behind the
  // page, which refreshes itself when they are done.
  app.use(wrap(async (req, res, next) => { await Promise.race([settle(), new Promise((r) => { const t = setTimeout(r, 2500); if (t.unref) t.unref(); })]); next(); }));
  // The same pull on a timer, so an open page sees a new email within a
  // couple of minutes whether or not anyone touches it.
  const poll = setInterval(() => { settle().catch(() => {}); }, 2 * 60 * 1000);
  if (poll.unref) poll.unref();
  app.locals.settle = settle;

  // "Anything changed?" for the list pages, which ask every few seconds
  // while open and reload themselves when the answer is yes (Tom,
  // 9 November 2026: an auto refresh as well as the button). The stamp is
  // the case count plus the latest change, scoped to what this user sees.
  app.get('/live.json', wrap(async (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json({ stamp: await stampFor(req, caseScope(req.user, req.portal)), checkedAt: lastSync, syncing: syncing });
  }));

  app.get('/', wrap(async (req, res) => {
    const scope = caseScope(req.user, req.portal);
    const [overdue, passedUp, mine, open, recent, stamp, unsent] = await Promise.all([
      store.listCases({ escalated: true, brand: scope, limit: 20 }),
      store.listCases({ passedUp: true, brand: scope, limit: 20 }),
      store.listCases({ ownerId: req.user.id, open: true, brand: scope, limit: 20 }),
      store.listCases({ open: true, brand: scope, limit: 50 }),
      store.recentEvents(12, scope),
      stampFor(req, scope),
      store.listCases({ unsent: true, brand: scope, limit: 20 })
    ]);
    const showPassedUp = atLeast(req.user, 'manager') ? passedUp : [];
    const passedUpIds = new Set(showPassedUp.map((c) => c.id));
    const overdueShown = overdue.filter((c) => !passedUpIds.has(c.id));
    const overdueIds = new Set(overdue.map((c) => c.id));
    const unassigned = open.filter((c) => !c.owner_id && c.status === 'new' && c.kind !== 'other' && !overdueIds.has(c.id));
    const hours = await store.escalationHours();
    const nudgeHours = await store.complaintNudgeHours();
    const seriousHours = await store.complaintSeriousHours();
    res.render('today', { seriousHours, title: 'Today', section: 'today', unsent, overdue: overdueShown, passedUp: showPassedUp, mine, unassigned, recent, hours, nudgeHours, liveStamp: stamp, lastSync });
  }));

  app.get('/inbox', wrap(async (req, res) => {
    const show = String(req.query.show || 'open');
    const scope = caseScope(req.user, req.portal);
    const filter = { open: { open: true }, new: { status: 'new' }, progress: { status: 'in_progress' }, mine: { ownerId: req.user.id, open: true }, overdue: { escalated: true }, unsent: { unsent: true }, waiting: { status: 'waiting' }, done: { status: 'done' }, all: {} }[show] || { open: true };
    // A search looks through every email this person may see, whatever its
    // status, rather than only the open ones.
    const q = String(req.query.q || '').replace(/\s+/g, ' ').trim().slice(0, 100);
    const cases = q ? await store.searchCases(q, scope, 100) : await store.listCases({ ...filter, brand: scope, limit: 200 });
    res.render('inbox', { title: q ? `Search: ${q}` : 'Inbox', section: 'inbox', cases, show: q ? '' : show, q, liveStamp: await stampFor(req, scope), lastSync });
  }));
  app.post('/inbox/sync', wrap(async (req, res) => {
    await room.ready();
    if (room.none) { flash(req, 'warn', 'No mailbox is connected, so there is nothing to check.'); return res.redirect('/inbox'); }
    lastSync = 0;
    let created;
    let failed = null;
    try { created = await office.sync(); mailError = ''; } catch (e) {
      mailError = mailErrorFor(e, false);
      if (!e.partial) { flash(req, 'warn', mailError); return res.redirect('/inbox'); }
      failed = e; created = e.created || [];
    }
    const read = await office.readAllUnread();
    lastSync = Date.now();
    flash(req, failed ? 'warn' : 'ok', `${created.length} new ${created.length === 1 ? 'email' : 'emails'} from ${room.label}${read ? `, ${read} read` : ''}. ${failed ? mailError : 'The inbox also checks itself every couple of minutes.'}`);
    res.redirect('/inbox');
  }));

  app.get('/complaints', wrap(async (req, res) => {
    const scope = caseScope(req.user, req.portal);
    const cases = (await store.listCases({ kind: 'complaints', brand: scope, limit: 200 })).filter((c) => req.query.show === 'all' || c.status !== 'done');
    const order = { safety: 0, serious: 1, minor: 2, none: 3 };
    cases.sort((a, b) => (order[a.seriousness] - order[b.seriousness]) || (new Date(a.received_at) - new Date(b.received_at)));
    const logDraft = req.session.logDraft || null;
    if (logDraft) delete req.session.logDraft;
    res.render('complaints', { title: 'Complaints', section: 'complaints', logDraft, cases, showAll: req.query.show === 'all', liveStamp: await stampFor(req, scope), lastSync, nudgeHours: await store.complaintNudgeHours(), seriousHours: await store.complaintSeriousHours(), channels: CHANNELS, ownBrand: scopeFor(req.user) || '', todayYmd: office.today(), logId: require('crypto').randomUUID() });
  }));
  // A complaint that came in another way: a Google review, a Facebook
  // comment, a phone call (Tom, 10 November 2026). Staff type or paste it
  // in, choose the channel, and the AI drafts the reply that suits it.
  app.post('/complaints/log', wrap(async (req, res) => {
    const own = scopeFor(req.user);
    const brand = own || ((firm.brands || []).some((x) => x.id === String(req.body.brand || '')) ? String(req.body.brand) : (firm.mailboxBrand || ''));
    try {
      const kase = await office.logComplaint(req.user, { channel: String(req.body.channel || ''), name: req.body.name, contact: req.body.contact, date: String(req.body.date || ''), text: req.body.text, brand, logId: String(req.body.log_id || '') });
      if (!kase.reading) flash(req, 'warn', kase.reading_note || 'Logged. Write the reply below.');
      return res.redirect(`/case/${kase.id}`);
    } catch (e) {
      if (e.code !== 'REFUSED') throw e;
      // What they typed goes back into the form with the reason, so a
      // refused complaint is never lost (Tom, 26 November 2026: "entered a
      // complaint and it disappeared").
      const keep = (v, n) => String(v || '').slice(0, n);
      req.session.logDraft = { channel: keep(req.body.channel, 40), date: keep(req.body.date, 10), name: keep(req.body.name, 160), contact: keep(req.body.contact, 200), brand: keep(req.body.brand, 60), text: keep(req.body.text, 8000) };
      flash(req, 'warn', `${e.message} Nothing was logged. What you typed is still in the form below.`);
      return res.redirect('/complaints#log-a-complaint');
    }
  }));

  // The council worker: managers and owners only, like the council emails
  // themselves. Soonest deadline first, then oldest.
  app.get('/council', requireRole('manager'), wrap(async (req, res) => {
    const scope = caseScope(req.user, req.portal);
    const showAll = req.query.show === 'all';
    const cases = (await store.listCases({ kind: 'licensing', brand: scope, limit: 200 })).filter((c) => showAll || c.status !== 'done');
    const due = (c) => (c.council && c.council.deadline) || '9999-12-31';
    cases.sort((a, b) => due(a).localeCompare(due(b)) || (new Date(a.received_at) - new Date(b.received_at)));
    const drafts = await store.compositions({ council: true, brand: req.portal || undefined });
    const record = await store.councilNotes(scopeFor(req.user) || req.portal || undefined);
    const noteDraft = req.session.councilNoteDraft || null; delete req.session.councilNoteDraft;
    // Cars coming up for MOT and plate (lib/fleet.js). Example cars only
    // where the server says so; otherwise there is no list.
    // The fleet is the whole group's (Tom, 30 November 2026: "cars for the
    // whole company ... only for the managers and owners to see"), so every
    // manager and owner sees every car, whichever company they are set to.
    const fleet = fleetSource === 'example' ? fleetLib.comingUp(fleetLib.exampleFleet(office.today(), firm.brands || []), office.today()) : null;
    res.render('council', { fleet, fleetExample: fleetSource === 'example', record, noteDraft, noteKinds: councilRecord.KINDS, noteMax: councilRecord.MAX_BODY, ownBrand: scopeFor(req.user) || '', todayYmd: office.today(), title: 'Council', section: 'council', cases, showAll, liveStamp: await stampFor(req, scope), lastSync, drafts, councilKinds: require('./lib/compose').COUNCIL_KINDS, mailboxCanHold: mailboxCanHold() });
  }));

  const loadCase = wrap(async (req, res, next) => {
    const id = Number(req.params.id);
    const kase = Number.isInteger(id) ? await store.caseById(id) : null;
    if (!kase || !canSee(req.user, kase)) return res.status(404).render('missing', { title: 'Not found' });
    req.kase = kase;
    next();
  });
  app.get('/case/:id', loadCase, wrap(async (req, res) => {
    const lost = req.session.lostDraft && req.session.lostDraft.caseId === req.kase.id ? req.session.lostDraft.text : '';
    if (req.session.lostDraft) delete req.session.lostDraft;
    res.locals.lostDraft = lost;
    const kase = req.kase.reading || req.kase.reading_source !== 'none' ? req.kase : await office.read(req.kase, { actor: req.user });
    const [events, users] = await Promise.all([store.eventsFor(kase.id), store.users()]);
    // The mailbox this email came into decides what the page says about
    // where its reply waits.
    const box = office.boxFor(kase);
    const booking = office.bookingFrom(kase);
    const dispatchRow = kase.dispatch_ref ? await store.dispatchBookingByRef(kase.dispatch_ref) : null;
    res.render('case', { mailboxLabel: box.label, mailboxNone: Boolean(box.none), mailboxDemo: Boolean(box.demo), mailboxWhy: box.noneWhy || 'No mailbox is connected', title: kase.subject || 'Email', section: kase.kind === 'complaints' ? 'complaints' : (kase.kind === 'licensing' ? 'council' : 'inbox'), kase, events, users: users.filter((u) => u.active && canSee(u, kase)), booking, dispatchRow, jobGaps: dispatchRules.cleanJob(booking, { needs: dispatch.needs }), stillToGet: dispatchRow && dispatchRow.status === 'booked' && dispatchRow.job ? dispatchRules.stillToGet(dispatchRow.job, dispatch.needs) : [], statusWords: require('./lib/icabbi').statusWords, holdingText: kase.kind === 'complaints' ? office.holdingText(kase) : '', standardReplies: await store.standardRepliesFor(kase.brand || '') });
  }));
  const act = (p, fn) => app.post(`/case/:id/${p}`, loadCase, wrap(async (req, res) => { await fn(req, res); if (!res.headersSent && !res.locals.redirected) res.redirect(`/case/${req.kase.id}`); }));
  // A manager or the owner who sees every company puts an email under the
  // right one, when one mailbox serves more than one.
  act('company', async (req) => {
    if (!atLeast(req.user, 'manager') || !seesEveryCompany(req.user)) { flash(req, 'warn', 'A manager or the owner who sees every company moves an email to another company.'); return; }
    const to = String(req.body.brand || '');
    const target = (firm.brands || []).find((b) => b.id === to);
    if (!target) { flash(req, 'warn', 'That company is not set up on this office.'); return; }
    if ((req.kase.brand || '') === to) return;
    await store.updateCase(req.kase.id, { brand: to });
    await store.addEvent(req.kase.id, { actor: req.user, kind: 'company', detail: `Moved to ${target.name}` });
    flash(req, 'ok', `Moved to ${target.name}.`);
  });
  act('read', async (req) => { await office.read(req.kase, { actor: req.user, force: true }); flash(req, 'ok', 'Read again.'); });
  act('take', async (req) => { await office.take(req.kase, req.user); });
  act('assign', async (req) => {
    const to = req.body.owner ? await store.userById(Number(req.body.owner)) : null;
    // Only to someone active who can see the email; anyone else would hold
    // a case they cannot open.
    if (req.body.owner && (!to || !to.active || !canSee(to, req.kase))) { flash(req, 'warn', 'That person cannot see this email, so it was not assigned to them.'); return; }
    await office.assign(req.kase, req.user, to);
  });
  act('status', async (req) => { await office.setStatus(req.kase, req.user, String(req.body.status)); });
  // The version of the reply the page was opened at. An edit is saved only
  // against it, so a page opened before someone else changed the reply
  // cannot save over their work; the refused text is kept to copy back.
  const pageVersion = (req) => (/^\d+$/.test(String(req.body.draft_version || '')) ? Number(req.body.draft_version) : undefined);
  const saveEdit = async (req) => {
    if (req.body.draft === undefined) return;
    const text = String(req.body.draft).replace(/\r\n/g, '\n');
    if (text === String(req.kase.draft)) return;
    const keep = () => { req.session.lostDraft = { caseId: req.kase.id, text: text.slice(0, 4000) }; };
    // An edit has to say which version it was made against.
    if (pageVersion(req) === undefined) { keep(); const e = new Error('This page was out of date, so your edit was not saved. Your version is shown above the reply to copy back in.'); e.code = 'REFUSED'; throw e; }
    try { await office.saveDraft(req.kase, req.user, text, pageVersion(req)); } catch (e) { if (e.stale) keep(); throw e; }
  };
  act('draft', async (req) => { await saveEdit(req); flash(req, 'ok', 'Draft saved. It is not approved until you approve it.'); });
  act('note', async (req) => { await office.note(req.kase, req.user, req.body.note); });
  act('guide', async (req) => {
    await saveEdit(req);
    const fresh = await store.caseById(req.kase.id);
    // Guidance given on a page opened before the reply changed would
    // rewrite a reply this person has not seen.
    if (pageVersion(req) !== undefined && fresh.draft_version !== pageVersion(req) && String(req.body.draft || '').replace(/\r\n/g, '\n') === String(req.kase.draft)) {
      const e = new Error('Someone else changed this reply while you had it open. Read the new one, then guide it again.'); e.code = 'REFUSED'; throw e;
    }
    const r = await office.guide(fresh, req.user, req.body.guidance);
    flash(req, r.rewritten ? 'ok' : 'warn', r.rewritten ? (r.heldBack ? `Rewritten. Held back: ${r.heldBack}` : 'Rewritten to what you said.') : 'Your note is recorded. The AI is off, so edit the draft by hand.');
  });
  act('pass-up', async (req, res) => {
    const fresh = await office.passUp(req.kase, req.user, req.body.reason);
    alerts.sendNudge({ cases: [fresh], hours: 0, baseUrl, firmName: firm.name, by: req.user.display_name || req.user.username }, alertsEnv).then((r) => { if (r.sent) store.markPassedUpNotified([fresh.id]); }).catch((e) => console.error('Abacus office: pass-up email failed', e.message));
    flash(req, 'ok', `Passed up to a manager. Only a manager can approve the reply now.${res.locals.alertsReady ? ' The manager has been emailed.' : ' Alert emails are not set up, so tell a manager yourself.'} You can send the holding reply below.`);
  });
  act('holding', async (req) => {
    await office.sendHolding(req.kase, req.user);
    const box = office.boxFor(req.kase);
    flash(req, 'ok', box.none ? `Holding reply approved. ${box.noneWhy || 'No mailbox is connected'}, so nothing has been sent: copy it below and send it from your own email.` : box.demo ? 'Holding reply approved. This is the made-up inbox, so nothing has been sent.' : `Holding reply saved as a draft in ${box.label}. Nothing has been sent: open the mailbox to send it.`);
  });
  act('book', async (req) => {
    try {
      const { ref, statusWords, confirmed, manual, numbered, system, toGet } = await office.book(req.kase, req.user, req.body, req.body.signed_off === 'yes');
      const still = toGet && toGet.length ? toGet.map((g) => g.label).join(', ') : '';
      const next = confirmed
        ? (still ? ` The reply now confirms it and asks the customer for ${still}; check it and approve.` : ' The reply now confirms it; check it and approve.')
        : (still ? ` Change the reply to confirm it and to ask the customer for ${still} before approving.` : ' Change the reply to confirm it before approving.');
      flash(req, 'ok', manual
        ? (numbered ? `Recorded: keyed into ${system} by hand as job ${ref}.${next}` : `Recorded as keyed into ${system} by hand. No ${system} job number was given, so the office calls it ${ref}.${next}`)
        : `Booked into ${dispatch.label} as ${ref}${statusWords ? `, ${statusWords}` : ''}.${next}`);
    } catch (e) {
      if (!e.checkedOnly) throw e;
      flash(req, 'ok', e.message);
    }
  });
  act('cancel-booking', async (req) => {
    const r = await office.cancelBooking(req.kase, req.user, req.body.signed_off === 'yes', req.body.reason, req.body.ref);
    flash(req, 'ok', `${r.ref} ${r.statusWords || 'cancelled'}`);
  });
  act('change-booking', async (req) => {
    try {
      const r = await office.changeBooking(req.kase, req.user, req.body, req.body.signed_off === 'yes', req.body.ref);
      flash(req, 'ok', dispatch.manual ? `${r.ref}: change recorded (${r.changes.join('; ')}). Make sure ${dispatch.system} shows the same.` : `${r.ref} changed in ${dispatch.label.replace(/ \(.*\)$/, '')}: ${r.changes.join('; ')}.`);
    } catch (e) {
      if (!e.checkedOnly) throw e;
      flash(req, 'ok', e.message);
    }
  });
  // Ask iCabbi for this case's booking status now, rather than waiting for
  // the next round of checks.
  act('dispatch-status', async (req) => {
    if (!req.kase.dispatch_ref || !dispatch.live) return;
    const st = await dispatch.status(req.kase.dispatch_ref);
    if (st) {
      const detail = [st.driver && `driver ${st.driver}`, st.vehicle && `car ${st.vehicle}`].filter(Boolean).join(', ');
      await store.setDispatchStatus(req.kase.dispatch_ref, { dispatchStatus: st.status, detail });
      flash(req, 'ok', `iCabbi says ${req.kase.dispatch_ref} is ${st.words}${detail ? ` (${detail})` : ''}.`);
    }
  });
  act('approve', async (req) => {
    await saveEdit(req);
    const fresh = await store.caseById(req.kase.id);
    // Approve the reply this person was looking at: their own edit just
    // saved, or the version their page showed. Anything changed since is
    // not what they approved.
    const edited = req.body.draft !== undefined && String(req.body.draft).replace(/\r\n/g, '\n') !== String(req.kase.draft);
    const version = edited ? fresh.draft_version : (pageVersion(req) !== undefined ? pageVersion(req) : fresh.draft_version);
    let done;
    try { done = await office.approve(fresh, req.user, { mailboxChecked: req.body.mailbox_checked === 'yes', version }); } catch (e) {
      if (e.stale && req.body.draft !== undefined) req.session.lostDraft = { caseId: req.kase.id, text: String(req.body.draft).slice(0, 4000) };
      if (e.code !== 'REFUSED') throw e;
      flash(req, 'warn', e.message);
      return;
    }
    if (done && done.copyOut) { flash(req, 'ok', `Approved. ${done.send} When it has gone, press I have sent it.`); return; }
    const box = office.boxFor(fresh);
    flash(req, 'ok', box.none ? `Approved. ${box.noneWhy || 'No mailbox is connected'}, so nothing has been sent: copy the reply, send it from your own email, then press I have sent it.` : box.demo ? 'Approved. This is the made-up inbox, so nothing has been sent.' : `Approved and saved as a draft in ${box.label}. Nothing has been sent: open the mailbox to send it, then press I have sent it.`);
  });
  act('sent', async (req) => {
    try { await office.markSent(req.kase, req.user); flash(req, 'ok', 'Marked as sent. The case now waits on the customer.'); } catch (e) {
      if (e.code !== 'REFUSED') throw e;
      flash(req, 'warn', e.message);
    }
  });

  app.get('/account', wrap(async (req, res) => res.render('account', { title: 'Your account', section: 'account', error: null })));
  app.post('/account/password', wrap(async (req, res) => {
    const { current, password, again } = req.body;
    const no = (error) => res.status(400).render('account', { title: 'Your account', section: 'account', error });
    // Someone made to choose a password has typed the one they were given a
    // moment ago, to sign in. Asking for it a second time only trips people
    // up: a phone fills that box with an old saved password (Tom, 29
    // November 2026, refused three times on an iPhone). A change somebody
    // chooses to make still needs the current one.
    if (!req.user.must_change_password) {
      const ok = await bcrypt.compare(String(current || ''), req.user.password_hash);
      if (!ok) return no('Your current password is not right. If your phone filled it in for you, clear the box and type it yourself.');
    }
    if (String(password || '').length < 10) return no('The new password needs 10 characters or more.');
    if (String(password) !== String(again)) return no('The two new passwords do not match. Press Show to see what you typed.');
    if (await bcrypt.compare(String(password), req.user.password_hash)) return no(req.user.must_change_password ? 'Choose a password of your own, not the one you were given.' : 'That is the password you already have. Choose a different one.');
    try { await store.setPassword(req.user.id, String(password), false); } catch (e) { return res.status(400).render('account', { title: 'Your account', section: 'account', error: e.message }); }
    flash(req, 'ok', 'Password changed.');
    res.redirect('/');
  }));

  // Activity: everything for the owner and anyone who sees every company;
  // a manager set to one company sees that company's emails and the visits
  // of that company's staff, not the rest of the office.
  app.get('/activity', requireRole('manager'), wrap(async (req, res) => {
    const own = scopeFor(req.user);
    const events = own || req.portal ? await store.recentEvents(200, caseScope(req.user, req.portal)) : await store.recentEvents(200);
    res.render('activity', { title: 'Activity', section: 'activity', events, visits: await store.recentVisits(40, own || undefined), visitMinutes: visits.minutes, ukTime: visits.ukTime });
  }));

  // Reports: what came in and what happened to it, for managers and the
  // owner, inside the companies they see (and the portal they are in).
  const csvCell = (v) => {
    let t = v === null || v === undefined ? '' : (v instanceof Date ? require('./lib/cases').londonStamp(v).replace('T', ' ') : String(v));
    // A spreadsheet runs a cell that starts with one of these as a formula,
    // so one typed into an email cannot run when the file is opened.
    if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
    return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  app.get('/reports', requireRole('manager'), wrap(async (req, res) => {
    const days = [7, 30, 90].includes(Number(req.query.days)) ? Number(req.query.days) : 30;
    res.render('reports', { title: 'Reports', section: 'reports', rep: await store.report(caseScope(req.user, req.portal), days), days, users: await store.users() });
  }));
  app.get('/reports/cases.csv', requireRole('manager'), wrap(async (req, res) => {
    const days = [7, 30, 90].includes(Number(req.query.days)) ? Number(req.query.days) : 30;
    const rows = await store.casesForExport(caseScope(req.user, req.portal), days);
    const head = ['Email', 'Company', 'Received', 'Came in by', 'From', 'Subject', 'Worker', 'Status', 'Seriousness', 'With', 'Approved', 'Approved by', 'Reply as approved', 'Sent', 'Passed up', 'Went overdue', 'Dispatch reference'];
    const worker = { unread: 'Not read yet', bookings: 'Bookings', customer: 'Customer emails', complaints: 'Complaints', licensing: 'Council', other: 'Not for the office' };
    const lines = [head.join(',')].concat(rows.map((r) => [r.id, brandName(firm, r.brand), r.received_at, r.channel, r.from_address, r.subject, worker[r.kind] || r.kind, label(r.status), r.seriousness, r.owner_name, r.approved_at, r.approved_by_name, !r.approved_at ? '' : (r.approved_edited === true ? 'AI draft edited' : r.approved_edited === false ? 'AI draft as written' : 'Written by staff'), r.sent_at, r.passed_up_at, r.escalated_at, r.dispatch_ref].map(csvCell).join(',')));
    await store.addEvent(null, { actor: req.user, kind: 'export', detail: `Downloaded the emails of the last ${days} days as a spreadsheet (${rows.length} row${rows.length === 1 ? '' : 's'})` });
    res.set('Content-Type', 'text/csv; charset=utf-8');
    res.set('Content-Disposition', `attachment; filename="office-emails-last-${days}-days.csv"`);
    res.send(`\ufeff${lines.join('\r\n')}\r\n`);
  }));

  const bulkUsers = require('./lib/bulkUsers');
  const usersPage = async (req, res, { status = 200, error = null, bulk = {} } = {}) => res.status(status).render('users', {
    title: 'Users', section: 'users', users: await store.users(), roles: ROLES, brands: firm.brands || [], error,
    bulk: { text: '', problems: [], note: '', fromPdf: false, ...bulk }, batchId: crypto.randomUUID(), maxPeople: bulkUsers.MAX_PEOPLE
  });
  app.get('/users', requireRole('owner'), wrap(async (req, res) => usersPage(req, res)));
  app.post('/users', requireRole('owner'), wrap(async (req, res) => {
    try {
      const brand = req.body.role !== 'owner' && (firm.brands || []).some((b) => b.id === String(req.body.brand || '')) ? String(req.body.brand) : '';
      await store.createUser({ username: req.body.username, displayName: req.body.display_name, password: req.body.password, role: req.body.role, brand, mustChange: true });
      await store.addEvent(null, { actor: req.user, kind: 'user_created', detail: `${String(req.body.username).trim().toLowerCase()} added as ${req.body.role}${brand ? `, sees ${brandName(firm, brand)} only` : ', sees every company'}` });
      flash(req, 'ok', `${String(req.body.username).trim()} added. They will be asked to choose their own password when they first sign in.`);
      res.redirect('/users');
    } catch (e) {
      await usersPage(req, res, { status: 400, error: e.code === '23505' ? 'That username is taken.' : e.message });
    }
  }));

  // Many members of staff at once (Tom, 29 November 2026). Two steps, and
  // only the second adds anyone. Reading a PDF puts its names and roles in
  // the box for the owner to check; "Add everyone on the list" makes the
  // logins, each with a one-off password shown on the next page and never
  // again. Each person chooses their own at first sign in.
  app.post('/users/bulk/read', requireRole('owner'), wrap(async (req, res) => {
    const kept = String(req.body.people || '').slice(0, 20000);
    const back = (error) => usersPage(req, res, { status: 400, bulk: { text: kept, problems: [{ line: 0, text: '', what: error }] } });
    if (!aiOn()) return back('The AI is switched off, so the office cannot read a PDF. Copy the list out of the PDF and paste it into the box.');
    const data = String(req.body.pdf || '').replace(/^data:application\/pdf;base64,/, '').replace(/\s+/g, '');
    if (!data) return back('Choose the PDF first, then press Read the PDF.');
    if (!/^[A-Za-z0-9+/]+=*$/.test(data)) return back('That file could not be read. Choose a PDF.');
    const bytes = Buffer.from(data, 'base64');
    if (bytes.length > 3 * 1024 * 1024) return back('That PDF is bigger than 3MB. Paste the list into the box instead.');
    if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') return back('That file is not a PDF. Choose a PDF, or paste the list into the box.');
    let read;
    try { read = await ai.readStaffList({ pdfBase64: bytes.toString('base64') }); }
    catch (e) {
      console.error('Abacus office: staff list PDF could not be read:', e.message);
      return back('The AI could not read that PDF. Try again, or copy the list out of the PDF and paste it into the box.');
    }
    if (!read.people.length) return back('No names were found in that PDF. If it is a scan or a photo, type the list into the box instead.');
    await store.addEvent(null, { actor: req.user, kind: 'users_list_read', detail: `${read.people.length} name${read.people.length === 1 ? '' : 's'} read from a PDF staff list. Nobody added yet.` });
    await usersPage(req, res, { bulk: { text: bulkUsers.asLines(read.people), note: read.note, fromPdf: true, count: read.people.length } });
  }));
  app.post('/users/bulk', requireRole('owner'), wrap(async (req, res) => {
    const text = String(req.body.people || '').slice(0, 20000);
    const batchId = String(req.body.batch_id || '');
    if (!/^[0-9a-f-]{36}$/.test(batchId)) return usersPage(req, res, { status: 400, bulk: { text, problems: [{ line: 0, text: '', what: 'This page had been open too long. Press the button again.' }] } });
    const { people, problems } = bulkUsers.readList(text, { brands: firm.brands || [], existing: await store.users() });
    if (problems.length) return usersPage(req, res, { status: 400, bulk: { text, problems } });
    const withPasswords = people.map((p) => ({ ...p, password: bulkUsers.temporaryPassword() }));
    let made;
    try { made = await store.createUsers(batchId, withPasswords); }
    catch (e) {
      if (e.code !== '23505') throw e;
      return usersPage(req, res, { status: 400, bulk: { text, problems: [{ line: 0, text: '', what: 'Someone on the list was added by somebody else a moment ago. Nobody on this list was added. Look at the users above, take them off the list and send it again.' }] } });
    }
    if (!made) { flash(req, 'warn', 'That list has already been added. The one-off passwords were shown once. Anyone who needs another can be given one with Reset.'); return res.redirect('/users'); }
    await store.addEvent(null, { actor: req.user, kind: 'users_bulk', detail: `${made.length} ${made.length === 1 ? 'person' : 'people'} added from a list: ${made.map((u) => `${u.username} (${u.role})`).join(', ')}` });
    res.render('users-added', {
      title: 'New logins', section: 'users', brands: firm.brands || [],
      people: withPasswords, signInAt: baseUrl || `${req.protocol}://${req.get('host')}`
    });
  }));
  app.post('/users/:id', requireRole('owner'), wrap(async (req, res) => {
    const target = await store.userById(Number(req.params.id));
    if (!target) return res.status(404).render('missing', { title: 'Not found' });
    const action = String(req.body.action || '');
    if (target.id === req.user.id && (action === 'deactivate' || action === 'role')) { flash(req, 'warn', 'You cannot change your own account here.'); return res.redirect('/users'); }
    if (action === 'deactivate') { await store.setUserActive(target.id, false); await store.addEvent(null, { actor: req.user, kind: 'user_deactivated', detail: target.username }); }
    else if (action === 'activate') { await store.setUserActive(target.id, true); await store.addEvent(null, { actor: req.user, kind: 'user_activated', detail: target.username }); }
    else if (action === 'role' && ROLES.includes(req.body.role)) {
      await store.setUserRole(target.id, req.body.role);
      // An owner sees every company, so a company set before is cleared
      // rather than coming back if they are ever made a manager again.
      if (req.body.role === 'owner' && target.brand) await store.setUserBrand(target.id, '');
      await store.addEvent(null, { actor: req.user, kind: 'user_role', detail: `${target.username} is now ${req.body.role}` });
    }
    else if (action === 'held' && devicesOn) {
      // Held to the firm's offices, free to sign in anywhere, or the usual
      // rule for their level. The owner is never held.
      if (target.role === 'owner') { flash(req, 'warn', 'The owner can always sign in from anywhere.'); return res.redirect('/users'); }
      const v = req.body.held === 'yes' ? true : req.body.held === 'no' ? false : null;
      await store.setUserHeld(target.id, v);
      await store.addEvent(null, { actor: req.user, kind: 'user_held', detail: `${target.username} ${v === true ? 'can now sign in only from the firm\'s offices and approved devices' : v === false ? 'can now sign in from anywhere' : `now follows the usual rule for ${target.role}s`}` });
    }
    else if (action === 'brand') {
      if (target.role === 'owner') { flash(req, 'warn', 'The owner always sees every company.'); return res.redirect('/users'); }
      const brand = (firm.brands || []).some((b) => b.id === String(req.body.brand || '')) ? String(req.body.brand) : '';
      await store.setUserBrand(target.id, brand);
      await store.addEvent(null, { actor: req.user, kind: 'user_brand', detail: `${target.username} now sees ${brand ? `${brandName(firm, brand)} only` : 'every company'}` });
    }
    else if (action === 'reset') {
      try { await store.setPassword(target.id, String(req.body.password || ''), true); await store.closePasswordRequests(target.id, 'reset', req.user); await store.addEvent(null, { actor: req.user, kind: 'user_password_reset', detail: target.username }); flash(req, 'ok', `${target.username} has a temporary password and will choose a new one at sign in.`); }
      catch (e) { flash(req, 'warn', e.message); }
    }
    res.redirect('/users');
  }));

  // Where staff can sign in from: the owner's list (lib/addresses.js).
  const addressLocals = async (req) => {
    if (!atLeast(req.user, 'owner')) return { listed: null };
    const key = addresses.keyOf(addressOf(req));
    return { listed: await store.allowedAddresses(), myAddress: { key, isPublic: addresses.isPublic(key) }, held: addresses.heldCounts(await store.users(), firm.brands || []), devices: await store.approvedDevices(), thisDevice: deviceHashOf(req), thisAgent: agentOf(req) };
  };
  app.post('/settings/addresses', requireRole('owner'), wrap(async (req, res) => {
    const back = (tone, message) => { flash(req, tone, message); res.redirect('/settings#addresses'); };
    const all = firm.brands || [];
    const many = all.length > 1;
    const brand = many ? String(req.body.brand || '') : ((all[0] || {}).id || '');
    if (many && !all.some((b) => b.id === brand)) return back('warn', 'Choose the company this address is for. Nothing was added.');
    // "The address I am at now" is read from the request itself, never from
    // the form, so a page cannot be made to add a different one.
    const parsed = addresses.parseEntry(req.body.here === '1' ? addressOf(req) : req.body.address);
    if (parsed.error) return back('warn', `${parsed.error} Nothing was added.`);
    const row = await store.addAllowedAddress({ brand, address: parsed.key, label: req.body.label, actor: req.user });
    forgetAddresses();
    const name = brandName(firm, brand);
    if (!row) return back('warn', `${parsed.key} is already on the list for ${name}.`);
    await store.addEvent(null, { actor: req.user, kind: 'address_added', detail: `${parsed.key}${row.label ? ` (${row.label})` : ''} added to the addresses ${name} operators can sign in from` });
    console.log(`Abacus office addresses: ${parsed.key} added for ${name} by ${req.user.username}`);
    back('ok', `${parsed.key} added. ${name} operators can now use the office only from the addresses on its list.`);
  }));
  // The owner approves the computer they are sitting at as an office
  // computer for one company, with no request needed. This is how a company
  // with no fixed address is locked for the first time.
  app.post('/settings/devices', devicesOff, requireRole('owner'), wrap(async (req, res) => {
    const back = (tone, message) => { flash(req, tone, message); res.redirect('/settings#addresses'); };
    const all = firm.brands || [];
    const many = all.length > 1;
    const brand = many ? String(req.body.brand || '') : ((all[0] || {}).id || '');
    if (many && !all.some((b) => b.id === brand)) return back('warn', 'Choose the company this computer is for. Nothing was approved.');
    const row = await store.addOfficeDevice({ tokenHash: ensureDevice(req, res), brand, label: req.body.label, agent: agentOf(req), from: addresses.keyOf(addressOf(req)), actor: req.user });
    const name = brandName(firm, brand) || firm.name;
    if (!row) return back('warn', `This computer is already an office computer for ${name}.`);
    forgetDevices();
    await store.addEvent(null, { actor: req.user, kind: 'device_approved', detail: `${row.agent}${row.label ? ` (${row.label})` : ''} approved as an office computer for ${name}` });
    console.log(`Abacus office devices: ${req.user.username} approved the computer they are at (device ${row.id}) for ${name}`);
    back('ok', `This computer is approved for ${name}. Anyone at ${name} who is held to the firm's offices can now use the office only from its approved computers and listed addresses.`);
  }));
  app.post('/settings/devices/:id/remove', devicesOff, requireRole('owner'), wrap(async (req, res) => {
    const row = await store.removeDevice(Number(req.params.id) || 0, req.user);
    forgetDevices();
    if (!row) { flash(req, 'warn', 'That computer had already been removed.'); return res.redirect('/settings#addresses'); }
    const whose = row.kind === 'office' ? `the office computers of ${brandName(firm, row.brand) || firm.name}` : 'that person\'s own devices';
    await store.addEvent(null, { actor: req.user, kind: 'device_removed', detail: `${row.agent}${row.label ? ` (${row.label})` : ''} removed from ${whose}` });
    console.log(`Abacus office devices: ${req.user.username} removed device ${row.id}`);
    flash(req, 'ok', `Removed. That ${row.kind === 'office' ? 'computer' : 'device'} no longer opens the office for anyone held to the firm's offices.`);
    res.redirect('/settings#addresses');
  }));
  app.post('/settings/addresses/:id/remove', requireRole('owner'), wrap(async (req, res) => {
    const row = await store.removeAllowedAddress(Number(req.params.id) || 0);
    forgetAddresses();
    if (!row) { flash(req, 'warn', 'That address had already been removed.'); return res.redirect('/settings#addresses'); }
    const name = brandName(firm, row.brand);
    const left = (await store.allowedAddresses()).filter((a) => a.brand === row.brand).length;
    await store.addEvent(null, { actor: req.user, kind: 'address_removed', detail: `${row.address}${row.label ? ` (${row.label})` : ''} removed from the addresses ${name} operators can sign in from${left ? '' : '; none are left, so they are no longer locked'}` });
    console.log(`Abacus office addresses: ${row.address} removed for ${name} by ${req.user.username}; ${left} left`);
    flash(req, 'ok', left ? `${row.address} removed. ${name} operators can still sign in from the ${left === 1 ? 'other address' : `other ${left} addresses`} on its list.` : `${row.address} removed. ${name} has no addresses listed now, so its operators can sign in from anywhere.`);
    res.redirect('/settings#addresses');
  }));

  app.get('/settings', requireRole('manager'), wrap(async (req, res) => {
    res.render('settings', { baseUrl: baseUrl || `${req.protocol}://${req.get('host')}`, title: 'Settings', section: 'settings', hours: await store.escalationHours(), nudgeHours: await store.complaintNudgeHours(), seriousHours: await store.complaintSeriousHours(), prices: await store.fixedPrices(scopeFor(req.user) || req.portal || undefined), tariffBrand: companyChoice(req, req.query.tariff), tariff: await store.tariff(companyChoice(req, req.query.tariff)), fareDefaults: require('./lib/fares').DEFAULT_TARIFF, fareCards: Object.values(require('./lib/fares').FARE_CARDS), fareCard: require('./lib/fares').cardFor(await store.tariff(companyChoice(req, req.query.tariff))), fareLib: require('./lib/fares'), holidaysUntil: require('./lib/fares').HOLIDAYS_KNOWN_UNTIL, replies: (scopeFor(req.user) || req.portal) ? await store.standardRepliesFor(scopeFor(req.user) || req.portal) : await store.standardReplies(), ownBrand: scopeFor(req.user) || '', brands: firm.brands || [], alertStatus: alerts.describeAlertStatus(alertsEnv), mailStatus: mailboxLib.describeMailStatus(mailEnv, mailbox), mailConnect: connectState(), mailAdded: await addedState(), aiStatus: ai.describeAiStatus(), dispatchStatus: require('./lib/dispatch').describeDispatchStatus(), ...(await addressLocals(req)) });
  }));
  app.post('/settings', requireRole('owner'), wrap(async (req, res) => {
    const n = Number(req.body.escalation_hours);
    const k = Number(req.body.complaint_nudge_hours);
    // A form from before the serious-complaint time existed keeps the
    // current value rather than failing.
    const sv = req.body.complaint_serious_hours === undefined ? await store.complaintSeriousHours() : Number(req.body.complaint_serious_hours);
    const ok = (x) => Number.isFinite(x) && x >= 1 && x <= 168;
    if (!ok(n) || !ok(k) || !ok(sv)) { flash(req, 'warn', 'Each time is between 1 and 168 hours.'); return res.redirect('/settings'); }
    await store.setSetting('escalation_hours', String(Math.round(n)));
    await store.setSetting('complaint_serious_hours', String(Math.round(sv)));
    await store.setSetting('complaint_nudge_hours', String(Math.round(k)));
    await store.addEvent(null, { actor: req.user, kind: 'setting', detail: `Escalation time set to ${Math.round(n)} hours; a manager is told about a serious complaint after ${Math.round(sv)} hours and any other after ${Math.round(k)} hours` });
    flash(req, 'ok', 'Saved.');
    res.redirect('/settings');
  }));
  // Fixed prices: a manager or the owner types them in; the AI quotes only
  // from this list, and a brand's staff see only their brand's.
  app.post('/settings/prices', requireRole('manager'), wrap(async (req, res) => {
    const pounds = String(req.body.price || '').replace(/[£,\s]/g, '');
    const pence = /^\d+(\.\d{1,2})?$/.test(pounds) ? Math.round(Number(pounds) * 100) : NaN;
    const brand = (firm.brands || []).some((b) => b.id === String(req.body.brand || '')) ? String(req.body.brand) : (scopeFor(req.user) || firm.mailboxBrand || '');
    if (scopeFor(req.user) && brand !== scopeFor(req.user)) { flash(req, 'warn', 'You can only set prices for your own company.'); return res.redirect('/settings'); }
    try {
      const row = await store.addFixedPrice({ brand, fromPlace: req.body.from_place, toPlace: req.body.to_place, vehicle: req.body.vehicle, pricePence: pence, notes: req.body.notes, actor: req.user });
      await store.addEvent(null, { actor: req.user, kind: 'price_added', detail: `Fixed price: ${row.from_place} to ${row.to_place}, ${row.vehicle}, £${(row.price_pence / 100).toFixed(2)}` });
      flash(req, 'ok', 'Price added. The AI will quote it from now on.');
    } catch (e) { flash(req, 'warn', e.message); }
    res.redirect('/settings');
  }));
  // The firm's own iCabbi vehicle types, read live, so Arrington can set
  // ABACUS_OFFICE_ICABBI_VEHICLE_TYPES from the real keys.
  app.get('/settings/icabbi-vehicles', requireRole('manager'), wrap(async (req, res) => {
    if (!dispatch.live || !dispatch.client) { flash(req, 'warn', 'iCabbi is not the dispatch connection on this office yet.'); return res.redirect('/settings'); }
    let types = []; let error = '';
    try { types = await dispatch.client.vehicleTypes(); } catch (e) { error = e.message; }
    res.render('icabbi-vehicles', { title: 'iCabbi vehicle types', section: 'settings', types, error, mapped: dispatch.client.settings.vehicleTypes });
  }));
  app.post('/settings/prices/:id/delete', requireRole('manager'), wrap(async (req, res) => {
    const id = Number(req.params.id);
    const row = (await store.fixedPrices(scopeFor(req.user))).find((p) => p.id === id);
    if (row) { await store.deleteFixedPrice(id); await store.addEvent(null, { actor: req.user, kind: 'price_removed', detail: `Fixed price removed: ${row.from_place} to ${row.to_place}, ${row.vehicle}` }); }
    flash(req, 'ok', row ? 'Price removed.' : 'That price was already gone.');
    res.redirect('/settings');
  }));

  // Standard replies: a manager or the owner keeps the firm's own wording
  // for the everyday questions. A manager set to one company keeps that
  // company's; someone who sees every company chooses, or leaves it for all.
  const companyChoice = (req, wanted, { allowAll = false } = {}) => {
    const own = scopeFor(req.user);
    if (own) return own;
    const w = String(wanted || '');
    if (allowAll && w === '*') return '';
    return (firm.brands || []).some((b) => b.id === w) ? w : (req.portal || firm.mailboxBrand || '');
  };
  app.post('/settings/replies', requireRole('manager'), wrap(async (req, res) => {
    const brand = companyChoice(req, req.body.brand, { allowAll: true });
    try {
      const row = await store.addStandardReply({ brand, title: req.body.title, body: req.body.body, actor: req.user });
      await store.addEvent(null, { actor: req.user, kind: 'reply_added', detail: `Standard reply "${row.title}" added${manyBrandsNow() ? ` for ${brand ? brandName(firm, brand) : 'every company'}` : ''}` });
      flash(req, 'ok', 'Standard reply added. Staff can put it into a draft, and the AI follows it when it fits.');
    } catch (e) { if (e.code !== 'REFUSED') throw e; flash(req, 'warn', e.message); }
    res.redirect('/settings#replies');
  }));
  app.post('/settings/replies/:id/delete', requireRole('manager'), wrap(async (req, res) => {
    const row = await store.standardReplyById(Number(req.params.id));
    const own = scopeFor(req.user);
    if (row && (!own || row.brand === own)) {
      await store.deleteStandardReply(row.id);
      await store.addEvent(null, { actor: req.user, kind: 'reply_removed', detail: `Standard reply "${row.title}" removed` });
      flash(req, 'ok', 'Standard reply removed.');
    } else flash(req, 'warn', 'That standard reply was already gone.');
    res.redirect('/settings#replies');
  }));

  // The fare calculator: staff give the miles, the office works the fare
  // out from the company's tariff. A fixed price for the journey wins.
  const fares = require('./lib/fares');
  app.get('/fares', wrap(async (req, res) => {
    const brand = companyChoice(req, req.query.brand);
    const q = req.query;
    const asked = q.miles !== undefined;
    const tariff = await store.tariff(brand);
    const prices = await store.fixedPrices(brand || undefined);
    const input = { miles: String(q.miles || ''), wait: String(q.wait || ''), date: String(q.date || office.today()), time: String(q.time || ''), vehicle: String(q.vehicle || fares.VEHICLES[0]), passengers: String(q.passengers || '').slice(0, 3), from: String(q.from || '').slice(0, 120), to: String(q.to || '').slice(0, 120) };
    const fixed = asked ? fares.fixedFor(prices, input.from, input.to, input.vehicle) : null;
    const result = asked ? fares.fare(tariff, input) : null;
    res.render('fares', { title: 'Fares', section: 'fares', brand, tariff, card: fares.cardFor(tariff), fares, input, result, fixed, vehicles: fares.VEHICLES, money: fares.money, brands: firm.brands || [], ownBrand: scopeFor(req.user) || '' });
  }));
  // The council record (lib/councilRecord.js): managers and the owner keep
  // what was said with the council, and the AI is given it whenever it
  // drafts to the council. A manager set to one company keeps and sees that
  // company's notes and the shared ones; only someone who sees every
  // company can add or remove a shared one.
  app.post('/council/notes', requireRole('manager'), wrap(async (req, res) => {
    const own = scopeFor(req.user);
    const brand = own || String(req.body.brand || '');
    const got = councilRecord.clean({ ...req.body, brand }, { today: office.today(), brands: firm.brands || [] });
    if (got.error) {
      req.session.councilNoteDraft = { kind: String(req.body.kind || ''), held_on: String(req.body.held_on || '').slice(0, 10), title: String(req.body.title || '').slice(0, 160), body: String(req.body.body || '').slice(0, councilRecord.MAX_BODY + 2000), brand };
      flash(req, 'warn', `${got.error} Nothing was added.`);
      return res.redirect('/council#council-record');
    }
    const row = await store.addCouncilNote(got.note, req.user);
    await store.addEvent(null, { actor: req.user, kind: 'council_note_added', detail: `${councilRecord.KINDS[got.note.kind]} of ${councilRecord.longDate(got.note.held_on)} added to the council record${(firm.brands || []).length > 1 ? ` for ${got.note.brand ? brandName(firm, got.note.brand) : 'every company'}` : ''}: ${got.note.title}` });
    console.log(`Abacus office council record: note ${row.id} added by ${req.user.username}`);
    flash(req, 'ok', 'Added to the council record. The AI is given it from now on whenever it drafts to the council.');
    res.redirect('/council#council-record');
  }));
  app.post('/council/notes/:id/remove', requireRole('manager'), wrap(async (req, res) => {
    const note = await store.councilNote(Number(req.params.id) || 0);
    const own = scopeFor(req.user);
    // Another company's note does not exist for a manager set to one company.
    if (!note || (own && note.brand && note.brand !== own)) return res.status(404).render('missing', { title: 'Not found' });
    if (own && !note.brand) { flash(req, 'warn', 'That note is for every company, so only someone who sees every company can remove it.'); return res.redirect('/council#council-record'); }
    const gone = await store.removeCouncilNote(note.id, req.user);
    if (gone) {
      await store.addEvent(null, { actor: req.user, kind: 'council_note_removed', detail: `${councilRecord.KINDS[note.kind] || 'Note'} of ${councilRecord.longDate(note.held_on)} removed from the council record: ${note.title}` });
      flash(req, 'ok', 'Removed from the council record. The AI is no longer given it.');
    } else flash(req, 'warn', 'That note had already been removed.');
    res.redirect('/council#council-record');
  }));

  // The contract file (lib/contractFile.js): the owner's own file on one
  // dispute with one supplier. Owner only, and only where the server says
  // ABACUS_OFFICE_CONTRACT=on; otherwise every one of these is Not found,
  // for the owner too. Nothing here is written to Activity or to a visit,
  // which managers can read, and nothing is sent anywhere.
  const contractOnly = (req, res, next) => (contractOn && req.user && req.user.role === 'owner' ? next() : res.status(404).render('missing', { title: 'Not found' }));
  app.get('/contract', contractOnly, wrap(async (req, res) => {
    const itemDraft = req.session.contractItemDraft || null; delete req.session.contractItemDraft;
    const askDraft = req.session.contractAskDraft || null; delete req.session.contractAskDraft;
    const items = await store.contractItems();
    res.render('contract', { title: 'Contract file', section: 'contract', items, work: await store.contractWork(), itemDraft, askDraft, kinds: contractFile.KINDS, tasks: contractFile.TASKS, maxBody: contractFile.MAX_BODY, maxAsk: contractFile.MAX_ASK, withName: contractWith, todayYmd: office.today(), askId: crypto.randomBytes(16).toString('hex'), hasContract: items.some((n) => n.kind === 'contract') });
  }));
  app.post('/contract/items', contractOnly, wrap(async (req, res) => {
    const got = contractFile.clean(req.body, { today: office.today() });
    if (got.error) {
      req.session.contractItemDraft = { kind: String(req.body.kind || ''), held_on: String(req.body.held_on || '').slice(0, 10), title: String(req.body.title || '').slice(0, 160), body: String(req.body.body || '').slice(0, contractFile.MAX_BODY + 2000) };
      flash(req, 'warn', `${got.error} Nothing was added.`);
      return res.redirect('/contract#file');
    }
    const row = await store.addContractItem(got.item, req.user);
    console.log(`Abacus office contract file: item ${row.id} added`);
    flash(req, 'ok', 'Added to the file. The AI is given it from now on.');
    res.redirect('/contract#file');
  }));
  // A whole transcript in one paste: split into separate dated items in
  // plain code (no AI), shown for the owner to check, and only then added.
  // Nothing is kept by the first step. One bad item adds none.
  const importPage = (req, res, proposals, { ours = '', problem = '' } = {}) => res.render('contract-import', { title: 'Check before adding', section: 'contract', proposals, kinds: contractFile.KINDS, maxBody: contractFile.MAX_BODY, todayYmd: office.today(), withName: contractWith, ours, problem, importId: crypto.randomBytes(16).toString('hex') });
  app.post('/contract/import', contractOnly, wrap(async (req, res) => {
    const text = String(req.body.transcript || '');
    const ours = String(req.body.ours || '').slice(0, 400);
    if (!text.trim()) { flash(req, 'warn', 'Paste the transcript first.'); return res.redirect('/contract#import'); }
    const proposals = contractFile.splitTranscript(text, { ours: ours.split(/[,\s]+/), today: office.today() });
    if (!proposals.length) { flash(req, 'warn', 'Nothing could be read from that.'); return res.redirect('/contract#import'); }
    importPage(req, res, proposals, { ours });
  }));
  app.post('/contract/import/add', contractOnly, wrap(async (req, res) => {
    const b = req.body || {};
    const n = Math.min(Number(b.n) || 0, 200);
    const proposals = [];
    for (let i = 0; i < n; i += 1) proposals.push({ keep: b[`keep_${i}`] === '1', kind: String(b[`kind_${i}`] || ''), held_on: String(b[`held_on_${i}`] || '').slice(0, 10), title: String(b[`title_${i}`] || '').slice(0, 160), body: String(b[`body_${i}`] || '') });
    const kept = proposals.filter((p) => p.keep);
    if (!kept.length) return importPage(req, res, proposals, { problem: 'Nothing is ticked, so nothing was added.' });
    const cleaned = [];
    for (const p of proposals) {
      if (!p.keep) continue;
      const got = contractFile.clean(p, { today: office.today() });
      if (got.error) { p.error = got.error; } else cleaned.push(got.item);
    }
    const bad = proposals.filter((p) => p.error).length;
    if (bad) return importPage(req, res, proposals, { problem: `${bad === 1 ? '1 item needs' : `${bad} items need`} putting right, marked below. Nothing has been added yet.` });
    const importId = /^[a-f0-9]{32}$/.test(String(b.import_id || '')) ? String(b.import_id) : '';
    const done = req.session.contractImports || [];
    if (!importId || done.includes(importId)) { flash(req, 'ok', 'Those have already been added.'); return res.redirect('/contract#file'); }
    req.session.contractImports = [...done, importId].slice(-20);
    await new Promise((resolve, reject) => req.session.save((e) => (e ? reject(e) : resolve())));
    for (const item of cleaned) await store.addContractItem(item, req.user);
    console.log(`Abacus office contract file: ${cleaned.length} items added from a transcript`);
    flash(req, 'ok', `${cleaned.length === 1 ? '1 item' : `${cleaned.length} items`} added to the file.`);
    res.redirect('/contract#file');
  }));
  app.post('/contract/items/:id/remove', contractOnly, wrap(async (req, res) => {
    const done = await store.removeContractItem(Number(req.params.id) || 0, req.user);
    if (!done) return res.status(404).render('missing', { title: 'Not found' });
    flash(req, 'ok', 'Removed from the file. The AI is no longer given it.');
    res.redirect('/contract#file');
  }));
  app.post('/contract/ask', contractOnly, wrap(async (req, res) => {
    const got = contractFile.cleanAsk(req.body);
    const keep = () => { req.session.contractAskDraft = { task: String(req.body.task || ''), ask: String(req.body.ask || '').slice(0, contractFile.MAX_ASK) }; };
    if (got.error) { keep(); flash(req, 'warn', got.error); return res.redirect('/contract#ask'); }
    if (!aiOn()) { keep(); flash(req, 'warn', 'The AI is switched off, so nothing can be worked out from the file. The file itself is kept.'); return res.redirect('/contract#ask'); }
    const items = await store.contractItems();
    if (!items.length) { keep(); flash(req, 'warn', 'The file is empty. Add the contract first, then the letters and bills.'); return res.redirect('/contract#file'); }
    const askId = /^[a-f0-9]{32}$/.test(String(req.body.ask_id || '')) ? String(req.body.ask_id) : '';
    if (!askId) { keep(); flash(req, 'warn', 'That page had been open too long. Press the button again.'); return res.redirect('/contract#ask'); }
    const claim = await store.claimContractWork(askId, got, req.user);
    if (!claim) { flash(req, 'ok', 'That has already been asked. The answer is below, or will be in a moment.'); return res.redirect('/contract#work'); }
    try {
      const w = await contractFile.work({ ai, today: office.today(), firmName: firm.name, ownerName: staffName(req.user), withName: contractWith, task: got.task, ask: got.ask, items });
      await store.finishContractWork(claim.id, w);
      flash(req, w.unchecked.length ? 'warn' : 'ok', w.unchecked.length ? 'Done, but it names law that is not in the file. Read the warning on it before you rely on it.' : 'Done. It is at the top of the list below. Check it against the documents before you use it.');
      return res.redirect(`/contract#work-${claim.id}`);
    } catch (e) {
      await store.dropContractWork(claim.id);
      keep();
      console.error('Abacus office contract file: the AI could not do it:', e.code || '', String(e.message || e).slice(0, 200));
      flash(req, 'warn', e.code === 'TRUNCATED' ? 'The answer was too long to finish. Ask for a narrower piece, such as one year or one subject.' : 'The AI could not do that just now. Nothing was kept. Try again in a minute.');
      return res.redirect('/contract#ask');
    }
  }));
  app.post('/contract/work/:id/remove', contractOnly, wrap(async (req, res) => {
    const done = await store.removeContractWork(Number(req.params.id) || 0);
    if (!done) return res.status(404).render('missing', { title: 'Not found' });
    flash(req, 'ok', 'Removed.');
    res.redirect('/contract#work');
  }));

  // A council fare card for a company, in place of a simple tariff. Only a
  // card the office holds can be chosen: the figures are never typed in.
  app.post('/settings/tariff/card', requireRole('manager'), wrap(async (req, res) => {
    const brand = companyChoice(req, req.body.brand);
    const t = fares.cardTariff(req.body.card);
    if (!t) { flash(req, 'warn', 'The office does not hold that fare card. Nothing was saved.'); return res.redirect(`/settings?tariff=${encodeURIComponent(brand)}#tariff`); }
    await store.setTariff(brand, t);
    const card = fares.cardFor(t);
    await store.addEvent(null, { actor: req.user, kind: 'tariff_set', detail: `Tariff${manyBrandsNow() ? ` for ${brandName(firm, brand)}` : ''}: ${card.name}, from ${fares.longDate(card.effective)}` });
    flash(req, 'ok', `${manyBrandsNow() ? `${brandName(firm, brand)} now uses` : 'The fare calculator now uses'} the ${card.zone} zone fare card.`);
    res.redirect(`/settings?tariff=${encodeURIComponent(brand)}#tariff`);
  }));
  app.post('/settings/tariff', requireRole('manager'), wrap(async (req, res) => {
    const brand = companyChoice(req, req.body.brand);
    const r = fares.readTariff(req.body);
    if (r.error) { flash(req, 'warn', `${r.error} Nothing was saved.`); return res.redirect(`/settings?tariff=${encodeURIComponent(brand)}#tariff`); }
    await store.setTariff(brand, r.tariff);
    const t = r.tariff;
    await store.addEvent(null, { actor: req.user, kind: 'tariff_set', detail: `Tariff${manyBrandsNow() ? ` for ${brandName(firm, brand)}` : ''}: hire £${fares.money(t.flagPence)}, £${fares.money(t.perMilePence)} a mile, waiting £${fares.money(t.waitPerMinutePence)} a minute, minimum £${fares.money(t.minimumPence)}, night ${t.nightFrom} to ${t.nightTo} at ${t.nightRate}, Sunday ${t.sundayRate}, bank holiday ${t.holidayRate}, Christmas and New Year ${t.festiveRate}, 6 and 8 seaters ${t.largeRate}` });
    flash(req, 'ok', 'Tariff saved. The fare calculator uses it from now on.');
    res.redirect(`/settings?tariff=${encodeURIComponent(brand)}#tariff`);
  }));

  // ---- The Write worker (Tom, 10 November 2026: "an Ai worker who can
  // draft emails with prompts as well. staff need to be able to draft with
  // outreach, all while using my voice rules"). Staff say what the email is
  // for, the AI drafts it in Tom's voice rules (lib/compose.js), staff edit
  // or guide it, and approving saves it as a draft in the company's mailbox
  // for a person to send. Nothing is sent from the office.
  const compose = require('./lib/compose');
  const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
  const staffName = (u) => u.display_name || u.username;
  const companyOf = (brand) => brandName(firm, brand);
  // A draft is its writer's, and every draft is open to managers and the
  // owner, who see every company.
  // A draft to the council is for managers and owners only, whoever wrote it.
  // A manager set to one company opens that company's drafts only.
  const mayOpenDraft = (user, c) => Boolean(c) && c.status !== 'discarded' && (!compose.isCouncilKind(c.kind) || seesCouncil(user)) && (c.created_by === user.id || (atLeast(user, 'manager') && (seesEveryCompany(user) || user.brand === (c.brand || ''))));
  const loadDraft = wrap(async (req, res, next) => {
    const c = await store.compositionById(Number(req.params.id));
    if (!mayOpenDraft(req.user, c)) return res.status(404).render('missing', { title: 'Not found' });
    req.draft = c;
    next();
  });
  // A new email waits in the connected mailbox only for that mailbox's own
  // company (see office.canHoldNew); with no brand given, whether a mailbox
  // can hold drafts at all.
  const mailboxCanHold = (brand) => office.canHoldNew(brand === undefined ? '' : brand);

  app.get('/write', wrap(async (req, res) => {
    const drafts = await store.compositions(atLeast(req.user, 'manager') ? { council: false, brand: req.portal || undefined } : { userId: req.user.id, council: false });
    res.render('write', { title: 'Write', section: 'write', drafts, kinds: compose.KINDS, relationships: compose.RELATIONSHIPS, ownBrand: scopeFor(req.user) || '', mailboxCanHold: mailboxCanHold() });
  }));
  app.post('/write', wrap(async (req, res) => {
    const b = req.body;
    const kind = compose.isKind(b.kind) ? b.kind : 'new';
    const council = compose.isCouncilKind(kind);
    // An operator never writes to the council, and never learns this route
    // takes it: the same 404 as any page that is not theirs.
    if (council && !seesCouncil(req.user)) return res.status(404).render('missing', { title: 'Not found' });
    const back = council ? '/council#write-to-council' : '/write';
    const relationship = council ? 'formal' : (Object.prototype.hasOwnProperty.call(compose.RELATIONSHIPS, b.relationship) ? b.relationship : 'new');
    const prompt = String(b.prompt || '').trim().slice(0, 2000);
    const toAddress = String(b.to_address || '').trim().slice(0, 200);
    const toName = String(b.to_name || '').replace(/\s+/g, ' ').trim().slice(0, 160);
    const quoted = kind === 'reply' || kind === 'council_reply' ? String(b.quoted || '').trim().slice(0, 6000) : '';
    const own = scopeFor(req.user);
    const brand = own || ((firm.brands || []).some((x) => x.id === String(b.brand || '')) ? String(b.brand) : firm.mailboxBrand);
    if (prompt.length < 5) { flash(req, 'warn', 'Say what the email is for, in a sentence or two.'); return res.redirect(back); }
    if (toAddress && !EMAIL_RE.test(toAddress)) { flash(req, 'warn', 'That email address does not look right. Leave it blank if you do not have it yet.'); return res.redirect(back); }
    if ((kind === 'reply' || kind === 'council_reply') && !quoted) { flash(req, 'warn', kind === 'council_reply' ? "Paste the council's email, so the draft answers it." : 'Paste the email you are replying to, so the draft answers it.'); return res.redirect(back); }
    const row = { brand, kind, relationship, to_name: toName, to_address: toAddress, prompt, quoted, company_name: companyOf(brand) };
    let drafted = null; let note = '';
    if (aiOn()) {
      try { drafted = await compose.draft(row, office.today(), await office.firmFor({ brand }, { council }), { staffName: staffName(req.user) }); } catch (e) {
        console.error('Abacus office: Write worker failed', e.message);
        note = 'The AI could not draft it just now, so it is here to write by hand. Try Guide the AI in a minute.';
      }
    } else note = 'The AI is switched off, so write it here by hand.';
    const blank = `${council ? `Dear ${toName || 'Licensing Team'},` : 'Hello,'}\n\n\n\n${compose.signoff(relationship, staffName(req.user), companyOf(brand))}`;
    const c = await store.insertComposition({ ...row, subject: drafted ? drafted.subject : '', body: drafted ? drafted.body : blank, held_back: drafted ? drafted.heldBack : '', source: drafted ? 'ai' : 'none', actor: req.user });
    await store.addEvent(null, { actor: req.user, kind: 'write_drafted', detail: `${compose.ALL_KINDS[kind]} drafted for ${companyOf(brand)}${toName || toAddress ? ` to ${toName || toAddress}` : ''}` });
    if (note) flash(req, 'warn', note);
    res.redirect(`/write/${c.id}`);
  }));
  app.get('/write/:id', loadDraft, wrap(async (req, res) => {
    res.render('writing', { title: req.draft.subject || 'Draft', section: compose.isCouncilKind(req.draft.kind) ? 'council' : 'write', council: compose.isCouncilKind(req.draft.kind), c: req.draft, kinds: compose.ALL_KINDS, relationships: compose.RELATIONSHIPS, mailboxCanHold: mailboxCanHold(req.draft.brand), companyName: companyOf(req.draft.brand) });
  }));
  const writeAct = (p, fn) => app.post(`/write/:id/${p}`, loadDraft, wrap(async (req, res) => { await fn(req, res); if (!res.headersSent && !res.locals.redirected) res.redirect(`/write/${req.draft.id}`); }));
  // Saving an edit takes an approved draft back to a draft, so what is in
  // the mailbox is always what someone approved.
  const takeEdits = (req) => {
    const f = {};
    if (req.body.subject !== undefined) f.subject = String(req.body.subject).replace(/[\r\n]+/g, ' ').trim().slice(0, 200);
    if (req.body.body !== undefined) f.body = String(req.body.body).slice(0, 8000);
    if (req.body.to_address !== undefined) {
      const a = String(req.body.to_address).trim().slice(0, 200);
      if (a && !EMAIL_RE.test(a)) { const e = new Error('That email address does not look right.'); e.code = 'REFUSED'; throw e; }
      f.to_address = a;
    }
    const changed = Object.keys(f).some((k) => String(f[k]) !== String(req.draft[k]));
    if (changed && req.draft.status === 'approved') { f.status = 'draft'; f.approved_at = null; f.approved_by_name = ''; }
    return changed ? f : {};
  };
  writeAct('save', async (req) => {
    const f = takeEdits(req);
    await store.updateComposition(req.draft.id, f);
    flash(req, 'ok', Object.keys(f).length ? 'Saved.' : 'Nothing had changed.');
  });
  writeAct('guide', async (req) => {
    const f = takeEdits(req);
    const text = String(req.body.guidance || '').trim().slice(0, 1200);
    if (!text) { await store.updateComposition(req.draft.id, f); flash(req, 'warn', 'Say what you want changed.'); return; }
    if (!aiOn()) { await store.updateComposition(req.draft.id, f); flash(req, 'warn', 'The AI is switched off, so change the draft by hand.'); return; }
    const notes = [...(req.draft.guidance || []), text].slice(-6);
    const current = { ...req.draft, ...f, company_name: companyOf(req.draft.brand) };
    let out;
    try { out = await compose.redraft(current, office.today(), await office.firmFor({ brand: req.draft.brand }, { council: compose.isCouncilKind(req.draft.kind) }), { staffName: req.draft.created_by_name || staffName(req.user), notes }); } catch (e) {
      await store.updateComposition(req.draft.id, f);
      flash(req, 'warn', 'The AI could not redraft it just now. Your edits are saved; try again in a minute.');
      return;
    }
    await store.updateComposition(req.draft.id, { ...f, subject: out.subject, body: out.body, held_back: out.heldBack, guidance: notes, source: 'ai', status: 'draft', approved_at: null, approved_by_name: '' });
    flash(req, 'ok', 'Redrafted.');
  });
  writeAct('approve', async (req) => {
    const f = takeEdits(req);
    if (Object.keys(f).length) await store.updateComposition(req.draft.id, f);
    const c = { ...req.draft, ...f };
    if (!String(c.subject || '').trim() || String(c.body || '').trim().length < 10) { flash(req, 'warn', 'It needs a subject and a message before it is approved.'); return; }
    if (mailboxCanHold(c.brand) && !EMAIL_RE.test(c.to_address || '')) { flash(req, 'warn', 'Add the email address it is going to, so it can wait in the mailbox for you to send.'); return; }
    // Claimed first, so two presses make one draft in the mailbox.
    if (!(await store.claimComposition(req.draft.id, staffName(req.user)))) { flash(req, 'warn', 'This is already approved. To change it, edit it and approve the new version.'); return; }
    let draftId = '';
    // The mailbox of the company this email is written for.
    const entry = room.entryForBrand(c.brand);
    const box = entry ? entry.box : mailbox;
    if (entry) {
      try {
        const r = await box.saveNewDraft(c.to_address, c.subject, c.body);
        draftId = String((r && r.draftId) || '');
      } catch (e) {
        if (e.code === 'MAILBOX_REFUSED') { await store.updateComposition(req.draft.id, { approved_at: null, approved_by_name: '' }); flash(req, 'warn', `${box.label} refused it, so nothing was saved: ${e.message}.`); return; }
        await store.updateComposition(req.draft.id, { status: 'approved' }).catch(() => {});
        flash(req, 'warn', `${box.label} did not answer clearly, so the draft may or may not be there. Look in the mailbox drafts. If it is not there, change the email and approve it again.`);
        return;
      }
    }
    await store.updateComposition(req.draft.id, { status: 'approved', mailbox_draft_id: draftId, ...(draftId && entry && entry.id ? { mailbox_id: entry.id } : {}) });
    await store.addEvent(null, { actor: req.user, kind: 'write_approved', detail: `${compose.ALL_KINDS[c.kind]} approved for ${companyOf(c.brand)}${c.to_address ? ` to ${c.to_address}` : ''}${draftId ? `, saved as a draft in ${box.label}` : ''}` });
    flash(req, 'ok', draftId ? `Approved and saved as a draft in ${box.label}. Open the mailbox to send it.` : (mailboxCanHold() ? `Approved. ${companyOf(c.brand)} does not have its own mailbox connected yet, so copy it into that company's email and send it from there.` : 'Approved. No mailbox is connected yet, so copy it into your email and send it from there.'));
  });
  writeAct('discard', async (req, res) => {
    await store.updateComposition(req.draft.id, { status: 'discarded' });
    await store.addEvent(null, { actor: req.user, kind: 'write_discarded', detail: `${compose.ALL_KINDS[req.draft.kind]} for ${companyOf(req.draft.brand)} discarded` });
    flash(req, 'ok', 'Discarded.');
    res.redirect(compose.isCouncilKind(req.draft.kind) ? '/council' : '/write');
  });

  // ---- Connecting the firm's own mailbox (Tom, 10 November 2026: "We
  // need the email api as well"). The owner presses Connect in Settings,
  // signs in to Google as the firm's mailbox, and the token comes straight
  // back here, sealed into the database. It is never shown, so nobody has
  // to copy it into a chat, an email or a variable. Google's answer is
  // checked: a token for any other address is cancelled on the spot.
  // Connecting needs the driver set to gmail, which is Tom's to do in
  // Railway once the data processing agreement is signed.
  const callbackUrl = (req) => `${baseUrl || `${req.protocol}://${req.get('host')}`}/settings/mailbox/callback`;
  const effEnv = () => (mailbox.effectiveEnv ? mailbox.effectiveEnv() : mailboxLib.driverEnv(mailEnv));
  function connectState() {
    const env = effEnv();
    const blockers = [];
    if (mailboxLib.driverName(mailEnv) !== 'gmail') blockers.push('ABACUS_OFFICE_MAIL_DRIVER is not gmail (set it only once the data processing agreement is signed)');
    if (!mailboxLib.expectedAddress(mailEnv)) blockers.push('ABACUS_OFFICE_MAILBOX_ADDRESS, the bookings mailbox\'s own address');
    gmailConnect.missing(env).forEach((v) => blockers.push(`the Google client ${/SECRET/.test(v) ? 'secret' : 'ID'} (in the form above)`));
    if (!secretBox.available(mailEnv)) blockers.push(`ABACUS_OFFICE_TOKEN_KEY (${secretBox.MIN_KEY} characters or more), which seals the token`);
    const stored = mailbox.stored ? mailbox.stored() : { connected: false };
    return { ready: blockers.length === 0, blockers, stored, driverGmail: mailboxLib.driverName(mailEnv) === 'gmail', keyReady: secretBox.available(mailEnv), clientInRailway: Boolean(String(mailboxLib.driverEnv(mailEnv).TAXI_OFFICE_GMAIL_CLIENT_SECRET || '').trim()), address: mailboxLib.expectedAddress(mailEnv), redirectUri: '/settings/mailbox/callback', envToken: Boolean(String(env.TAXI_OFFICE_GMAIL_REFRESH_TOKEN || '').trim()) };
  }
  app.get('/settings/mailbox/connect', requireRole('owner'), wrap(async (req, res) => {
    const c = connectState();
    if (!c.ready) { flash(req, 'warn', `The mailbox cannot be connected yet. Still needed: ${c.blockers.join('; ')}.`); return res.redirect('/settings#mailbox'); }
    const state = crypto.randomBytes(24).toString('hex');
    req.session.mailboxConnectState = state;
    delete req.session.mailboxConnectId;
    res.redirect(gmailConnect.authorizeUrl({ env: effEnv(), redirectUri: callbackUrl(req), state, loginHint: c.address }));
  }));
  app.get('/settings/mailbox/callback', requireRole('owner'), wrap(async (req, res) => {
    const expected = req.session.mailboxConnectState;
    delete req.session.mailboxConnectState;
    const addedId = Number(req.session.mailboxConnectId) || 0;
    delete req.session.mailboxConnectId;
    const back = (tone, message) => { flash(req, tone, message); res.redirect('/settings#mailbox'); };
    // A mailbox added in Settings comes back to the same address, so the
    // firm's Google client needs one redirect URI however many it connects.
    if (addedId) return finishAdded(req, addedId, expected, back);
    const c = connectState();
    if (!c.ready) return back('warn', `The mailbox cannot be connected yet. Still needed: ${c.blockers.join('; ')}.`);
    if (req.query.error) return back('warn', `Google did not connect it: ${String(req.query.error).slice(0, 100)}.`);
    if (!expected || req.query.state !== expected) return back('warn', 'That could not be checked as the connection you started. Start again from Settings, in an ordinary browser window.');
    if (typeof req.query.code !== 'string' || !req.query.code) return back('warn', 'Google did not send back what it should. Start again.');
    const result = await gmailConnect.finish({ env: effEnv(), code: req.query.code, redirectUri: callbackUrl(req), expected: c.address, fetch: fetchImpl, mailboxName: 'the bookings mailbox' });
    if (!result.ok) {
      console.warn(`Abacus office: mailbox connection refused: ${result.message}`);
      await store.addEvent(null, { actor: req.user, kind: 'mailbox_refused', detail: `Mailbox connection refused${result.account ? ` (${result.account})` : ''}` });
      return back('warn', result.message);
    }
    await store.setSetting(mailboxLib.STORED.token, secretBox.seal(result.refreshToken, mailEnv));
    await store.setSetting(mailboxLib.STORED.account, result.account);
    await store.setSetting(mailboxLib.STORED.by, req.user.display_name || req.user.username);
    await store.setSetting(mailboxLib.STORED.at, new Date().toISOString());
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_connected', detail: `Mailbox ${result.account} connected` });
    console.log(`Abacus office: mailbox ${result.account} connected from Settings by ${req.user.username}; token sealed in the database`);
    await room.reload();
    lastSync = 0;
    back('ok', `${result.account} is connected. The inbox fills from it within a couple of minutes, and replies are saved there as drafts. Nothing is sent from the office.`);
  }));
  app.post('/settings/mailbox/client', requireRole('owner'), wrap(async (req, res) => {
    const id = String(req.body.client_id || '').trim();
    const secret = String(req.body.client_secret || '').trim();
    if (!secretBox.available(mailEnv)) { flash(req, 'warn', 'The server is not ready to keep a secret yet (ABACUS_OFFICE_TOKEN_KEY). Nothing was saved.'); return res.redirect('/settings#mailbox'); }
    if (!/^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(id)) { flash(req, 'warn', 'That does not look like a Google client ID. It ends .apps.googleusercontent.com. Nothing was saved.'); return res.redirect('/settings#mailbox'); }
    if (!/^[A-Za-z0-9_-]{20,80}$/.test(secret)) { flash(req, 'warn', 'That does not look like a Google client secret. Copy it again from Google Cloud. Nothing was saved.'); return res.redirect('/settings#mailbox'); }
    await store.setSetting(mailboxLib.CLIENT.id, id);
    await store.setSetting(mailboxLib.CLIENT.secret, secretBox.seal(secret, mailEnv));
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_client_saved', detail: 'Google client details saved for the mailbox connection' });
    await room.reload();
    flash(req, 'ok', 'Saved. The secret is sealed and is not shown again. Now press Connect the mailbox.');
    res.redirect('/settings#mailbox');
  }));
  app.post('/settings/mailbox/disconnect', requireRole('owner'), wrap(async (req, res) => {
    const sealed = await store.setting(mailboxLib.STORED.token);
    const token = sealed ? secretBox.open(sealed, mailEnv) : null;
    if (token) {
      // Cancel it at Google too, so the old token is useless wherever it is.
      try { await fetchImpl('https://oauth2.googleapis.com/revoke', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ token }).toString() }); } catch { /* best effort */ }
    }
    for (const k of Object.values(mailboxLib.STORED)) await store.setSetting(k, '');
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_disconnected', detail: 'Mailbox disconnected' });
    await room.reload();
    flash(req, 'ok', 'The mailbox is disconnected and its token cancelled at Google. Nothing more is read from it.');
    res.redirect('/settings#mailbox');
  }));

  // ---- A mailbox per company, and more later (Tom, 27 November 2026:
  // "each company might have multiple inboxes"; ".com .co.uk .net etc can
  // all go into one company email box. We can create more down the line").
  // The owner adds a mailbox, ties it to a company and connects it by
  // signing in to Google as that address; the token comes straight back
  // here, sealed. From that moment its emails arrive as that company's,
  // and nothing received before it is taken in. Only with the server's
  // driver set to gmail, which is Tom's to do once the data processing
  // agreement is signed.
  // The Google client for a mailbox added in Settings: Railway's first, then
  // what the owner saved, whatever the server's own driver is.
  async function googleEnv() {
    const e = mailboxLib.driverEnv(mailEnv);
    const fill = (k, v) => { if (!String(e[k] || '').trim() && v) e[k] = v; };
    const sealed = await store.setting(mailboxLib.CLIENT.secret).catch(() => '');
    fill('TAXI_OFFICE_GMAIL_CLIENT_ID', await store.setting(mailboxLib.CLIENT.id).catch(() => ''));
    fill('TAXI_OFFICE_GMAIL_CLIENT_SECRET', sealed ? (secretBox.open(sealed, mailEnv) || '') : '');
    return e;
  }
  // What stands between each provider and a Connect button.
  async function addedState() {
    const server = mailboxLib.driverName(mailEnv);
    const common = [];
    if (!room.open) common.push('the server is not set to read real mailboxes (ABACUS_OFFICE_MAIL_DRIVER is not outlook or gmail; it is set only once the data processing agreement is signed)');
    if (!secretBox.available(mailEnv)) common.push(`ABACUS_OFFICE_TOKEN_KEY (${secretBox.MIN_KEY} characters or more), which seals the sign-in`);
    const ms = await microsoftClient(store, mailEnv);
    const g = await googleEnv();
    const outlookBlockers = [...common, ...graphMailbox.missing(ms).map((m) => `${m} of the firm's Microsoft app (in the form above)`)];
    const gmailBlockers = [...common, ...gmailConnect.missing(g).map((v) => `the Google client ${/SECRET/.test(v) ? 'secret' : 'ID'} (in the form above)`)];
    return {
      open: room.open, keyReady: secretBox.available(mailEnv), list: room.added(), defaultProvider: server === 'gmail' ? 'gmail' : 'outlook', providers: PROVIDERS,
      outlook: { ready: outlookBlockers.length === 0, blockers: outlookBlockers, saved: ms.fromSettings, inRailway: ms.inRailway, tenant: ms.tenant, clientId: ms.clientId },
      gmail: { ready: gmailBlockers.length === 0, blockers: gmailBlockers, saved: Boolean(String(g.TAXI_OFFICE_GMAIL_CLIENT_ID || '').trim() && String(g.TAXI_OFFICE_GMAIL_CLIENT_SECRET || '').trim()), inRailway: Boolean(String(mailboxLib.driverEnv(mailEnv).TAXI_OFFICE_GMAIL_CLIENT_SECRET || '').trim()) },
      ms, googleEnv: g
    };
  }
  // The firm's Microsoft app registration, typed in by the owner so its
  // secret never travels by email or chat. The secret is sealed.
  app.post('/settings/mailbox/microsoft', requireRole('owner'), wrap(async (req, res) => {
    const back = (tone, message) => { flash(req, tone, message); res.redirect('/settings#mailbox'); };
    const tenant = String(req.body.tenant_id || '').trim();
    const id = String(req.body.client_id || '').trim();
    const secret = String(req.body.client_secret || '').trim();
    if (!secretBox.available(mailEnv)) return back('warn', 'The server is not ready to keep a secret yet (ABACUS_OFFICE_TOKEN_KEY). Nothing was saved.');
    if (!graphMailbox.validTenant(tenant)) return back('warn', 'That does not look like a tenant ID. It is on the app\'s Overview page in Microsoft Entra, as Directory (tenant) ID. Nothing was saved.');
    if (!graphMailbox.validClientId(id)) return back('warn', 'That does not look like a client ID. It is on the app\'s Overview page in Microsoft Entra, as Application (client) ID. Nothing was saved.');
    if (!graphMailbox.validSecret(secret)) return back('warn', 'That does not look like a client secret. Copy its Value, not its Secret ID, when Microsoft first shows it. Nothing was saved.');
    await store.setSetting(MS_CLIENT.tenant, tenant);
    await store.setSetting(MS_CLIENT.id, id);
    await store.setSetting(MS_CLIENT.secret, secretBox.seal(secret, mailEnv));
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_client_saved', detail: 'Microsoft app details saved for the mailbox connection' });
    await room.reload();
    back('ok', 'Saved. The secret is sealed and is not shown again. Now add a mailbox, or press Connect beside one.');
  }));
  const revokeAtGoogle = async (sealed) => {
    const token = sealed ? secretBox.open(sealed, mailEnv) : null;
    if (!token) return;
    try { await fetchImpl('https://oauth2.googleapis.com/revoke', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ token }).toString() }); } catch { /* best effort */ }
  };
  const loadAdded = wrap(async (req, res, next) => {
    const row = /^\d{1,9}$/.test(req.params.id) ? await store.mailboxById(Number(req.params.id)) : null;
    if (!row || !room.open) return res.status(404).render('missing', { title: 'Not found', section: '' });
    req.added = row;
    next();
  });
  app.post('/settings/mailboxes', requireRole('owner'), wrap(async (req, res) => {
    const back = (tone, message) => { flash(req, tone, message); res.redirect('/settings#mailbox'); };
    if (!room.open) return back('warn', 'Mailboxes cannot be added yet. The server is not set to read real mailboxes.');
    const address = String(req.body.address || '').trim().toLowerCase();
    const st = await addedState();
    const provider = Object.prototype.hasOwnProperty.call(PROVIDERS, String(req.body.provider || '')) ? String(req.body.provider) : st.defaultProvider;
    const brands = firm.brands || [];
    const brand = brands.some((b) => b.id === String(req.body.brand || '')) ? String(req.body.brand) : (brands.length === 1 ? brands[0].id : '');
    if (!EMAIL_RE.test(address) || address.length > 200) return back('warn', 'That email address does not look right. Nothing was added.');
    if (brands.length > 1 && !brand) return back('warn', 'Choose which company this mailbox is for. Nothing was added.');
    if (address === mailboxLib.expectedAddress(mailEnv)) return back('warn', `${address} is already the mailbox set on the server. Nothing was added.`);
    const row = await store.addMailbox({ brand, address, by: staffName(req.user), provider });
    if (!row) return back('warn', `${address} is already in the list. Nothing was added.`);
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_added', detail: `${PROVIDERS[provider]} mailbox ${address} added for ${brandName(firm, brand) || 'the firm'}` });
    await room.reload();
    back('ok', `${address} added for ${brandName(firm, brand) || 'the firm'}. Now press Connect beside it and sign in to ${provider === 'outlook' ? 'Microsoft as that address, or as someone who has access to it' : 'Google as that address'}.`);
  }));
  app.get('/settings/mailboxes/:id/connect', requireRole('owner'), loadAdded, wrap(async (req, res) => {
    const st = await addedState();
    const outlook = req.added.provider === 'outlook';
    const mine = outlook ? st.outlook : st.gmail;
    if (!mine.ready) { flash(req, 'warn', `The mailbox cannot be connected yet. Still needed: ${mine.blockers.join('; ')}.`); return res.redirect('/settings#mailbox'); }
    const state = crypto.randomBytes(24).toString('hex');
    req.session.mailboxConnectState = state;
    req.session.mailboxConnectId = req.added.id;
    res.redirect(outlook
      ? graphMailbox.authorizeUrl({ tenant: st.ms.tenant, clientId: st.ms.clientId, redirectUri: callbackUrl(req), state, loginHint: req.added.address })
      : gmailConnect.authorizeUrl({ env: st.googleEnv, redirectUri: callbackUrl(req), state, loginHint: req.added.address }));
  }));
  async function finishAdded(req, id, expected, back) {
    const row = await store.mailboxById(id);
    const st = await addedState();
    if (!row) return back('warn', 'That mailbox is no longer in the list. Add it again.');
    const outlook = row.provider === 'outlook';
    const mine = outlook ? st.outlook : st.gmail;
    if (!mine.ready) return back('warn', `The mailbox cannot be connected yet. Still needed: ${mine.blockers.join('; ')}.`);
    if (req.query.error) return back('warn', `${outlook ? 'Microsoft' : 'Google'} did not connect it: ${String(req.query.error_description || req.query.error).slice(0, 160)}.`);
    if (!expected || req.query.state !== expected) return back('warn', 'That could not be checked as the connection you started. Start again from Settings, in an ordinary browser window.');
    if (typeof req.query.code !== 'string' || !req.query.code) return back('warn', `${outlook ? 'Microsoft' : 'Google'} did not send back what it should. Start again.`);
    // Google is asked which address the new token opens, and any other than
    // this mailbox's own is refused and its token cancelled on the spot.
    // Microsoft is asked to open this mailbox with the new sign-in, and a
    // person who cannot open it is refused and nothing of theirs is kept.
    const result = outlook
      ? await graphMailbox.finish({ tenant: st.ms.tenant, clientId: st.ms.clientId, clientSecret: st.ms.clientSecret, code: req.query.code, redirectUri: callbackUrl(req), mailbox: row.address, fetch: fetchImpl })
      : await gmailConnect.finish({ env: st.googleEnv, code: req.query.code, redirectUri: callbackUrl(req), expected: row.address, fetch: fetchImpl, mailboxName: 'the mailbox' });
    if (!result.ok) {
      console.warn(`Abacus office: mailbox connection refused: ${result.message}`);
      await store.addEvent(null, { actor: req.user, kind: 'mailbox_refused', detail: `Mailbox connection refused for ${row.address}${result.account || result.signedInAs ? ` (${result.account || result.signedInAs})` : ''}` });
      return back('warn', result.message);
    }
    const first = !row.start_at;
    await store.connectMailbox(row.id, { token: secretBox.seal(result.refreshToken, mailEnv), by: staffName(req.user), at: new Date(), signedInAs: outlook ? result.signedInAs : '' });
    const through = outlook && result.signedInAs && result.signedInAs !== row.address ? `, signed in as ${result.signedInAs}` : '';
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_connected', detail: `Mailbox ${row.address} connected for ${brandName(firm, row.brand) || 'the firm'}${through}` });
    room.forget(row.id);
    console.log(`Abacus office: mailbox ${row.address} (${row.brand || 'every company'}) connected from Settings by ${req.user.username}; token sealed in the database`);
    await room.reload();
    lastSync = 0;
    back('ok', `${row.address} is connected. ${first ? 'Emails that arrive from now on come into the inbox within a couple of minutes; nothing from before today is brought in.' : 'Its emails come into the inbox within a couple of minutes.'} Replies are saved there as drafts. Nothing is sent from the office.`);
  }
  // Google lets a token be cancelled from here. Microsoft does not: its
  // saved sign-in is deleted from the office, and the firm's Microsoft
  // administrator can withdraw the app's access as well.
  const goneWords = (row) => (row.provider === 'outlook' ? 'its saved sign-in deleted from the office' : 'its token cancelled at Google');
  app.post('/settings/mailboxes/:id/disconnect', requireRole('owner'), loadAdded, wrap(async (req, res) => {
    if (req.added.provider !== 'outlook') await revokeAtGoogle(req.added.token);
    await store.disconnectMailbox(req.added.id);
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_disconnected', detail: `Mailbox ${req.added.address} disconnected` });
    room.forget(req.added.id);
    await room.reload();
    flash(req, 'ok', `${req.added.address} is disconnected and ${goneWords(req.added)}. Nothing more is read from it. Its emails stay in the office.`);
    res.redirect('/settings#mailbox');
  }));
  app.post('/settings/mailboxes/:id/company', requireRole('owner'), loadAdded, wrap(async (req, res) => {
    const brand = (firm.brands || []).some((b) => b.id === String(req.body.brand || '')) ? String(req.body.brand) : '';
    if (!brand) { flash(req, 'warn', 'Choose a company. Nothing was changed.'); return res.redirect('/settings#mailbox'); }
    await store.setMailboxBrand(req.added.id, brand);
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_company', detail: `Mailbox ${req.added.address} now feeds ${brandName(firm, brand)}` });
    await room.reload();
    flash(req, 'ok', `${req.added.address} now feeds ${brandName(firm, brand)}. Emails already in the office stay where they are.`);
    res.redirect('/settings#mailbox');
  }));
  app.post('/settings/mailboxes/:id/remove', requireRole('owner'), loadAdded, wrap(async (req, res) => {
    if (req.added.provider !== 'outlook') await revokeAtGoogle(req.added.token);
    await store.removeMailbox(req.added.id);
    await store.addEvent(null, { actor: req.user, kind: 'mailbox_removed', detail: `Mailbox ${req.added.address} removed` });
    room.forget(req.added.id);
    await room.reload();
    flash(req, 'ok', `${req.added.address} is removed and ${goneWords(req.added)}. Its emails stay in the office; a reply to one of them is now copied out by hand.`);
    res.redirect('/settings#mailbox');
  }));

  app.use((req, res) => res.status(404).render('missing', { title: 'Not found' }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err && err.code === 'EBADCSRFTOKEN') {
      // The sign-in form sent twice (a phone's password filler and a tap, as
      // on Tom's own sign-ins): the first one signed them in, so go on to
      // the office. Anyone not signed in lands on a fresh sign-in page.
      if (req.method === 'POST' && req.path === '/login') return res.redirect('/');
      return res.status(403).render('missing', { title: 'This page had been open too long', keepTyped: true, message: 'The office did not take that, and nothing was changed. Go back to the page you were on and try again. Anything you typed there is put back for you.' });
    }
    console.error('Abacus office error:', err);
    res.status(500).render('missing', { title: 'Something went wrong', keepTyped: true, message: 'Something went wrong on our side, and what you sent may not have been saved. Go back to the page you were on and check. Anything you typed there is put back for you.' });
  });

  return { app, store, office, room };
}

function safeNext(n) {
  const s = String(n || '');
  return /^\/(?!\/)[A-Za-z0-9/_\-?=&.%]*$/.test(s) ? s : '/';
}

module.exports = { createApp, safeNext };
