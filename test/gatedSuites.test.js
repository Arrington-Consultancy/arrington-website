// What did NOT run, said plainly, by two checks that catch different
// things.
//
// The runtime half is scripts/runTests.js, which `npm test` runs: it
// reads the `# SKIP` directives the test runner actually emits, so a
// skip there is observed rather than inferred. It sees nothing of a
// suite that never registers, or of a test that returns early - the
// runner calls that one PASSING - which is why the source half below
// exists and why saying the runner replaced it was findings S2 and T4.
//
// The source half is below. Governance finding R2: replacing the source
// scan with the runner LOST coverage, because two ordinary shapes never
// reach the runner's output at all - a suite that is never registered,
// and an early return from inside a test body. Both were caught by the
// scan. So both halves stay; neither replaces the other.
//
// Between them they answer the concern five consecutive reviews raised
// and none turned into a finding: `npm test` reported "skipped 2" while
// five whole suites carried a SKIP directive, including both adversarial
// suites and both live-AI suites, so a reader of that summary reasonably
// concluded almost everything had run.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { classifySource } = require('./helpers/gatedSuiteScan');

const TEST_ROOT = __dirname;

// Every suite that can decline to run, and what arms it. Keep the
// `arms` text as the thing a person would actually have to do.
const GATED = [
  { file: 'waiSeedMode.test.js', name: 'two-pass seed', arms: 'WAI_SEED_TEST_DATABASE_URL' },
  { file: 'quizNotifications.test.js', name: 'one email per quiz completion over HTTP', arms: 'QUIZ_TEST_DATABASE_URL (a throwaway database; the suite seeds it and starts its own server)' },
  { file: 'marketReadyNotifications.test.js', name: 'one email per Market Ready Test submission over HTTP', arms: 'QUIZ_TEST_DATABASE_URL (same throwaway database; its own port)' },
  { file: 'driveBackup.test.js', name: 'weekly database backup to Drive, the real script against a mock Drive', arms: 'BACKUP_TEST_DATABASE_URL (any seeded database; the suite only reads it) plus pg_dump, curl and jq on the PATH' },
  { file: 'abacusOffice.test.js', name: 'the Abacus office over HTTP, model and mailbox stubbed', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (a throwaway database; the suite drops and recreates its tables)' },
  { file: 'abacusOfficeWrite.test.js', name: 'the Write worker over HTTP, model and mailbox stubbed', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeVisibility.test.js', name: 'who sees which company and the council emails, over HTTP', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeReviewFixes.test.js', name: 'office review fixes: one approval, sent tracking, stale edits, over HTTP', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeTools.test.js', name: 'office search, standard replies, fares, changing a booking, reports, over HTTP', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficePortals.test.js', name: 'one portal per company with the owner\'s company menu, over HTTP', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeCouncil.test.js', name: 'the council page and its reply, over HTTP', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeVisits.test.js', name: 'who has been in, over HTTP', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeSweep.test.js', name: 'the sweep, over HTTP: access, double presses, old tabs, and wording with no mailbox', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeLiveFaults.test.js', name: 'over HTTP: no mailbox, no alerts, the screens say so, approval is not sent, retries make one draft, a stand-in booking is not a confirmation', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeComplaintTimes.test.js', name: 'complaint escalation times tell a manager and the operators keep the complaint', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficePilotMeasures.test.js', name: 'pilot measures: approved as written or edited, sent means the approved reply went, report times', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeAddressLock.test.js', name: 'over HTTP: off until an address is added, then operators only from the list', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in its own schema)' },
  { file: 'abacusOfficeBeforeStaff.test.js', name: 'over HTTP: a Today box opens exactly what it counts, day one says what can be done, Settings speaks plainly', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in its own schema)' },
  { file: 'abacusOfficeFirstPassword.test.js', name: 'over HTTP: a one-off password is typed once, and a chosen change still needs the current one', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in its own schema)' },
  { file: 'abacusOfficeBulkUsers.test.js', name: 'over HTTP: a PDF is read into the box, a bad list adds nobody, a good one makes every login once, and each person sets their own password', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in its own schema)' },
  { file: 'abacusOfficeForgotPassword.test.js', name: 'over HTTP: the button tells a manager, a manager gives a one-off password, the person sets their own', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in its own schema)' },
  { file: 'abacusOfficeCouncilRecord.test.js', name: 'over HTTP: managers keep the record, the AI is given it for the council and only its own company\'s, an operator sees none of it', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeFleet.test.js', name: 'over HTTP: example cars show on the Council page, labelled, for managers and owners, the whole fleet; with nothing set there is no list', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeContractFile.test.js', name: 'over HTTP: off it does not exist; on it is the owner\'s alone, the AI is given the file, law not in the file is flagged, and none of it reaches Activity', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeDevices.test.js', name: 'over HTTP: the owner approves an office computer, staff ask from their own, a manager decides, and each way in opens only what it should', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in its own schema)' },
  { file: 'abacusOfficeGoLive.test.js', name: 'the go-live sweep over HTTP: a whole office signs in, a double sign-in, an old page, a slow mailbox', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeMailboxes.test.js', name: 'a mailbox per company over HTTP: added and connected in Settings, each from its connection, emails and drafts with their own company', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeMicrosoft.test.js', name: 'Microsoft 365 mailboxes over HTTP: the app details, a mailbox and a shared mailbox connected, replies as drafts, Microsoft stubbed', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeByHand.test.js', name: 'keying a booking into iCabbi by hand over HTTP: set out to copy, the job number recorded, the reply confirms it, nothing twice', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeLoggedComplaints.test.js', name: 'complaints logged from other channels, over HTTP', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own)' },
  { file: 'abacusOfficeIcabbi.test.js', name: 'the Abacus office iCabbi connection through the office, iCabbi stubbed', arms: 'ABACUS_OFFICE_TEST_DATABASE_URL (works in a schema of its own, so it never touches the tables the other office suites drop)' },
  { file: 'abacusOfficeMailbox.test.js', name: 'connecting the Abacus office mailbox over HTTP, Google stubbed', arms: 'ABACUS_OFFICE_MAILBOX_TEST_DATABASE_URL (a second throwaway database; the suite drops and recreates its tables)' },
  { file: 'scott/adversarialApi.test.js', name: 'Scott adversarial HTTP', arms: 'SCOTT_TEST_BASE_URL + SCOTT_DEMO_STAFF_PASSWORD, against a running server' },
  { file: 'scott/progressionApi.test.js', name: 'Scott progression over real HTTP', arms: 'SCOTT_PROGRESSION_BASE_URL + SCOTT_PROGRESSION_TOM_PASSWORD + SCOTT_DEMO_STAFF_PASSWORD, against a running server' },
  { file: 'scott/liveAiPressure.test.js', name: 'Scott live-AI pressure (SPENDS MONEY)', arms: 'RUN_SCOTT_LIVE_AI=true + ANTHROPIC_API_KEY + ENABLE_SCOTT_AI=true' },
  { file: 'scott/estimateCoverage.test.js', name: 'Does every worker actually estimate (SPENDS MONEY)', arms: 'RUN_SCOTT_ESTIMATE_PROBE=<run label> + ANTHROPIC_API_KEY + ENABLE_SCOTT_AI=true + DATABASE_URL' },
  { file: 'workspace/adversarialApi.test.js', name: 'workspace adversarial HTTP', arms: 'WORKSPACE_TEST_BASE_URL + WORKSPACE_TEST_TOM_PASSWORD + WORKSPACE_TEST_PASSPHRASE, against a running server' },
  { file: 'workspace/pendingActionFlow.test.js', name: 'Ask Ruth pending-action flow over HTTP', arms: 'WORKSPACE_TEST_BASE_URL + WORKSPACE_TEST_TOM_PASSWORD + WORKSPACE_TEST_PASSPHRASE, against a running server with Zoho writes configured' },
  { file: 'workspace/liveAiPressure.test.js', name: 'workspace live-AI pressure (SPENDS MONEY)', arms: 'RUN_WORKSPACE_LIVE_AI=<run label> + ANTHROPIC_API_KEY + ENABLE_WORKSPACE_AI=true' }
];

function everyTestFile(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return everyTestFile(full);
    return e.name.endsWith('.test.js') ? [full] : [];
  });
}

