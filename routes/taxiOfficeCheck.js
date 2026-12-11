// Taxi Office Check: /taxi-and-private-hire-operators/office-check.
//
// Tom, 1 December 2026: "score card marketing? would it help?", then "taxi".
// A two minute check for taxi and private hire operators, built as the page
// an advert or an outreach email points at. lib/taxiOfficeCheck.js holds the
// questions, the scoring and every word of the result.
//
// HIDDEN until Tom releases it, like the start-up page: noindex as a meta tag
// and as an X-Robots-Tag header, not in the navigation, the footer or
// sitemap.xml, and linked from no other page. Not robots-disallowed, so an
// advert's crawler can still fetch it. test/taxiOfficeCheck.test.js pins it.
//
// What a visitor is asked for: nothing. No name, no email, no verification
// screen. The result is on the page the moment the last question is
// answered. The one call to action is the site's existing enquiry form, with
// the office workspace page's wording, so the Contact conversion on
// /thank-you is unchanged. The result is put in the form's message box,
// where the visitor can see it and change it, so an enquiry arrives with it.
//
// What is recorded: one anonymous row per completion (the eight answers, the
// score and where the visit came from), so completions can be counted
// without GA4. It writes no contact details and sends no email. One row per
// completion id, so a retry or a double tap counts once. The score is worked
// out here from the answers; the browser's own arithmetic is never trusted.
const express = require('express');
const { rateLimit, ipKeyGenerator } = require('express-rate-limit');
const db = require('../db/pool');
const { loadThemeAndShell, TAXI_OPERATORS_PATH, TAXI_WORKSPACE_PATH } = require('./taxiOperators');
const { TAXI_WORKSPACE_CONTACT } = require('./taxiWorkspace');
const { parseAttribution } = require('../lib/leadAttribution');
const check = require('../lib/taxiOfficeCheck');

const TAXI_OFFICE_CHECK_PATH = TAXI_OPERATORS_PATH + '/office-check';
const COMPLETE_PATH = '/api/taxi-office-check/complete';
const TAXI_DEMO_STAFF_PORTAL = '/taxi-demo/staff-portal';
const LEAD_KIND = 'taxi_office_check';

const completeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => ipKeyGenerator(req),
  message: { error: 'Too many requests. Please try again later.' }
});

function mountPageRoute(app, generateCsrfToken) {
  app.get(TAXI_OFFICE_CHECK_PATH, async (req, res, next) => {
    try {
      const { theme, navPages, content, pageContact, builtProofHref } = await loadThemeAndShell();
      res.set('X-Robots-Tag', 'noindex');
      res.render('taxi-office-check', {
        theme,
        ga4Id: process.env.GA4_MEASUREMENT_ID || '',
        csrfToken: generateCsrfToken(req, res),
        navPages,
        content,
        check: check.pageData(),
        proof: check.PROOF,
        completePath: COMPLETE_PATH,
        workspacePath: TAXI_WORKSPACE_PATH,
        staffPortalPath: TAXI_DEMO_STAFF_PORTAL,
        // The "Built and in use" section on Evidence, wherever it sits on
        // that page today (the same address the Website Build page uses).
        builtProofHref: builtProofHref || '/evidence',
        pageContact: { ...pageContact, ...TAXI_WORKSPACE_CONTACT }
      });
    } catch (err) {
      next(err);
    }
  });
}

const router = express.Router();

