// Taxi Office Check, /taxi-and-private-hire-operators/office-check
// (1 December 2026). Tom: "score card marketing? would it help?", then
// "taxi". A two minute check for taxi operators, built as the page an advert
// or an outreach email points at. What is pinned:
//   - the rules: eight questions, a result worked out from the answers and
//     nothing else, banded on the figure the visitor sees;
//   - the wording: every "what helps" line is a claim the office workspace
//     page already makes, the proof line is that page's own, and there is no
//     price, no invented figure and none of the Brand OS banned language;
//   - hidden until Tom releases it: noindex twice, out of the sitemap and
//     the navigation, linked from no other page;
//   - over HTTP (gated): one anonymous row per completion, the score worked
//     out on the server, no contact details and no email.

const { test, describe, before, after } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn, execFileSync } = require('node:child_process');
const ejs = require('ejs');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const emitted = (p) => read(p).replace(/<%#[\s\S]*?%>/g, '');

const check = require('../lib/taxiOfficeCheck');
const { TAXI_OFFICE_CHECK_PATH, COMPLETE_PATH, LEAD_KIND, TAXI_DEMO_STAFF_PORTAL, GOOGLE_ADVERT_TAG, FACEBOOK_ADVERT_TAG } = require('../routes/taxiOfficeCheck');
const { TAXI_WORKSPACE_PATH, TAXI_WORKSPACE_CONTACT } = require('../routes/taxiWorkspace');

const PATH = '/taxi-and-private-hire-operators/office-check';
const VIEW = 'views/taxi-office-check.ejs';
const ROUTE = 'routes/taxiOfficeCheck.js';
const LIB = 'lib/taxiOfficeCheck.js';

// What the route passes for the Evidence section in a test render.
const BUILT_HREF = '/evidence#builtproof';

const visibleText = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');

function renderBody() {
  const src = emitted(VIEW).replace(/<%-\s*include\([^)]*\)\s*%>/g, '');
  const html = ejs.render(src, {
    theme: { vars: {} }, nonce: 'n', csrfToken: 't', navPages: [], content: {},
    check: check.pageData(), proof: check.PROOF, completePath: COMPLETE_PATH,
    workspacePath: TAXI_WORKSPACE_PATH, staffPortalPath: TAXI_DEMO_STAFF_PORTAL, builtProofHref: BUILT_HREF,
    pageContact: TAXI_WORKSPACE_CONTACT
  });
  return html.slice(html.indexOf('<body>'));
}

// Every string a visitor can be shown by the rules.
function everyWord() {
  const out = [check.NAME, check.PROOF, check.ALL_COVERED_TEXT];
  for (const q of check.QUESTIONS) { out.push(q.area, q.question, q.help); for (const o of q.options) out.push(o.text); }
  for (const b of check.BANDS) out.push(b.heading, b.text);
  for (const s of check.STATES) out.push(s.label);
  return out;
}

test('eight questions, each with a covered answer first and an answer that rests on memory', () => {
  assert.strictEqual(check.QUESTIONS.length, 8);
  assert.strictEqual(check.MAX_SCORE, 16);
  const ids = new Set();
  for (const q of check.QUESTIONS) {
    assert.ok(q.id && !ids.has(q.id), `duplicate or missing id ${q.id}`);
    ids.add(q.id);
    assert.ok(q.question.endsWith('?'), `${q.id}: not a question`);
    assert.ok(q.options.length >= 3 && q.options.length <= 4, `${q.id}: ${q.options.length} options`);
    assert.strictEqual(q.options[0].score, 0, `${q.id}: the first answer is not the covered one`);
    assert.ok(q.options.some((o) => o.score === 2), `${q.id}: no answer rests on memory`);
    for (const o of q.options) assert.ok([0, 1, 2].includes(o.score), `${q.id}: score ${o.score}`);
    assert.ok(q.help && q.help.endsWith('.'), `${q.id}: no help line`);
  }
});

