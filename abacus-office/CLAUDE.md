# A2B staff office (abacus-office)

The code record for the A2B staff office from 30 November 2026. Kept by the
worker A2B CORNWALL | STAFF OFFICE BUILDER. The current state of the job is
in Drive, not here: A2B CORNWALL | STAFF OFFICE BUILDER HANDOFF (Drive id
`1GMK3-mXXAVo51LRQi1hJa5oCqjZBatPD2jNXueC9ayE`), with the worker brief
(`1BrVd2w934qjAPw5RhamOYOA3Vt1rIyQMZfL3HgLiabk`). Read both before any
material work. Where this file and the Handoff disagree, the Handoff wins
and this file is corrected.

History before 30 November 2026 is in the root `CLAUDE.md`, sections "Abacus
office: Dan's own staff workspace" onwards (main's copy stops at 28
November; the sections of 29 November are on the branch
`claude/new-session-hbgp04`, read with `git show
origin/claude/new-session-hbgp04:CLAUDE.md`). This worker never edits the
root `CLAUDE.md`.

## What this is

A web office for Dan's three taxi companies (Abacus & Falmouth Taxis,
Coastline Travel, A2B Cornwall), live at https://www.a2bstaff.com. Its own
Express app (`node abacus-office/server.js`), its own Railway service and
its own Postgres. It is not part of the Arrington website and never touches
its database.

The repository is PUBLIC. Nothing of Dan's goes into it: no staff names, no
customers' details, no mailbox contents, no credentials, no commercial
terms. Tests and demonstrations use made-up data on `example.invalid`
addresses.

## Standing rules (Tom's, they do not change without him)

- Nothing goes to a customer and nothing is booked without a member of
  staff pressing the button. The office drafts; a person sends and books.
- No real mailbox is connected before the data processing agreement is
  signed, Dan has approved, and Governance & Assurance has been told.
- Governance & Assurance is told before the first booking is written into
  live iCabbi.
- No address goes on the live address list until Dan confirms that office
  has a fixed internet address.
- Commit `2836569` (office AI at high effort) is on
  `claude/new-session-hbgp04` only and does not go to main without Tom's
  decision.
- No push or merge to main without Tom's word in this worker's chat. A push
  to main redeploys BOTH the website and the live office.
- The worker never reads, types, relays or stores a password, key or token.

## Who owns what

Owned here: `abacus-office/**`, `test/abacusOffice*.test.js`, the office's
own entries in `test/gatedSuites.test.js`, this file.

Shared, owned by ARRINGTON WEBSITE & HOSTING: `lib/taxiOffice/**` (writing
rules, `humanise`, workers, mail drivers; the Tidewell demo office uses
them too), `backup/backup.sh`, `.github/workflows/deploy.yml`,
`routes/officeNotice.js`, the rest of `test/gatedSuites.test.js`, the root
`CLAUDE.md`. To change one: tell Tom in one line first, make the smallest
change, run `test/taxiOffice*.test.js` as well, and leave a one line dated
note in the Website & Hosting Handoff Log. The branch
`claude/new-session-hbgp04` is read only for this worker.

## Layout

- `server.js` boots (schema, owner, timers); `app.js` holds every route.
- `db/schema.sql` is applied at boot and must upgrade an existing database
  in place (`ADD COLUMN IF NOT EXISTS`, guarded `DO` blocks).
- `lib/store.js` database access; `lib/cases.js` who may see what
  (`canSee`, `scopeFor`, `caseScope`, `seesEveryCompany`, `portalFor`).
- `lib/ai.js` prompts and calls; `lib/compose.js` the Write worker;
  `lib/firm.js` firm facts from `ABACUS_OFFICE_FIRM_*`.
- `lib/mailbox.js`, `lib/mailroom.js`, `lib/graphMailbox.js`,
  `lib/secretBox.js` mailboxes (server's own, per company, Microsoft 365,
  sealed sign-ins). Nothing sends.
- `lib/dispatch.js`, `lib/icabbi.js` bookings (by hand by default).
- `lib/fares.js` tariff and the Carrick fare card; `lib/channels.js`
  complaint channels; `lib/alerts.js` manager email; `lib/visits.js`,
  `lib/notify.js` who has been in.
- `lib/bulkUsers.js` adding many staff; `lib/addresses.js` the office
  address list; `lib/passwordHelp.js` who may give whom a password.