// POST /api/taxi-office-check/complete
// Body: { completionId: 32 hex, answers: [option index per question], attribution }
router.post(COMPLETE_PATH, completeLimiter, async (req, res) => {
  try {
    const body = req.body || {};
    const completionId = typeof body.completionId === 'string' ? body.completionId.toLowerCase() : '';
    if (!/^[0-9a-f]{32}$/.test(completionId)) return res.status(400).json({ error: 'Invalid request.' });
    const result = check.scoreAnswers(body.answers);
    if (!result) return res.status(400).json({ error: 'Invalid request.' });
    const attribution = parseAttribution(body.attribution);

    const claim = await db.query(
      `INSERT INTO taxi_office_check_completions (completion_id, score, answers, attribution)
       VALUES ($1, $2, $3::jsonb, $4::jsonb)
       ON CONFLICT (completion_id) DO NOTHING
       RETURNING completion_id`,
      [completionId, result.score, JSON.stringify(body.answers), JSON.stringify(attribution)]
    );
    if (!claim.rows.length) return res.json({ ok: true, duplicate: true });

    // The admin Leads panel is where Tom sees the site's other checks, so a
    // completion shows there too: no name, no email, the result in one line.
    await db.query(
      `INSERT INTO leads (kind, name, email, message, attribution) VALUES ($1, '', '', $2, $3::jsonb)`,
      [LEAD_KIND, check.summaryLine(result), JSON.stringify(attribution)]
    );
    console.log(`Taxi Office Check completion ${completionId.slice(0, 8)}: ${result.covered} of ${result.total} covered, score ${result.score}/${result.max}`);
    res.json({ ok: true });
  } catch (err) {
    console.error('Taxi Office Check completion error:', err.message);
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

// The tag the Google advert for the check carries (agreed with the Google
// Ads worker, 7 December 2026). A completion counts as the advert's when the
// visit that made it arrived with all three values.
const GOOGLE_ADVERT_TAG = { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'taxi_office_check' };

// The tag the Facebook advert carries (the Meta trial of 7 to 21 December
// 2026, recorded in the Website & Hosting Handoff Log). Counted the same
// way, on Tom's instruction of 11 December 2026.
const FACEBOOK_ADVERT_TAG = { utm_source: 'facebook', utm_medium: 'paid_social', utm_campaign: 'taxi_office_check' };

const tagText = (t) => `${t.utm_source} / ${t.utm_medium} / ${t.utm_campaign}`;

// One line for the boot log, so completions can be read from a deploy
// without GA4 or a database login: all of them, and those from each advert.
async function describeCompletions() {
  try {
    const { rows } = await db.query(
      `SELECT COUNT(*)::int AS all_time,
              COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '30 days')::int AS last_30,
              COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '7 days')::int AS last_7,
              COUNT(*) FILTER (WHERE lower(attribution->>'utm_source') = $1
                                 AND lower(attribution->>'utm_medium') = $2
                                 AND lower(attribution->>'utm_campaign') = $3)::int AS google_advert,
              COUNT(*) FILTER (WHERE lower(attribution->>'utm_source') = $4
                                 AND lower(attribution->>'utm_medium') = $5
                                 AND lower(attribution->>'utm_campaign') = $6)::int AS facebook_advert
         FROM taxi_office_check_completions`,
      [GOOGLE_ADVERT_TAG.utm_source, GOOGLE_ADVERT_TAG.utm_medium, GOOGLE_ADVERT_TAG.utm_campaign,
        FACEBOOK_ADVERT_TAG.utm_source, FACEBOOK_ADVERT_TAG.utm_medium, FACEBOOK_ADVERT_TAG.utm_campaign]
    );
    const r = rows[0] || { all_time: 0, last_30: 0, last_7: 0, google_advert: 0, facebook_advert: 0 };
    return `Taxi Office Check: ${r.last_7} completed in the last 7 days, ${r.last_30} in the last 30, ${r.all_time} in all; ${r.google_advert} in all from the Google advert (${tagText(GOOGLE_ADVERT_TAG)}), ${r.facebook_advert} in all from the Facebook advert (${tagText(FACEBOOK_ADVERT_TAG)})`;
  } catch (err) {
    return `Taxi Office Check: completions could not be counted (${err.message})`;
  }
}

module.exports = { mountPageRoute, router, describeCompletions, GOOGLE_ADVERT_TAG, FACEBOOK_ADVERT_TAG, TAXI_OFFICE_CHECK_PATH, COMPLETE_PATH, LEAD_KIND, TAXI_DEMO_STAFF_PORTAL };
