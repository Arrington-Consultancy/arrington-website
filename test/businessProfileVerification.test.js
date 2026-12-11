// Tom pasted this verification tag on 11 December 2026. The service that
// issued it reads the home page's head, so the tag has to stay there, word
// for word, once. The home page is rendered by views/index.ejs.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const TAG = '<meta name="business-profile-verification" content="zxkeZFUVewDswIiMq9nGGSV5wFvHqjGANTeouoyD7Zc">';

test('the business profile verification tag is in the head of the page view, once', () => {
  const view = fs.readFileSync(path.join(__dirname, '..', 'views', 'index.ejs'), 'utf8');
  const head = view.slice(0, view.indexOf('</head>'));
  assert.strictEqual(view.split(TAG).length - 1, 1, 'the tag appears exactly once');
  assert.ok(head.includes(TAG), 'the tag is inside <head>');
  assert.ok(head.includes('<meta name="google-site-verification"'), 'the Google tag beside it is still there');
});