test('the result is worked out from the answers and from nothing else', () => {
  const all = (n) => check.QUESTIONS.map(() => n);
  const best = check.scoreAnswers(all(0));
  assert.deepStrictEqual([best.score, best.covered, best.total], [0, 8, 8]);
  assert.strictEqual(best.text, check.ALL_COVERED_TEXT, 'a full result still says "what is left is below"');
  assert.ok(best.rows.every((r) => r.help === ''), 'a covered area carries a line about the workspace');

  const worst = check.scoreAnswers(all(2));
  assert.deepStrictEqual([worst.score, worst.covered], [16, 0]);
  assert.strictEqual(worst.band.key, 'memory');
  assert.ok(worst.rows.every((r) => r.help && r.state === 'memory'));

  // "We do not take bookings by email" is not a gap.
  const noEmail = check.scoreAnswers([3, 0, 0, 0, 0, 0, 0, 0]);
  assert.deepStrictEqual([noEmail.score, noEmail.covered], [0, 8]);

  // Anything that is not eight valid answers is refused, never scored.
  for (const bad of [null, undefined, 'x', [], all(0).slice(1), all(0).concat(0), [9, 0, 0, 0, 0, 0, 0, 0],
    [-1, 0, 0, 0, 0, 0, 0, 0], ['0', 0, 0, 0, 0, 0, 0, 0], [0.5, 0, 0, 0, 0, 0, 0, 0], [0, 3, 0, 0, 0, 0, 0, 0]]) {
    assert.strictEqual(check.scoreAnswers(bad), null, `scored ${JSON.stringify(bad)}`);
  }
});

test('the heading follows the figure the visitor sees, at every count', () => {
  // The first build banded on the total score, and "2 of 8 covered" could be
  // headed "Most of it works".
  const withCovered = (n) => check.QUESTIONS.map((q, i) => (i < n ? 0 : 1));
  const keys = [];
  for (let n = 0; n <= 8; n += 1) {
    const r = check.scoreAnswers(withCovered(n));
    assert.strictEqual(r.covered, n);
    keys.push(r.band.key);
  }
  assert.deepStrictEqual(keys, ['memory', 'memory', 'memory', 'some', 'some', 'some', 'most', 'most', 'most']);
  assert.ok(!check.BANDS.some((b) => /most of it works/i.test(b.heading)));
});

test('the line for the message box names the areas and nothing the visitor typed', () => {
  const r = check.scoreAnswers([2, 1, 0, 2, 1, 0, 2, 1]);
  assert.strictEqual(check.summaryLine(r),
    'Taxi Office Check: 2 of 8 covered. Rests on memory: Emailed bookings, Jobs booked twice, Customer emails. Depends on who is in: Catching mistakes, Complaints, The office without you.');
  assert.strictEqual(check.summaryLine(check.scoreAnswers(check.QUESTIONS.map(() => 0))), 'Taxi Office Check: 8 of 8 covered.');
  assert.strictEqual(check.summaryLine(null), '');
});

test('every "what helps" line is a claim the office workspace page already makes', () => {
  const workspace = visibleText(emitted('views/taxi-workspace.ejs')).toLowerCase();
  const operators = visibleText(emitted('views/taxi-operators.ejs')).toLowerCase();
  const claims = {
    email_bookings: [workspace, 'that arrives by email is checked against the job in your dispatch system'],
    who_finds_out: [workspace, 'when something does not match, your controllers see it before the car is sent.'],
    changes: [workspace, 'a change or cancellation the customer asked for that has not been made in dispatch'],
    booked_twice: [workspace, 'the same job booked twice, which usually happens when a customer rings and emails'],
    complaints: [workspace, 'logs every complaint and pulls the job from dispatch, so the reply is based on what happened.'],
    licensing: [workspace, 'every badge, plate, mot and insurance date in one register and flags what is due.'],
    customer_emails: [workspace, 'looking up the journey in dispatch when the answer is there'],
    without_you: [operators, 'commercial review starts']
  };
  for (const q of check.QUESTIONS) {
    const [page, phrase] = claims[q.id] || [];
    assert.ok(phrase, `${q.id}: no claim recorded for it in this test`);
    assert.ok(page.includes(phrase), `${q.id}: the page it leans on no longer says "${phrase}"`);
    assert.ok(q.help.toLowerCase().includes(phrase), `${q.id}: the help line has drifted from the page's wording`);
  }
  // A controller approves every booking change (Tom, 19/10/2026), and someone
  // in the office decides what goes out.
  assert.ok(/a controller approves every change/.test(check.QUESTIONS[0].help));
  assert.ok(/someone in your office decides what goes out/.test(check.QUESTIONS.find((q) => q.id === 'customer_emails').help));
  // The proof is the workspace page's own sentence about Tom's firm.
  const sentence = 'Most of the mistakes that cost it money started in the office, with an email read too fast or a date nobody was watching.';
  assert.ok(check.PROOF.includes(sentence));
  assert.ok(visibleText(emitted('views/taxi-workspace.ejs')).includes(sentence), 'the workspace page no longer carries the proof sentence');
  assert.ok(check.PROOF.includes('Abacus and Falmouth Taxis') && check.PROOF.includes('nearly twenty years'));
});

