// Taxi Office Check: eight questions about how a taxi or private hire office
// handles bookings, complaints and licensing dates, and a result worked out
// from fixed rules. Pure: no database, no clock, no AI.
//
// Tom, 1 December 2026: "score card marketing? would it help?", then "taxi"
// to this worker's answer that a scorecard only earns its place as the page
// an advert or an outreach email points at, for one audience. It is that
// page for taxi operators.
//
// WHAT THE WORDING MAY SAY, and why each line is here:
//   - Every "what helps" line is a claim the office workspace page already
//     makes (views/taxi-workspace.ejs, approved by Tom on 19/10/2026), in the
//     same words where it can be. Nothing here widens what the workspace is
//     said to do. test/taxiOfficeCheck.test.js ties them together.
//   - The proof line is the workspace page's own, about Tom's own firm.
//   - No figure is invented: no count of lost bookings, no money, no error
//     rate. The result says only what the visitor's own answers said.
//   - No price. Prices live on the offer pages.
//   - Brand OS: the business is not broken and the owner is not failing, so
//     no result tells an operator their office is badly run.
//
// The page shows these questions and scores from this module, and the
// completion endpoint scores the answers again from it, so the browser never
// supplies a score.

const NAME = 'Taxi Office Check';

// Each answer scores 0 (covered), 1 (depends on who is in) or 2 (rests on
// memory). Options run strongest first, like the Market Ready Test.
const QUESTIONS = Object.freeze([
  {
    id: 'email_bookings',
    area: 'Emailed bookings',
    question: 'When a booking comes in by email, who checks the job in dispatch against the email?',
    options: [
      { text: 'Someone other than the person who keyed it, every time', score: 0 },
      { text: 'The person who keyed it, if there is time', score: 1 },
      { text: 'Nobody. Once it is keyed, it is keyed', score: 2 },
      { text: 'We do not take bookings by email', score: 0 }
    ],
    help: 'In the office workspace, every booking that arrives by email is checked against the job in your dispatch system, and a controller approves every change.'
  },
  {
    id: 'who_finds_out',
    area: 'Catching mistakes',
    question: 'When a booking is wrong, who usually finds out first?',
    options: [
      { text: 'The office, before the car is sent', score: 0 },
      { text: 'The driver, on the job', score: 1 },
      { text: 'The customer', score: 2 }
    ],
    help: 'When something does not match, your controllers see it before the car is sent.'
  },
  {
    id: 'changes',
    area: 'Changes and cancellations',
    question: 'A customer emails to change a pickup time or cancel. How do you know it has been done in dispatch?',
    options: [
      { text: 'Someone confirms it back to the customer once it is done', score: 0 },
      { text: 'It depends who picks the email up', score: 1 },
      { text: 'We find out when the car turns up at the old time', score: 2 }
    ],
    help: 'The booking checker flags a change or cancellation the customer asked for that has not been made in dispatch.'
  },
  {
    id: 'booked_twice',
    area: 'Jobs booked twice',
    question: 'How often is the same job booked twice because the customer rang and emailed?',
    options: [
      { text: 'Hardly ever, and the office spots it', score: 0 },
      { text: 'Now and then, and a driver usually tells us', score: 1 },
      { text: 'Often enough that drivers moan about it', score: 2 }
    ],
    help: 'The booking checker flags the same job booked twice, which usually happens when a customer rings and emails.'
  },
  {
    id: 'complaints',
    area: 'Complaints',
    question: 'When a complaint comes in, what is the reply written from?',
    options: [
      { text: 'The job in dispatch, every time', score: 0 },
      { text: 'What the controller or driver remembers', score: 1 },
      { text: 'Whoever is in answers it as best they can', score: 2 }
    ],
    help: 'The Complaints worker logs every complaint and pulls the job from dispatch, so the reply is based on what happened.'
  },
  {
    id: 'licensing',
    area: 'Licensing dates',
    question: 'Where do your badge, plate, MOT and insurance dates live?',
    options: [
      { text: 'In one register that someone checks every week', score: 0 },
      { text: 'In a spreadsheet or diary that one person keeps an eye on', score: 1 },
      { text: 'In someone\'s head, or we find out when the council writes', score: 2 }
    ],
    help: 'The Licensing worker keeps every badge, plate, MOT and insurance date in one register and flags what is due.'
  },
  {
    id: 'customer_emails',
    area: 'Customer emails',
    question: 'How long does a customer\'s email wait when the phones are busy?',
    options: [
      { text: 'It is answered within the hour', score: 0 },
      { text: 'It waits until things calm down', score: 1 },
      { text: 'Some never get an answer', score: 2 }
    ],
    help: 'The Customer emails worker drafts the reply, looking up the journey in dispatch when the answer is there, and someone in your office decides what goes out.'
  },
  {
    id: 'without_you',
    area: 'The office without you',
    question: 'If you were away for two weeks, what would happen in the office?',
    options: [
      { text: 'It would run as normal', score: 0 },
      { text: 'It would run, with a lot of calls to me', score: 1 },
      { text: 'I could not be away for two weeks', score: 2 }
    ],
    help: 'That is about the business more than the screen, and it is where our Commercial Review starts.'
  }
]);