test('every declared gated suite still exists', () => {
  // Governance findings L5, M4, N5, P4, Q3, R2 and S2: the source scan
  // below was defeated in five consecutive reviews, each time by an
  // ordinary way of writing a gate it did not recognise, so
  // scripts/runTests.js was added to read the SKIP directives the runner
  // actually emits.
  //
  // That did NOT replace the scan, and this comment claimed twice that
  // it had (finding S2), while the code two functions below said
  // otherwise. Two shapes never reach the runner's output at all: a
  // suite that is never registered, and an early return from a test
  // body, which the runner reports as PASSING. So both halves exist and
  // neither is sufficient alone.
  //
  // This particular test is the third thing, which neither check can do:
  // naming what ARMS each suite, so a person knows how to run it.
  for (const g of GATED) {
    assert.ok(fs.existsSync(path.join(TEST_ROOT, g.file)), `declared gated suite ${g.file} no longer exists`);
    assert.ok(g.arms && g.arms.length > 4, `${g.file} does not say what arms it`);
  }
});

test('a gated suite cannot appear without being declared', () => {
  // The backstop for what the runtime check structurally cannot see.
  //
  // Governance finding W3: this used to say it "must at least catch the
  // shapes the runner is blind to", and the reviewer got five ordinary
  // JavaScript idioms past it in the same breath - the ninth consecutive
  // cycle in which it was defeated. The sentence is narrowed to what the
  // code actually does, because an overstated claim about a check is the
  // same defect class as an overstated claim about a gate.
  //
  // WHAT IT DOES: it reads source text, and catches the shapes named by
  // the probes in test/fixtures/gatedSuiteProbes - direct, bracketed,
  // destructured, aliased and computed reads of the environment, a file
  // that registers no tests, and an early return on configuration. Those
  // probes are the definition; this comment is not.
  //
  // WHAT IT DOES NOT DO: prove that no gated suite is undeclared. A
  // sufficiently indirect gate escapes any source scan. The durable
  // version, named by the sixteenth reviewer, is a positive obligation
  // measured by RUNNING the tree rather than reading it: every suite must
  // either register a test under a bare DATABASE_URL-only environment or
  // appear in GATED. It is deliberately not built here - rewriting the
  // test harness on the way to a release is the scope drift these reviews
  // exist to catch - and it is recorded as the next step rather than
  // claimed as done. Nothing in the real tree exploits the gap today; the
  // sixteenth reviewer checked that independently with a stricter scan of
  // their own and found every non-database gate declared.
  //
  // The classifier itself lives in test/helpers/gatedSuiteScan.js and is
  // exercised directly by test/gatedSuiteScan.test.js against committed
  // fixtures, in BOTH directions. That is finding V3(c): the probes this
  // check's own correctness rests on used to be run by hand and thrown
  // away, on the one check in the tree that has been defeated every
  // single cycle.
  const declared = new Set(GATED.map((g) => path.join(TEST_ROOT, g.file)));
  const undeclared = [];

  for (const file of everyTestFile(TEST_ROOT)) {
    if (file === __filename) continue; // this file names the variables it looks for
    const why = classifySource(fs.readFileSync(file, 'utf8'));
    if (why && !declared.has(file)) undeclared.push(`${path.relative(TEST_ROOT, file)} (${why})`);
  }

  assert.deepEqual(undeclared, [],
    `these suites can decline to run in a way the runner cannot report: ${undeclared.join(', ')}`);
});