test('no price, no invented figure, none of the banned language', () => {
  const words = everyWord();
  const body = visibleText(renderBody());
  for (const text of words.concat(body)) {
    assert.ok(!/[–—]/.test(text), `a dash in: ${text.slice(0, 80)}`);
    assert.ok(!/£|\bper cent\b|%/.test(text), `a price or a percentage in: ${text.slice(0, 80)}`);
    assert.ok(!/\b(solutions?|synergy|leverage|empower|journey(?! in dispatch)|holistic|tailored|bespoke|coach|transformational|world class|unlock)\b/i.test(text), `banned word in: ${text.slice(0, 80)}`);
    assert.ok(!/firefight|fire ?fight|putting out fires|burning platform/i.test(text), `fire language in: ${text.slice(0, 80)}`);
    assert.ok(!/\b(failing|broken|badly run|disorganised|chaos|chaotic)\b/i.test(text), `tells an owner their office is failing: ${text.slice(0, 80)}`);
    assert.ok(!/\bI\b(?! could not be away)/.test(text.replace(/calls to me/g, '')), `first person outside an answer: ${text.slice(0, 80)}`);
  }
  // The only numbers in the rules' wording are none at all: no count of lost
  // bookings, no money, no error rate.
  for (const text of words) assert.ok(!/\d/.test(text), `a figure in: ${text}`);
  // On the page itself the only figures are the 15 minute walk through.
  const figures = (body.match(/\d[\d,.]*/g) || []).filter((n) => n !== '15');
  assert.deepStrictEqual(figures, [], `figures on the page: ${figures.join(', ')}`);
  // The questions and the result still never name AI. The one place the page
  // does is the opening sentence Tom approved on 7 December 2026 (next test).
  assert.ok(!/\bAI\b/.test(words.join(' ')), 'a question or a result line names AI');
});

// Tom, 7 December 2026, approved with the Google advert that sends visitors
// here: one sentence on the opening screen, word for word. It is the only
// place the page names AI, and each half is a claim the office workspace page
// already makes.
const WORKSPACE_SENTENCE = 'Once connected to your booking inbox, the AI office worker checks emails against dispatch as they arrive, day or night. A controller approves every change.';