- `views/*.ejs`, `public/office.css`, `public/office.js`,
  `public/brand/<company id>.webp`.

## State of the code, 30 November 2026

**RELEASED 30 November 2026, about 17:31 UTC, on Tom's word ("put it
live"):** main is `940544c`, a merge of this worker's branch; live office
deployment `4c9ead6c`, boot log read. Everything numbered 1 to 5 below is
now live. On live the car list shows nothing (no `ABACUS_OFFICE_FLEET`
there), no address is listed, and the approved-device routes (6) are
switched off: they answer Not found and no device counts unless
`ABACUS_OFFICE_DEVICES=on`, which is set nowhere. The two paragraphs
below describe the state before that release.

**Live (main `b44567d`, office deployment `416de6bc`, 29 November 2026):**
no mailbox (`ABACUS_OFFICE_MAIL_DRIVER=none`), bookings keyed into iCabbi by
hand, AI on, alerts on screen only, three companies, three login levels
with company limits, complaints from any channel, Write, Council, fares
(no tariff chosen on live), search, standard replies, reports, a first
sign-in that asks only for the new password.

**On this worker's branch, not on main (merge `21eae16` = main `b44567d`
plus `20aa88b`, then the work of 30 November on top):**

1. Adding many staff at once from a pasted list or a PDF (`a7fa9a0`):
   Users, owner only. `lib/bulkUsers.js` reads the list in plain code and
   refuses anything it cannot place; one bad line adds nobody. One off
   passwords are shown once (`views/users-added.ejs`) and stored only as a
   hash. A batch id makes it once only. `test/abacusOfficeBulkUsers.test.js`.