const MAX_SCORE = QUESTIONS.length * 2;

// What each answer's score is called on the result.
const STATES = Object.freeze([
  { key: 'covered', label: 'Covered' },
  { key: 'depends', label: 'Depends on who is in' },
  { key: 'memory', label: 'Rests on memory' }
]);

// The result's heading and one paragraph, by how many of the eight areas are
// covered, which is the figure the visitor sees. (The first build banded on
// the total score, and a result of "2 of 8 covered" could be headed "Most of
// it works".) Each says only what the answers said.
const BANDS = Object.freeze([
  {
    minCovered: 6,
    key: 'most',
    heading: 'Your office catches most of it',
    text: 'From your answers, most mistakes are caught in the office before they reach a driver or a customer. What is left is below.'
  },
  {
    minCovered: 3,
    key: 'some',
    heading: 'Part of it is covered, and the rest depends on who is in',
    text: 'From your answers, the office copes on a normal day. The gaps show when it is busy, or when the person who usually deals with it is off.'
  },
  {
    minCovered: 0,
    key: 'memory',
    heading: 'A lot of it rests on people remembering',
    text: 'From your answers, a good deal of the office runs on memory and on people going out of their way. It works until somebody is off or the phones are busy.'
  }
]);

// With every answer covered there is nothing "left below", so the first band's
// second sentence is dropped.
const ALL_COVERED_TEXT = 'From your answers, mistakes are caught in the office before they reach a driver or a customer.';

// The workspace page's own sentence about Tom's firm (19/10/2026).
const PROOF = 'Tom Arrington owned and ran Abacus and Falmouth Taxis in Cornwall for nearly twenty years. Most of the mistakes that cost it money started in the office, with an email read too fast or a date nobody was watching.';

function bandFor(covered) {
  return BANDS.find((b) => covered >= b.minCovered) || BANDS[BANDS.length - 1];
}

// answers: one option index per question, in order. Returns null for
// anything that is not a complete, valid set, so a caller never scores a
// half-finished or made-up submission.
function scoreAnswers(answers) {
  if (!Array.isArray(answers) || answers.length !== QUESTIONS.length) return null;
  const rows = [];
  let score = 0;
  for (let i = 0; i < QUESTIONS.length; i += 1) {
    const q = QUESTIONS[i];
    const idx = answers[i];
    if (!Number.isInteger(idx) || idx < 0 || idx >= q.options.length) return null;
    const opt = q.options[idx];
    score += opt.score;
    rows.push({
      id: q.id,
      area: q.area,
      answer: opt.text,
      score: opt.score,
      state: STATES[opt.score].key,
      stateLabel: STATES[opt.score].label,
      help: opt.score > 0 ? q.help : ''
    });
  }
  const covered = rows.filter((r) => r.score === 0).length;
  const band = bandFor(covered);
  const text = covered === QUESTIONS.length ? ALL_COVERED_TEXT : band.text;
  return { score, max: MAX_SCORE, covered, total: QUESTIONS.length, band, heading: band.heading, text, rows };
}

// One short paragraph for the enquiry form's message box and the admin
// Leads panel. Plain text, no answer wording beyond the area names.
function summaryLine(result) {
  if (!result) return '';
  const names = (state) => result.rows.filter((r) => r.state === state).map((r) => r.area);
  const parts = [`${NAME}: ${result.covered} of ${result.total} covered.`];
  const memory = names('memory');
  const depends = names('depends');
  if (memory.length) parts.push(`Rests on memory: ${memory.join(', ')}.`);
  if (depends.length) parts.push(`Depends on who is in: ${depends.join(', ')}.`);
  return parts.join(' ');
}

// What the page needs, and nothing it does not.
function pageData() {
  return {
    name: NAME,
    max: MAX_SCORE,
    allCoveredText: ALL_COVERED_TEXT,
    states: STATES.map((s) => ({ key: s.key, label: s.label })),
    bands: BANDS.map((b) => ({ minCovered: b.minCovered, key: b.key, heading: b.heading, text: b.text })),
    questions: QUESTIONS.map((q) => ({
      id: q.id,
      area: q.area,
      question: q.question,
      options: q.options.map((o) => ({ text: o.text, score: o.score })),
      help: q.help
    }))
  };
}

module.exports = { NAME, QUESTIONS, MAX_SCORE, STATES, BANDS, PROOF, ALL_COVERED_TEXT, bandFor, scoreAnswers, summaryLine, pageData };