// Tom, 7 December 2026: "we need to link into tidecars in a way surely?",
// then that the proof is wider than the taxi demo (our own workspace, Scott,
// World Student Advisors, a client office). The result screen keeps its two
// links and gains one, to the public "Built and in use" section on Evidence.
// Nothing is linked from the opening screen, so a visitor is not sent away
// before they start, and the check itself names no client and makes no claim
// about the other workspaces.
test('the result links to the taxi workspace page, the public demo page and the built section on Evidence, and nowhere that needs a login', () => {
  const body = renderBody();
  const main = body.slice(body.indexOf('<main>'), body.indexOf('</main>'));
  const result = main.slice(main.indexOf('id="tc-result"'));
  const links = Array.from(result.matchAll(/<p class="tc-next-links">([\s\S]*?)<\/p>/g))[0][1];
  const pairs = Array.from(links.matchAll(/<a class="tc-link" href="([^"]+)"[^>]*>([^<]+)<\/a>/g)).map((m) => [m[1], m[2]]);
  assert.deepStrictEqual(pairs, [
    [TAXI_WORKSPACE_PATH, 'See the office workspace'],
    [TAXI_DEMO_STAFF_PORTAL, 'See it working in our demo office'],
    [BUILT_HREF, 'See other workspaces we have built']
  ]);
  assert.strictEqual(TAXI_DEMO_STAFF_PORTAL, '/taxi-demo/staff-portal');
  // The route reads the section's address from the Evidence page, and falls
  // back to the page itself.
  const route = read(ROUTE);
  assert.ok(/builtProofHref: builtProofHref \|\| '\/evidence'/.test(route));
  assert.ok(/const builtProofHref = builtProofSection \? `\/evidence#\$\{builtProofSection\}` : '\/evidence';/.test(read('lib/navShell.js')));
  // No way out of the opening screen but the Start button.
  const intro = main.slice(main.indexOf('id="tc-intro"'), main.indexOf('id="tc-quiz"'));
  assert.ok(!/<a\b/.test(intro), 'a link on the opening screen');
  // Nothing behind a login, and no client or other workspace named on the check.
  for (const gated of ['/taxi-demo/office', '/workspace"', '/scott', 'a2bstaff', '/login']) assert.ok(!main.includes(gated), `the check links to ${gated}`);
  assert.ok(!/A2B|Abacus office|World Student Advisors|Scott's|Coastline/i.test(visibleText(main).replace(check.PROOF, '').replace(/Abacus and Falmouth Taxis/g, '')), 'the check names a client or another workspace');
});

test('the opening screen carries the approved sentence about the workspace, once, and AI is named nowhere else', () => {
  const body = renderBody();
  const main = body.slice(body.indexOf('<main>'), body.indexOf('</main>'));
  const text = visibleText(main);
  assert.strictEqual(text.split(WORKSPACE_SENTENCE).length - 1, 1, 'the approved sentence is missing, reworded or repeated');
  const intro = main.slice(main.indexOf('id="tc-intro"'), main.indexOf('id="tc-quiz"'));
  assert.ok(visibleText(intro).includes(WORKSPACE_SENTENCE), 'the sentence is not on the opening screen');
  assert.ok(intro.indexOf('data-workspace-line') < intro.indexOf('id="tc-start"'), 'the sentence sits below the Start button');
  assert.ok(!/\bAI\b/.test(text.replace(WORKSPACE_SENTENCE, '')), 'the page names AI outside the approved sentence');
  // It promises nothing absolute and no figure.
  assert.ok(!/24\/7|never|no mistakes|every mistake|\d/i.test(WORKSPACE_SENTENCE));
  // The workspace page says the same two things in its own words.
  const workspace = visibleText(emitted('views/taxi-workspace.ejs'));
  assert.ok(workspace.includes('checks each one against the job in dispatch'), 'the workspace page no longer says bookings are checked against dispatch');
  assert.ok(workspace.includes('A controller approves every change.'), 'the workspace page no longer says a controller approves every change');
  assert.ok(/\bAI\b/.test(workspace), 'the workspace page no longer names AI');
});

test('the page at rest: the intro, one button, the existing enquiry form', () => {
  const body = renderBody();
  const text = visibleText(body);
  assert.ok(text.includes('Where do mistakes get through in your office?'));
  assert.ok(text.includes('Eight questions') && text.includes('About two minutes') && text.includes('No email asked for'));
  assert.ok(text.includes('owned and ran Abacus and Falmouth Taxis in Cornwall for nearly twenty years'));
  assert.ok(/<section class="tc-screen" id="tc-intro"[^>]*>/.test(body) && !/id="tc-intro"[^>]*hidden/.test(body), 'the intro is hidden at rest');
  assert.ok(/id="tc-quiz"[^>]*hidden/.test(body) && /id="tc-result"[^>]*hidden/.test(body), 'a later screen shows at rest');
  // One main action on the result, the form, in the workspace page's words.
  assert.ok(body.includes('<a href="#conversation" class="btn btn-primary" id="tc-cta">Book a 15 minute walk through</a>'));
  assert.strictEqual((body.match(/class="btn btn-primary"/g) || []).length, 2, 'more than the Start button and the one call to action');
  assert.ok(body.includes(`href="${TAXI_WORKSPACE_PATH}"`) && body.includes(`href="${TAXI_DEMO_STAFF_PORTAL}"`));
  assert.ok(!body.includes('/taxi-demo/office'), 'the page links to the demo office login');
  // The questions reach the page as data, never as script.
  const data = body.match(/<script type="application\/json" id="tc-data">([\s\S]*?)<\/script>/);
  assert.ok(data, 'no question data on the page');
  const parsed = JSON.parse(data[1]);
  assert.deepStrictEqual(parsed.check, JSON.parse(JSON.stringify(check.pageData())));
  assert.strictEqual(parsed.completePath, COMPLETE_PATH);
  assert.ok(!/style="/.test(body), 'an inline style attribute, which the CSP refuses');
  // The form wording is the workspace page's, unchanged.
  const route = read(ROUTE);
  assert.ok(/pageContact: \{ \.\.\.pageContact, \.\.\.TAXI_WORKSPACE_CONTACT \}/.test(route));
});

test('the browser works the result out by the same rules', () => {
  const view = emitted(VIEW);
  assert.ok(view.includes('covered >= check.bands[b].minCovered'), 'the page bands on something other than areas covered');
  assert.ok(view.includes("covered === Q.length ? check.allCoveredText : band.text"));
  assert.ok(view.includes("opt.score > 0 ? q.help : ''"));
  assert.ok(view.includes("box.value === '' || box.value === lastPrefill"), 'the message box could be overwritten over the visitor\'s own words');
  assert.ok(!/turnstile/i.test(view), 'a verification screen is back in front of the result');
});

test('hidden until Tom releases it: noindex twice, out of the sitemap and the navigation, linked from nowhere', () => {
  assert.strictEqual(TAXI_OFFICE_CHECK_PATH, PATH);
  const server = read('server.js');
  assert.ok(/taxiOfficeCheck\.mountPageRoute\(app, generateCsrfToken\)/.test(server), 'the route is not mounted');
  assert.ok(server.indexOf('taxiOfficeCheck.mountPageRoute') < server.indexOf("app.get('/:slug'"), 'mounted after the CMS catch-all');
  assert.ok(server.indexOf('taxiOfficeCheck.mountPageRoute') > server.indexOf('doubleCsrfProtection(req, res, next)'), 'mounted ahead of the CSRF check');
  assert.ok(/res\.set\('X-Robots-Tag', 'noindex'\)/.test(read(ROUTE)), 'no noindex header');
  assert.ok(/<meta name="robots" content="noindex">/.test(emitted(VIEW)), 'no noindex meta tag');
  const sitemapList = (server.match(/for \(const slug of \[([^\]]*)\]\)/) || [])[1] || '';
  assert.ok(!sitemapList.includes('office-check'), 'in the sitemap');
  const robotsSrc = server.slice(server.indexOf("app.get('/robots.txt'"), server.indexOf("app.get('/sitemap.xml'"));
  assert.ok(!robotsSrc.includes('office-check'), 'robots-disallowed, which would stop an advert crawler and hide the noindex');

  // No other page, partial, route or seed may carry the path.
  const own = new Set([VIEW, ROUTE, LIB]);
  const walk = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) return walk(rel);
    return /\.(ejs|js|sql)$/.test(e.name) ? [rel] : [];
  });
  for (const dir of ['views', 'lib', 'routes', 'db', 'public/js', 'taxi-demo/lib']) {
    for (const f of walk(dir)) {
      if (own.has(f)) continue;
      assert.ok(!read(f).includes('office-check'), `${f} links to or names the hidden page`);
    }
  }
});