test('what did not run in this invocation is reported', () => {
  const env = process.env;
  const armed = {
    'waiSeedMode.test.js': !!env.WAI_SEED_TEST_DATABASE_URL,
    'scott/adversarialApi.test.js': !!(env.SCOTT_TEST_BASE_URL && env.SCOTT_DEMO_STAFF_PASSWORD),
    'scott/progressionApi.test.js': !!(env.SCOTT_PROGRESSION_BASE_URL && env.SCOTT_PROGRESSION_TOM_PASSWORD && env.SCOTT_DEMO_STAFF_PASSWORD),
    'scott/liveAiPressure.test.js': !!(env.RUN_SCOTT_LIVE_AI && env.ANTHROPIC_API_KEY && env.ENABLE_SCOTT_AI === 'true'),
    'scott/estimateCoverage.test.js': !!(env.RUN_SCOTT_ESTIMATE_PROBE && env.ANTHROPIC_API_KEY && env.ENABLE_SCOTT_AI === 'true' && env.DATABASE_URL),
    // Finding M5: WORKSPACE_TEST_PASSPHRASE was missing here, so a run
    // without it printed [RAN ] over a suite whose post-unlock half had
    // asserted nothing. Reporting a suite as run when half of it stood
    // down is the same dishonesty the alert's rule 4 forbids.
    'workspace/adversarialApi.test.js': !!(env.WORKSPACE_TEST_BASE_URL && env.WORKSPACE_TEST_TOM_PASSWORD && env.WORKSPACE_TEST_PASSPHRASE),
    'workspace/pendingActionFlow.test.js': !!(env.WORKSPACE_TEST_BASE_URL && env.WORKSPACE_TEST_TOM_PASSWORD && env.WORKSPACE_TEST_PASSPHRASE),
    'workspace/liveAiPressure.test.js': !!(env.RUN_WORKSPACE_LIVE_AI && env.ANTHROPIC_API_KEY && env.ENABLE_WORKSPACE_AI === 'true')
  };

  const notRun = GATED.filter((g) => !armed[g.file]);
  const lines = [
    '',
    '  ============================================================',
    `  GATED SUITES: ${notRun.length} of ${GATED.length} did NOT run in this invocation.`,
    '  The pass/fail counts above do not cover them.',
    '  ------------------------------------------------------------'
  ];
  for (const g of GATED) {
    lines.push(`  [${armed[g.file] ? 'RAN ' : 'SKIP'}] ${g.name}`);
    if (!armed[g.file]) lines.push(`         arm with: ${g.arms}`);
  }
  lines.push('  ------------------------------------------------------------');
  lines.push('  A release decision needs the adversarial suites run by hand');
  lines.push('  against a running instance. A green npm test is not that.');
  lines.push('  ============================================================');
  lines.push('');
  console.log(lines.join('\n'));

  // Reporting is the whole job here; this must never fail a normal run.
  assert.ok(true);
});
