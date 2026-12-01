'use strict';

// A one-off check of the Write worker with the real AI, for a server the
// builder cannot sign in to (30 November 2026). With ABACUS_OFFICE_WRITE_CHECK
// set to a label, the office drafts one reply to a made-up booking email at
// start and prints it to the log, so what the real AI writes can be read
// and shown without anyone's password. Unset, it does nothing. It stores
// nothing, sends nothing, and the email is invented: nobody's data.

const compose = require('./compose');

const BOOKING = {
  kind: 'reply',
  relationship: 'new',
  to_name: '',
  to_address: '',
  prompt: 'Reply to this booking.',
  quoted: 'Hi, can I book a taxi from Truro train station to the Royal Cornwall Hospital this Friday at 2.15pm please? There are two of us.\n\nThanks\nHelen'
};

const labelOf = (env = process.env) => String(env.ABACUS_OFFICE_WRITE_CHECK || '').trim().slice(0, 40);

// draft: the function that asks the AI (compose.draft unless a test says
// otherwise). Returns the draft, or null when there is no label.
async function run({ env = process.env, today, firm, company, staffName = 'Sam', draft = compose.draft, log = console.log }) {
  const label = labelOf(env);
  if (!label) return null;
  try {
    const out = await draft({ ...BOOKING, company_name: company }, today, firm, { staffName });
    log(`Abacus office write check ${label}: ${JSON.stringify({ company, staffName, subject: out.subject, body: out.body, heldBack: out.heldBack })}`);
    return out;
  } catch (e) {
    log(`Abacus office write check ${label}: FAILED, ${String(e.message || e).slice(0, 200)}`);
    return null;
  }
}

module.exports = { BOOKING, labelOf, run };