test('what is recorded: an anonymous row, scored on the server, and no email', () => {
  const route = read(ROUTE);
  assert.ok(/check\.scoreAnswers\(body\.answers\)/.test(route), 'the score is taken from the browser');
  assert.ok(!/body\.score|body\.covered|body\.band/.test(route), 'a browser-supplied result is read');
  assert.ok(/ON CONFLICT \(completion_id\) DO NOTHING/.test(route), 'a retry would count twice');
  assert.ok(!/nodemailer|sendMail|notify\(/.test(route), 'a completion sends an email');
  assert.ok(/VALUES \(\$1, '', '', \$2, \$3::jsonb\)/.test(route), 'the lead row carries a name or an email');
  assert.strictEqual(LEAD_KIND, 'taxi_office_check');
  assert.ok(LEAD_KIND.length <= 20, 'longer than leads.kind allows');
  const schema = read('db/schema.sql');
  const table = schema.slice(schema.indexOf('CREATE TABLE IF NOT EXISTS taxi_office_check_completions'));
  const cols = table.slice(0, table.indexOf(');'));
  assert.ok(/completion_id VARCHAR\(64\) PRIMARY KEY/.test(cols));
  assert.ok(!/name|email|phone|ip/i.test(cols.replace('completion_id', '')), 'the completions table holds something personal');
  assert.ok(read('public/js/admin.js').includes("lead.kind === 'taxi_office_check' ? 'Taxi Office Check'"));
});

// ---------------------------------------------------------------------------
// Over HTTP, on a throwaway database: the real seed and the real server.
// ---------------------------------------------------------------------------
const TEST_DB_URL = process.env.QUIZ_TEST_DATABASE_URL;

describe('over HTTP: the page is served hidden and a completion counts once', { skip: TEST_DB_URL ? false : 'set QUIZ_TEST_DATABASE_URL to run' }, () => {
  const PORT = 3975;
  const BASE = `http://127.0.0.1:${PORT}`;
  let server;
  let serverLog = '';
  const env = {
    PATH: process.env.PATH,
    HOME: process.env.HOME,
    DATABASE_URL: TEST_DB_URL,
    SESSION_SECRET: 'taxi-check-test-secret',
    NAT_PASSWORD: 'taxi-check-nat-password',
    TOM_PASSWORD: 'taxi-check-tom-password',
    PORT: String(PORT)
    // GMAIL_APP_PASSWORD deliberately absent: no email can be sent.
  };
  const sql = (q) => execFileSync('psql', [TEST_DB_URL, '-At', '-c', q], { encoding: 'utf8' }).trim();
  const id = (n) => n.toString(16).padStart(32, 'a');

  before(async () => {
    execFileSync('node', ['db/seed.js'], { cwd: ROOT, env, stdio: 'pipe' });
    sql('DELETE FROM taxi_office_check_completions; DELETE FROM leads WHERE kind = $$taxi_office_check$$');
    server = spawn('node', ['server.js'], { cwd: ROOT, env });
    server.stdout.on('data', (d) => { serverLog += d.toString(); });
    server.stderr.on('data', (d) => { serverLog += d.toString(); });
    const started = Date.now();
    while (!/running on port/.test(serverLog)) {
      if (Date.now() - started > 20000) throw new Error(`server did not start:\n${serverLog}`);
      await new Promise((r) => setTimeout(r, 200));
    }
  });

  after(() => { if (server) server.kill(); });

  async function session() {
    const res = await fetch(`${BASE}${PATH}`);
    assert.equal(res.status, 200);
    const jar = new Map();
    for (const c of (res.headers.getSetCookie ? res.headers.getSetCookie() : [res.headers.get('set-cookie') || ''])) {
      const pair = c.split(';')[0];
      if (pair.includes('=')) jar.set(pair.split('=')[0], pair);
    }
    const html = await res.text();
    return { cookie: Array.from(jar.values()).join('; '), token: html.match(/name="csrf-token" content="([^"]+)"/)[1], html, headers: res.headers };
  }
  async function post(s, body, headers = {}) {
    const res = await fetch(`${BASE}${COMPLETE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': s.token, Cookie: s.cookie, ...headers },
      body: JSON.stringify(body)
    });
    let data = null;
    try { data = await res.json(); } catch (e) { /* an error page */ }
    return { status: res.status, data };
  }

  test('the page answers 200 with noindex in the header and the tag, and is not in the sitemap', async () => {
    const s = await session();
    assert.equal(s.headers.get('x-robots-tag'), 'noindex');
    assert.ok(s.html.includes('<meta name="robots" content="noindex">'));
    assert.ok(s.html.includes('Where do mistakes get through in your office?'));
    assert.ok(s.html.includes('id="leadForm"'), 'the enquiry form is not on the page');
    const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
    assert.ok(!sitemap.includes('office-check'));
    assert.ok(sitemap.includes('/taxi-and-private-hire-operators/office-workspace'), 'the sitemap check found nothing to compare with');
    for (const p of ['/', '/taxi-and-private-hire-operators', '/taxi-and-private-hire-operators/office-workspace']) {
      const html = await (await fetch(`${BASE}${p}`)).text();
      assert.ok(!html.includes('office-check'), `${p} links to the hidden page`);
    }
  });

  test('a completion is one row and one lead, scored here, with where the visit came from', async () => {
    const s = await session();
    const answers = [2, 1, 0, 2, 1, 0, 2, 1];
    const r = await post(s, { completionId: id(1), answers, score: 0, covered: 8, attribution: { landing_page: `${PATH}?utm_source=test&utm_medium=test`, utm_source: 'test', utm_medium: 'test', name: 'x' } });
    assert.deepStrictEqual([r.status, r.data], [200, { ok: true }]);
    assert.strictEqual(sql(`SELECT score || '|' || answers::text FROM taxi_office_check_completions WHERE completion_id = '${id(1)}'`), '9|[2, 1, 0, 2, 1, 0, 2, 1]');
    const lead = sql("SELECT name || '|' || email || '|' || phone || '|' || message || '|' || (attribution->>'utm_source') || '|' || COALESCE(attribution->>'name', 'none') FROM leads WHERE kind = 'taxi_office_check'");
    assert.strictEqual(lead, `|||${check.summaryLine(check.scoreAnswers(answers))}|test|none`);
    assert.ok(/Taxi Office Check completion aaaaaaaa: 2 of 8 covered, score 9\/16/.test(serverLog));
    assert.ok(!/lead notification/.test(serverLog), 'a completion tried to send an email');
  });

  test('a retry or a double tap counts once', async () => {
    const s = await session();
    const answers = [0, 0, 0, 0, 0, 0, 0, 0];
    const results = await Promise.all([1, 2, 3, 4].map(() => post(s, { completionId: id(2), answers })));
    assert.ok(results.every((r) => r.status === 200 && r.data.ok));
    assert.strictEqual(results.filter((r) => !r.data.duplicate).length, 1, 'more than one request landed the row');
    assert.strictEqual(sql(`SELECT COUNT(*) FROM taxi_office_check_completions WHERE completion_id = '${id(2)}'`), '1');
    assert.strictEqual(sql("SELECT COUNT(*) FROM leads WHERE kind = 'taxi_office_check'"), '2');
  });

  test('anything that is not eight real answers, a real id and a real page is refused', async () => {
    const s = await session();
    const before = sql('SELECT COUNT(*) FROM taxi_office_check_completions');
    const good = [0, 0, 0, 0, 0, 0, 0, 0];
    for (const body of [
      { completionId: id(3), answers: [0, 0, 0] },
      { completionId: id(3), answers: [9, 0, 0, 0, 0, 0, 0, 0] },
      { completionId: id(3), answers: 'all good' },
      { completionId: 'not-an-id', answers: good },
      { completionId: id(3) + 'ff', answers: good },
      { answers: good }
    ]) {
      const r = await post(s, body);
      assert.equal(r.status, 400, `accepted ${JSON.stringify(body)}`);
    }
    const noToken = await post({ cookie: s.cookie, token: 'wrong' }, { completionId: id(3), answers: good });
    assert.equal(noToken.status, 403, 'a request with no valid page token was accepted');
    assert.strictEqual(sql('SELECT COUNT(*) FROM taxi_office_check_completions'), before);
  });

  test('the boot line counts completions, and those from each advert beside them', () => {
    assert.ok(/Taxi Office Check: \d+ completed in the last 7 days, \d+ in the last 30, \d+ in all; \d+ in all from the Google advert \(google \/ cpc \/ taxi_office_check\), \d+ in all from the Facebook advert \(facebook \/ paid_social \/ taxi_office_check\)/.test(serverLog), serverLog.split('\n').filter((l) => l.includes('Taxi Office Check:')).join('\n'));
  });

  // The count the advert is judged on: a completion counts as the advert's
  // only when its visit arrived with all three tag values. Read the way a
  // deploy reads it, from the same function, against the same database.
  test('only a completion that arrived with the whole advert tag counts as the advert\'s', async () => {
    const line = () => execFileSync('node', ['-e', "require('./routes/taxiOfficeCheck').describeCompletions().then((l) => { console.log(l); process.exit(0); })"], { cwd: ROOT, env, encoding: 'utf8' }).trim();
    const counts = () => { const m = line().match(/(\d+) in all; (\d+) in all from the Google advert \([^)]*\), (\d+) in all from the Facebook advert/); return [Number(m[1]), Number(m[2]), Number(m[3])]; };
    assert.deepStrictEqual(GOOGLE_ADVERT_TAG, { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'taxi_office_check' });
    assert.deepStrictEqual(FACEBOOK_ADVERT_TAG, { utm_source: 'facebook', utm_medium: 'paid_social', utm_campaign: 'taxi_office_check' });
    const [all0, ad0, fb0] = counts();
    const answers = [0, 0, 0, 0, 0, 0, 0, 0];
    const send = async (n, attribution) => { const s = await session(); const r = await post(s, { completionId: id(n), answers, attribution }); assert.equal(r.status, 200); };
    const landing = (q) => `${PATH}?${q}`;
    // The advert, as Google sends it, with a click id as well.
    await send(21, { landing_page: landing('utm_source=google&utm_medium=cpc&utm_campaign=taxi_office_check&gclid=abc'), utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'taxi_office_check', gclid: 'abc' });
    // The same tag typed with capitals still counts.
    await send(22, { landing_page: landing('utm_source=Google&utm_medium=CPC&utm_campaign=Taxi_Office_Check'), utm_source: 'Google', utm_medium: 'CPC', utm_campaign: 'Taxi_Office_Check' });
    // None of these is the advert: another Google campaign, the email link,
    // a bare Google click with no tag, and a visit with nothing at all.
    await send(23, { landing_page: landing('utm_source=google&utm_medium=cpc&utm_campaign=Leads-Search-1'), utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'Leads-Search-1' });
    await send(24, { landing_page: landing('utm_source=email&utm_medium=outreach&utm_campaign=taxi_office_check'), utm_source: 'email', utm_medium: 'outreach', utm_campaign: 'taxi_office_check' });
    await send(25, { landing_page: landing('gclid=xyz'), gclid: 'xyz' });
    await send(26, { landing_page: PATH });
    // The Facebook advert, as Meta sends it, with its click id; and with
    // capitals. Another Facebook campaign and a bare Facebook click do not count.
    await send(27, { landing_page: landing('utm_source=facebook&utm_medium=paid_social&utm_campaign=taxi_office_check&fbclid=abc'), utm_source: 'facebook', utm_medium: 'paid_social', utm_campaign: 'taxi_office_check' });
    await send(28, { landing_page: landing('utm_source=Facebook&utm_medium=Paid_Social&utm_campaign=Taxi_Office_Check'), utm_source: 'Facebook', utm_medium: 'Paid_Social', utm_campaign: 'Taxi_Office_Check' });
    await send(29, { landing_page: landing('utm_source=facebook&utm_medium=paid_social&utm_campaign=taxi_site_oct26'), utm_source: 'facebook', utm_medium: 'paid_social', utm_campaign: 'taxi_site_oct26' });
    await send(30, { landing_page: landing('fbclid=xyz') });
    assert.deepStrictEqual(counts(), [all0 + 10, ad0 + 2, fb0 + 2]);
  });
});
