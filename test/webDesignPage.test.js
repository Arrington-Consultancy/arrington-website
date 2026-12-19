// The website offer is named in the words people search (Tom's "Yes",
// 19/12/2026, to "web design" as the name people see in search). Every
// search the website advert was shown for from May to December 2026 said
// "web design" or "website design" with a place; "website build" was typed
// once. So the page's title, description, heading and first paragraph say
// web design and name Plymouth, Devon and Cornwall. The offer keeps its
// catalogue name, price and pay step, and the page must still not read as a
// web design agency (Tom's brief of 30/07/2026).

const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const ejs = require('ejs');
const { OFFERS } = require('../lib/whereToStartOffers');

const VIEW = path.join(__dirname, '..', 'views', 'where-to-start-website-build.ejs');
const emitted = () => fs.readFileSync(VIEW, 'utf8').replace(/<%#[\s\S]*?%>/g, '');
const unescape = (s) => s.replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&pound;/g, '£');
const visibleText = (html) => unescape(html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1');

function render() {
  const src = emitted().replace(/<%-\s*include\([^)]*\)\s*%>/g, '');
  return ejs.render(src, {
    theme: { vars: {} }, nonce: 'n', csrfToken: 't', navPages: [], content: {}, pageContact: {},
    offer: OFFERS.website_build, websiteBuildProofHref: '/websites-and-ai#casestudy2__4', builtProofHref: '/evidence#builtproof'
  });
}
const PLACES = ['Plymouth', 'Devon', 'Cornwall'];
const TITLE = 'Web Design in Plymouth, Devon and Cornwall | Arrington Consultancy';

test('the search title, sharing titles and description say web design and name the three places', () => {
  const html = render();
  const titles = [...html.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => unescape(m[1]));
  assert.deepStrictEqual(titles, [TITLE], 'one title, in the words people search');
  for (const prop of ['og:title', 'twitter:title']) {
    const m = html.match(new RegExp(`<meta (?:property|name)="${prop}" content="([^"]*)"`));
    assert.strictEqual(unescape(m[1]), TITLE, `${prop} is out of step with the title`);
  }
  const descs = ['description', 'og:description', 'twitter:description'].map((n) => {
    const m = html.match(new RegExp(`<meta (?:property|name)="${n}" content="([^"]*)"`));
    assert.ok(m, `${n} is missing`);
    return unescape(m[1]);
  });
  assert.strictEqual(new Set(descs).size, 1, 'the three descriptions differ');
  const d = descs[0];
  assert.ok(/^Web design /.test(d), 'the description does not open with web design');
  for (const p of PLACES) assert.ok(d.includes(p), `the description leaves out ${p}`);
  assert.ok(d.includes('£999') && d.length <= 160, 'the description lost the price or is too long for a search result');
  assert.ok(/<link rel="canonical" href="https:\/\/www\.arringtonconsultancy\.com\/where-to-start\/website-build">/.test(html), 'the address changed');
});

test('one heading, in the searcher\'s words, and a first paragraph that says what, where and who', () => {
  const body = render().split('<body>')[1];
  const h1s = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => visibleText(m[1]).trim());
  assert.deepStrictEqual(h1s, ['Web design in Plymouth, Devon and Cornwall']);
  const lede = visibleText(body.match(/<p class="wts-lede">[\s\S]*?<\/p>/)[0]).trim();
  assert.ok(/^We design and build websites for owner run businesses across Plymouth, Devon and Cornwall, for a fixed £999\./.test(lede), 'the first sentence no longer says what, where and for whom');
  // Tom's approved line of 07/10/2026, kept word for word.
  assert.ok(lede.includes('Built from scratch, not from a template, and completely customisable.'));
  // The Brand OS short description is where "20 years of business experience" comes from.
  assert.ok(lede.includes('We use 20 years of business experience'), 'the operator proof left the first paragraph');
  // The lede sits above the first button, so it is on the first screen.
  assert.ok(body.indexOf('class="wts-lede"') < body.indexOf('data-hero-enquiry'));
});

test('where we work: Devon and Cornwall, and only towns in them', () => {
  const body = render().split('<body>')[1];
  const m = body.match(/<div class="wts-card-item" data-where-we-work>[\s\S]*?<\/div>/);
  assert.ok(m, 'the where we work block is missing');
  const text = visibleText(m[0]);
  assert.ok(text.includes('across Devon and Cornwall'));
  const named = text.split('including')[1].trim().replace(/\.$/, '').split(/,| and /).map((s) => s.trim()).filter(Boolean);
  const inArea = ['Plymouth', 'Torquay', 'Newton Abbot', 'Exeter', 'Truro', 'Penzance', 'Barnstaple'];
  assert.deepStrictEqual(named, inArea, 'a town was added or removed without this list being checked');
});

test('it still does not read as an agency, and nothing else about the offer moved', () => {
  const html = render();
  const text = visibleText(html.split('<body>')[1]);
  assert.ok(!/\bagency\b|\bagencies\b/i.test(text), 'the page calls us an agency');
  for (const w of ['bespoke', 'tailored', 'solutions', 'journey', 'world class', 'leverage']) {
    assert.ok(!new RegExp(`\\b${w}\\b`, 'i').test(text), `Brand OS word on the page: ${w}`);
  }
  assert.ok(!/[\u2013\u2014]/.test(text), 'a dash on the page');
  // The offer keeps its name where it is bought, its price and its catalogue entry.
  assert.strictEqual(OFFERS.website_build.name, 'Website Build');
  assert.strictEqual(OFFERS.website_build.pricePence, 99900);
  assert.ok(text.includes('Start your Website Build') && text.includes('Pay £999 securely'));
  assert.ok(text.includes('charged at £300 per day'));
  const prices = [...new Set(text.match(/£[\d,]+/g))].sort();
  assert.deepStrictEqual(prices, ['£300', '£999'], 'a price other than £999 and the day rate is on the page');
  // Structured data follows the heading.
  assert.ok(/name: 'Web design',/.test(emitted()), 'the structured data kept the old name');
});