2. Operators held to their office's internet address (`37b67ae`):
   `lib/addresses.js`, table `allowed_addresses`, Settings "Where staff can
   sign in from", owner only. Only operators are held; a company with no
   address is not locked. The visitor's address is the `X-Real-IP` header,
   never `req.ip` (which is Railway's edge). IPv6 is matched on its /64.
   `test/abacusOfficeAddressLock.test.js`.
3. A forgotten password tells a manager (`20aa88b`): `/forgot`, table
   `password_requests`, `lib/passwordHelp.js`, a list at the top of Today
   for managers, a one off password shown once
   (`views/password-given.ejs`). The owner's own password is reset only
   from Railway by Tom. `test/abacusOfficeForgotPassword.test.js`.

4. The council record (30 November 2026): `lib/councilRecord.js` (pure),
   table `council_notes`, a "Council record" panel on the Council page,
   `POST /council/notes` and `/council/notes/:id/remove` (managers and the
   owner). Notes of meetings, minutes, calls and letters, per company or
   for every company. The AI is given the record whenever it drafts to the
   council (`firmFor(kase, { council: true })`, then `forPrompt` in
   `ai.councilSystem`, `ai.councilRedraftSystem` and the council kinds in
   `compose.composeSystem`), newest first, 40,000 characters at most, and
   is told how many older notes did not fit or that there are none. Never
   given for a customer email. A manager set to one company sees that
   company's notes and the shared ones. A removed note is kept, marked
   removed. Notes are typed or pasted; reading a PDF of minutes is not
   built. `test/abacusOfficeCouncilRecord.test.js` (three planted faults
   each turned a test red).
5. Cars coming up for MOT and plate (30 November 2026): `lib/fleet.js`
   (pure), a slim list at the top of the Council page, the whole group's
   fleet for every manager and owner whichever company they are set to
   (Tom: "cars for the whole company"). A car comes on 28
   days before its MOT, nearest MOT first, red under 7 days or overdue,
   yellow under 14. **Example cars only**: ten made-up cars, labelled on
   the page as examples, shown only where `ABACUS_OFFICE_FLEET=example`
   (set on the preview, never on live), and never given to the AI. The
   real dates are to come from iCabbi; nothing reads iCabbi for them yet.
   `test/abacusOfficeFleet.test.js` (two planted faults watched red).
6. Approved computers (30 November 2026; finished the same evening, on
   the preview only, NOT live): a held person gets in from a listed
   address, from an office computer approved for their company, or from a
   device approved for them alone (`addresses.isHeld`, `check` with
   `devices` and `deviceHash`). Who is held is set per person on Users
   (`users.held`: null is the usual rule, operators held and managers
   not); the owner is never held. A browser carries a random token in an
   httpOnly cookie (`abacus.device`, 400 days) and only its SHA-256 is
   kept (table `devices`). The owner approves the computer they are on in
   Settings; anyone turned away with the right password can ask
   (`/device/ask`), a manager who could give that person a password
   decides on Today (`/device-help/:id/approve|refuse`), as an office
   computer or for that person only; the owner removes one in Settings.
   A company is locked once it has a listed address or an office computer;
   a person's own device locks nobody. **Everything is behind
   `ABACUS_OFFICE_DEVICES=on`** (`devicesOn` in `createApp`): unset, every
   device route is Not found and no device counts. Set on the preview
   only. `test/abacusOfficeDevices.test.js` (five planted faults each
   turned a test red). Known limits: the approval lives in one browser, so
   a private window, another browser or cleared data means asking again,
   and somebody with hands on an approved machine could copy it. A CSS
   class name to avoid: `.to-fleet-soon` already exists from the Tidewell
   office; the car list uses `.to-car-*`.

7. Write knows what a booking needs (1 December 2026): the `BOOKINGS`
   block in `lib/compose.js`, built from `dispatch.REQUIRED`, for every
   kind but council and outreach. A reply about a journey asks for each
   missing item by name (never "a few details"), repeats back what was
   given and never says a job is booked unless staff said so. Tests in
   `test/abacusOfficeWrite.test.js`.
8. Write check (1 December 2026): `lib/writeCheck.js`. With the AI on and
   `ABACUS_OFFICE_WRITE_CHECK=<label>` set, the server at boot asks the
   real AI to answer one made-up Truro booking and logs the reply as
   `Abacus office write check <label>: {...}`. Unset or empty, nothing
   runs. Used once on the preview (label `truro-1`), then set back to
   empty. Never set it on live without Tom's word.

9. Luggage (1 December 2026, live on main `5fc8160`): the AI asks about
   large luggage only for airports, ports and trips to a station, in Write
   and in the inbox worker.
10. The contract file (4 December 2026, on this worker's branch only, NOT
   on main, switched off everywhere): `lib/contractFile.js` (pure), tables
   `contract_items` and `contract_work`, page `/contract`,
   `views/contract.ejs`. The owner's own file on one dispute with one
   supplier: the contract, bills, letters both ways, calls, notes, and law
   a person has looked up. The AI sets out a timeline, finds where the
   other side broke its terms or contradicted itself, drafts a letter or
   answers a question, always quoting item numbers. **Owner only, and only
   where `ABACUS_OFFICE_CONTRACT=on`** (`contractOn` in `createApp`);
   unset, every route is Not found for the owner too. The other side's
   name is `ABACUS_OFFICE_CONTRACT_WITH`, never written in this repository.
   The AI is told it is not the lawyer and to name no case or Act that is
   not in the file as an item of law; plain code (`unchecked`) then looks
   for anything shaped like a case or an Act in what it wrote and flags
   whatever the file does not contain. Legal questions go in a list "for
   a solicitor to confirm". Nothing is sent; nothing is written to
   Activity or to a visit (managers read both). One asking is one piece
   of work (`ask_id`). Items are pasted text, 60,000 characters each;
   reading a PDF is not built. `test/abacusOfficeContractFile.test.js`
   (four planted faults each turned a test red). 221 of 221 tests. New
   scope: Tom's word in chat on 4 December 2026 ("Lets have it ready to
   be merged"); no price or written scope yet, and the Brief does not
   yet name it. Not tested with the real AI or a real document.
   **A whole transcript in one paste** (`splitTranscript`, 4 December,
   same branch): `POST /contract/import` splits a long file into separate
   dated items in plain code (no AI), one per `=== code | date | title ===`
   section and one per email inside a thread (a `From:` line followed by
   `Date:` or `Sent:`), marks copies of the same email, and shows the list
   to check (`views/contract-import.ejs`); `POST /contract/import/add`
   adds the ticked ones, none if any is wrong, once only. A "Text or
   WhatsApp message" kind was added. Where the real papers are kept is in
   the Handoff, not here. 222 of 222 tests.
   **A telecoms expert in Tom's voice** (Tom, 4 December, same branch):
   the `TELECOMS` block tells the AI where business telecoms disputes
   turn (who the contract is with, minimum term and what started it,
   renewal, notice, early termination charges, equipment on a separate
   hire agreement, price, what was promised at sale, who signed, service,
   the size of the business). It names no Act, case or regulator's rule,
   and a test holds it to that. Everything is written to the office's
   `WRITING` rules (Tom's 01A voice); a letter ends "Kind regards," and is
   laid out by `humanise`. Still not the lawyer.

**RELEASED 1 December 2026, about 09:13 UTC, on Tom's word ("need to
merge the chnagse on to the site as well"):** main `5e6aab6` carries
items 6 to 8. Approved computers stays OFF on live
(`ABACUS_OFFICE_DEVICES` unset there); switching it on is Tom's separate
word, after Dan says who is held. 215 of 215 tests before the merge.

The merge kept both sides in `public/office.css` and
`test/gatedSuites.test.js`. It does not contain `2836569` and changes no
root `CLAUDE.md`. Releasing it is a merge of this branch into main, on
Tom's word only.

## Testing

Local Postgres with two empty databases, then:

```bash
export ABACUS_OFFICE_TEST_DATABASE_URL=postgres://.../office_a
export ABACUS_OFFICE_MAILBOX_TEST_DATABASE_URL=postgres://.../office_b
node --test test/abacusOffice*.test.js test/gatedSuites.test.js \
  test/taxiOffice*.test.js test/noEmDashes.test.js
```

- 30 November 2026, on merge `21eae16`: 200 tests, 200 pass, 0 fail.
  With the council record and the car list (`67a0d0f`): 210 of 210.
  With approved computers finished: 213 of 213.
  (29 November: 183 on main, 198 at `20aa88b`.)
- The AI is stood in for; no key is used locally.
- Each fix or feature needs a test that was watched failing without it.
- Tests that book a job use dates in 2031. A fixed near date starts
  failing the day after it.
- `test/abacusOfficeLiveFaults.test.js` has failed in a full run a few
  times ("Cannot set headers after they are sent") and passed alone. Not
  traced. It passed in the run above.
- For a click through: `node abacus-office/server.js` against a local
  database with the mail switch at `none` or `demo`; check 1440px and a
  390px phone in Chromium.

Not tested by anyone yet, say so each time: a real mailbox, real iCabbi, a
real office line, a real phone, the real AI reading a real staff PDF, a
real alert email.

## Traps already paid for

- `helmet` sets `Referrer-Policy: no-referrer`, so `req.get('referer')` is
  always empty. Never read the referrer; use `backFor` in `app.js`.
- express-session writes a redirect's headers before its save finishes;
  every redirect saves first. The CSRF token is tied to the session id, so
  the sign-in page's session must exist before the form posts.
- A phone's password filler can send a form twice; `office.js` sends a
  form once (`data-sent`).
- `req.ip` is Railway's edge address. The visitor is `X-Real-IP`.
- Mailbox drivers hand over local London times with no zone
  (`londonInstant` in `store.js`).
- Anything pressed twice must be claimed in the database first
  (`claimApproval`, `claimBooking`, `claimPasswordRequest` and the like).
- The model's own missing list is not trusted for bookings:
  `missingFromReading` works it out in plain code.
- While `ABACUS_OFFICE_OWNER_PASSWORD` is set on a service, every deploy
  resets the owner. Tom sets it, signs in, then deletes it.

## Railway (ids are not secrets)

Project `55465ed5-4c24-41cd-a2cb-ee837f586477`. PRODUCTION environment
`cfa21c37-8d8a-4b4d-86a6-9a32a0f38e4f`
(`c4d93e1c-c6fa-420b-95df-dc2a82795aba` is STAGING; never read it as
production).

- Live office: service `abacus-office`
  `7e719f26-5b44-44d5-bae2-029951c43149`, database `Postgres-bYAT`.
  Deployed by the second step of `.github/workflows/deploy.yml` on every
  push to main. Start `node abacus-office/server.js`, healthcheck
  `/health`.
- Preview: service `abacus-office-preview`
  `bff75c94-4494-4aad-9572-d53e9a01c784`, database `Postgres-qoUL`,
  https://abacus-office-preview-production.up.railway.app. Made-up data
  only. Follows a GitHub branch; a push to that branch redeploys it.
- Weekly backup: `office-db-backup-to-drive`
  `fa925ac3-a2f5-4a0e-8ab0-cf27e243fe6b`, Mondays 03:30 UTC.

The sandbox cannot open a2bstaff.com or railway.app. A deploy is confirmed
from Railway's deployment list and boot log; an outside request is made
from a GitHub Actions runner. Railway variables: names and presence only.
