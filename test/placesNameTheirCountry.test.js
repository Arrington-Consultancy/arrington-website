'use strict';

// Tom was told on 14 December 2026 that the site "shows Cornwall Canada".
// The page text and the Google Business Profile both said Cornwall, UK; the
// structured data named Cornwall, Devon, Plymouth and Exeter with no country,
// and the business itself with no country either, so a reader of that data
// was free to pick Cornwall, Ontario. Every place now names its country.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

const root = path.join(__dirname, '..');
const PLACE_TYPES = ['AdministrativeArea', 'City'];

function jsonLd(html) {
  const out = [];
  const re = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) out.push(JSON.parse(m[1]));
  return out;
}

function places(node, found = []) {
  if (Array.isArray(node)) node.forEach((n) => places(n, found));
  else if (node && typeof node === 'object') {
    const types = [].concat(node['@type'] || []);
    if (types.some((t) => PLACE_TYPES.includes(t))) found.push(node);
    Object.values(node).forEach((v) => places(v, found));
  }
  return found;
}

function assertAllInUk(html, expectAtLeast) {
  const found = places(jsonLd(html));
  assert.ok(found.length >= expectAtLeast, `expected ${expectAtLeast} place(s), found ${found.length}`);
  for (const p of found) {
    assert.deepStrictEqual(
      p.containedInPlace,
      { '@type': 'Country', name: 'United Kingdom' },
      `${p.name} does not name its country`
    );
  }
  return found;
}

function allEjs(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) allEjs(full, out);
    else if (e.name.endsWith('.ejs')) out.push(full);
  }
  return out;
}

test('the business data names the UK for the business and for every place it serves', async () => {
  const html = await ejs.renderFile(path.join(root, 'views', 'partials', 'site-schema.ejs'), { nonce: 'n' });
  const found = assertAllInUk(html, 4);
  assert.deepStrictEqual(found.map((p) => p.name).sort(), ['Cornwall', 'Devon', 'Exeter', 'Plymouth']);
  const org = jsonLd(html)[0]['@graph'].find((n) => [].concat(n['@type']).includes('Organization'));
  assert.deepStrictEqual(org.address, { '@type': 'PostalAddress', addressCountry: 'GB' });
});

test('a standalone page with a service names the UK for Devon and Cornwall', async () => {
  const html = await ejs.renderFile(path.join(root, 'views', 'partials', 'page-schema.ejs'), {
    nonce: 'n', schemaName: 'Taxi and private hire operators', schemaPath: '/taxi-and-private-hire-operators', schemaService: 'Help for taxi operators'
  });
  assertAllInUk(html, 2);
});

test('an offer page names the UK for Devon and Cornwall', async () => {
  const html = await ejs.renderFile(path.join(root, 'views', 'partials', 'where-to-start-schema.ejs'), {
    nonce: 'n', path: '/where-to-start/commercial-review', name: 'Commercial Review', description: 'd', price: 500
  });
  assertAllInUk(html, 2);
});

test('no view writes a place without its country', () => {
  // views/index.ejs needs a database to render, so it is read as source: a
  // place may only be written on a line that also gives its country.
  const bare = [];
  for (const file of allEjs(path.join(root, 'views'))) {
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (/'@type': '(AdministrativeArea|City)'/.test(line) && !/containedInPlace/.test(line)) {
        bare.push(`${path.relative(root, file)}:${i + 1}`);
      }
    });
  }
  assert.deepStrictEqual(bare, []);
});

test('the CMS pages use the places that name their country', () => {
  const view = fs.readFileSync(path.join(root, 'views', 'index.ejs'), 'utf8');
  assert.match(view, /const _UK = \{ '@type': 'Country', name: 'United Kingdom' \};/);
  for (const name of ['Devon', 'Cornwall', 'Exeter', 'Plymouth']) {
    assert.match(view, new RegExp(`name: '${name}', containedInPlace: _UK \\}`));
  }
  const areas = view.match(/areaServed: \[[^\]]*\]/g) || [];
  assert.strictEqual(areas.length, 6);
  for (const a of areas) assert.match(a, /^areaServed: \[(_devon|_cornwall|_exeter|_plymouth)(, (_devon|_cornwall|_exeter|_plymouth))*\]$/);
});
