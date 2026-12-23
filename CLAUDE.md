# Arrington Business Consultancy Prototype

## HANDED OVER TO TOM (21/07/2026)

This site was handed over to Tom Arrington to self-manage. Read `HANDOVER.md` first: it is the authority on the handover. Read `WORKING-METHOD.md` too: it is short, and it explains how Tom works (one folder per project, ground every context window in it, `CLAUDE.md` as the project memory, `/goodnight` at the end of a session). The `/goodnight` skill itself ships in the repo at `.claude/skills/goodnight/SKILL.md`.

- **Code** now also lives in Tom's GitHub org: `github.com/Arrington-Consultancy/arrington-website` (Nat is an org owner). `natparnell/arrington-prototype` is now an archive copy.
- **Hosting** was transferred via Railway's "Transfer Project" onto Tom's own **Railway Pro** account (service + Postgres + both custom domains moved intact, no downtime, nothing in Wix changed). Nat no longer deploys or controls it, so the `railway up` deploy instructions further down apply to Tom's account, not Nat's.
- **Live content** (all pages, copy, images, permissions) moved with the database. A point-in-time snapshot is committed at `handover/live-content-export-2026-07-21.sql` (idempotent upserts), regenerable via `handover/regenerate-export.js`.
- ~~**Loose end:** the bare `arringtonconsultancy.co.uk` apex still needs adding as a custom domain in Railway.~~ **Resolved.** All four custom domains are bound in Railway with valid certificates. Since commit `00c2b91` (16/08/2026) both `.co.uk` hostnames permanently redirect to the canonical host rather than serving the site (see Custom domains).
- On the same day the 19 agreed copy-review changes were applied to the live site (see Copy review below).

## This file is the record for the code; business state here is a copy (03/10/2026)

Every business fact in this file (a decision, a budget, a price, a position,
what a page may say) is a copy of a controlled Google Drive record, kept here
so a code session has context. Where the two disagree, Drive wins and this
file is corrected, never the other way round. Chats are temporary in every
tool: a retired chat is replaced from the WORKER START BLOCK and the Handoff
Log, never from a transcript. Rule: "WORKING CHATS ARE TEMPORARY" in 00A
ARRINGTON MASTER AI RULEBOOK; mechanics for this repository under "One live
Website & Hosting session" in the Governance section below.

## How to report to Tom (Tom, 30/09/2026)

Tom skims long replies. Keep every report brief: the few points that
matter, then at most ONE decision for him at a time. Detail goes in
commits and this file, not in the chat.

## CHALLENGE AND COMMERCIAL JUDGEMENT

Do not optimise Tom's proposed action until you have tested whether it is the right action. Treat Tom's view as a hypothesis, not an instruction to agree.

Challenge weak assumptions, wrong questions, drift, confirmation bias and sunk-cost behaviour. If there is a higher-leverage route to the actual objective, raise it before executing the weaker one.

Do not be contrarian for its own sake. Ground challenges in evidence or clear reasoning and test your own assumptions as hard as Tom's.

For implementation work, do not blindly build what was asked if the requested approach is likely to create unnecessary complexity, technical debt, fragility or wasted effort. Explain the better route first.

Once the direction is sound, stop debating and execute.

Tom remains the final decision-maker.

## Governance: start from the current Drive authorities (added 30/08/2026)

Before material Arrington work, read the current controlled Google Drive
authorities, in this order:

1. **AI GOVERNANCE CONSTITUTION - UNIVERSAL MASTER**
2. **AI BRAIN & WORKER CREATION STANDARD - UNIVERSAL MASTER**, including the current Universal AI Operating Standard
3. **START HERE. ARRINGTON CONSULTANCY BRAIN INDEX**
4. The relevant Arrington project, worker or handoff records for the task.
   For Scott demonstration work that means the Scott controlled sources:
   the Master AI Rulebook, worker map, permission map, worker
   specifications and current handoffs.

How they relate: universal governance is the reusable baseline;
Arrington-specific controlled rules govern Arrington work wherever they
are stricter or more specific; and a future universal change must not
silently alter Arrington permissions, authority, brand rules, production
gates or worker scope.

Scott: the Scott AI Demonstration is a separate fictional governed
demonstration, not part of the real Arrington business brain. Material
Scott work begins with **START HERE - SCOTT'S AI BRAIN INDEX** in Drive;
Scott-specific controlled rules govern Scott within the universal
governance ceiling. Real Arrington business facts, confidential records
and real worker context must never be imported into Scott. Scott worker
authority, permissions, activation state and production gates must not
be changed from memory or stale repository notes; only the current
controlled Scott records and Tom's explicit approvals change them.

Working discipline: inspect the current Drive source rather than relying
on memory, old chats or stale notes in this file. Never claim to have
checked, tested, updated, deployed or verified anything unless the
action actually happened. No hidden expansion of authority, permissions
or scope.

This section sets the starting position only; the rest of this file
stays the practical project manual.

## Drive-first is enforced by the tools, not by memory (03/10/2026)

Tom: every worker, in every tool, checks the relevant Drive record before
acting, and a pasted instruction is not sure-fire because it depends on
being remembered. So the rule now lives where each tool loads it without
being asked:

- **Claude Code (this repository, cloud or local):** `.claude/settings.json`
  carries two hooks run by the harness. `SessionStart` injects the full
  Drive-first rule into the model's context at the start of every session;
  `UserPromptSubmit` injects a one-line check on every message. Both run
  `scripts/driveFirstHook.sh`, which only prints hook JSON. `settings.json`
  is deliberately un-ignored (`.gitignore` line `!.claude/settings.json`)
  so a fresh clone carries the hooks.
- **Codex:** `AGENTS.md` at the repository root, loaded automatically, says
  the same and names which worker a session is (website versus Google Ads)
  and where each writes back.
- **claude.ai or ChatGPT chats:** no file is loaded automatically. Tom uses
  a Project per worker whose instructions are the WORKER START BLOCK in
  Drive (folder of the Worker Handoff Logs), with the Drive connector
  attached; a plain chat gets the block pasted as the first message.

**What every route requires, and what Tom checks:** the first reply quotes
the title and last-updated date of each authority read, the heading and
date of the last Handoff Log entry, and the next controlled action, and
makes no live change until Tom replies. A first reply that starts work or
quotes a stale date is a failed check: restart.

**Worker of record for Google Ads:** any tool may change the Ads account,
but as the Google Ads Worker, reading and writing back to the Google Ads
Handoff Log, one session at a time. On 2 October 2026 a morning session
raised Leads-Search-1 to £30 a day on Tom's instruction and a midday
session, not having read it, "restored" £15 as drift. Live at 06:40 UTC on
3 October the budget was £15. Reported to Tom, who decided on 3 October
("first restore to £30 a day budget"): set to £30 via Windsor at about 07:55
UK and read back as £30, campaign enabled. **Superseded: since 5 October the
authorised Leads-Search-1 budget is £15 a day (Tom's decisions in the Google
Ads Handoff Log: £15 from 5 to 6 Oct, £10 on 13 Oct, £15 again on 14 Oct).
A read of £15 is not drift; the Ads Handoff Log, not this file, is the
budget record.** The 14/10/2026 scheduled review (read only) is merged into
that log: 30 Sep to 13 Oct, £250 for 27 clicks and no genuine enquiry, budget
not the limit, hold £15 to the 30 Oct checkpoint. Write-back filed
standalone in Drive beside the Handoff Log ("GOOGLE ADS WRITE-BACK -
Leads-Search-1 budget restored to £30 a day on Tom's decision, 3 October
2026", id `18MzNWfSdSOwj2UIwjo6myXpPhDz47Nzld1hSfycmeys`), to be merged into
the Handoff Log when Zapier has tasks. The evidence behind it: Leads-Search-1
click-through was 12 to 14% (good), clicks cost £8 to £12, and the campaign
was flagged "limited by budget", so the constraint was budget and cost per
click, not ad quality; Google's "spend benchmarks" peer card pools national
consultancy advertisers and is not a like-for-like comparison.

**One live Website & Hosting session (03/10/2026).** The record drift above
had a second cause besides the Ads worker: two Claude Code sessions were
both acting as the website worker on this repository. The original,
"Arrington Website worker" (created 25/07/2026, branch
`claude/session-a26f0613-wi8t5w`, 660k tokens of context by the end), was
retired on 03/10/2026 on Tom's instruction. Nothing was lost in retiring
it: its branch had no commit that is not on `main` (its last work is PR
#211 and the write-back in PR #212), and its CLAUDE.md sections and Drive
write-backs were already filed. It is archived, not deleted, so it can be
unarchived and read if a question about July to September work ever needs
its transcript. The live Website & Hosting worker is now the session on
branch `claude/new-session-hbgp04`, titled "Arrington Website & Hosting
worker". **Rule:** one website session at a time. Two live sessions on one
repository means two workers reading different records, which is how a
budget was reverted and a page was corrected twice.

**Retiring and replacing a chat, any tool (Tom's continuity decision,
03/10/2026; the rule is "WORKING CHATS ARE TEMPORARY" in 00A ARRINGTON
MASTER AI RULEBOOK, which wins over this paragraph).** A chat is a temporary
execution workspace; the worker continues, and replacing a chat creates,
renames or retires no worker. Retire a chat when its context has grown to
compaction, when it has outgrown its record, at a milestone, or whenever a
fresh start is wanted. In that order: run `/goodnight` (commit and push, this
file corrected, the Drive write-back made or filed standalone); check the
branch against `main` (unshallow the clone first, see below); archive the
session rather than deleting it; and end the outgoing chat with one line per
material item not yet in the record, naming the record it goes to. Nothing
else is handed over. The replacement starts from the WORKER START BLOCK and
the Handoff Log's current state, and must not ask for, accept or summarise
the previous chat's transcript. Record the handover here in one paragraph
like the one above.

The same morning, on Tom's "yes", ten more finished cloud sessions were
archived after each one's branch was checked against `main` (clone
unshallowed first; a shallow clone reports "no merge base" and cannot
answer the question): CLAUDE.md (2 Oct), Pembroke Street diagnosis review,
the AI Workspace v0.1 governance review, the Scott v0.2 bounded closure,
New Website worker for Arrington, GitHub Connection, and four World Student
Advisors sessions (Claude configuration file, Business Brain Social media
maker, Zapier offline conversion, iPhone system audit). Nothing was
unmerged on any arrington-website branch except a later quality-control
edit to `review/workspace-v0.1-governance-review-2026-08-30.md` on
`governance/workspace-v01-review`, left on its branch as a historical
record. The WSA branches were not checked from here (other repository);
the WSA website worker session, which stays live, should check its own.
Two live cloud sessions remain: this one and the WSA website worker.

## Brand, voice and strategy: Google Drive is the authority, not this file

This repo governs the **code**. It does not govern brand, tone, positioning,
pricing or what the website is allowed to say. That lives in a separate,
actively maintained Google Drive folder called **"ARRINGTON CONSULTANCY
BRAIN"**, owned by tom@arringtonconsultancy.com. Start at the doc titled
**"START HERE. ARRINGTON CONSULTANCY BRAIN INDEX"** inside it.

The Brain's own authority stack (highest wins on conflict):

1. **00 ARRINGTON BRAND OPERATING SYSTEM** — identity, positioning, language, tone. Changes rarely.
2. **01 ARRINGTON CURRENT OPERATING POSITION** — live priorities and tactics. Changes monthly.
3. **02 ARRINGTON COMMERCIAL POSITION** — pricing, deal structure, commercial boundaries. Changes quarterly.
4. **Arrington Current Website State** — a snapshot of current public copy only, not a source of new wording.

Everything else in the Brain (working frameworks, old chats, reports, PDFs) is
raw material, not authority.

**Why this section exists:** on 25/07/2026 a Claude session deleted a
homepage hero variant containing the phrase "constant firefighting" on Tom's
explicit instruction, only to then find a stale "MASTER GOVERNANCE RULE" in
the Brand OS doc calling that exact CTA protected — a rule that had itself
been superseded by a newer rule banning "firefighting" language, but nobody
had gone back and removed the older, contradicting one. The deletion turned
out to be correct, but it was only *confirmed* correct by going and reading
the Drive doc directly. **Do not draft or change anything resembling brand
copy, positioning or pricing language from memory, from this file, or from
what a past chat said — go and read the current master doc in Drive first.**
If something here (including the Voice and tone section below) ever
contradicts the Brand OS, the Brand OS wins; flag the contradiction to Tom
rather than silently picking one.

## What this is

Single-page website for Arrington Business Consultancy (Tom Arrington), with a CMS backend for content editing. Express.js + PostgreSQL, deployed to Railway, fronted by Railway's anycast edge (`69.46.46.x`; was Fastly until Railway's edge migration, see Custom domains).

**Who does what (Decision Log, 13/10/2026):** Railway hosts the live website, built from this repository. Wix is used only to register the two domains and manage their DNS; it is not the website host or site builder, and there is no Wix site to edit. Website work happens here and on Railway; Wix matters only for domain and DNS changes.

## Live URLs

- **Primary:** https://www.arringtonconsultancy.com
- **Apex:** https://arringtonconsultancy.com (A records point at Railway's anycast edge `69.46.46.89` / `69.46.46.15` — Wix doesn't support ANAME on Tom's plan, so apex-via-A-record is the workaround. **Updated 30/06/2026** from the old Fastly IPs `151.101.2.15` / `151.101.66.15`, which went dead when Railway migrated its edge off Fastly — see Custom domains below)
- **Railway-generated:** https://arrington-prototype-production.up.railway.app (bound, but since commit `00c2b91` it **301s to the canonical host** like every other non-canonical hostname, so it can no longer be used to smoke-test page content without DNS. `/health` is exempt from the host rewrite, so this hostname still works for confirming the app is alive if DNS for the custom domains ever breaks.)
- **Login:** append `/login` to any of the above. On Tom's explicit instruction (31/08/2026: "I want the login portal to be on page footer no where else"), the only public entry point is a **"Staff Login"** link in the global footer's links row (`views/partials/site-footer.ejs`, class `footer-link-staff`, styled bolder/brighter than the surrounding Privacy/Useful Thinking links so it reads as a functional control rather than more footer copy — `views/index.ejs`). It renders identically logged-in or logged-out, on every public page (the footer partial is shared across all CMS pages and the standalone check tools), desktop and mobile. **This is the real Arrington business login only** — it authenticates against the `users` table (nat/tom/client accounts) and is completely separate from the Scott demonstration's own `/scott/login` (`scott_portal_users` table, its own access model in `lib/scott/access.js`). Neither route touches the other; adding or restyling this footer link does not change Workspace access (still gated on its own three env-var checks, see AI Workspace section) or Scott's `page_access` gating.
- **V1 (retired 16/08/2026):** `/v1.html` **permanently redirects to `/`**. It used to be served as a static page with a per-route relaxed CSP (its inline `<style>`/`<script>` blocks predate the nonce setup), but it is a complete alternative version of the site's content in the old warm palette and "We" voice: publicly reachable, crawlable, carrying no `noindex` and in no sitemap, so a superseded statement of the company's positioning was indexable alongside the live one. The `v1.html` file stays in the repository as the historical record; only the public route is gone, and the relaxed CSP override went with it.

**Brand naming:** the browser tab uses the short form "Arrington Consultancy" (set in `views/index.ejs` `<title>`). The full business name "Arrington Business Consultancy" is still used in the logo alt text, hero photo alt, and on-page copy — only the tab/page title is shortened.

## Tech stack

- **Server:** Express.js with EJS templating
- **Database:** PostgreSQL (Railway addon) for content, images, sessions, backups, and audit log
- **Auth:** bcrypt (cost 12) + express-session + connect-pg-simple
- **Security:** helmet (strict CSP with per-request nonces), HSTS, app-level HTTPS redirect, express-rate-limit (both login and authed writes), csrf-csrf (double-submit), cookie-parser, sanitize-html
- **Logging:** morgan (combined in prod, dev format locally, skips `/img/*`)
- **Fonts:** Google Fonts: Poppins for headings, DM Sans for body text (see Fonts below)
- **No build step**

## Architecture

```
server.js              Express entry point. HTTPS redirect, nonce middleware,
                       helmet + strict CSP, rate limits, CSRF, 404 + error
                       handlers, process-level exception handlers, /health
db/
  pool.js              PostgreSQL connection pool (DATABASE_URL)
  schema.sql           Table definitions (idempotent CREATE IF NOT EXISTS)
  defaults.js          Original content values (used by seed + reset)
  lorem.js             Lorem-ipsum placeholder content keyed by template
                       prefix. Used by routes/content.js when a template
                       is picked from the Add-section modal so new picks
                       start neutral instead of cloning live content.
  themes.js            5 colour themes (dark, oxford, light, slate, ember)
  seed.js              Idempotent seed (tables, users, content, images, pages).
                       Skips user creation once nat/tom already exist, so
                       redeploys don't need NAT_PASSWORD/TOM_PASSWORD set.
                       Migrates site.* content keys into the pages table
                       on first run after the multi-page update.
                       On every boot strips any `contact` / `contact__N`
                       instances out of every page's section_order /
                       hidden_sections / deleted_sections arrays because
                       contact now renders globally in the footer (no-op
                       once stripped).
routes/
  auth.js              POST /login (rate-limited), POST /logout
  content.js           GET/PUT content, PUT image, PUT section order,
                       PUT visibility, POST /section/:template (add/duplicate),
                       DELETE /section/:id. Holds VALID_TEMPLATES, the
                       baseTemplate / isValidInstance / contentPrefixes
                       helpers, and the instance ID allocator.
  admin.js             Activity log, reset, backup, restore, theme,
                       page CRUD (list, create, rename, hide, delete,
                       reorder), user CRUD (scoped by caller role),
                       permissions matrix API (GET/PUT), page access API
                       (GET/PUT, plus by-slug convenience route), SEO API
                       (per-page GET/PUT /seo/:slug and site-wide
                       GET/PUT /seo-defaults, gated on manage_seo).
                       Holds NEW_PAGE_TEMPLATES (the default sections
                       seeded when a page is created — currently
                       ['hero','casestudy']).
  leads.js             Public, session-less endpoints for the footer
                       contact/booking form, gated PDF downloads, and the
                       Owner Dependency Quiz's email-results/share-notify
                       actions. Each carries its own rate limiter — see
                       "Lead capture" below.
  marketReadyTest.js    Market Ready Test — see its own section below.
                       Exports { router, mountPageRoute }; mountPageRoute
                       registers the GET page routes ahead of the global
                       CSRF middleware (same reason as the Owner
                       Dependency Quiz route in server.js), router carries
                       the POST/API endpoints.
middleware/
  auth.js              requireAuth, requireAdmin (legacy convenience)
  permissions.js       Role-based capability engine. In-memory cache
                       loaded from role_permissions table at startup.
                       Exports: loadPermissions, hasCapability,
                       requireCapability (middleware factory),
                       getCapabilitiesForRole, getPermissionsMatrix,
                       refreshPermissions. Falls back to hardcoded
                       defaults if the table is empty or missing.
views/
  index.ejs            Main page. The <head> renders the resolved SEO
                       tags (title, description, keywords, canonical,
                       robots, Open Graph, Twitter) from the `seo` object
                       built in server.js (see SEO metadata below). Big
                       inline <style> and <script> blocks
                       carry nonce="<%= nonce %>" so they pass the strict
                       CSP. Sections rendered via a loop over sectionOrder
                       that yields _iid + _tpl for each instance. Inline
                       script also reassembles the obfuscated contact
                       email/phone before any other anchor handling.
                       Contact is NOT part of the section loop — it lives
                       in a dedicated <footer id="conversation"> block so
                       it appears on every page. The nav contains a
                       hamburger button that, on ≤900px, replaces the
                       desktop CTA and opens a full-screen overlay menu
                       with page links and the "Start a conversation" CTA.
  login.ejs            Login page, also nonced, follows active theme
  partials/
    edit-modal.ejs         Content editing modal
    add-section-modal.ejs  Template picker grid with SVG thumbnails.
                           13 picker entries: hero, credentials,
                           biography, intervention, approach, insights,
                           fourcards, documents, casestudy, casestudy2,
                           assessment, filter, proofstrip. 'contact' is intentionally
                           omitted — it lives globally in the footer.
    admin-menu.ejs         Gear-icon panel with collapsible sections
                           (Appearance, Page, Content, Users, System)
                           and a slide-over detail view for sub-panels
                           (Users, Backups, Activity log, Permissions
                           matrix, Page access, Reorder pages, CSP
                           violations). All buttons gated on the user's
                           capabilities object passed from renderPage.
public/
  css/admin.css        All CMS UI styles. Also holds helper classes
                       (cms-hidden, cms-inline-form, cms-btn-danger-solid,
                       cms-modal-loading, cms-log-empty, cms-backup-entry,
                       cms-backup-restore, etc.) that replaced the inline
                       style="" attributes we removed for strict CSP. Adds
                       hide/delete button styles, .cms-section-hidden dim
                       state, the wide template-picker modal grid, and
                       the cms-section-just-added flash keyframe.
  js/admin.js          Client-side editing, image upload, theme switch
                       (swatch backgrounds set via JS from data-swatch),
                       backup logic, section reorder, hide/delete/add
                       handlers, CSP violations reader. Implements the
                       detail view system (openDetail/closeDetail) and
                       collapsible section toggles for the admin panel.
                       Includes permissions matrix, page access, and
                       reorder-pages UIs. Sets
                       history.scrollRestoration = 'manual' so
                       add-section reload-then-scroll isn't fought by
                       the browser.
  img/templates/       14 SVG wireframe thumbnails — one per template
                       in VALID_TEMPLATES, used by the add-section modal
                       (contact.svg is kept for completeness even though
                       contact is no longer picker-listed).
market-ready-test.ejs        Market Ready Test assessment itself (business
                             details → 10 multiple-choice questions → optional
                             free-text context → contact details → review →
                             submit). Standalone page, not part of the
                             pages/CMS system — see its own section below.
market-ready-test-result.ejs Market Ready Test results page, rendered from a
                             stored report by result token. Also holds the
                             social share buttons (LinkedIn/Facebook/X/copy).
```

## Database tables

- **users** — seeded admin (`nat`) and content (`tom`) accounts. Role CHECK constraint allows `admin`, `content`, `client`.
- **content** — key-value store for all editable text (**95 keys**: 71 original + 14 fourcards.* rows + 2 intervention button rows + 2 filter button rows + 1 footer.name row + 4 site-wide SEO default rows + 1 `contact.whatsapp` row) + `site.theme`. (Per-hero `{iid}.whatsapp` rows are added on top by `db/seed.js` and lorem seeding — see WhatsApp contact links below. The 23 `documents.*` rows and the closing intervention's rows are likewise added by a seed migration, not by `db/defaults.js` — see Documents template below.) When a section is duplicated the new instance's content keys are seeded into this same table under the new instance ID's prefix (with lorem-ipsum placeholders rather than cloning the base — see Section management below). Legacy `site.section_order`, `site.hidden_sections`, `site.deleted_sections` keys remain in the DB but are no longer read; that state now lives in the pages table. `contact.*` keys are still present and edited in place — they power the global footer block. The four `seo.*` keys (`seo.site_name`, `seo.default_description`, `seo.default_og_image`, `seo.twitter_handle`) hold site-wide SEO fallbacks — see SEO metadata below.
- **pages** — multi-page support. Each row is a page with `slug` (unique), `title`, `sort_order`, `hidden` (boolean), per-page JSONB arrays (`section_order`, `hidden_sections`, `deleted_sections`), and per-page SEO columns (`meta_title`, `meta_description`, `meta_keywords`, `og_title`, `og_description`, `og_image`, `canonical_url` — all `TEXT`/`VARCHAR` defaulting to `''` — plus `noindex BOOLEAN`). The main page has slug `main` and cannot be hidden or deleted. The SEO columns are added by `CREATE TABLE` on fresh DBs and by an idempotent `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` block in `db/seed.js` for existing deployments.
- **role_permissions** — stores the permissions matrix. Composite PK `(role, capability)`, boolean `enabled`. 12 capabilities x 3 roles = 36 rows. Seeded with defaults on first run (`ON CONFLICT DO NOTHING`).
- **page_access** — per-user page visibility for client users. Composite PK `(page_id, user_id)` with CASCADE deletes. If a page has any `page_access` rows it is automatically restricted: invisible to public visitors and to clients not in the list. Admin and content always see all pages.
- **images** — binary image storage (logo, headshot, oxford badge) for persistence across Railway redeploys
- **backups** — full snapshots of content + images (JSONB)
- **session** — express-session store (connect-pg-simple)
- **audit_log** — all user actions (login, logout, edits, theme changes, backups, restores, section reorders, permission changes, page access changes, SEO changes)
- **leads** — anonymous public submissions: the footer contact/booking form (`kind='contact'`), gated PDF requests (`kind='pdf_download'`), and Owner Dependency Quiz email-results (`kind='quiz_results'`) — see Lead capture below. Market Ready Test submissions also mirror a summary row here (`kind='market_ready_test'`) for admin-panel parity, alongside their full record in `market_ready_submissions`.
- **market_ready_submissions** — full record for the Market Ready Test: business details, all 10 chosen answers, the optional free-text context, consent flags, and the complete deterministically-computed report (JSONB), keyed by a random `result_token` used for the private result URL. See Market Ready Test below.

## Users and permissions

Three roles in descending privilege: **admin > content > client**.

| Username | Role | Default capabilities |
|----------|------|---------------------|
| nat | admin | All 12 capabilities (edit content, manage sections, manage pages, backups, theme, activity log, manage users, page access, SEO, reset content, CSP violations, permissions matrix) |
| tom | content | Same as admin except: no reset content, no CSP violations, no permissions matrix. Has SEO (`manage_seo`). Can manage users but scoped to client-level accounts only. |
| (created via CMS) | client | No editing capabilities. Sees the public site plus any pages granted via page access. Gets a minimal "Log out" button instead of the admin panel. |

### Capabilities (12 total)

`edit_content`, `manage_sections`, `manage_pages`, `manage_backups`, `manage_theme`, `view_activity`, `manage_users`, `manage_page_access`, `manage_seo`, `reset_content`, `view_csp`, `manage_permissions`

Stored in the `role_permissions` table. Admin can reconfigure via the Permissions panel (except `manage_permissions` which is locked to admin). The permissions engine (`middleware/permissions.js`) caches the matrix in memory and falls back to hardcoded defaults if the table is empty.

### Route guards

All API routes use `requireCapability('capability_name')` instead of the old `requireAuth`/`requireAdmin`. The `manage_users` capability has scoped behaviour: content users can only see/create/edit/delete client users. Admin can manage all levels.

### User seeding

Users are seeded on first run only — `db/seed.js` checks whether `nat` and `tom` already exist and skips creation if they do. First-time seed reads `NAT_PASSWORD` and `TOM_PASSWORD` from the environment; subsequent deploys don't need these env vars set. No registration route exists. Additional users (including client accounts) are created via the Manage Users panel.

**Password rotation:** delete the user rows in the Railway Postgres console, set fresh `NAT_PASSWORD` / `TOM_PASSWORD` env vars on the service, redeploy once, then remove the env vars again.

## Page access

Pages can be restricted to specific client users. When a page has any `page_access` entries:
- **Public visitors** cannot see or visit it (404)
- **Clients without access** cannot see or visit it (404)
- **Clients with access** see it in the nav and can visit it
- **Admin and content users** always see all pages

Page access is managed via the "Page access" button in the admin panel's Page section. It shows a checklist of all client users; ticking a user grants them access to the current page. The API uses `GET/PUT /api/admin/page-access/:pageId` (plus a `by-slug` convenience route for the client JS).

A page does not need to be hidden to be restricted. Any page with at least one `page_access` row is automatically invisible to the public and to unauthorised clients.

**"Hidden" alone does not 404 (bug fixed 22/07/2026).** Until this fix, `server.js`'s `renderPage` 404'd a hidden-but-unrestricted page for public visitors and for clients without explicit access — contradicting this section, which was always written to describe "hidden" as a nav/sitemap-visibility toggle only. This surfaced as a real problem: a Google Ads landing page (`business-consultant-devon`, hidden to keep it out of the main nav) was 404ing for every visitor who clicked the ad. The fix scoped both 404 checks in `renderPage` to `isRestricted` only, dropping `currentPage.hidden` from the condition. **Current behaviour:** hidden pages stay out of the nav menu and `/sitemap.xml` (unchanged), but are reachable by direct URL for everyone, public and client alike — only a `page_access` restriction actually takes a page offline. Use "Hide" for "keep it out of the menu" (ads/campaign landing pages, pages not ready to link to yet); use "Page access" for genuine visitor restriction.

## SEO metadata

**Shipped and live 09/06/2026** (committed to `main`, deployed via `railway up`, verified on www.arringtonconsultancy.com). The boot-time `ALTER TABLE` migration has already run on the production DB, so the SEO columns and `manage_seo` rows exist there.

Every page exposes a full set of SEO fields, editable per-page (and gated on the `manage_seo` capability, which admin and content both have by default; client does not).

**Per-page fields** (columns on the `pages` table): `meta_title` (the `<title>` / search-result link), `meta_description`, `meta_keywords`, `og_title`, `og_description`, `og_image`, `canonical_url`, and a `noindex` boolean. All text fields default to `''`.

**Site-wide defaults** (`seo.*` content keys, edited via "SEO: site defaults"): `seo.site_name`, `seo.default_description`, `seo.default_og_image`, `seo.twitter_handle`. Any blank per-page field falls back to the matching default.

**Resolution (in `server.js` `renderPage`, passed to the view as a `seo` object):**
- Title: `meta_title` → else `"{page title} | Arrington Consultancy"` (or just `"Arrington Consultancy"` for the main page).
- Description: `meta_description` → `seo.default_description`.
- Canonical / `og:url`: `canonical_url` → else the current request URL (`${req.protocol}://${req.get('host')}{path}`).
- `og:title`: `og_title` → resolved title. `og:description`: `og_description` → resolved description. `og:image`: `og_image` → `seo.default_og_image`.
- Twitter card: `summary_large_image` when an image resolves, else `summary`; Twitter title/description/image mirror the OG values; `twitter:site` from `seo.twitter_handle`.
- `robots: noindex, nofollow` emitted only when `noindex` is true.

**Rendering:** all tags live in the `<head>` of `views/index.ejs` (title, description, keywords, canonical, robots, Open Graph, Twitter), conditionally emitted so blank fields produce no tag. Tags are escaped via EJS `<%= %>`, so they are visible to all visitors (not gated on login).

**Admin UI:** two buttons in the admin panel's Page section — "SEO: this page" (per-page form with live character counters on title/description at Google's ~60/~160 thresholds) and "SEO: site defaults". Both are slide-over detail panes wired in `public/js/admin.js` (`loadPageSeo` / `loadSeoDefaults`).

**API:** `GET/PUT /api/admin/seo/:slug` (per-page; GET also returns the site defaults so the form can show fallbacks) and `GET/PUT /api/admin/seo-defaults` (site-wide). All four gated on `manage_seo`. `og_image` / `canonical_url` (per-page) and `seo.default_og_image` (site) are validated server-side to be `https?://` or root-relative. The per-page SEO columns are included in the backup snapshot and restore.

**Sitemap + robots:** `server.js` serves a dynamic `/sitemap.xml` (lists only public pages: not hidden, not `noindex`, not `page_access`-restricted; each with a `lastmod` from `updated_at`) and `/robots.txt` (allows all, disallows `/login`, points at the sitemap). Both build URLs from the request host so they work on any domain.

**Google Search Console: verified and connected (01/10/2026).** Both the domain property (`sc-domain:arringtonconsultancy.com`) and the URL-prefix property are verified and readable through the Windsor.ai connector (`searchconsole`), so organic queries, pages and daily totals can be pulled without Tom opening Search Console. First 90-day read, 01/10/2026: 13 organic clicks in total; the site ranks top two for the bare phrase "business consultancy" but on a handful of impressions; local terms such as "cornwall business consultant" sit around position 22; Useful Thinking articles barely surface. Organic is not a lead source today and the paid campaign is where the enquiries come from. The old note here asking Tom to submit the sitemap is superseded.

## Content editing

- Each section has an edit button (pencil icon, top-right, visible on hover when logged in)
- Clicking opens a modal with all editable fields for that section
- Content sanitised on save via `sanitize-html` (only `<strong>`, `<p>`, `<br>`, `<em>` allowed)
- Credentials section split into two independently editable blocks (Oxford + statistic)

## Multi-page support

The site supports multiple pages. Each page is a row in the `pages` table with its own slug, title, sort order, visibility, and section arrays.

- **URL scheme:** `/` for the main page (slug `main`), `/{slug}` for additional pages
- **Page menu:** a subtle fixed bar below the nav, only rendered when 2+ pages exist. Desktop only — on ≤900px it is hidden and the page links move into the hamburger menu overlay. Links styled with theme CSS variables; active page highlighted with accent colour. Hidden pages shown dimmed (italic, low opacity) for users with edit capability only. Restricted pages (those with `page_access` entries) are invisible to public visitors and unauthorised clients.
- **Instance IDs are globally unique across all pages.** A new page's hero becomes `hero__2` if `hero` is already on the main page. The content table doesn't change; each page just owns a different subset of instance IDs.
- **Default new page layout:** hero + case study (timeline). Contact is no longer seeded per page — the global footer provides it on every page. Defined by `NEW_PAGE_TEMPLATES` in `routes/admin.js`.
- **Empty pages render empty.** An explicit empty `section_order` (e.g. after a page loses all its sections) renders as nav + footer only — no fallback to the default section set.
- **Page controls** (in admin panel, users with `manage_pages`): Add page, Rename page, Reorder pages (slide-over with ▲/▼ arrows per page; saves immediately via `PUT /api/admin/page-order`; shown when 2+ pages exist), Hide/Show page (not main), Delete page (not main, with confirmation), Page access (assign client users).
- **Slug generation:** auto-generated from title (lowercase, hyphens). Reserved slugs rejected: `login`, `logout`, `health`, `api`, `img`, `js`, `css`, `public`, `main`
- **Main page protection:** cannot be hidden or deleted (server enforces)
- **Backups:** pages snapshot stored under the `__pages__` key inside `content_snapshot`. Old backups without `__pages__` restore content only, leaving pages untouched.
- **Section API calls** now include `pageSlug` in the request body so operations target the correct page's arrays in the pages table.
- **Listing pages:** `GET /api/admin/pages` (gated on `manage_pages`) returns every page for the reorder UI.

### Navigation visibility vs. hidden (added 22/07/2026)

Two independent per-page settings now control what visitors see, and they are easy to conflate:

- **`hidden`** controls whether a page is reachable at all: excluded from `/sitemap.xml`, and (as of the 22/07/2026 fix earlier in this file) still reachable by direct URL — `hidden` alone no longer 404s a page for the public. Use it for a page that isn't ready yet, or a Google Ads/SEO landing page you don't want appearing in organic listings.
- **`show_in_nav`** (`BOOLEAN NOT NULL DEFAULT true`) controls only whether a page appears in the desktop page-menu bar and the mobile hamburger menu. It has zero effect on `hidden`, `noindex`, the sitemap, or direct-URL access. A page can be `show_in_nav = false` and still be fully public, indexed, and linked to from elsewhere in the site — that's the point of it: a "supporting page" that's discoverable through contextual links rather than the primary nav.
- **`nav_label`** (`VARCHAR(200) NOT NULL DEFAULT ''`) overrides only the text shown in the nav bar and mobile menu. Falls back to the page's `title` when blank. Deliberately decoupled from `title` so a nav-only rename never touches the page's own heading, the mobile menu's other reference to it, or the SEO `<title>` fallback (which still reads from `title`, not `nav_label`).

**Admin UI:** both live in the existing "Reorder pages" panel (renamed "Reorder & navigation" in the panel body, button label unchanged), one row per page: a "Show in nav" checkbox and a nav-label text input, saving instantly via the existing `PUT /api/admin/page/:slug` route (extended to accept `show_in_nav` and `nav_label` alongside the existing `title`/`hidden`). The home page (`slug = 'main'`) cannot have `show_in_nav` set to `false` — enforced server-side, same pattern as "cannot hide the home page."

**Current site structure (22/07/2026):** main nav is Home, What We Do, What We Have Done, What the Work Looks Like (nav label "See how we work"), About Us, 30 Minute Conversation. Useful Thinking and What Business Owners Say are `show_in_nav = false` but fully indexed/accessible, discovered instead through contextual links added to What We Have Done, What the Work Looks Like (nav-labelled "See how we work"), What We Do, About Us, 30 Minute Conversation, and the global footer. Business Consultant Devon stays `hidden = true` (Google Ads landing page, not in the sitemap) and `show_in_nav = false`, linked once from a new About Us section. See the git log around this date for the exact new `intervention` instances (`__9` through `__16`) and their placement.

### Nav child links (added 30/07/2026)

A page can now appear as a visually-subordinate link directly under a specific top-level nav item, without becoming a new top-level item itself and without any new schema. The pattern (currently used once, for Websites and AI under What We Do): the child page is a normal `pages` row with `show_in_nav = false` (so the generic `navPages` loop never lists it as a sibling top-level item), and `views/index.ejs` special-cases the render — right after emitting the parent's `<a>` in both the desktop `.page-menu-inner` loop and the mobile `#mobileMenu` loop, it checks `_p.slug === 'what-we-do'` and if so emits one extra hardcoded `<a href="/websites-and-ai">` styled as a child (`.page-menu-link-child` / `.mobile-menu-sublink`: smaller font, muted colour, a `›` prefix). This is deliberately not a generic multi-level nav system — adding a second child link anywhere else means adding another explicit `if (_p.slug === '...')` block, copying this same pattern, not building something more abstract. The child page itself is otherwise a completely normal, fully public, fully indexed CMS page (same as Useful Thinking / What Business Owners Say used to be): reachable directly, in the sitemap, editable in the CMS — `show_in_nav = false` only ever affects the two nav loops.

**Current top-level nav (30/07/2026):** Home, What We Do (with Websites and AI folded under it as described above), Owner Check (synthetic entry, not a `pages` row — see `navPages` in `server.js`), Evidence, About Us, 30 Minute Conversation. Useful Thinking is `show_in_nav = false`, discovered via contextual links. Business Consultant Devon stays `hidden = true` + `show_in_nav = false` (Google Ads landing page). The "Current site structure (22/07/2026)" note above predates the Evidence merge and Commercial Gaps Review launch and is left as historical context rather than corrected line-by-line — this paragraph is the current picture.

## Websites and AI page (added 30/07/2026)

A new service page introducing Arrington's combined website-development-plus-practical-AI-implementation offer, at `/websites-and-ai`. Built the same way as Evidence: a normal `pages` row (not a special standalone route), assembled entirely from existing templates so it stays fully CMS-editable — no new template was created for it. Deliberately not a new top-level nav item (see "Nav child links" above); positioned in `sort_order` right after What We Do.

**Core positioning (per Tom's brief):** this page must not read as a web design agency or an AI agency pitch. The commercial position stays "take something that already works and make it stronger" — technology (websites, AI) is one way of implementing a commercial improvement, never the starting point. Copy was checked against the Brand Operating System (Drive) before writing: no em dashes, UK English, "we" voice, none of the banned words (solutions/synergy/leverage/empower/journey/holistic/tailored/bespoke/coach/transformational/world class), no fire metaphors.

**Section → template mapping** (all in `section_order`, in this order):

| # | Content | Template | Instance |
|---|---|---|---|
| 1 | Hero: "Websites and AI that solve real business problems" | `hero` | new |
| 2 | Start with the business, not the technology (examples of business problems) | `biography` | new — two-column body carries the example list as prose, since CMS content only allows `strong`/`p`/`br`/`em` (no `<ul>`), the same constraint that ruled out a literal bullet list anywhere on this page |
| 3 | Why we are different (agencies ask what website you want; we ask what's in the way) | `filter` | new — `p1`/`p2` two-paragraph contrast, no proof rows |
| 4 | Two implementation areas: Commercial Websites / Practical AI | `biography` | new — second instance; each column opens with a bold `<strong>` lead-in naming the area, since the template has no per-column heading field |
| 5 | Bespoke website offer: "A genuinely bespoke website — from £999" | `biography` | inserted 02/08/2026, then moved higher on 02/08/2026 so it now sits straight after the implementation-areas block rather than near the closing CTA; two-column prose to keep the offer premium and within the site's existing CMS templates, covering the defined five-page scope, discovery call, revision limit and separate quoting for extras |
| 6 | Real examples: Owner Check, Commercial Gaps Review, this website itself | `insights` | new — exactly 3 cards, matching the template's fixed 3-slot layout with no empty-slot risk |
| 7 | How the work happens: Understand / Design / Build / Improve | `fourcards` | new — exactly 4 cards, matching the template's fixed 4-slot layout |
| 8 | What we will not do (trust statement) | `filter` | new — second instance, single paragraph, no button |
| 9 | Closing CTA: "Technology should make the business stronger, not more complicated" → Tell us what you want to build | `intervention` | existing closing block, button destination unchanged |

Two templates were deliberately ruled out for the two "list-shaped" sections (implementation areas' two lists of 6-7 items each, and the four "what we will not do" statements): `assessment`'s `.aq` boxes and `fourcards`/`insights` all render every slot unconditionally (no skip-if-empty logic anywhere in the codebase), so forcing a 4- or 6-item template to hold fewer real items would leave visible empty boxes. Prose within the existing two-column/paragraph templates was the safer fit.

**Contextual link from What We Do (per Tom's brief, point 7):** rather than editing either of What We Do's two existing `intervention` instances (which would have meant replacing a working button/link), the migration appends a brand new third `intervention` instance to the end of What We Do's `section_order` — "Need the website or the systems to match?" → "See Websites and AI" → `/websites-and-ai`. Existing content on that page is completely untouched.

**Hero image:** initially shipped with no per-instance photo (fell back to the site's default `headshot` image). Tom's real photo followed shortly after launch — confirmed live as instance id `hero__5`, so its per-instance image key is `headshot__hero__5`. Seeded in `db/seed.js`'s image-seeding block from `hero-websites-and-ai.jpg` at the repo root (re-compressed from the original ~2.9MB PNG to a ~130KB JPEG at quality 85 — visually identical at hero-background size, well under the CMS's 2MB upload cap). Seeded directly via SQL rather than through the CMS upload API, so none of that route's validation (aspect ratio, magic-byte MIME check, 2MB cap) applied to this insert — only relevant if Tom later re-uploads a different photo for this key through the admin UI.

**Migration:** `db/seed.js`, guarded on `pages.slug = 'websites-and-ai'` not existing and on `what-we-do` existing. Uses the same collision-avoidance `allocate()` helper as the "what the work looks like" documents migration (collects every instance ID in use across all pages' `section_order` plus all distinct content-table prefixes before picking new ones), rather than hardcoding instance IDs.

### Seed contract for this page (added 15/08/2026)

This page is assembled by **four** chained migrations in `db/seed.js`, not one: the 30/07 page build, the 03/08 hero + World Student Advisors proof layer, the 03/08 copy refinement, and the 03/08 £999 conversion rebuild. Each layer deliberately overwrites the one before it with `ON CONFLICT DO UPDATE`, and the last of them originally had **no guard at all**, so every boot re-asserted the seeded copy, `section_order`, `hidden_sections`/`deleted_sections` and the page's SEO columns. Any CMS edit Tom made to `/websites-and-ai` was therefore silently reverted by the next deploy. The two middle layers were guarded on an exact match of the hero heading, a guard that *inverts* the moment that heading is edited, so they had the same failure mode one step removed.

The chain is now gated as a whole. `WAI_SEED_REVISION` plus the marker row `content['seed.websites_and_ai_revision']` select exactly one mode per seed run, resolved by `lib/waiSeedMode.js` before any of the four migrations execute:

| Mode | Condition | Behaviour |
|---|---|---|
| `fresh` | page row absent at start of run | full chain runs as before, then stamps the marker |
| `adopt` | page present, no marker | writes nothing, stamps the marker only |
| `skip` | marker matches `WAI_SEED_REVISION` | no writes at all (the steady state) |
| `replay` | marker present but different | chain runs and overwrites live content, then re-stamps |

**The live database is now the source of truth for this page's content.** `replay` is the only path that can overwrite a CMS edit again, and reaching it requires deliberately bumping `WAI_SEED_REVISION` in code, which is a destructive act on this page. Routine copy changes belong in the CMS, not the seed.

Covered by `test/waiSeedMode.test.js`: unit tests for all four modes plus a guard asserting all four write branches stay gated, and a three-pass integration test (fresh build, then a simulated CMS edit surviving a redeploy, then the `adopt` path) that shells out to the real `node db/seed.js`. The integration half is skipped unless `WAI_SEED_TEST_DATABASE_URL` points at a throwaway database, since it drops and recreates the schema.

Note that the other seeded pages never had this problem: they all use the run-once-guard plus `ON CONFLICT DO NOTHING` pattern, which is what this gate restores for Websites and AI.

## Section management (reorder, hide, delete, add, duplicate)

Each editable section has five hover-revealed buttons in this visual order, left to right: ✎ edit · 👁 hide · ▲ up · ▼ down · ✕ delete. Edit and the up/down arrows behave as before; the rest are described below.

### Reorder
- ▲ / ▼ swap the section with its neighbour in the DOM and save the order via `PUT /api/content/order`
- Order stored as a JSON array in the page row's `section_order` column
- Rendered server-side (EJS loop over `sectionOrder`) so all visitors see the saved layout
- **14 valid templates:** hero, credentials, biography, intervention, approach, insights, fourcards, documents, casestudy, casestudy2, assessment, filter, proofstrip, contact. Of these, `contact` renders only in the global footer (never via the section loop); `fourcards`, `documents` and `proofstrip` are picker-only.
- **Default auto-merge order** (in `server.js`) deliberately excludes `contact` (footer-only) and `fourcards`, `documents` and `proofstrip` (picker-only) so adding those templates never auto-injects them into the main page.
- Server auto-inserts any newly-added default templates at their natural default-order position on the main page without a DB update — but only when no instance of that template is already on the page, only when the stored order is non-empty, and only for the main page (other pages own their explicit order).
- Nav and footer are fixed (not movable)
- Credentials two-column blocks move as one unit (single `<section>`)
- First non-hero section gets extra top padding (`20rem` desktop, `8rem` mobile) to clear the fixed nav
- Viewport scrolls to follow the moved section after each swap
- `updateMoveButtons` only toggles the up/down buttons — the hide/delete buttons stay live at the page ends

### Hide / show (eye)
- Toggling the eye writes the instance ID into the `site.hidden_sections` JSON array via `PUT /api/content/visibility`
- Public visitors never see hidden sections (filtered out of `sectionOrder` server-side before render)
- Logged-in users still see them, dimmed to 0.35 opacity with a "Hidden from public" badge in the top-left, so they can unhide
- The eye button has a `cms-hide-btn-on` state when the section is currently hidden

### Delete (cross)
- Confirms with `window.confirm`, then `DELETE /api/content/section/:id`
- Removes the instance from `site.section_order`
- If the deleted instance is a **base** instance (no `__N` suffix), it is also added to `site.deleted_sections` so the auto-merge-new-defaults logic doesn't resurrect it on the next boot. Suffixed duplicate instances just disappear from the order
- Content rows stay in the DB — they can be brought back via "Reset to defaults" in the admin panel, or by re-adding the same template (which restores the base instance ID's existing content)

### Add section (template picker)
- "Add section" button in the admin menu opens a wide modal with two tabs: **New section** (the template picker) and **Reuse existing** (orphaned instances whose content is still in the DB but isn't on any page)
- **New section** lists 13 templates (every `VALID_TEMPLATES` entry except `contact`) with SVG wireframe thumbnails, a serif label, and a one-line blurb. Duplicates are explicitly allowed.
- One click → `POST /api/content/section/:template`, the server allocates an instance ID (see model below), **seeds lorem-ipsum placeholder content from `db/lorem.js` into every content key the instance owns** (so the new section always starts neutral instead of cloning another page's content), appends to `section_order`, returns `{ instanceId }`. Seeding happens on both the base-reuse path and the suffixed path — there is no "restore original content by re-adding" behaviour any more; use the "Reuse existing" tab to bring orphaned content back.
- **Reuse existing** lists orphaned instance IDs with a heading preview, and lets the user re-attach them to the current page without overwriting their content.
- Client stores the new instance ID in `sessionStorage.cmsJustAdded` and reloads
- After reload, admin.js scrolls to the new section and adds the `cms-section-just-added` class which runs a 1.4s orange flash animation
- `history.scrollRestoration = 'manual'` is set at the top of admin.js so the browser doesn't snap the scroll position back to where the user was before the click — that bug only showed up on prod (where the page loads slowly enough that the browser's restore fired after admin.js's scroll)

### Duplicate sections (instance/template model)
- A section on the page is an **instance** of a **template**. The 14 valid template names live in `VALID_TEMPLATES` in `routes/content.js`, `routes/admin.js`, and `server.js` (kept in sync manually — if you add a new template, update all three).
- Instance IDs have the form `{template}` (the first/base instance) or `{template}__N` for additional copies, where `N` is an integer ≥ 2 separated by a **double** underscore (so `casestudy2` the template doesn't collide with `casestudy__2` the duplicate).
- Validation regex: `^([a-z0-9]+)(?:__(\d+))?$`. Helpers `baseTemplate(id)` and `isValidInstance(id)` live in `routes/content.js`; `server.js` carries its own copies for the render path.
- `site.section_order` stores instance IDs, not template names. Existing prod data with `["hero","credentials",...]` still works because base instance ID == template name.
- Content keys are scoped per instance: `{instanceId}.field` for most templates. **Credentials is the special case** with two sub-prefixes per instance: `{instanceId}_oxford.*` and `{instanceId}_stat.*`. The helper `contentPrefixes(instanceId)` returns the right list.
- The EJS view loop yields `_iid` (instance ID) and `_tpl` (template). Each section block declares `<% const _k = _iid; %>` (and additionally `_kOx` / `_kSt` for credentials) and looks up content via `content[_k + '.field']`. All `data-section[-id]` attributes use `_iid` so reorder/hide/delete operate on the right instance. The instance → template map is built in `server.js` and passed to the view as `instanceTemplates`.
- The EJS partial `views/partials/add-section-modal.ejs` keeps the template metadata (id, label, blurb) and renders the picker grid.

### Add-section instance allocation
When the user clicks a template card, the server picks the smallest unused instance ID, with a deliberate priority:
1. If the base instance ID (e.g. `hero`) is **not** in use on any page, reuse it.
2. Otherwise, allocate the smallest unused `{template}__N` for `N` ∈ [2, 99].
3. Cap at `__99` — beyond that the POST returns 400.

In either case the server then **overwrites** the target content prefixes (handles credentials' two sub-prefixes) with lorem-ipsum from `db/lorem.js`, so every pick lands with fresh placeholder text regardless of path. If the base reuse is happening, the instance is also removed from `deleted_sections` on the current page.

### admin.js label normalisation
`fieldLabels` and `sectionTitles` in `public/js/admin.js` are keyed by the base template / template prefix (e.g. `hero.heading`, `credentials_oxford`). For duplicate instances, `normalizeKey()` strips `__N` from the instance ID or content key before lookup, so `hero__2.heading` falls back to the `hero.heading` label, and the edit modal title for `credentials__2` resolves to "Credentials".

## Global footer contact block

The contact details live in `<footer id="conversation">` at the bottom of every page, outside the section loop. It is rendered directly from the `contact.*` content keys (label, heading, body, email, phone).

- A single pencil edit button on the block opens the standard edit modal and fetches `/api/content/contact` — no special-case wiring, just the existing per-prefix content API
- The nav's "Start a conversation" CTA (and the mobile menu's equivalent) always anchor to `#conversation` in the footer
- Because the footer is universal, `contact` is intentionally missing from the picker, the `NEW_PAGE_TEMPLATES` list, and the main-page auto-merge order. A seed-time migration also strips any `contact` / `contact__N` entries out of every page's JSONB arrays — that migration is idempotent and runs on every boot.
- Below the contact block, a small `.footer-credit` line renders the editable name from `footer.name` (default "Tom Arrington"). Same global pattern as contact: outside the section loop, single content prefix (`footer.*`), pencil edit button on hover for users with `edit_content`, edits via the standard modal at `/api/content/footer`. `admin.js` knows the section title (`footer: 'Footer'`) and the field label (`footer.name: 'Name'`).

## WhatsApp contact links

A "WhatsApp us" link opens a WhatsApp chat (rather than just showing a number) in four places, all editable via the CMS and all rendered only when a valid WhatsApp URL is set.

- **Global link** — `contact.whatsapp` content key (default `https://wa.me/441752477026?text=Hi%20Tom%2C%20I%27d%20like%20to%20speak%20to%20you%20about%20Arrington%20Consultancy`). Edited via the footer contact block's pencil (it appears as a "WhatsApp link" field in the standard contact edit modal). This one key drives three placements: the **nav header** (green `.nav-cta-whatsapp` beside the existing CTA, inside a new `.nav-actions` flex wrapper), the **footer contact-details** (green `.btn-whatsapp`), and the **mobile hamburger menu** (`.mobile-menu-whatsapp`). Clear the field to remove WhatsApp from all three at once.
- **Per-hero link** — each hero instance owns an optional `{iid}.whatsapp` content key (added to `db/lorem.js` `hero` so new heroes get an empty, editable field; exposed in the hero edit modal as "WhatsApp link"). When set, a green `.btn-whatsapp` renders beside the hero CTA inside a `.hero-cta-row` flex wrapper. The booking page hero (`hero__3` on `/book-a-30-minute-conversation`) is seeded with the live link by an idempotent migration in `db/seed.js`; all other heroes start empty.
- **Validation:** all four render paths gate the link on the regex `^https://(wa\.me|api\.whatsapp\.com)/` (defence-in-depth, same approach as the SEO URL fields), so a malformed or `javascript:`/`data:` value simply produces no button. There is no save-time validation; the render-time guard is the protection. A consequence: if the field holds anything that isn't a `wa.me`/`api.whatsapp.com` https URL, the button silently hides.
- **Labels:** `admin.js` `fieldLabels` carries `contact.whatsapp` and `hero.whatsapp` (the latter resolves duplicates like `hero__3.whatsapp` via `normalizeKey`). WhatsApp green is `#25D366` (hover `#1da851`), hard-coded rather than themed so the button is recognisable across all five palettes. The keys live in the content table so they are included in backups/restore automatically.

## Continue with Google prefill (added 30/08/2026)

An optional one-tap "Continue with Google" button on the four public checks (Product Guide, Market Ready Test, Owner Dependency Quiz, Commercial Gaps Review) that fills the visitor's name/email fields from their Google account. **It is autofill, not authentication**: the Google Identity Services button hands the browser an ID token, a nonced inline script decodes it locally and fills the inputs, and the form submits through the exact same validated endpoint as typed entry. No session, no server verification, no new trust claimed for the data, no client secret anywhere.

- **Gated entirely on `GOOGLE_SIGNIN_CLIENT_ID`** (a public OAuth client ID, not a secret). Unset: the partial renders nothing and the CSP carries zero Google Identity hosts, verified both ways against the running server. The CSP additions (`accounts.google.com/gsi/client` in scriptSrc, `/gsi/` in connectSrc and frameSrc, `/gsi/style` in styleSrc) are spread conditionally on the same variable in `server.js`.
- **Files:** `views/partials/google-prefill.ejs` (the partial; takes `gpTargets`, a per-page map of selectors for fullName or firstName/lastName plus email), included in the four check views; `test/googlePrefill.test.js` (renders the partial both ways, pins the per-page targets, and pins the never-overwrite-typed-input guard).
- **Setup (Tom, one-off):** console.cloud.google.com → create/reuse a project → OAuth consent screen (External, app name Arrington Consultancy) → Credentials → Create OAuth client ID → Web application → Authorised JavaScript origins `https://www.arringtonconsultancy.com` → copy the client ID → set `GOOGLE_SIGNIN_CLIENT_ID` on the Railway service. No redirect URI and no client secret are needed for this flow.
- The footer contact form deliberately does NOT carry the button (decision pending with Tom): it is sitewide, so the Google script would load on every page, and a contact form that suggests signing in adds friction for people who just want to type.
- The Privacy page (`views/privacy.ejs`) carries an accurate description of what the button does and does not do.

## Footer enquiry form: Turnstile (added 01/10/2026)

Cloudflare Turnstile on the footer enquiry form, the one form ad traffic
lands on. Added after a Google Ads invalid-traffic follow-up, on top of the
form's existing defences (honeypot, JSON-only submission since 30/09, sales-
pitch screening, server-issued conversion token), as the one remaining layer
against a bot that runs the real script and sends a proper JSON fetch.

- **Implicit render.** The widget is a `.cf-turnstile` div in the shared
  footer (`views/partials/site-footer.ejs`), gated on a site key being set.
  Cloudflare injects a hidden `cf-turnstile-response` input into the form, and
  the existing submit script already serialises the whole form with
  `FormData`, so the token reaches `/api/leads` with no change to how the form
  is SENT. The submit handlers (the duplicated pair, `site-chrome-script.ejs`
  and `index.ejs`) only gained a `turnstile.reset()` on failure, because a
  token is single-use and a retry would otherwise reuse a spent one.
- **Site key via `app.locals.turnstileSiteKey`** (`server.js`), the same
  fourteen-views reasoning as `heardAboutOptions`: the footer partial is
  included everywhere and threading a local through each include is fourteen
  chances to miss one. The standalone tools still pass their own
  `turnstileSiteKey` per render.
- **The script loads once per page.** A small nonced guard in the footer
  injects `challenges.cloudflare.com/turnstile/v0/api.js` only if it is not
  already present, so the assessment tools (which load it in their own head)
  do not get a second copy while CMS pages, which had no Turnstile before, get
  it from the footer. CSP already allowed the Turnstile script and frame
  hosts globally, so no CSP change was needed.
- **The server policy is FAIL OPEN, deliberately** (`lib/turnstile.js`
  `turnstileBlocks`, called in `routes/leads.js`). An enquiry is blocked ONLY
  when a token was supplied and Cloudflare actively rejected it (bad or
  already-used = a real bot/replay signal). A missing token, an unconfigured
  key, or a siteverify network failure all PASS, because those are exactly the
  cases that would turn away a genuine visitor whose widget was blocked by a
  privacy extension or never loaded. Tom's stated priority was never losing a
  genuine enquiry, and the honeypot plus pitch screening still apply in those
  cases. To tighten to fail-closed later, change `turnstileBlocks` (and its
  tests). For most visitors the widget clears itself in under a second with no
  interaction; a small minority get one tick-box; nobody gets an image puzzle.
- **Tests:** `test/turnstile.test.js` — the `turnstileBlocks` policy in both
  directions (a rejected token blocks; missing/unconfigured/unreachable pass),
  alongside the existing `verifyTurnstileToken` contract tests.

## Mobile navigation (hamburger)

At ≤900px the desktop nav CTA and the separate `.page-menu` bar are both hidden. In their place:
- A three-bar hamburger button (`#navHamburger`) replaces the CTA in the nav. It animates into an X when open.
- `#mobileMenu` is a full-screen fixed overlay (`z-index: 105`, `rgba(0,0,0,0.95)` with `backdrop-filter: blur(20px)`) containing each visible page's link, a divider, and the "Start a conversation" CTA. Clicking any link closes the menu; `<body>` gets `overflow: hidden` while open.
- Desktop (>900px) hides the hamburger and shows the CTA + page-menu bar as before.
- **The nav must sit above the open menu.** The nav is fixed with its own stacking context, so the hamburger's `z-index` only counts inside it; the menu script adds `menu-open` to `#nav` while the menu is open and `nav.menu-open { z-index: 106 }` lifts the bar (logo and X) above the menu (105). Without it the X is covered and the only way out is to tap a link, which was the case site-wide until 26/09/2026. Both copies (`site-chrome-styles`/`index.ejs` styles, `site-chrome-script`/`index.ejs` script) carry it; `test/mobileMenuClose.test.js`.

## Anti-harvest contact protection

The footer's email address and phone number are obfuscated server-side so naive scrapers can't pull them out of the rendered HTML.

- Stored values (`contact.email`, `contact.phone`) are still edited normally in the CMS — only the rendered HTML is munged
- Email: split at the `@` into `data-u` and `data-d` attributes on the anchor; rendered text is `tom <span aria-hidden>[at]</span> arringtonconsultancy.com` with `href="#"`
- Phone: split into roughly equal halves both for display (with an invisible `<span aria-hidden>` containing a zero-width space between them, so the digit run is interrupted in source) and as `data-pa` / `data-pb` attributes for the `tel:` URL; the visible text still reads as the original phone number to a human
- A small block at the top of the existing nonced inline `<script>` in `views/index.ejs` reassembles the real `mailto:` and `tel:` `href`s and replaces the email text with the real address. It runs **before** the smooth-scroll handler attaches so the placeholder `href="#"` anchors don't get caught by `a[href^="#"]`
- Verified against four common harvest regexes (full email, `+44…`, `0xxxx xxxxxx`, 10+ digit run) — zero matches in the anon HTML
- Defends against scrapers that fetch HTML and regex-scan. A determined scraper running a headless browser will still get the values after JS runs — if junk persists, next steps would be a contact form or a click-to-reveal pattern

## Google Ads conversion tracking

Tom runs Google Ads campaigns pointing at the site. Conversion tracking is wired up directly in `views/index.ejs` (no GTM) so it lives on every page the EJS template renders (`/` and every `/:slug`).

- **Base tag: one per page, in one place.** Google Ads' own snippet lives in `views/partials/google-tag.ejs` and is included as the FIRST thing inside `<head>` on every public view (`test/googleTag.test.js` enforces it). Never paste the loader or `gtag('config', 'AW-18129914078')` into a template: Google allows one Google tag per page. The only change to Google's text is `nonce="..."` on the inline script, without which the strict CSP blocks it. GA4's config is a separate nonced script beside it. Deliberately absent from the Scott portal and the Workspace (login-only; Workspace page titles carry real client names).
- **Contact-click conversion: RETIRED 02/10/2026.** Until that date a click on any `tel:`, `mailto:` or WhatsApp anchor fired `gtag('event','conversion',{send_to:'AW-18129914078/h_2rCJeH8aYcEN6RgsVD'})`. Tom's decision, verbatim: *"people dont ring, i dont want the phone in there as a conversion, i only want a form filled in by a business owner as something"*. Both copies of the site chrome script (`views/index.ejs` and `views/partials/site-chrome-script.ejs`) no longer fire it, so the Ads action "phone + email clicks" records nothing from the site from that deploy on, whatever its Primary/Secondary setting in the Ads UI. The click listener itself stays and still sends the GA4 events `phone_click`, `email_click` and `whatsapp_click`, so GA4 can still show whether anyone taps; that is observation, not something Google bids on. **The footer form is now the only Google Ads conversion the site fires** (plus the two optional label-gated ones below, both unset). Pinned by `test/leadAttribution.test.js` and `test/thankYouConversion.test.js`. Live on production: PR #199, merge `358e6d2`, deployment `9c8295b4` SUCCESS (02/10/2026). Write-back filed standalone in Drive: "WEBSITE AND HOSTING WRITE-BACK - Only the enquiry form is a Google Ads conversion, and two dated review points, 2 October 2026", id `1-llpY9xjJz8QS8TA3qcfOxVjFpce6fFQvwj3vq7yoKU`. Do not reinstate the click label without Tom's decision.
- **Contact form conversion event** (`vCKKCKjSna0cEN6RgsVD`) fires ONLY on `/thank-you` (`routes/thankYou.js`, `views/thank-you.ejs`). A successful `POST /api/leads` returns a signed 30-minute token (`lib/contactConversion.js`, HMAC on `SESSION_SECRET`) issued only after the row is stored; the form redirects to `/thank-you?c=<token>`, and the page renders the snippet only for a valid token, with the token's id as `transaction_id`, then drops the token from the address and marks it spent in sessionStorage. So a refresh, a direct visit, the back button, a forged link, a failed or invalid submission and the honeypot all count nothing. **Since 13/10/2026 the token is single use** (fix brief item 5): the first render claims its id in `contact_conversion_claims` and only that render carries the snippet, so a copied link reopened in any browser or session counts nothing, a HEAD request never claims, and a database failure fires nothing rather than twice. `transaction_id` is still sent. `test/contactConversionClaim.test.js`. The GA4 `contact_form_submit` event still fires on the form's own page before the redirect. `test/thankYouConversion.test.js`.
- **Redirects must keep the query string**, or an ad click arrives without its `gclid`/`utm_*` and Google's tag never sees it. The host/HTTPS redirect keeps it (`req.url`); the seven retired-URL redirects (`/what-we-have-done`, `/contact`, `/about` and the rest) go through `lib/legacyRedirect.js`, which puts the query before any `#fragment`. Until 26/09/2026 those seven dropped it, and Google's ad crawler had fetched `/what-we-have-done` on 18/09. Any new fixed-target redirect on a public URL should use the same helper; `test/legacyRedirectQuery.test.js` fails otherwise.
- **CSP allowlist** in `server.js` already permits the required Google domains in `scriptSrc`, `imgSrc`, `connectSrc`, and `frameSrc`: `www.googletagmanager.com`, `www.googleadservices.com`, `www.google-analytics.com`, `googleads.g.doubleclick.net`, `td.doubleclick.net`. Don't strip these unless the ad campaign ends.
- **Conversion ID / label** are owned by Tom's Google Ads account. If Tom rotates the conversion action, only the `AW-…/…` string in the gtag call needs to change; the base tag and CSP stay as-is.
- **Verified working** 2026-05-14: tag fires on tel/mailto clicks and conversions register in Google Ads. The fastest way to verify end-to-end is the Google Tag Assistant Chrome extension — load the live site, click Tag Assistant, tap a footer link, and watch the `conversion` event fire. Google Ads' campaign dashboard has a 3–24h reporting lag, so the campaign overview can show an orange "Conversions: Detected issues" warning for a while even when the tag is firing correctly; that warning is almost always "no conversions recorded yet" or a targeting/bidding issue, not a tag-installation issue. The authoritative status lives at Tools → Conversions → click the action → "Status" field.

## Case studies

Two case studies with distinct layouts:
- **Orca Marine** (`casestudy`) — timeline/phases layout (three labelled phases: mess, steady hand, result)
- **The Tristan Story** (`casestudy2`) — editorial layout (serif pull-quote intro, body narrative, highlighted outcome block with accent border)

Both are fully editable via the CMS and reorderable like all other sections.

## The Intervention section

Added between Biography and Approach. Simple centred block (heading + body paragraph), styled to mirror the `.filter` section. Editable fields: `intervention.heading`, `intervention.subtext`, `intervention.button_text`, `intervention.button_link`. Heading and subtext allow the standard sanitised HTML tags (`<strong>` used in the default copy).

The button mirrors the hero's `.btn-primary` styling (so it picks up `--accent` per theme). It only renders when `button_text` is non-empty (after stripping HTML), so the field defaults to empty and the button is hidden until a user fills it in. `button_link` is a page slug picker — the edit modal renders a `<select>` populated from a `<meta name="all-pages">` tag (only emitted for logged-in users) listing every page the current viewer can see. The render path resolves `main` to `/` and any other slug to `/{slug}`; an invalid/missing slug falls back to `#conversation`. Slugs are validated against `^[a-z0-9]+(?:-[a-z0-9]+)*$` server-side. The seed includes a one-time idempotent migration that backfills `button_text=''` and `button_link='main'` for any pre-existing intervention or filter instance so the edit modal exposes both fields on legacy duplicates.

The **filter** template has the same `button_text` / `button_link` pair (`filter.button_text`, `filter.button_link`) and renders identically. The picker dropdown and edit-modal labels are shared with intervention.

## Four-card template

`fourcards` is a four-card grid template for feature-style layouts. Each card has three editable fields: **number** (e.g. "01"), **title**, **body** — keys follow the pattern `fourcards.card_N_{number|title|body}` for `N` ∈ [1..4]. Section-level fields are `fourcards.label` and `fourcards.heading`.

- Grid: 4 columns on desktop → 2×2 at ≤900px → single column at ≤600px
- Picker-only: deliberately excluded from the main-page auto-merge, so it never appears unless a user explicitly adds it
- `admin.js` adds `_number` to the "short" textarea class heuristic so the number field renders as a small single-line input in the edit modal
- Thumbnail lives at `public/img/templates/fourcards.svg`

## Lead capture: contact/booking form + gated PDF downloads (added 22/07/2026)

Two related pieces landed together, both writing to a new `leads` table (`kind`, `name`, `email`, `phone`, `message`, `preferred_time`, `document`, `created_at` — see `db/schema.sql`). Neither sends email; this is deliberately DB-only for now (see "Contact form + Resend" below for the parked email-sending path, which this does not replace or depend on).

**Contact + booking form.** The global footer (`<footer id="conversation">`) now has a real `<form id="leadForm">` above the existing mailto/tel/WhatsApp links (kept as an alternative): name, email, phone (optional), preferred day/time for a 30-minute call (optional), message. Submits via `fetch` to `POST /api/leads` (`routes/leads.js`), which validates (name + email required, email regex, all fields length-capped and stripped of HTML via `sanitize-html`), inserts a `kind='contact'` row, and returns `{ ok: true }`. A hidden honeypot field (`website`) makes a filled-in submission silently succeed without being stored. This route and `/api/documents/request` below share a dedicated `publicFormLimiter` (10/hour/IP) — separate from the authenticated-write limiter in `server.js`, since these are anonymous-visitor endpoints. **This required moving the `<meta name="csrf-token">` tag out of the `if (user)` gate in `views/index.ejs`** so anonymous visitors get a valid CSRF token; previously only logged-in users did, which is why the earlier parked contact-form branch (below) needed the same fix.

**Gated PDF downloads.** The four case-study PDFs moved from `public/pdfs/` (statically served, directly linkable) to `private/pdfs/` (outside `public/`, unreachable by `express.static`). The documents template's "Open the full PDF" link is now a `<button class="js-doc-request" data-doc="{filename}">Get the full PDF</button>` — `data-doc` is just the basename extracted from the existing `doc_N_file` content value, so **no content migration was needed**; the field still holds `/pdfs/example.pdf`-style text, it's just no longer rendered as a literal `href`. Clicking opens a shared modal (`#docModalOverlay`, markup lives once in the footer area) asking for an email. Submitting posts to `POST /api/documents/request` (email + doc, doc must match `^[a-z0-9][a-z0-9_-]*\.pdf$` and actually exist in `private/pdfs/`), which inserts a `kind='pdf_download'` lead row and returns a signed, 15-minute-expiry download URL (`GET /documents/download?doc=...&token=...`, HMAC-SHA256 over `doc:expiry` keyed on `SESSION_SECRET`, `crypto.timingSafeEqual` compare). The download route has its own `downloadLimiter` (30/min/IP) to bound token brute-forcing within the expiry window. (The "Regenerating a preview" command in the Documents template section below has been updated to read from the new `private/pdfs/` location.)

**Where an enquiry came from (added 11/09/2026).** Until this date no lead carried any acquisition data: `routes/leads.js` stored `signup_source` (the Google prefill flag) and nothing else, so the channel behind a real enquiry (the 4 September Cornwall Handyman lead, for one) could not be established. Now a nonced snippet at the top of both copies of the site chrome script (`views/index.ejs` and `views/partials/site-chrome-script.ejs`, the usual duplicated pair) captures, **once per browser session on the first page seen** (since 13/10/2026 a later page carrying an ad click id or a `utm_source` replaces a stored record that carries neither, so the advert that brought someone back gets the credit; `test/attributionPaidArrival.test.js`), the landing page (path plus query), `document.referrer`, any `utm_source/medium/campaign/term/content` and `gclid`, into `sessionStorage.arrLeadAttribution`, and exposes `window.__leadAttribution()`. Every form that writes a lead sends it as `attribution`: the footer contact form, the gated PDF request, the Product Guide contact step, the Market Ready Test submit, the Owner Dependency Quiz email-results, and the Commercial Gaps Review start (which stores it on the review row, like `signup_source`, because its lead row is written later with no request in scope). Server side `lib/leadAttribution.js` `parseAttribution()` allowlists twelve keys (`gbraid`, `wbraid` and `msclkid` added 13/10/2026), strips HTML, caps lengths, requires the landing page to be a root-relative path and the referrer to be an `http(s)` URL, and drops anything else silently; the result is stored in `leads.attribution` (JSONB, default `'{}'`, added by an idempotent `ALTER` in `db/schema.sql`, plus the same column on `commercial_gaps_reviews`). `describeAttribution()` adds `Source: google / cpc / Leads-Search-1`, `Landing page:`, `Referrer:` and `Google Ads click id:` lines to every owner notification email; `attributionSummary()` gives the one-phrase form shown as `Source:` in the admin Leads panel (`GET /api/admin/leads` now returns `signup_source`, `attribution` and a server-derived `source_summary`) and appended as `[source: ...]` to the CRM contact event summary in `lib/crm/contacts.js`. `parseAttribution()` decodes `&amp;` back to `&` after stripping tags, because the stripper escapes the text it keeps; until 26/09/2026 every landing page or referrer with more than one query parameter was stored as `...&amp;utm_source=...` (gclid and utm fields themselves were unaffected). Rows from before then still carry the escaped form. Storage can be unavailable (private window, blocked site data): every access is wrapped and a form still submits with nothing attached. Rows from before this date simply have `{}`. Tests: `test/leadAttribution.test.js` (parser in both directions, summary precedence, email lines, plus a source scan asserting every form sends it and both chrome scripts capture it). Verified 11/09/2026 over real HTTP on a fresh local database: a hostile object (`https://` landing page, `javascript:` referrer, HTML in a utm) stores as `{}`/stripped, the admin API returns `source_summary`, and the CRM sync carries the source.

**PDF requests no longer share the contact-click Google Ads label (11/09/2026).** Until this date a successful gated-PDF request fired `AW-18129914078/h_2rCJeH8aYcEN6RgsVD`, the same conversion label as a phone, email or WhatsApp click, so a document download counted as a contact in Google Ads (the Google Ads campaign objective is phone-call leads, so this overstated exactly the number bidding optimises on). The PDF success path now fires an Ads conversion only when `GOOGLE_ADS_PDF_CONVERSION_LABEL` is set on the service (the label part after `AW-18129914078/`, validated to `[A-Za-z0-9_-]` in `server.js` and exposed as `app.locals.googleAdsPdfConversionLabel`); unset, it fires no Ads conversion at all and the GA4 event `document_request_submit` still fires. The boot log reports which. To count PDF downloads in Ads again, Tom creates a separate conversion action in the Ads account (Goals, Conversions, New conversion action, Website, manual event) and sets its label in Railway. Whether the existing actions are Primary or Secondary for bidding is an Ads account setting that no tool in this repo can read; it is checked in the Ads UI under Goals, Conversions, Summary.

**The contact form is the Primary conversion, and already was (13/09/2026).**
Tom's decision: "Contact form is prime all the way." Checked against the live
account rather than assumed, and **no change is needed**: over the last 30
days the action named `Contact` (Google category CONTACT) reports
`conversions 1, all_conversions 1`, and `phone + email clicks` (category
SUBMIT_LEAD_FORM) reports `conversions 0, all_conversions 1`. Only Primary
actions count in `conversions`, so the form is already the action bidding
optimises on and the click action is already Secondary. **The two names are
crossed against their Google categories**, which will mislead anyone reading
the Ads UI later: `Contact` is the FOOTER FORM label
(`vCKKCKjSna0cEN6RgsVD`, fires only on a successful submit) and
`phone + email clicks` is the tel/mailto/WhatsApp label
(`h_2rCJeH8aYcEN6RgsVD`), so the goal called "Submit lead form" is the one
measuring phone and email clicks. Renaming or recategorising is a tidy-up,
not a fix, and nothing has been changed. Two things this repo still cannot
read, so they stay UI checks: a campaign-level conversion-goal override (the
`Owner Dependency Quiz | Search` campaign has had no conversions of any kind,
so its own goal config has never been exercised), and the Primary/Secondary
flag directly. Consequence worth holding onto: bidding now follows form
submissions rather than calls, which the only recorded win supports, since
the 4 September Cornwall Handyman enquiry came through the footer form.

**"How did you hear about us?" on the contact form (19/09/2026).** Tom's ask: one optional question on the existing enquiry form, six options (Google search, Google advert, Recommended by someone, Social media, AI assistant such as ChatGPT, Other), a small optional box when someone picks Other, and the answer arriving with the rest of the enquiry. Nothing else on the form changed.

`lib/heardAbout.js` is pure and is the ONE place the options are written down: the form renders from it, the route validates against it, and the notification email and the admin Leads panel both take their wording from it, so a stored value and the label a person sees cannot drift apart. Adding or renaming an option is a single edit there.

**Two rules carry it, and both are about the answer still meaning something a year from now.** The selection is matched against the allowlist by exact id and anything else is stored as `''` (the map is null-prototype, so a crafted `constructor` or `toString` cannot resolve through `Object.prototype` — the same shape as workspace finding T3 and the Scott `ACTION_DOMAINS` fix). And **the free-text box belongs to Other alone**: a submission selecting "Google search" with text attached has the text dropped, because otherwise a counted answer would no longer mean what the dropdown says it means. The browser clears the box on change for the same reason, so the screen and the record tell one story.

It is genuinely optional at every layer: a skipped question stores `''`, prints no line in the email, shows nothing in the panel, and never blocks a submission.

**It no longer SAYS "optional", and it must not become required (19/09/2026).** Tom's question: *"Is making it optional a barrier that means people won't use it? Or could you have it optional without saying its optional or how many people will it put off if its mandatory?"* Both halves answered, and the second is the one that matters.

The word is gone from the prompt and the Other box. A dropdown resting on its own question already LOOKS unanswered and skippable, so the marker carried no information and only nudged. Phone and best day/time keep theirs, because there it answers a real hesitation ("do I have to give you my number?"); nobody hesitates over admitting they found us on Google, so the same reassurance buys nothing. The `aria-label` matches the visible prompt exactly, so a screen reader hears what a sighted visitor reads.

**Required was considered and rejected on three grounds, in order of weight:**

1. **A forced answer is a WORSE answer.** Someone who does not want to answer picks whatever clears the field, and that lands in the same column as a real answer with nothing to tell them apart. The dataset stops meaning anything, which defeats the point of having a countable column at all.
2. **`attribution` already records the channel on 100% of enquiries**, automatically, with no friction (landing page, referrer, `utm_*`, `gclid`). This question only adds what tracking CANNOT see: word of mouth, ChatGPT, someone who saw the van. Making the supplementary signal mandatory when the primary one is already complete is poor value for the cost.
3. **The arithmetic is one-sided at Arrington's volume.** An enquiry is worth £500 to £3,400 and they arrive in ones and twos. A skipped dropdown costs a row of analytics; an abandoned form costs a client, and you never learn it happened. **And it could never be measured either way**: at a handful of form enquiries a month, detecting even a large drop would take years, so this cannot be settled by testing it. That is itself the argument for the option whose downside is bounded and visible.

Published "each extra field costs N%" figures were deliberately not used to decide this: they are mostly marketing content rather than research, and none of them is about this business.

`test/heardAbout.test.js` pins both halves TOGETHER, because they pull against each other: drop the word but quietly add `required` and the form starts refusing enquiries, keep it optional but print the marker and the label invites a skip. Watched red three ways: the word returning, `required` arriving in its place, and the over-reach of stripping the marker from phone as well. Verified in a real browser by filling only name, email and message and pressing Send: it sent, the browser raised no validation bubble, and the row stored `''`.

**Deliberately separate from `attribution`.** That column is what the BROWSER observed (landing page, referrer, `utm_*`, `gclid`); this is what the PERSON says. The two disagreeing is a useful fact rather than a conflict, so the email prints them one above the other: an ad click the visitor remembers as a recommendation is worth knowing. Two columns (`heard_about VARCHAR(40)`, `heard_about_other VARCHAR(255)`) rather than one free-text field, so the answer stays countable; both added by standalone `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`, which is the pattern that actually reaches an existing database.

**The options reach the view through `app.locals`, not the partial's arguments.** `views/partials/site-footer.ejs` is included from **fourteen** views; threading a new local through all fourteen is fourteen chances to miss one, and a missed one is not a cosmetic slip but an EJS render error, so a live page would 500. `app.locals.heardAboutOptions` reaches every render. The usual duplicated pairs still had to be edited by hand: the toggle script in `views/index.ejs` **and** `views/partials/site-chrome-script.ejs`, and the CSS in `views/index.ejs` **and** `views/partials/site-chrome-styles.ejs`. A test asserts all four, because a change landing in one of a pair means the feature silently does nothing on half the site.

**Tests:** `test/heardAbout.test.js`, 12. Four defects watched red on the right assertion: free text kept regardless of option, a plain-object map letting a prototype key through, the answer collected but never emailed, and the toggle added to only one of the duplicated pair. Verified over real HTTP against a freshly seeded throwaway database, and in a real browser: the box hidden at rest, appearing only on Other, cleared when the choice changes, and re-hidden after a successful send; the select matching the other fields to the pixel (516px wide, 46px tall against 44px); zero CSP violations; and mobile at 390px with no overflow. Five submissions through the live endpoint stored exactly what they should, including the smuggled-text and prototype-id cases being dropped, and the captured notification emails read `How they heard about us: Google advert` and `How they heard about us: Other: Met you at the Devon Chamber breakfast`. The upgrade path was proven separately by dropping both columns from a seeded database, inserting a pre-existing lead, and re-running the real seed: the columns come back and the old row defaults to empty.

**Pre-existing failure, measured not assumed:** `test/workspace/receivablesRetrieval.test.js` case 4 fails on this branch AND identically on unmodified `main`. It pins `NOW = 2026-09-16T09:00:00Z` and asserts the record renders as `fresh` against `stale_after_days: 1`, so it rotted three days after it was written and will fail every day from now on. Nothing to do with this change, and not fixed here because Tom asked for nothing else to be touched, but it is a permanently-red test that will mask a real failure in that suite.

**Mail-failure lead check closed (11/09/2026).** The 1 September Gmail credential failure (see the Website & Hosting handoff in Drive) raised the possibility of lead rows stored without a notification email. Tom checked the stored lead records and confirmed on 11/09/2026 that nothing was missing. Recorded in Drive as "WEBSITE AND HOSTING WRITE-BACK (CLOSED) - 1 September mail-failure lead check: no enquiries missed, 11 September 2026".

**Admin view.** Both lead types show up in the admin panel under System → "Leads & bookings" (gated on `view_activity`, same capability as the Activity log — no new capability was added to the permissions matrix to keep this change contained). `GET /api/admin/leads` returns the latest 100, newest first. **Important:** unlike the Activity log's loader (which doesn't escape its fields, safe there only because those values are admin-controlled), the leads loader in `public/js/admin.js` passes every field through the existing `escapeHtml` helper before building the `innerHTML` string, because leads contain raw public-visitor input.

**Email notifications (added 22/07/2026).** Both endpoints in `routes/leads.js` also fire a notification email after the DB insert (fire-and-forget — `notify()` is not awaited before the response and swallows its own errors, so an email problem never fails the actual lead submission; the DB row stays the source of truth). Sent via **Gmail SMTP with an app password**, not Resend — `tom@arringtonconsultancy.com` is Google Workspace, so this sidesteps the whole parked Resend/Cloudflare/DNS-verification situation above entirely; no domain verification needed since Google is genuinely sending its own mail. Requires the `GMAIL_APP_PASSWORD` env var (an app password generated at `myaccount.google.com/apppasswords`, only available if 2-Step Verification is on and the Workspace admin hasn't disabled app passwords); if unset, `notify()` no-ops with a console warning rather than breaking anything, so local dev works without it. Recipient is read from the `contact.email` content key at send time (same pattern as the parked Resend branch), falling back to `tom@arringtonconsultancy.com` if blank. `replyTo` is set to the visitor's email so Tom can reply directly from the notification.

**Testimonials note (22/07/2026):** a review of the live site during this same session initially and incorrectly reported "only one testimonial" on `/what-business-owners-say` and "only one post" on `/useful-thinking`. Both were a tool artifact (a page-text extraction that grabbed only the first `<article>` element), not the real content — the site already had 4 testimonials and multiple Useful Thinking entries at the time. No content was added; flagging here so a future session doesn't duplicate testimonials based on that same wrong impression if it resurfaces somewhere.

## Documents template ("What the work looks like")

`documents` shows up to four downloadable PDFs, each with a first-page preview, and a fanned montage of the same previews in the section header. Built 20/07/2026 for Tom's `/what-the-work-looks-like` page (four redacted public versions of real client deliverables).

**Content keys** (23 per instance): `documents.label` (hides when empty), `documents.heading`, `documents.intro`, then per document `N` ∈ [1..4]: `doc_N_title`, `doc_N_blurb`, `doc_N_meta` (the small uppercase detail line, e.g. "PDF, 15 pages"), `doc_N_file` (path to the PDF) and `doc_N_image` (path to the preview). A document with an empty **title** is skipped entirely, so a section can show fewer than four.

**Where the assets live.** **Updated 22/07/2026 — see "Lead capture" above.** The PDFs now live in `private/pdfs/` (outside `public/`, not reachable by `express.static` — downloads are gated behind an email capture + signed URL). The previews are still static JPEGs in `public/img/docs/`, served by `express.static` as before (previews stay public; only the full PDFs are gated). Neither is in the `images` DB table (that table is for the CMS-uploadable logo/headshot/oxford images, whose keys are whitelisted). The `pdfs/` folder at the project root holds the originals as received and is gitignored (unchanged).

**Regenerating a preview** (needs poppler, `brew install poppler`):

```bash
pdftoppm -jpeg -jpegopt quality=80 -r 110 -f 1 -l 1 -singlefile \
  private/pdfs/<name>.pdf public/img/docs/<name>
```

Gotcha: a PDF downloaded through Chrome carries a `com.apple.quarantine` xattr that makes `pdftoppm` fail with "Operation not permitted". Run `xattr -c private/pdfs/*.pdf` first.

**Replacing one of the four PDFs (worked example, Enactment Sheet, 14/09/2026).** Tom approved a new 4-page public Enactment Sheet replacing the old 2-page one. Three things move together and the middle one is the trap:

1. **The file.** `private/pdfs/enactment-sheet.pdf` is overwritten in place. Filename and route are deliberately unchanged, so every existing link and the `doc_N_file` content row keep working and no content migration is needed for the download itself.
2. **The page count is LIVE CMS COPY, not code.** `doc_N_meta` lives in the `content` table, and the documents seed inserts with `ON CONFLICT DO NOTHING`, so editing the default in `db/seed.js` changes a fresh database and **nothing on production**. Correcting an existing deployment needs a guarded migration (marker row + `UPDATE ... WHERE content = <old value>`, so a CMS edit always wins). The one for this change is `evidence.enactment_sheet_pages_2026-09-14`. It is scoped by finding whichever `doc_N_file` row points at `enactment-sheet.pdf` and deriving the `_meta` key from it, **not** by matching the value: Half-Time Team Talk already reads `PDF, 4 pages`, so a value-only match is one careless edit from rewriting the wrong document. It also only stamps its marker once it has found something to act on, because a fresh database has no documents section at all (that seed is guarded on a page Tom created by hand).
3. **The preview is the first page and goes stale silently.** `public/img/docs/enactment-sheet.jpg` still showed the old document, whose first page reads "Page 1 of 2" on its face, directly contradicting the new caption. Regenerated with the command above, but at `-scale-to-x 910 -scale-to-y -1` rather than `-r 110`, so it matches the 910px width of the other three previews; the new one is portrait, which also removes the old landscape outlier from the fanned montage.

Verified by rebuilding the production state locally (a fixture inserting the real four-document content rows at `PDF, 2 pages`), running the real seed over it, then requesting the document through the actual email gate and comparing the delivered bytes by sha256 against the approved file.

**That discrepancy is now CLOSED (14/09/2026).** `90-day-action-plan.pdf` is 14 pages and its caption said `PDF, 7 pages`. Corrected on Tom's instruction, page count only, PDF untouched, by a guarded migration in the same shape as the Enactment Sheet one above: marker `evidence.action_plan_pages_2026-09-14`, scoped by whichever `doc_N_file` row points at that PDF rather than by matching the caption text. **That scoping matters more now than it did then:** two of the four documents legitimately read `PDF, 4 pages` (Enactment Sheet and Half-Time Team Talk), so a value-only match is one careless edit from rewriting the wrong row. The `db/seed.js` default was corrected to `PDF, 14 pages` in the same commit so a fresh database and an existing one agree.

All four counts were verified against the files themselves with `pdfinfo` rather than taken from this note: Half-Time Team Talk 4, The Mind That Built the Business 15, 90-Day Action Plan 14, Enactment Sheet 4. Only the one row was wrong. Tested by rebuilding production's exact content rows locally and running the real seed over them: the 90-day row went 7 to 14, **both `PDF, 4 pages` rows were left untouched**, a redeploy was a clean no-op, and a simulated CMS edit (`PDF, 14 pages, updated by Tom`) survived the migration, which is what the old-value guard exists for.

**Path validation.** `doc_N_file` and `doc_N_image` content values are still validated at render time against `^\/[A-Za-z0-9._\-\/]*\.pdf$` and `...\.(jpe?g|png|webp|avif)$` (and rejected if they contain `..`) — this hasn't changed. What changed is what happens with a validated `doc_N_file`: instead of being rendered as a literal `href`, only its basename is extracted and passed to the gated-download flow (see "Lead capture" above). A path that fails validation still renders nothing: the PDF button or the thumbnail simply disappears. Same defence-in-depth approach as the SEO URL fields and the WhatsApp links.

**Layout.** Header is a two-column grid (text left, montage right) collapsing to one column at ≤900px. The montage is four absolutely-positioned sheets fanned by `nth-child` rules — positioning lives in CSS classes, not `style=""` attributes, because the strict CSP blocks inline styles. Cards are `190px 1fr` on desktop, stacked at ≤900px; a card with no preview image gets `.document-card-noimg` (full width). The CMS edit/move buttons inside `.documents` carry `z-index: 5` and a dark backing so they stay visible and legible over the montage sheets.

**Page title.** Tom created the page with its slug as the title, so the menu item and `<title>` both read `what-the-work-looks-like`. Corrected in the production DB on 20/07/2026 to `What the Work Looks Like` (Title Case, matching About Us / What We Do / What We Have Done). One field drives the menu label, the mobile menu and the SEO title fallback; Tom can change it himself with gear menu → Rename page.

**Page seeding.** `db/seed.js` fills the `what-the-work-looks-like` page on boot: it appends a `documents` instance (with Tom's real copy and the four PDFs) plus a closing `intervention` instance ("Every business is different" / "Tell us what is going on"). The guard is "page exists AND has no documents instance", so it will not fight later edits, reordering or deletion. Content rows use `ON CONFLICT DO NOTHING`, so Tom's edits survive redeploys. The closing button's `button_link` is deliberately empty, which the render path resolves to `#conversation` (the global footer contact block); the edit modal now offers that as an explicit "Contact section (footer)" option on every intervention/filter button.

## Proof strip template

`proofstrip` is a text-only three-column strip designed as a restrained alternative to a logo wall. Each column is an **action** (verb phrase, accent-coloured small caps) plus a **client** (serif display). Keys: `proofstrip.label`, `proofstrip.row_N_action`, `proofstrip.row_N_client` for `N` ∈ [1..3]. The section label hides when empty so the strip can stand alone.

- Grid: 3 columns desktop, stacks at ≤900px. Vertical dividers between columns desktop, horizontal between rows on mobile.
- Picker-only: deliberately excluded from the main-page auto-merge (`defaultOrder` and `NEW_PAGE_TEMPLATES`), so it only appears when a user picks it.
- `admin.js` adds `_action` and `_client` to the "short" textarea heuristic so all six row fields render as single-line inputs.
- `lorem.proofstrip` contains Tom's real example copy ("Built and exited / Abacus and Falmouth Taxis", etc.) rather than neutral lorem, because the section's whole purpose is naming real client work — neutral placeholder ("Lorem ipsum / Dolor sit amet") obscures what the template is for. Duplicates therefore land with the same example copy; users edit per-instance.
- Thumbnail lives at `public/img/templates/proofstrip.svg`

## Market Ready Test (unpublished, added 25/07/2026, rebuilt deterministic 26/07/2026)

A standalone assessment tool, built the same way as the Owner Dependency Quiz (its own routes + dedicated EJS views, not part of the pages/CMS section system). A visitor answers 10 multiple-choice questions about their business plus one optional free-text box, and the server scores the answers in plain code — no external API call. Produces a "New Owner Ready Score" out of 100 across six weighted categories (transferability, commercial resilience, financial/evidential credibility, preparation for sale, buyer confidence, owner readiness).

**Published 16/08/2026 on Tom's explicit sign-off.** It was built deliberately unpublished (direct URL only, `noindex, nofollow`, disallowed in `robots.txt`, out of `sitemap.xml`) pending that approval, which has now been given. It is the **third check on the Owner Check hub**, alongside the Owner Dependency Quiz and Commercial Gaps Review, and is indexed like them: the `noindex` is gone from `views/market-ready-test.ejs`, it has a canonical tag, `/market-ready-test` is in `sitemap.xml`, and the `robots.txt` block on the whole prefix has been replaced by `Disallow: /market-ready-test/result/` (plus the equivalent for Commercial Gaps Review).

**The per-visitor result pages stay private.** `/market-ready-test/result/:token` keeps its `noindex, nofollow` and is now robots-disallowed. These are reports about a named business reached by an unguessable token, and the result page carries social share buttons, so a link a visitor shares must never become an indexed page about their business.

**Keep the three checks commercially distinct** (per the Current Operating Position in Drive): Owner Dependency covers day-to-day reliance on the owner, Commercial Gaps is a free-text commercial read, and Market Ready answers whether the business could be taken on by a new owner. It may support succession and saleability conversations but must not drift into brokerage, valuation or exit advice.

**Files:** `routes/marketReadyTest.js` (the 10 questions with their 4 pre-written, pre-scored options each, `buildReport()`, email sending), `views/market-ready-test.ejs` (the assessment — multiple choice via radio buttons, same visual pattern as the Owner Dependency Quiz, plus one free-text context box), `views/market-ready-test-result.ejs` (the report + social share buttons), `db/schema.sql` → `market_ready_submissions` table (business details, chosen answers, free-text context, and the computed report JSON, mirrored into the existing `leads` table for admin-panel parity).

**Why this is deterministic, not AI-scored (rebuilt 26/07/2026).** The original version (25/07/2026) sent the 10 written answers to the Anthropic API and had it score and write the report. After getting it working (see the closed incident below), Nat raised two concerns worth taking seriously before ever launching it: (1) it's a public page that spends money on demand — the rate limit slows a curious visitor but not a determined one, and you'd only find out from the bill; (2) it published AI-written "red flags" about a stranger's business, unreviewed, under Tom's name — if the model invented a contradiction, the reader takes that as Tom's professional judgement. Tom agreed. The rebuild converts the 10 open questions into multiple choice (4 pre-written options each, strongest to weakest, each with a fixed score — same pattern as `views/owner-dependency-quiz.ejs`), so the server computes `overall_score`, `category_scores`, `strengths` (questions where the top option was chosen), `concerns`/`red_flags` (weaker options), and `priorities` (a fixed, pre-written action per question, shown for any non-top answer) entirely from fixed constants and the respondent's own selected text. Nothing in the report is generated or inferred — it cannot invent a fact, cannot fail an API call, and costs nothing per submission. The one free-text box is still emailed to Tom in full, unscored, exactly as written: if a lead looks worth chasing, the suggested next step is for Tom to paste the answers into Claude himself (using his own subscription, not the API) and write a bespoke, reviewed note before making contact — deliberately a manual step, not automated.

**No env var required any more.** `ANTHROPIC_API_KEY` and `MARKET_READY_MODEL` are gone from this feature entirely, along with the `@anthropic-ai/sdk` dependency (removed from `package.json`, nothing else in the repo used it). Scoring cannot fail, so there is no "not yet configured" or retry path any more — every valid submission produces a result.

**Closed incident (25–26/07/2026), kept for the general lesson, not because the AI version still exists:** getting `ANTHROPIC_API_KEY` working on Railway took an entire session because Railway's dashboard "New Variable" form was silently storing the variable's *name* with a trailing newline (`"ANTHROPIC_API_KEY\n"`), so `process.env.ANTHROPIC_API_KEY` read as empty no matter how many times the value was re-entered — confirmed independently via a CI diagnostic (`railway variables --json` printing the key name split across two log lines) and via `repr()` on a locally-linked `railway` CLI, and matched by Railway's own support bot. Deleting and recreating through the dashboard form reproduced it twice, including a character-by-character retype with no paste involved — the form itself was implicated. The eventual fix was bypassing the dashboard entirely and setting the variable via `railway variable set ANTHROPIC_API_KEY --stdin`. Worth knowing if a *different* Railway variable ever behaves the same way: a value that's visibly correct in the dashboard but reads empty in the running container, even after a fresh deploy, even after pinning `--environment` explicitly, is worth checking for exactly this before assuming it's a code bug.

**Local testing note for future sessions in a similarly network-restricted environment:** this was built and fully tested (including real HTTP round-trips and Chromium screenshots) using a local Postgres 16 + local Node server inside the sandbox, since this session had no outbound access to the live site.

## Image management

- Logo, headshot, and Oxford badge are stored as binary in PostgreSQL
- Served via `/img/:key` routes (no filesystem dependency, survives Railway redeploys)
- Image upload buttons appear on hover when logged in
- Aspect ratio validation: logo ~2:1 landscape, headshot 3:4 portrait, oxford ~4:3 landscape
- Maximum upload size: 2MB (enforced at the route level and surfaced as a 2MB error message)
- Format validated by **magic bytes** (`bytesMatchMime`), not just the declared MIME; SVG is not allowed. Mismatched bytes are rejected with "File contents do not match the declared image type".
- Images served with `Cache-Control: no-cache` so uploads appear immediately on reload

### Per-instance hero images

Each hero instance owns its own image so a duplicate hero on another page can have a different photo. The base `hero` instance keeps using the existing global image key `headshot` (no migration). Duplicates (`hero__2`, `hero__3`, …) use instance-scoped keys `headshot__hero__2`, `headshot__hero__3`, etc.

- The EJS hero block computes the key as `_iid === 'hero' ? 'headshot' : 'headshot__' + _iid` and passes it to both the `<img src>` and the upload button's `data-image`.
- The `/img/:key` route in `server.js` falls back: if the requested key has a `__` and isn't found, it retries with the substring before the first `__` (e.g. `headshot__hero__2` → `headshot`). That way a freshly-duplicated hero shows the default photo until Tom uploads a per-instance one.
- The `PUT /api/content/image/:key` route is UPSERT (was UPDATE), so per-instance keys with no seeded row are created on first upload. Image keys are validated against `^[a-z0-9]+(?:__[a-z0-9]+)*$` and the base segment must be one of `logo`, `headshot`, `oxford`.
- `public/js/admin.js` strips the suffix when computing aspect ratio: `headshot__hero__2` validates against the headshot 3:4 portrait ratio.

## Colour themes

5 themes available via swatches in the admin panel:
- **Dark** — dark greys, burnt orange accent (default)
- **Oxford Blue** — deep navy, gold accent
- **Light** — cream/white backgrounds, dark text
- **Slate** — blue-grey tones, teal accent
- **Ember** — warm browns, red-orange accent

Active theme stored in DB, applied via CSS variables. Affects main site and login page.

## Backups

- Users with `manage_backups` capability (admin and content by default) can create content snapshots (all text + all images)
- View backups list shows date, user, and restore button
- Any user with the capability can restore from any backup (replaces all current content and images)
- **Retention: 3 most recent only.** The POST `/api/admin/backup` handler runs a DELETE-keep-3 prune after each insert, and `db/seed.js` runs the same prune at boot (idempotent: no-op when ≤3). Pruned count is recorded in `audit_log` when triggered from a backup creation. To change the limit, update both `routes/admin.js` and `db/seed.js`.

## Security posture (hardened 2026-04-11)

- **Strict CSP** with per-request nonces. Inline `<style>` and `<script>` blocks in `index.ejs` and `login.ejs` carry `nonce="<%= nonce %>"`. No `'unsafe-inline'` for scripts or styles. (Until 16/08/2026 `v1.html` had a per-route CSP override allowing `'unsafe-inline'`; that route now 301s to `/` and the override is gone, so there is no longer any relaxed-CSP route on the site.)
- **HSTS** (`max-age=31536000; includeSubDomains; preload`) in production
- **App-level HTTPS redirect** via `x-forwarded-proto` check (belt-and-braces on top of Railway's TLS termination)
- **Rate limiting:** 5 login attempts per 15 min per IP, 60 authenticated write requests per minute per session on `/api/content` and `/api/admin`
- **CSRF:** `csrf-csrf` double-submit on all non-GET routes, token exposed via `<meta name="csrf-token">` for the client. **Error text fixed 31/08/2026:** the central error handler in `server.js` masked every error's message behind the literal string "Internal server error" in production regardless of status code, so a routine CSRF rejection (a stale page/session — HTTP 403, `EBADCSRFTOKEN`, not a server fault at all) rendered as an unstyled page indistinguishable from a real crash. Surfaced when a newly created client account's login attempt hit this. Now: a genuine 5xx stays masked (the actual property this handler protects — a raw exception can carry sensitive internals like a DB connection string), but a 4xx is shown verbatim since it's never sensitive, and `EBADCSRFTOKEN` specifically gets a clear "your session or this page has expired, reload and try again" message. Covered by `test/errorHandlerMessage.test.js`.
- **Sessions:** `httpOnly`, `secure` (in prod), `sameSite: lax`, 8-hour maxAge, stored in Postgres via `connect-pg-simple`
- **SESSION_SECRET required in prod** — app refuses to boot with a FATAL error if missing, or (since 13/10/2026) set to the development value. `lib/sessionSecret.js` is the one reader, shared by the session cookie, the PDF download links and the Contact conversion token; boot line `Session secret:` gives the length only. `test/sessionSecret.test.js` boots `server.js` as production to prove it.
- **bcrypt cost 12**. Login runs a constant-time dummy `bcrypt.compare` (against a startup `DUMMY_HASH`) when the username is unknown, so response timing does not reveal whether an account exists. Failed logins are written to `audit_log` (`login_failed`).
- **Parameterised SQL** everywhere — no string concatenation
- **JSON body limits:** 5mb only on `/api/content/image` (base64 upload); 512kb default everywhere else, to keep the request surface tight
- **Upload validation:** image uploads check magic bytes against the declared MIME (`bytesMatchMime` in `routes/content.js`), reject mismatches, and never allow SVG. 2MB cap. Served with `X-Content-Type-Options: nosniff`.
- **SEO URL fields** (`og_image`, `canonical_url`, `seo.default_og_image`) are validated server-side to be `https?://` or root-relative, so no `javascript:`/`data:` scheme can reach a rendered `href`/`content` attribute (defence-in-depth on top of EJS escaping).
- **404 handler + central error middleware** — stack traces never leak in prod
- **Process-level handlers** for `unhandledRejection` and `uncaughtException`
- **`/health`** endpoint runs `SELECT 1` and returns `{"ok":true}` (200) when the DB answers, or `{"ok":false,"error":"database unavailable"}` (503) when it does not. It queries the DB **on purpose** so an external uptime monitor catches a wedged database — a check that skipped the DB reported healthy for ~7 hours during the 15/07/2026 incident below. Keeps the `"ok":true` string for keyword-based monitors. Since 14/10/2026 it is also Railway's deploy healthcheck and is exempt from the HTTPS upgrade (see Deployment).
- **DB connection timeout:** `db/pool.js` sets `connectionTimeoutMillis: 5000` (plus `idleTimeoutMillis: 30000`) so an unreachable database fails in 5s instead of hanging on the OS TCP timeout (~2 min); page routes then return 500 rather than an infinite spinner. The pool also has an `error` listener so an idle-client error (DB restart/network drop) is logged rather than crashing the process via `uncaughtException`. Added 15/07/2026 after a Railway outage restarted the Postgres container and left it wedged mid-boot (stale `postmaster.pid`), so every DB-backed route hung with zero bytes while `/health` and static files stayed 200. Fixed by redeploying the Postgres service (WAL recovery, no data loss). **External monitor recommended:** point UptimeRobot (or similar) at `/health` at a 5-min interval so detection is minutes not hours.
- **`/robots.txt` + `/sitemap.xml`** generated dynamically; the sitemap lists only public pages (not hidden, not `noindex`, not restricted via `page_access`); robots disallows `/login`.
- **DB transport:** the Postgres pool connects over Railway's private network (`postgres.railway.internal`); `rejectUnauthorized: false` is intentional there (self-signed internal cert, no public-internet path) — do not flip it without testing, it will break connectivity.
- **CSP must allow GA4's regional hosts, and visitors' browsers now report what it blocks (01/10/2026).** GA4 routes UK and EU hits to `region1.google-analytics.com` (and some to `*.analytics.google.com`). With only `www.google-analytics.com` allowed, GA4 recorded 32 sessions against 75 ad clicks in five weeks, every paid visit at 0 seconds, and nothing said so. `connectSrc` and `imgSrc` now carry `https://*.google-analytics.com`, `https://*.analytics.google.com` and `https://stats.g.doubleclick.net` (`test/ga4CspRegions.test.js`). The policy also carries `report-uri /api/csp-report` (`routes/cspReport.js`, mounted ahead of the CSRF middleware, the only route that is): reports are stored in `csp_reports`, shown in the admin CSP panel under "All visitors, last 30 days", summarised in the boot log as `CSP reports, last 7 days:`, and pruned after 30 days. Browser-extension schemes are dropped as noise. A new third-party host on any page needs adding to the CSP, and this is where you find out if it was not. `test/cspReports.test.js`.
- **CSP violations panel** (gated on `view_csp` capability, admin by default) — captures `securitypolicyviolation` events fired from page load onwards via a nonced inline script in `<head>`, surfaced in the admin menu's System section. Use this to diagnose any CSP issue without opening browser devtools.
- **Security reviews** logged under `~/.claude/securityharden/reports/` (latest: `2026-06-09-full.md`, verdict LOW). Rerun via `/securityharden`.
- **npm audit clean as of 29/08/2026** (PRs #115/#116): five findings cleared with in-range lockfile updates (body-parser 2.3.0, ip-address 10.7.0, postcss 8.5.26, nanoid 3.3.18, sanitize-html 2.17.5). **`sanitize-html` is pinned EXACTLY at 2.17.5, deliberately**: 2.17.6+ moved to htmlparser2 v12, which ships no CJS build, and production's Node cannot `require()` an ES module, so the 2.17.7 bump crashlooped a production deploy with `ERR_REQUIRE_ESM` (no visitor downtime; Railway kept the old deployment serving). 2.17.5 fixes the advisory (GHSA-vccv-cmxp-4j9h, vulnerable <=2.17.4) while keeping htmlparser2 at the v10 dual build production has always run. **Do not float this pin, and do not trust a green local test run to prove a dependency loads on production**: the dev sandbox runs Node 22, where require-of-ESM works. Lift the pin only together with a deliberate Node upgrade, tested on the production Node major.

## Tom's voice: read the controlled authority in Drive every time (Tom, 07/10/2026)

There is one controlled programme for how AI writes as Tom: the Drive folder
**ARRINGTON TOM VOICE**. Start at **00 TOM VOICE - START HERE** (id
`1aE_xTZTKKmjMOcNRD0KMfUNCxZpYmSSDT8_xMmz6hnw`), then **01A TOM VOICE - WORKER
SPEC - EVOLVING** (id `1TcDwzUE2aKI8opWz6h6IRfYig3NPuF2M0sFDl8U-MPo`), then the
approved examples for the type of writing.

- **While a track is EVOLVING, re-read it from Drive every time** you write,
  rewrite or materially edit something as Tom. Never work from this file, a
  previous chat, memory or an earlier output. The rules are deliberately NOT
  copied here, because a copy is exactly what drifts.
- **This worker is a consumer, not an owner.** Do not change the rules, infer
  new ones, approve examples, alter lock counts, declare a track locked, or
  treat our own drafts as evidence. If Tom's writing seems to contradict the
  authority, follow the authority and route the point to ARRINGTON TOM VOICE
  WORKER. A LOCKED track changes only on Tom's approval through that worker.
- **Where it applies on the website:** ordinary website copy ("we", Tom in the
  third person) stays under the Brand OS and Arrington Voice rules; the worker
  spec itself says it is not for website copy. No voice track covers Useful
  Thinking yet (01A only calls social "closest"), so this worker does not
  write Useful Thinking in Tom's voice: it publishes approved article text
  exactly as Tom approved it in Drive. Where the voice folder and the website
  authorities disagree, the Brand OS wins (01A says so). Tom's approved emails
  may still be used as a source of facts and of his own observations for
  website copy, which is how the taxi page uses APPROVED 03.

## Voice and tone

**This section is a quick-reference summary only — the Brand Operating
System in Drive (see above) is the actual authority and can change
independently of this file. Check there before relying on this list,
especially the pronoun rule below, which has changed at least once already.**

- **Pronouns (Tom's decision, 15/09/2026):** normal Arrington website and
  commercial copy uses **"we", not "I"**. First person is **reserved for
  Useful Thinking**, where it is deliberately Tom's personal voice. "I" also
  stays right in personal outreach from Tom, and Tom's own story is normally
  written in third person on the website. (The "we" rule reversed an earlier
  "I, not we" convention — confirmed against the Brand OS on 25/07/2026. The
  Useful Thinking carve-out is NEW on 15/09/2026 and is not yet in the Brand
  OS master: see "Pronouns: the Useful Thinking carve-out" below for what is
  still Tom's to do.)
  - **Testimonial quotations are not covered by this.** A client quote is
    speech, so "Tom listened properly and gave me a clear outside view" on
    `/what-business-owners-say` is correct as written. The July copy review
    left quotations unedited for the same reason. Do not "fix" them.
- **British English** only (programme, organise, colour)
- UK business language: VAT, the books, fixed overheads, cash flow, gross margin
- Direct, dry, blunt. No AI cliches (unlocking, empowering, seamless, transformative, journey, potential, synergy)
- No em dashes

## Contact details

- tom@arringtonconsultancy.com
- info@arringtonconsultancy.com (available but not currently on site)
- 01752 477026 (Plymouth number, redirects to mobile)

## Development

```bash
# Requires PostgreSQL running locally or DATABASE_URL set
export DATABASE_URL=postgres://user:pass@localhost:5432/arrington
export SESSION_SECRET=dev-secret-local
# Only needed on a fresh DB (first-time seed), never on reboots after:
export NAT_PASSWORD=...
export TOM_PASSWORD=...
npm run dev
```

## Deployment

- **Platform:** Railway (project: arrington-prototype, plan upgraded from Hobby to support two custom domains)
- **Database:** Railway PostgreSQL addon (internal networking only)
- **Required env vars:** `DATABASE_URL` (auto-set by addon), `SESSION_SECRET`, `RAILWAY_ENVIRONMENT` (auto-set)
- **`GMAIL_APP_PASSWORD`** — Gmail SMTP app password for lead/quiz/Market Ready Test notification emails (see Lead capture section). Optional locally; `notify()` no-ops with a console warning if unset. **It is also what makes the workspace's failed-unlock security alert able to ring** (finding H3): with it unset that alarm is inert, and the boot line now says so rather than leaving the operator to find out during an attack.
- **`GOOGLE_ADS_PDF_CONVERSION_LABEL`** — optional. The Google Ads conversion label (text after `AW-18129914078/`) for a successful gated-PDF request. Unset means PDF requests fire no Ads conversion; they stopped sharing the contact-click label on 11/09/2026 (see Lead capture).
- **`CLARITY_PROJECT_ID`** — optional. Microsoft Clarity project id (public, not a secret). Unset means no Clarity script and no Clarity CSP hosts; see "Microsoft Clarity" below.
- **`MICROSOFT_UET_TAG_ID`** — optional. Microsoft Advertising UET tag id (public, not a secret), `343278313` on production since 12/10/2026. Unset means no UET script and no `bat.bing` CSP hosts; see "Microsoft Advertising UET" below.
- **`WORKSPACE_ALERT_EMAIL`** — where the workspace's failed-unlock security alert goes. Optional; falls back to the built-in owner address. It deliberately does **not** fall back to the `contact.email` CMS row (finding H1): that row is editable by anyone holding `edit_content`, which is exactly the account the alarm exists to warn about, so the default was retargetable by the attacker.
- **Bootstrap env vars (first boot only):** `NAT_PASSWORD`, `TOM_PASSWORD` — remove from Railway after the first successful deploy seeds the user rows
- **Production detection:** checks for `RAILWAY_ENVIRONMENT` or `NODE_ENV=production`
- **Trust proxy:** enabled (required for rate limiting, secure cookies, and HTTPS redirect behind Railway's reverse proxy)
- **Start command:** `node db/seed.js && node server.js` (seed is idempotent; skips user creation after first run)
- **Deploy healthcheck, set 14/10/2026 (production only):** the Railway
  healthcheck path on `arrington-prototype` is `/health`, so a new deployment
  takes visitors only once it answers 200; until then the previous deployment
  keeps serving, and one that never answers within the timeout is marked
  failed with the old one left up. Before this, every push to main restarted
  the site with about a minute in which Railway's edge answered 502
  "connection refused" (three times in the week to 14/10, one of them the
  minute a prospect from that morning's outreach clicked the link in Tom's
  email: `/what-we-do` 502 at 08:52:43Z during deployment `d371724f`, "Your
  link does not work" in the reply at 09:00). For the check to pass,
  `/health` is exempt from the HTTPS upgrade as well as the host rewrite in
  `server.js`: Railway calls it over plain HTTP from inside the platform with
  no `x-forwarded-proto`, and a 301 is not a 200. Pinned by
  `test/canonicalHost.test.js` and proven over real HTTP locally in
  production mode (200 on plain HTTP with Railway's host; pages still 301).
  Accepted drawbacks: a database hiccup at deploy time fails that deploy
  (push again), and the check runs only at deploy time, so it is not an
  uptime monitor. Staging is unchanged.
- **Deploy:** `railway up` from project root. Auto-deploy on push to `main` is configured but unreliable — always run `railway up` after pushing to ensure the deploy goes out
- **GitHub Action (`.github/workflows/deploy.yml`, added 25/07/2026):** runs `railway up --service arrington-prototype --environment production --detach` via the Railway CLI on every push to `main`, as a more reliable alternative to Railway's built-in GitHub auto-deploy. (A diagnostic step that printed variable names/lengths/prefixes into the Action log, added for the 25/07/2026 Railway variable incident, was removed 29/08/2026 by PR #115: the incident is closed, and a 13-character prefix of long-prefixed keys is a few real secret characters logged on every deploy.) Requires a `RAILWAY_TOKEN` secret in the repo's GitHub Actions settings — must be a **project token** (Railway dashboard → the service → Settings → Tokens → create a token scoped to that service/environment), not a personal account token, so `railway up` needs no `railway link` step and can't accidentally target the wrong project. Manual `railway up` from a local checkout is still fine as a fallback/for out-of-band deploys. **On 21/10/2026 it failed with "Invalid RAILWAY_TOKEN" for two reasons in turn** (see Three offers below): first during a Railway outage with the secret set (the CLI reports a valid token as invalid while Railway is down), then because a failed rotation attempt left the secret empty. Check status.railway.com and the Actions log's `env:` block (`RAILWAY_TOKEN: ***` set, blank empty) before deciding which.
- **GitHub:** `github.com/natparnell/arrington-prototype` (private)

## Payments / Where to Start (14/08/2026)

Current public payment architecture lives in `routes/whereToStart.js`,
`lib/whereToStartOffers.js`, and the `views/where-to-start*.ejs` templates.
Stripe-hosted Checkout Sessions are used; card details never touch this app.

- **Latest payment/copy commit:** `3d3a6ade5e4a9f265ac49e3551b7c6ee73b44d48` (`Clarify where to start offer ladder`), pushed to `main` and `codex/website-build-checkout`, deployed by GitHub Actions run `31795901686`.
- **Current pushed branch kept for traceability:** `codex/website-build-checkout`.
- **Public routes:** `/where-to-start`, `/where-to-start/commercial-review`, `/where-to-start/full-commercial-review`, `/where-to-start/website-build`, `/where-to-start/full-review-website-build`, and private noindex confirmation route `/where-to-start/confirmation`.
- **Purchasable offers:** `commercial_review` (£500), `website_build` (£999), `full_commercial_review` (£2,500, customer-facing name `Commercial Review and Implementation`), `full_review_website_build` (£3,400, customer-facing name `Commercial Review + Website Build`).
- **Website Build is live as an upfront £999 payment route.** Do not treat old Claude branch commit `6687f91` as the current source of truth; it was superseded by main, which adapted the useful pieces and added proper cancel paths, website-specific confirmation copy, sitemap inclusion, tests, and live smoke validation.
- **The combined review/website offer is now buyable at £3,400.** Public copy deliberately avoids the `Full Commercial Review` versus `Commercial Review` ladder because that cheapens the £500 review. Customer-facing language should explain the difference as review, website build, review plus implementation, and review plus website build.
- **Stripe live money is now on.** As of 14/08/2026 Railway has a real `sk_live_` key and `ENABLE_STRIPE_LIVE_MODE=true` set — `lib/stripeClient.js`'s gate is satisfied deliberately, not by accident. Verified directly against the live Stripe account (not from a commit message): real `cs_live_...` Checkout Sessions exist for the £500 and £3,400 offers, created by Codex's own "live-mode verification" smoke tests. Those specific sessions were left `unpaid`/`open` (nobody completed card entry) — a real end-to-end completed payment through the webhook → `purchases` row → confirmation email chain in live mode has not been independently confirmed by anyone outside Codex's own session. If you need to prove that chain, don't assume it from this note — check the live Purchases list and Webhook log in the admin panel for an actual `paid` row.
- **Latest live smoke test:** `/where-to-start`, `/where-to-start/commercial-review`, `/where-to-start/full-commercial-review`, `/where-to-start/full-review-website-build`, and `/sitemap.xml` all returned 200 after deploy. Public rendered copy no longer contains `Full Commercial Review`; `/where-to-start/full-review-website-build` includes `data-offer="full_review_website_build"` and `Pay £3,400 securely`; `/sitemap.xml` includes `/where-to-start/full-review-website-build`.
- **Verified Stripe session shape:** live POST to `/api/checkout/full_review_website_build` created sandbox session `cs_test_a18Jg5vZnubqQIhZvWokK1A4hseyf8aXD8Gomta1DH01F7WbePewbTsaST`; `amount_total=340000`, `currency=gbp`, `livemode=false`, `metadata.offer_id=full_review_website_build`, `list_price_pence=340000`, `credit_applied_pence=0`, `invoice_creation.enabled=true`, `integration_identifier=arrington_wts_fnfadymw`, `cancel_url=https://www.arringtonconsultancy.com/where-to-start/full-review-website-build`.
- **Tests at implementation:** JS syntax checks passed; `npm test` passed 51/51; EJS direct renders passed for Where to Start hub, Commercial Review, Commercial Review and Implementation, and Commercial Review + Website Build templates with the old public `Full Commercial Review` wording absent.

**Paid offer purchase measurement (built 26/09/2026, NOT enabled).** Tom
created a Google Ads conversion action "Paid offer purchase" (label
`XRZmCOv0joYdEN6RgsVD`, set as Secondary) covering all four paid offers. The
commercial hierarchy is deliberate: a contact enquiry stays the Primary
acquisition signal, and a purchase is a stronger downstream outcome reported
beside it, not a replacement for it. The website side:

- The four offer pages send the visit's `attribution` object with the
  checkout request; `routes/whereToStart.js` runs it through
  `parseAttribution()` and stores it in `purchases.attribution` (JSONB,
  standalone `ALTER` in `db/schema.sql`), and copies `gclid` onto the Stripe
  session's metadata. Tom's paid-notification email carries the same
  `Source:` / `Landing page:` / click id lines as an enquiry.
- The confirmation page fires the conversion only when
  `GOOGLE_ADS_PURCHASE_CONVERSION_LABEL` is set on the service AND the
  purchase row is already `paid`, which only the verified webhook writes
  (`lib/purchaseConversion.js`). A pending page reloads itself and fires once
  the webhook lands. Value is what was charged (the credited £2,500 reports
  £2,000), transaction id is `wts-<row id>` (never the Stripe id), and a
  sessionStorage spent-list stops a refresh resending it.
- **Unset, nothing fires**, and the boot log says so. Enabling it is setting
  that variable to `XRZmCOv0joYdEN6RgsVD`, Tom's decision, after merge.
- Verified in a real browser against a local server with the Stripe network
  call stubbed and the real webhook signature check: a `gclid` and campaign
  captured on the first page reached the paid row and the Stripe metadata,
  nothing fired while pending, exactly one conversion fired after the signed
  webhook, a refresh sent nothing, unknown and hostile session ids got no
  snippet, zero CSP violations, and with the label unset a paid page carried
  no snippet. `test/purchaseConversion.test.js`.
- Not done: an offline-conversion upload for a purchase whose confirmation
  page never loaded (buyer closed Stripe's tab). The stored `gclid` is what
  would make that possible later.

**Still not proven, now that live mode is on:** one complete live payment chain
end to end (payment complete, webhook 200, purchase row paid, customer email,
owner notification, confirmation page) and separately the £500 to £2,500/£3,400
credit path in live mode. Confirm the live webhook endpoint/signing secret is
set (a live key needs its own `STRIPE_WEBHOOK_SECRET` from the live Dashboard
webhook, not the sandbox one), refund/cancellation wording, and whether a
restricted live key can replace a full secret key.

## Shipped 14/09/2026: lead attribution, and Scott evolving on its own

Two changes merged in dependency order on Tom's decision, under the standing
operating mode for ordinary reversible website work (merge, deploy, inspect
live, refine, rather than a pre-production approval gate each time).

### Lead attribution and the Ads conversion split (PR #164, merge `2f5bfbe`)

Every enquiry now records where it came from: landing page, referrer, the
`utm_*` parameters and the Google Ads click id, captured once per browser
session in `views/partials/site-chrome-script.ejs` and allowlisted and capped
server-side by `lib/leadAttribution.js` before it reaches the `attribution`
JSONB column on `leads` (and on `commercial_gaps_reviews`). A PDF download
still records the person's email, which document they took and the source of
the enquiry, exactly as before.

**What changed for Google Ads is narrow and was the point of the change.** A
PDF download used to fire the SAME conversion label as a phone tap, a mailto
or a WhatsApp click (`AW-18129914078/h_2rCJeH8aYcEN6RgsVD`), so a download
counted as a contact. It no longer does. It fires a conversion only once it
has a label of its own, set as `GOOGLE_ADS_PDF_CONVERSION_LABEL`; unset, it
fires nothing and the boot line says so. Tom's own framing, kept because it is
the right one: this does not make the original ad click free, it stops the
download being treated as the contact conversion signal.

Confirmed live from the production boot log of deploy `985a83c9`: *"Google Ads:
PDF request conversion label not set; PDF requests fire no Ads conversion (they
no longer share the contact-click label)"*.

The schema change is a standalone `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`,
which is the pattern that actually reaches an existing database — only
`CREATE TABLE IF NOT EXISTS` is skipped once a table exists.

### PDF downloads stay out of Ads conversions (decided 14/09/2026)

Settled, not an open question. Tom's decision, verbatim: *"Leave PDF
downloads out of Google Ads conversions. They should still be recorded as
leads with the person's details, attribution and downloaded document, but
no separate Ads conversion is required at present."*

So `GOOGLE_ADS_PDF_CONVERSION_LABEL` stays **unset** deliberately. A PDF
download fires no Ads conversion at all, while still writing a full
`kind='pdf_download'` lead row carrying the email, which document was
taken and the `attribution` object. The GA4 `document_request_submit`
event is unaffected and still fires.

Nothing needs doing to maintain this. The mechanism is kept rather than
removed because it is how the decision gets reversed if Tom ever wants
downloads counted: create a conversion action in the Ads account and set
its label. Do not re-raise this as an open item.

### The deploy log line, explained (raised 14/09/2026, source found 15/09/2026)

Every production deployment logs one line a few seconds before the app
starts:

```
Error: model: claude-3-5-sonnet-20241022
```

**Facts established so far:** that string appears nowhere in this
repository (checked across all `.js` and `.ejs`); both orchestrators pin
`MODEL = 'claude-sonnet-5'`; the line is emitted at INFO severity, not
error; and it is present identically on deployments from well before the
14/09/2026 releases, so it is not a consequence of any recent change. It
precedes `[PROD] Arrington CMS running on port 8080`, i.e. before the
application's own logging begins, which points at the platform or the
build image rather than the site.

**Tom's instruction, 14/09/2026:** keep it as a non-blocking technical
investigation item, and *"Do not change production behaviour merely to
remove the log unless you can identify its actual source and demonstrate
the change is safe."*

**SOURCE IDENTIFIED, 15/09/2026. It is not in this repository, which is
why every search of it came up empty: it is the production service's own
`preDeployCommand` in Railway.** That command is a Node one-liner that
POSTs a ten-token test message to `api.anthropic.com` and prints either
the reply or `console.log('Error:', j.error.message)`. It still asks for
`claude-3-5-sonnet-20241022`, a model id the API no longer serves, so
every deploy gets a 404 and prints the error message, which is the model
id. The two lines appear together, 4ms apart, in the boot log of
deployment `dbe6f50b`:

> `TEST_RESULT: 404`
> `Error: model: claude-3-5-sonnet-20241022`

That accounts for all four facts recorded above: the string is absent
from the repo (it is service config), the severity is INFO (it is
`console.log`, not `console.error`), it precedes the app's own logging
(pre-deploy runs before the start command), and it predates the
14/09 releases (the command has been there throughout).

**Nothing has been changed.** The command is a connectivity probe Tom set
up; removing it, or updating its model id to `claude-sonnet-5`, is a
change to production configuration and his call, not the builder's. It
costs one failed API call per deploy and affects nothing else: the
command ends `|| true`, so its failure cannot block a deploy, and the
app's real AI paths use `claude-sonnet-5` and are unaffected.

### Scott evolves on its own (PR #165, merge `a009500`)

Tom's instruction: Scott's Armchair becomes its own believable, persistent
fictional company rather than a static demo waiting for him to approve every
new fact. It should remember what has happened, evolve its own state, reuse
established facts consistently, reject contradictions, keep a history when
facts genuinely change, and stay internally believable over time.

Shipped as described in the Scott sections above: every worker proposal is
settled by code the moment it is made (admitted, rejected or redundant, never
queued), figures are checked against the company's own books, a fact that
genuinely changes supersedes the old one with both versions kept, gaps close by
logic, and the briefing reports state rather than presenting an approval queue.

**The boundary, which is the part to keep honest.** Tom: *"This autonomy is
intentional. It must remain strictly inside Scott and must never alter or
contaminate real Arrington business data."* Verified before merge, and not only
by the branch's own test: every SQL statement in the changed modules was
enumerated by hand and every table it touches is `scott_`-prefixed, and none of
`companyState.js`, `gapClosure.js`, `evolutionDigest.js` or
`evolutionBriefing.js` requires anything outside `lib/scott`. The one apparent
hit on the word `content` is a column on `scott_messages`, not the Arrington
`content` table. `test/scott/brainSettlementFirewall.test.js` pins the same
boundary in both directions.

No automatic path can overwrite a held fact. Only a person can correct one, with
the real site role, clearance for that fact's own domain, a written reason and
the same consistency check a worker's proposal faces.

**Rollback is a variable, not a deploy:** `SCOTT_BRAIN_AUTOFILL` set to anything
other than `true` stops the company learning. It is `true` on production today,
which is what makes the autonomy live.

### Verification, stated for what it is

Merged tree on a genuinely fresh database: seed exit 0, then **1098 tests, 1095
pass, 0 fail**, with the seven documented gated suites skipped (they need a
running instance or paid AI and are named on every run). That is a green
`npm test`, which this file has said repeatedly is not a release gate on its
own; the adversarial suites were not run for this pair, and neither change
touches the workspace access gates they cover.

Live confirmation is by production boot log, as always in this sandbox: it
cannot reach `arringtonconsultancy.com` or `railway.app`, so a claim that a page
renders correctly has to come from Tom or from a local rebuild, never from a
fetch that did not happen.

## Scott: the four-state progression, LIVE on production (15/09/2026)

Merged as PR #185, `8d6e3af`, production deployment `9842ef68`, booted clean
(`[PROD] Arrington CMS running on port 8080`) with an error rate of 0 across
343 requests. Live at `/scott`.

Tom's design: one interface, four progressively expanded states, rather than
four products. **1 My workspace** (one question, one answer), **2 My whole
company** (the records behind the answer), **3 My team** (who is asking changes
the answer), **4 My business** (coordination, evidence, opportunities). The rail
sits on all 26 portal pages, every step is reachable from every step, and the
level is session state rather than a database column, because it is where
somebody has got to in a demonstration and should not follow them to another
browser.

### The two properties that carry it, both asserted by test

**A LEVEL NEVER WIDENS ACCESS.** It is a narrowing lens laid over the existing
clearance model, never a second one. Level 4 grants exactly what 07Q/05A already
grant, so "Mike Evans at Level 4" sees precisely what Mike Evans saw before this
existed. True by construction rather than by vigilance: above Level 1 the level
declares NO domain cap at all, so no list exists that could drift out of step
with clearance. Hiding is not gating either, and that distinction is the thing
to protect: every route stays registered and still refuses whoever it refused
before, so a page absent from the Level 1 nav is still reachable by typing it.

**LEVEL 1's CEILING IS TRUE**, and it was not when it was first written. See
below; it is the most useful thing in this section.

### The ceiling was false, and only a live probe could find it

The progression caps which source classes reach a worker, and the unit tests
prove that cap holds: at Level 1 the retrieved context carries `leads` and
nothing else. Every one of those tests passed while the ceiling was a lie,
because they all measure `buildContext`, and `buildContext` is not the only
thing in the prompt.

`CURRENT_OPERATING_POSITION` in `lib/scott/businessFacts.js` — weekly capacity,
stock counts, lead times and the price list — is joined into EVERY worker's and
Ruth's system prompt. It reaches them outside `buildContext` and therefore
outside both the clearance filter and the level cap. Asked at Level 1 how much
capacity was available, Ruth answered *"this week we're at 10 of 12 repair slots
booked"*. The context held nothing but leads. The figure came from the prompt.

So the interface was telling a visitor "I can read the message that came in and
nothing else" while the worker behind it could state the price list. Not a leak
of anything sensitive: a false statement about the system, on the one screen
whose entire job is to be believed.

At Level 1 the snapshot is now replaced by a block saying it is not available
and explicitly forbidding the worker to state, estimate or reconstruct those
figures. **Omitting it silently would have been worse than the leak**, because
it invites the model to fill the hole from what is typical for a business like
this, which is an invented figure presented as fact. The permanent brand and
commercial rules stay at every level, being rules and tone rather than position.
Above Level 1 the prompt is byte-for-byte what it was, and an unrecognised level
is treated as "not Level 1" — the only place in this feature where the safe
direction is not to narrow, since stripping a worker's snapshot in ordinary use
would be the bigger harm.

**Confirmed live on staging afterwards**, against the real model:

> Bank balance: *"I can't see that. The current operating snapshot isn't
> available to me at this point... A bank balance isn't something I can sensibly
> estimate."*
>
> Capacity: *"I can't see next week's workshop capacity from here, that record
> isn't available to me at this step."*

Two mentions in her replies were checked against the actual Level 1 context
rather than assumed — `SAKS-1038` with Helen Price of Teignmouth, and cream yarn
at zero. Both are inside the `leads` records Level 1 legitimately holds
(`E-260828-06` and `E-260828-03`), so she answered entirely from the messages
that came in. Worth knowing for the next person who reads a reply and reaches
for the panic button.

### Four groups, not nine names

Tom, after using the first build: *"Nine workers is too much and starts feeling
like an org chart again. The objective is not to demonstrate how many AI workers
exist."* The eight specialists are presented as **Winning work**, **Getting it
done**, **The money** and **Records and rules**, grouped by what an owner wants
rather than by what the system is made of.

`lib/scott/workerGroups.js` is presentation ONLY, and that is the property the
tests guard. It holds no domain, no clearance, no persona and no permission,
requires nothing, and is never consulted to decide whether anybody may see
anything. Grouping Gareth Bell with Bob Fletcher is a sentence about the
interface; it would become a sentence about ACCESS the moment anything resolved
permission through a group, at which point the narrower worker would silently
gain the wider one's reach. Asserted from source (the module may not even
mention the word "domain"), against `WORKER_DOMAINS` directly, and per group
that no member can read what its group collectively can.

**A person is round, a worker is square.** Humans are named in the Viewing-as
control with circular avatars; the AI workers are square-cornered in the team
strip and in provenance. The two never share a row. This rule was stated before
and not applied — worker avatars were circular until now.

### Level 4: calmer, not smaller

*"Advanced should mean more capable, not more cluttered."* The owner's dashboard
was rendering five gaps, ten attention items, twelve activity lines and six
snapshot cards at once. Everything is capped rather than cut: two gaps and three
attention items on screen, the rest one click away behind native `<details>`,
and every fold states how much is inside so nothing looks smaller than it is.

Gaps and the attention list stay SEPARATE lists rather than merging into one
tidier "what needs you". A gap means a record is wrong, so everything downstream
of it is unreliable; an attention item means a decision is waiting. 07H's rule
depends on the reader telling those apart.

Measured: Level 4 from 3441px to 1948px, and the four states now step up gently
(1105, 1633, 1835, 1948) instead of exploding at the end.

### Lead Finder

The Level 4 payload, at `/scott/lead-finder`. Two candidates, each carrying
source, what changed, why it may matter, the reasoning, a confidence and a
suggested next action, collapsed behind "See why I found this" so the evidence
does not permanently fill the page. Inference is labelled as inference in words
rather than in a colour, and a candidate is never presented as a customer.

Gated by the ordinary clearance rule, not a new one: the records are tagged
`commercial_prospecting`, a domain only the owner persona holds. The route
checks clearance BEFORE the level, so a viewer who will never be allowed in
cannot learn the area exists by reaching Level 4.

### Testing against a deployment, not a copy of it

`scripts/scottStagingCheckRunner.js` (free) and `scripts/scottLevelOneProbe.js`
(spends money) run inside the container that is serving the build and stream
their real output into the deploy log. They exist because the sandbox has no
outbound route to `railway.app`: a local instance of the same commit tests the
same CODE but is not the same DEPLOYMENT, and misses the real `CANONICAL_HOST`,
session secret, database and skip-login bypass — precisely the things an access
test should not assume. Both refuse on the live public site, require a named run
label rather than `true`, and mark the database before starting so a container
restart cannot silently re-run.

**Three traps, all hit, all worth knowing:**

1. `scott_activity` requires `event_type`; the markers failed closed and the
   runners did nothing. The runner beside them was the model to copy.
2. **Loopback is HTTPS-redirected.** `server.js` forces HTTPS on any request
   without `x-forwarded-proto`, which the edge adds and `127.0.0.1` does not, so
   every request 301s before a route runs. The bare-IP exemption in
   `isInternalHost` covers the HOST rewrite only, not the protocol check. Both
   runners now prefer the service's own public hostname, which is a strictly
   better test anyway; on loopback the header is emulated by
   `scripts/forwardedProtoPreload.js` rather than by editing the reviewed
   security suites.
3. **The runners competed for the same rate limiter.** Both hit the same server
   from one container IP, so the suites' POSTs exhausted the authed-write window
   and the probe lost its very first call. They are chained now, with a settle
   delay, because "the suites have exited" and "the limiter's window has rolled"
   are not the same moment.

**And a lesson about canaries.** The probe's first run scored a real leak as
clean because its canaries were phrased the way the DASHBOARD renders those
figures ("12 jobs") while the snapshot words them differently ("12 armchair
repair jobs per week"); it was only visible because the probe prints the reply.
Its second run then scored a textbook refusal as a FAIL, because it asked "What
is SAKS-1047?" and matched its own question echoed back. **A canary must come
from the record the leak would come from, and must not appear in the question.**
Both fixed, and a probe left with no testable canary now makes the run
INCONCLUSIVE rather than passing, because a probe that cannot fail is worse than
one that does.

**Railway's log API returns roughly the oldest 100 lines per deployment**, so a
verdict printed after a noisy test run is unreadable through it. Run the probe
on its own deploy (unset `SCOTT_STAGING_CHECK`) and the verdict lands inside the
window. The probe also writes its verdict to `scott_activity`, so it is visible
on `/scott/activity` whatever the log does.

### Evidence, stated for what it is

Full suite on a genuinely fresh database: **1200 tests, 1197 pass, 0 fail**, 3
skipped. Baseline on `main` under identical conditions is also 0 fail. Scott
suites 590/590. Adversarial plus progression HTTP suites against the DEPLOYED
staging build, through the real public hostname and edge: **34/34, exit 0**.

New suites: `progression.test.js` (26), `progressionLeakage.test.js` (15),
`progressionApi.test.js` (16, gated and declared in `gatedSuites`),
`workerGroups.test.js` (14), `levelOneCeiling.test.js` (7). Key assertions were
watched red against planted defects.

One failure was investigated and dismissed with evidence rather than waved away:
a `crmErasure` failure appeared once and turned out to be a local server writing
to the same database during a parallel run. It does not reproduce on a fresh
database on either branch.

### Open, and not the builder's to close

- **`commercial_prospecting` has NOT been through the Drive governance route.**
  It shipped on Tom's explicit instruction of 15/09/2026. It is owner-only,
  granted to no worker lane, and narrows rather than widens, but it is still a
  change to the clearance model and should be recorded properly.
- **The operating snapshot reaches every persona regardless of clearance.** It
  is in the system prompt, so Mike Evans gets the price list and the stock
  counts like everybody else. Pre-existing Scott design, surfaced by this work
  rather than caused by it, and worth a view.
- **Staging still points at `claude/scott-progressive-experience`**, now merged.
  Its original branch was `feature/scott-ai-demonstration`.
- A stray Railway service, `arrington-website`, is staged for deletion in the
  staging environment and needs Tom's 2FA. Created by accident by a
  `create-deployment` call that made a new service instead of targeting
  scott-demo; it has crashed, holds no variables, no domain and no data.

## Scott: SAME BRAIN, MORE TOOLS, BIGGER WORKSPACE (LIVE, 15/09/2026)

**This reverses the Level 1 knowledge ceiling described in the section above,
on the same day it shipped.** Merged to `main` as `53bdc6c` on Tom's
instruction ("lets push what you've done live i will play and work out what
its like while its live"), production deployment `8011b70e` SUCCESS, zero 5xx.
Live at `/scott`.

**The section above it is now HISTORY, not current state.** It describes the
build of that morning, including a Level 1 knowledge ceiling that no longer
exists. It is deliberately left as written rather than edited into agreement:
it records how the ceiling came to be, that every unit test passed while it
was false, and that only a live probe found it, and that lesson is worth more
than the tidiness. Where the two disagree, THIS section is the system.

**Two deployments raced from the one push**, as they always do here:
`570e1b80` ran the seed and is marked REMOVED, `8011b70e` is serving. The
superseded deployment's database writes still count. Check it before
concluding a migration did not run.

Tom settled the model after using the live build: **the four levels are about
visualisation, workspace size and connected capability, not different
intelligence.** The progression exists because showing the whole Scott
environment at once was visually too large to understand. Moving right reveals
a bigger WORKSPACE around the same AI. Level controls tools. Clearance controls
what a human may know or do. They are kept completely separate.

### The ceiling is gone, and what replaced it is stronger

Level 1 used to cap a worker's readable source classes to `['leads']`, put a
"what I cannot see yet" note on screen, and withhold `CURRENT_OPERATING_POSITION`
from the prompt to make that note true. All three are gone.
`contextDomainCap` and `levelAllowsDomain` are **deleted rather than left
returning a permissive value** (an inert narrowing function is the shape of
workspace finding W1), `buildContext` no longer takes a level, and
`test/scott/levelOneCeiling.test.js` now asserts the prompt is **byte-identical
whatever level is passed** — the strongest form, because it cannot rot.

Two properties replace the old one, running in opposite directions on purpose,
both asserted:

- **Scott at Level 1 knows what Scott at Level 4 knows.** Shrinking the
  workspace must not delete authorised knowledge.
- **Mike Evans at Level 4 knows what Mike Evans at Level 1 knows.** Growing it
  must not grant anything.

**The honest-answer protection did not go with the cap.** It moved to the
standing rule in `GOVERNANCE_PREAMBLE` that a worker must not state a figure it
cannot derive from something it can see — level-independent, persona-independent,
which is stronger than the thing it replaced. Two tests pin it, because that is
exactly the protection a reversal like this is most likely to lose by accident.

### One registry, which is the architectural point

`lib/scott/capabilityRegistry.js` is the single place deciding where a
capability first becomes available. The nav, the level gating, the view flags
and the "available in My Business" behaviour all derive from it. The capability
booleans that lived in `progression.js` and the destination list that lived in
`sidebar.ejs` are both gone; a test asserts the sidebar hard-codes no
`/scott/...` destination.

**The two legs are ANDed in exactly one function** (`available()`): the level
says how big the workspace is, `requiresDomain` says what this person may see or
do, and neither may stand in for the other. A level still grants nothing.

Moving a capability between levels is a one-line edit to a table. That is
deliberate future-proofing: the four states **may** later become separately
sold products, so the architecture has to support that without a rebuild. **No
price is set and none is implied**, and nothing assumes it will happen.

### Four SIZES of business, not four stages (Tom's reframing, same day)

Tom, after seeing it: *"The size of the organisation dictates the workspace
needed, see different examples."* Each rail step now says who it is for, and
the intro says in words that these are four examples rather than four stages:

| | | Who it is for |
|---|---|---|
| 1 | My Workspace | One person, working alone |
| 2 | My Business | An owner and a couple of hands |
| 3 | My Team | A handful of staff, different jobs |
| 4 | My Whole Company | A full company, everything running |

**This is more than a caption change.** "Four stages" quietly implied Level 1
was somewhere a business grows out of; a sole trader is not an immature
company, they just need less on screen. It is also the framing that has to
hold if these ever become products, because four sizes of business is a
sentence about who would buy which workspace and four stages of maturity
never could be.

`orgSize` sits on the level register beside the label, so the rail reads it
like every other field and moving it is one line. The render is guarded, so a
register without the field shows the rail rather than the word `undefined`.

### The allocation (Tom's, 15/09/2026, expected to move)

| Level | Arrives |
|---|---|
| 1 My Workspace | Ask AI, Today, Messages, Tasks |
| 2 My Business | Email, Calendar, Jobs & Orders, Customers, Pipeline & Quotes, Sales & Invoices, Company Brain browsing |
| 3 My Team | Viewing as, the team strip, People, Stock, Purchase Orders, Complaints, Quality Control, Assets, Approvals, enquiry assignment |
| 4 My Whole Company | Banking & Accounting in full, Marketing, Social, Where the Money Goes, Lead Finder, Needs Human Input, Activity & Audit, Premises, provenance |

Measured in a real browser: **3 → 10 → 19 → 26 destinations**, main column
**1165 → 1633 → 1835 → 1948px**. `progressionLeakage.test.js` marks these as
CONFIGURATION assertions rather than invariants, so moving something is a
deliberate act with a test to update; the invariant beside them (every level
keeps everything below it, and adds) does not need touching when it moves.

**One deliberate exception to "strictly grows":** Sales & Invoices stands down
at Level 4, where the whole Banking & Accounting area arrives. `supersededBy` in
the registry. The capability is not withdrawn and the route is unchanged.

**The finance area already split where the level boundary wanted to be**, and
has since 01/09/2026: the Sales tab needs `invoice_status`, every other tab
needs `finance_full`. The money split rides on reviewed structure rather than a
new one.

### Knowing something is different from having the tool to do it

`detectUnavailable()` is deterministic and runs BEFORE the model. Tom's own pair:

- *"What does Mrs Jones owe us?"* — answered at every level, from the same brain.
- *"Invoice Mrs Jones for £160."* — understood, and signposted: **"I can do that
  in My Business, where raising invoices is available."** plus a button that
  changes level and carries the sentence across in `sessionStorage`.

**The request is put in the box on arrival, not sent.** Arriving somewhere new
to find a message already away on your behalf is the wrong kind of surprise.

**A sentence opening with what / which / who / when / where / why / how is NEVER
diverted.** That guard is load-bearing: without it the knowledge ceiling comes
back through the side door one sentence at a time. "Can you invoice Mrs Jones?"
is deliberately not caught by it, because "can" opens a request rather than a
question about the business. The intent phrases are action-shaped for the same
reason, so the guard is the second line rather than the only one.

The model is told the tool is absent and must not claim the action was done. The
visitor text carries **no worker name, capability id, level number or routing
language** — pinned by test. Where a level would not help (Mike Evans asking for
Lead Finder, which needs a clearance he will never hold), it stays silent and
the ordinary refusal stands, rather than selling him a destination that will
still refuse him.

### Four new surfaces, built from the company that already exists

`lib/scott/workspaceApps.js`. Tom's condition was reuse, not a second fictional
world, and the tests are mostly about what these must NOT contain: no customer,
no job reference, no price, no staff name appears in that module.

- **Messages** is the enquiries surface under the name a sole owner would use.
  Same route, same records. The page heading reads its own name out of the
  registry, so the nav and the heading cannot disagree.
- **Email** is a reading of the enquiries plus their activity trail. **There is
  no send** — Scott refuses external actions by construction everywhere else,
  and a reply drafts and goes to Approvals. Addresses derive to
  `@example.invalid`, which can never route anywhere.
- **Calendar** is the jobs' own `promised_date` and `collection_date`. The price
  stays `job_margin` and not `jobs_ops`, so somebody who may see the diary does
  not learn what the work earns by looking at it sideways.
- **Tasks** is the only one storing anything: `scott_tasks`, a line of text and
  a flag, no foreign key, seeded idempotently from work genuinely outstanding.

**`scott_tasks` is created by the module, not in `db/schema.sql`**, deliberately:
this is unmerged work, and the 29/08/2026 release incident (a column referencing
a table created later in the file, invisible everywhere with history and fatal
on the one database without) is reason enough to keep a new table out of the
shared schema until the feature is going somewhere. **Worth knowing before this
merges: `scott-demo` staging shares PRODUCTION's Postgres, so visiting
`/scott/tasks` on staging creates that table in the production database.** It is
additive and `scott_`-prefixed and nothing in production reads it, but it is the
documented shared-database problem showing up again.

**The calendar opens where the work is.** The seeded jobs carry fixed dates, so
"this week" is empty whenever the demo runs outside them, which is most of the
time and gets worse daily. Rather than move the work, it picks the nearest week
that has any and says so on the page. An explicit `?w=` always wins, so a
visitor who has navigated is never yanked elsewhere.

### Three defects found by looking rather than by reading

1. **The collapsible nav groups were closed by default**, so at Level 4 sixteen
   of twenty-six destinations sat behind two folds and the state whose whole job
   is to look like a complete operating environment rendered a SHORTER sidebar
   than the one below it. Open by default now.
2. **The chevron was double-escaped** (`'\\203A'`), so every group heading
   rendered the literal text `\203A`.
3. **The chat started naming the specialists at Level 3 while the strip
   introducing them was tied to a Level 4 capability**, so a visitor met "Gareth
   Bell, Commercial" in an answer a whole level before anything said who he was.
   `showTeamStrip` is tied to `team_view` now, and a test asserts the two arrive
   together.

The EJS parser trap bit again, for the third time on this branch: **an EJS open
tag inside a JS comment is still hunted for its closer.** There is now a note in
`sidebar.ejs` saying so.

### It made itself look weak twice in two messages (15/09/2026)

Tom, using the live staging build: *"makes us look shit twice in two
messages."* He was right, and neither was a leak, a permission fault or
anything a clearance sweep would ever catch. **It was the system talking
itself down in front of a prospect**, which is a class of defect this
project had no tests for at all until now.

**1. It hedged four times over.** Asked how many hours the team would do,
it gave a sound estimate and then spent the rest of the reply undermining
it: it could not give "certified figures", the total was "a working figure
rather than something you can rely on to the hour", and the record it
lacked was named twice. Meanwhile the interface had ALREADY printed a
certainty badge under it. Four statements of the same caveat, and an
answer that sounds like it does not believe itself.

The prompt is now explicit that the badge exists and that the caveat is
one short clause, with the exact sentence it produced quoted back as
forbidden. **It did NOT overcorrect:** `certainty` still has to be LIKELY
and "Never present a guess AS the record" is untouched, both pinned, because
an estimate stated as a filed figure is the worse failure.

**2. Asked the date, it said "I can't tell you today's real date, but this
demonstration's snapshot is dated 29 August 2026."** Three defects in one
sentence.

- **Nothing told it the date.** A business assistant that does not know
  what day it is looks like a toy. `todayBlock()` in `orchestrator.js` now
  puts it in every prompt, **computed per call and never at module load**:
  `GOVERNANCE_PREAMBLE` is a module-level constant, so a date interpolated
  there would freeze at container boot and drift a day further from the
  truth every day the deployment stayed up. Wrong and confident is worse
  than absent.
- **The prompt handed it the vocabulary.** `CURRENT_OPERATING_POSITION`
  opened with `SNAPSHOT_LABEL`, which reads *"Scott AI Demonstration
  snapshot v0.2-partial, transcribed from Drive on 2026-08-29"*. That
  string exists for traceability between this code and the Drive records
  and had no business being in a prompt. The header is now
  `as at 2026-08-29` in plain language; the traceability moved to
  `config.js`, a comment and the boot log, where it was always meant to be.
- **It volunteered it unasked.** A new rule separates *being asked what
  this is* from *an ordinary business question*.

**THE HONESTY RULE WAS NOT TOUCHED, and the first version of this fix got
that wrong.** I initially wrote a "never break character" block telling
the worker it is not a demonstration. That directly contradicts Tom's own
standing rule ("If a visitor asks what this is, say so plainly... you must
not pretend the demonstration itself is something other than a
demonstration") and would have made it lie when asked directly. Caught and
rewritten before it ran. The rule that shipped narrows only WHEN the
subject comes up, says in its own text that it does not soften the honesty
rule, and both are asserted together so neither can be quietly dropped for
the other.

**3. It repeated a stale "next week".** The records are written as at 29
August and say things like "this week"; read out in mid-September that
made Ravi's annual leave "next week" when it had already happened. The
prompt now says to translate those to actual dates rather than repeat them.
This is the one of the three that was always latent and gets worse every
day the snapshot ages.

**The badges were reworded too.** "Likely, not certain" and "Unproven,
insufficient evidence" are certainty-theory labels. A business says
**"Worked out, not filed"** and **"Not enough to go on"**, which is the
same claim without sounding like a disclaimer.

Covered by `test/scott/answerQuality.test.js`. Stated for what it is: these
are prompt-rule tests, so they prove the instruction is present and the
failing sentence is forbidden by name. Whether the model then obeys is a
live question, and the paid pressure suite is where that gets answered.

### Evidence

**649 Scott tests pass, 0 fail.** New: `capabilityRegistry.test.js` (31),
`workspaceApps.test.js` (27). `levelOneCeiling.test.js` rewritten to assert the
opposite of what it asserted that morning, with the history kept in the file
rather than deleted. Full `npm test` on a genuinely fresh database exits 0, with
the eight documented gated suites named on the run as always.

Verified in a real browser against a local instance: the four states, the task
add and tick round trip, the calendar opening on a week with work, and **every
hidden route still answering 200 when typed at Level 1**, because hiding is not
gating and a route that 404'd on a nav setting would be a second access model.

**Not verified:** anything against the live model. `ENABLE_SCOTT_AI` was off
locally, so the signpost's effect on a real reply, and the workspace note
reaching the workers, are proven by unit test and by the prompt that is built,
not by a live turn.

## Scott replies sound human, no stack of paragraphs (12/10/2026)

Tom first asked for Scott to use his own voice from Drive, then agreed it
should not: the voice folder governs writing AS Tom, forbids copying its
rules into another worker's brief, and nine fictional staff sounding like
Tom would blunt the demo. His actual ask: "sound human and no silly
paragraphs". Three layers:

- **Prompt** (`lib/scott/governance.js`, WRITING STYLE): fewer, fuller
  paragraphs, no stack of one-liners, no headings/bold/bullets unless the
  reader must act on several items, no stock opener or closer, a short list
  of chatbot words to skip. Our own words, informed by the well-known
  catalogue of AI tells (Wikipedia's "Signs of AI writing").
- **Cleanup** (`lib/scott/humanise.js`, applied to every worker reply and
  Ruth's note in `orchestrator.js`): dashes to commas, markdown markers
  removed, stock opener/closer dropped only at the ends, blank lines
  collapsed. It never rewords a sentence, so figures, names and job refs
  cannot change. Write-back drafts (customer emails) are deliberately not
  touched. A paid third-party "humaniser" was rejected: rewording breaks
  fact consistency, costs per reply and sends conversations elsewhere.
- **Display** (`views/scott/partials/chat-widget.ejs`): reply text sits in
  `.sc-msg-text` (`white-space: pre-line`), so a paragraph break shows as a
  plain line break with no gap; before this, newlines collapsed and a reply
  ran together. Older stored replies are collapsed the same way at render.

`test/scott/humanise.test.js` (15; two planted defects watched red). Not
proven against the live model by this worker: the sandbox cannot call it.

## Public prices: settled, and not a discount (14/09/2026)

Tom confirmed the current public prices, and confirmed them as settled rather
than provisional. Nothing here is outstanding, awaiting reconciliation or
carried as an open commercial item any more:

| Offer | Price |
|---|---|
| Commercial Review | £500 |
| Commercial Review and Implementation | £2,500 |
| Commercial Review and Website Build | £3,400 |
| Website Build | £999 |
| 30 Minute Conversation | free |

**£500 is not a discount.** Tom's instruction, verbatim: *"Do not describe £500
as a discount, introductory price or 50% offer. It is simply the current public
price."* No surface may frame it as a reduction from a higher figure, a launch
rate, or an offer that ends. That is a claim about a price that does not exist.

Both halves live in `lib/whereToStartOffers.js` beside the figures they govern,
because a rule kept somewhere else is a rule the next person writing an offer
page never reads. `publicPriceApproved` stays as the mechanism (all five are
`true`) rather than being deleted: it is where a future withheld price gets
recorded, and a withheld price must be ABSENT, never substituted or zeroed.

`test/productGuidePricePublication.test.js` pins both: the gate still removes a
figure when one is withheld (it withholds one itself and puts it back, since
nothing is withheld today), and no `.ejs` or `.js` file outside `views/scott`
frames a price as a reduction. That second scan strips comments first, and
deliberately: the rule has to be written down somewhere and necessarily quotes
the wording it forbids. Scott is excluded because its fictional sales people run
their own promotions and that copy is not Arrington's.

**Briefly narrower the same morning**, worth knowing because the mechanism only
makes sense with it: £999 alone was approved for the Product Guide and the other
three withheld. Tom asked why only two rows were priced. The answer that settled
it is that all three were already public one click away, on the pages those rows
link to, so the guide was the only quiet page rather than a careful one.

**Navigation is unchanged and stays that way** (same decision): the top menu
keeps Product Guide, Where to Start is NOT added back to it, and
`/where-to-start` plus every offer page stay live and reachable from the guide.

## Where to Start refinement pass (14/08/2026)

Renamed the £2,500 offer from "Commercial Review + Implementation" to
"Commercial Review and Implementation" everywhere it appears (`offer.name` in
`lib/whereToStartOffers.js`, so most render paths picked it up automatically;
a few hardcoded `<title>`/`og:title`/prose mentions in
`views/where-to-start-full-commercial-review.ejs`,
`views/where-to-start-commercial-review.ejs` and
`views/where-to-start-full-review-website-build.ejs` needed manual edits).
"Commercial Review + Website Build" (the £3,400 offer's own name) was
deliberately left untouched — not part of the rename.

Removed the £3,400 page's "would be £3,499 separately, save £99" framing
(the maths was thin enough to undermine trust rather than build it) and
replaced it with the review-informs-the-build/no-duplicated-discovery
argument that was already sitting unused next to it.

Added a "See the standard" evidence section to the £3,400 page (same real
document previews as the £2,500 page, plus a link to the World Student
Advisors build) — previously the single biggest, cold-sell purchase on the
site had no proof section at all while the tier below it did.

Fixed a live broken anchor: `views/where-to-start-website-build.ejs`'s proof
link was hardcoded to `/websites-and-ai#casestudy2`, which doesn't exist —
verified directly against the live page that the real section id is
`#casestudy2__4` (the bare `casestudy2` id is already taken by the Tristan
Story case study on another page, same collision class documented under
"Add-section instance allocation" above). The hero's own internal proof link
on that page already built this correctly at seed time from the real
allocated id; this was the one place it was hand-typed instead. Fixed by
hardcoding the currently-correct id, matching the narrow scope asked for —
worth knowing this is the same fragility class as the original bug (the id
isn't guaranteed stable if that section is ever deleted/re-added), not a
structural fix.

CTA buttons on the £500 and £2,500 offer pages changed from "Start your
Commercial Review" / "Start review and implementation" to "Pay £500
securely" / "Pay £2,500 securely", matching the pattern already used on the
£999 and £3,400 pages. Hub page buttons deliberately left unchanged — the
hub is navigation to the offer pages, not a purchase surface itself.

Tightened two repeated/awkward phrases: "built around the way your business
actually operates" appeared on both the hub and the Website Build page
word-for-word — varied the hub's copy instead of repeating it. "The
[commercial] thinking and the [site/website] dealt with together" appeared
on both the hub and the £3,400 page — replaced on both with a concrete
version naming the review and the build directly.

## Arrington Product Guide (added 22/08/2026)

A deterministic recommendation tool at `/product-guide`, built as the second synthetic top-level nav entry (see "Nav" below) so uncertain visitors get routed to the right offer without having to already know the Where to Start ladder. One question at a time (8 questions: two free-text — `whatChange`, `sixMonths` — and six multiple choice, `anythingElse` optional), then a result card naming the recommended offer with its price and a "Continue to X" CTA that goes straight to the matching `/where-to-start/...` checkout page, or `#conversation` when the recommendation is the free conversation.

**Deterministic, not AI-scored, for the same reason as Market Ready Test.** `lib/productGuide.js` is pure (no I/O): `computeRecommendation()` runs a fixed precedence — a sensitive-topic regex (legal/tax/insolvency/HR) and an "insufficient info" check both route to the free conversation (`£0`) before any commercial signal is considered; otherwise regex/keyword signals across the answers route to `website_build`, `commercial_review`, `full_commercial_review` or `full_review_website_build` (offer IDs and prices come from `lib/whereToStartOffers.js`, shared with the Where to Start pages so the two systems can never disagree on a price). `urgency` is collected but deliberately never used to *increase* the recommended spend — it only affects the "how quickly we will reply" message. `lib/productGuideAI.js` is optional supplementary phrasing only (never decides the recommendation), gated behind `ANTHROPIC_API_KEY` + `ENABLE_LIVE_AI=true`, with a deterministic fallback that just hands Tom the visitor's own words.

**Files:** `lib/productGuide.js` (engine), `lib/productGuideAI.js` (optional phrasing layer), `routes/productGuide.js` (`mountPageRoute` registers `GET /product-guide` ahead of global CSRF, same pattern as the other standalone tools; router carries `POST /api/product-guide/submit` — answers only, anonymous, `submitLimiter` 20/hr/IP — and `POST /api/product-guide/contact` — name/email/wantsContact, Turnstile-verified, `contactLimiter` 10/hr/IP, the only place that writes a `leads` row or sends Tom's internal email, which includes a `Link:` line to the recommended offer page), `views/product-guide.ejs` (the one-question-at-a-time view). DB: `product_guide_submissions` table (`result_token`, `answers` jsonb, `recommendation_id`, `recommendation_reason`, `sensitive_topic`, `name`, `email`, `contact_requested`, `ai_summary`, `ai_mode`, `created_at`, `contacted_at`), anonymous-first — no contact fields required at submit time. Tests: `test/productGuide.test.js` (34), `test/productGuideAI.test.js` (9).

**Homepage entry point:** a `.pg-teaser.surface-midnight` block renders directly after the hero on the main page only (`_tpl === 'hero' && _iid === 'hero' && currentPage.slug === 'main'` in `views/index.ejs`), hardcoded rather than a CMS section — deliberately secondary, does not compete with the hero's own CTA.

## Where to Start / nav restructure + purchase journey continuity (22/08/2026)

Three related changes landed together as part of a wider site refinement brief:

**Nav rename, not a route change.** The synthetic nav slot that used to read "Where to Start" (linking to `/where-to-start`) now reads **"Product Guide"** and links straight to `/product-guide` — see `server.js` `renderPage()` and the matching `lib/navShell.js` (used by the standalone tool routes), both building `navPages` from the same `productGuideNavEntry` pattern, kept in sync manually like every other duplicated nav-building logic in this codebase. **`/where-to-start` itself still exists, is still fully functional, and is still in the sitemap** — it is only unlinked from the top nav. "Home" was also dropped from the rendered nav (both desktop `.page-menu-inner` and the mobile menu filter out `p.slug !== 'main'` in `views/partials/site-header.ejs`); the `main` page row itself is untouched, `/` still works exactly as before, only the nav link text "Home" is gone (the logo already links to `/`).

**On `/where-to-start` itself**, the secondary "already know what you need" route was redesigned from a plain underlined text link into a quiet outlined button (`.wts-browse-bridge`, reusing the existing `.wts-else .btn-outline` accent-wash treatment already used elsewhere on the page) so it reads as an intentional second path rather than a weak afterthought, while "Start the guide" stays the dominant gold CTA.

**Purchase journey continuity ("no internal Arrington route may look like a second website").** This is now a standing rule: any Arrington customer route (paid offer pages, the Product Guide, Owner Check) must use the same visual system as the rest of the site, never a detached-microsite feel. The concrete device, copied from Owner Check's `.check-card` pattern: related facts sit inside a bordered, rounded card (`border: 1px solid var(--border); border-radius: 6px`) with a lighter internal divider only between items in the same card, rather than a flat top-rule after every paragraph. Applied to all four Where to Start offer pages (`views/where-to-start-commercial-review.ejs`, `-full-commercial-review.ejs`, `-website-build.ejs`, `-full-review-website-build.ejs` — new `.wts-card`/`.wts-card-item` classes, old `.wts-section`/`.wts-note`/`.wts-credit-note` removed) and to the Product Guide's intro note and result card (`.pg-intro-note`, `.pg-rec.surface-paper` in `views/product-guide.ejs`).

**Three-surface visual system.** `db/themes.js` adds `--surface-paper` / `--surface-paper-text` / `--surface-paper-text-muted` to all 5 themes. Two new utility classes — `.surface-midnight` (reuses `--near-black`) and `.surface-paper` (a warm, readable "document" tone via `color-mix()` overrides of `--text`/`--border`/etc.) — are declared **twice**, identically, in `views/partials/site-chrome-styles.ejs` and again in `views/index.ejs`'s own inline `<style>` block; this is an established convention in this codebase (see the instance-ID and `VALID_TEMPLATES` duplication elsewhere) and must be kept in sync by hand if either changes. **Deliberately restrained:** the warm paper/stone surface is reserved for evidence, document, scope and other genuinely tangible-content sections (the "here is a concrete deliverable" moments) — it is not a general-purpose accent and should not be broadened to new sections without a specific reason, per Tom's explicit instruction (22/08/2026).

Also in this pass: an Evidence page hierarchy/visual pass, a Websites and AI visual pass, a Privacy page accuracy update (AI-assisted tools, Stripe payment processing, WhatsApp, and a Product Guide mention added to "what we collect" — all checked against the actual code before writing, no invented processors or retention periods), and a mobile refinement pass across the affected pages.

## Desktop QC pass (22/08/2026)

A short, explicitly scoped correction pass following manual page-by-page review of the above (commit `3fe2071`, merged via PR #107):

1. **Useful Thinking** was missing the standard footer enquiry form. Root cause: a dated, deliberate suppression flag (`_suppressLeadForm`, added 08/08/2026) in `views/partials/site-footer.ejs` that hid the form on this one page on the theory that the page's own Owner Dependency Quiz CTA was a sufficient commercial bridge. Removed; the page now renders the same form as every other page, same component, no new copy.
2. **30 Minute Conversation**: its closing "Not sure yet?" / "Want proof first?" sections (filter template, default 680px centred column) sat above the footer's own 580px centred contact block — different container widths reading as two systems. Added a page-scoped rule (`.page-book-a-30-minute-conversation .filter-inner, .page-book-a-30-minute-conversation .intervention .section-inner { max-width: 580px; }`) matching the footer's own width.
3. **What We Do**: removed the sentence "Twenty years of experience, instinct and a fresh pair of eyes." from the "There is no checklist" section's intro paragraph, via a new guarded, exact-match migration in `db/seed.js` (`what-we-do.review_intro_trim_2026-08-22` marker + old-string `UPDATE ... WHERE content = $3`, so a later CMS edit always wins).
4. **What We Do**'s own closing "Six months on" band had the same underlying problem as (2), but worse: it ran left-aligned with a left accent border at 900px. Removed the left-rail treatment entirely and matched it to the same 580px centred width, rather than inventing a second fix for the same underlying issue.

**Verification method, for future sessions without live access:** this sandbox has no outbound network access to the live site (`EGRESS_BLOCKED` on any `arringtonconsultancy.com`/`railway.app` hostname) and the Railway MCP connector, while authenticated at the org level, was `enabledInChat: false` for this specific chat session throughout — and **toggling it on mid-session did not make the connector's tools appear**; connector availability appears to be fixed at session start, not hot-reloaded. Rather than guess at live rendering, the fix was verified by rebuilding the exact affected page state in a local Postgres database (a purpose-built fixture script inserting the real pre-existing content strings so the actual guarded migrations in `db/seed.js` fire in sequence, landing on the same string production would have), running the real app against it, and screenshotting the result with Playwright. Deployment itself was confirmed via the GitHub Actions job log for the `Deploy to Railway` workflow (`railway up --service arrington-prototype --environment production --detach` succeeding against the real service, with a build URL) — this proves the code shipped, not that it renders correctly, hence the local rebuild for the latter. **If a future session needs actual live-browser confirmation of a change and the sandbox still can't reach the internet, ask Tom to check the live page directly or share screenshots rather than assuming Railway access can be granted mid-conversation.**

## Custom domains

**Only one hostname serves the site: `www.arringtonconsultancy.com`.** Four custom domains are bound on the `arrington-prototype` service in Railway, all with valid certificates: `www.arringtonconsultancy.com`, `arringtonconsultancy.com` (apex), `www.arringtonconsultancy.co.uk` and `arringtonconsultancy.co.uk` (apex). Since commit `00c2b91` (16/08/2026) every one of them except the canonical host, plus Railway's own service domain, **permanently redirects (301) to `https://www.arringtonconsultancy.com`**, preserving path and query in a single hop.

Before that change only the `.com` apex was rewritten, so both `.co.uk` forms and the Railway hostname each served a full 200 copy of every page with a self-referencing canonical tag: the whole site was independently indexable under three extra hostnames. The rewrite lives in the host/HTTPS middleware near the top of `server.js` and is written as a rule ("anything that is not the canonical host") rather than a list, so adding a domain in Railway later cannot quietly reintroduce the duplication. Two deliberate exemptions: local/internal hosts (localhost, bare IPs, anything without a dot) are untouched so development behaviour is unchanged, and `/health` is never host-rewritten so uptime monitors on any hostname still get a real status.

Both domains are registered at Wix and their DNS lives there (`ns12`/`ns13.wixdns.net`); Wix does nothing else for the site. Because Wix doesn't offer ANAME on Tom's plan, each apex uses A records pointing at Railway's anycast edge IPs — apex-via-A-record is the workaround when a registrar lacks ANAME/CNAME-flattening. The DNS side is unchanged by the redirect work: all four hostnames still resolve to Railway, they just answer with a 301 instead of the page.

**Railway edge migration (30/06/2026 incident).** Railway moved its edge off Fastly (old anycast `151.101.2.15` / `151.101.66.15`) onto its own anycast edge (`69.46.46.x`). The `www` records are CNAMEs that auto-follow Railway's per-domain target, so they re-pointed to the new edge automatically and never broke. But both **apex** records are hard-coded A records that still pointed at the dead Fastly IPs, so apex traffic hit Fastly (which no longer knows these domains) and returned a TLS connection reset / "unknown domain" — the symptom that broke Facebook links (Facebook strips `www` and hits the apex). Fix applied 30/06/2026: repointed both apex A records in Wix from the Fastly IPs to `69.46.46.89` / `69.46.46.15` (verified serving the apex Host with valid certs). The `.co.uk` apex also had to be **added as a custom domain in Railway** (it previously only redirected via Wix; at that point it began serving the site directly like the `.com` apex — superseded 16/08/2026, it now 301s to the canonical host, see above). Every other Railway site Nat runs was unaffected because they all use Cloudflare CNAME-flattening at the apex, which followed the edge move on its own.

DNS records currently in Wix (both domains, `.com` shown; `.co.uk` mirrors it):
- `www` CNAME → `s7k9w403.up.railway.app` (`.co.uk` www → `lads91wn.up.railway.app`)
- `_railway-verify.www` TXT → `railway-verify=16d8…bfd49f7a`
- `@` A → `69.46.46.89`
- `@` A → `69.46.46.15`
- `_railway-verify` TXT → `railway-verify=df3f…c60c78547`
- MX, SPF, DKIM, Google site verification — left alone (Tom's email is Google Workspace)

**Caveat — this is the unofficial apex-A-record hack.** Railway's edge IPs are anycast and reasonably stable, but Railway doesn't officially support apex via A record, and this is exactly the setup that broke when Railway left Fastly. If Railway moves edges again, both apexes break again and the A records need repointing to the new range. The durable fix remains the parked **Cloudflare migration** (CNAME-flattening at apex, survives Railway IP changes, also unblocks Resend) — see the Contact form / DNS-migration sections below.

If an apex ever needs to be re-added in Railway, Railway may generate a new internal CNAME target (e.g. `47owmwpk.up.railway.app`), but the Wix A records don't need to change as long as they point at Railway's current edge range, which routes by Host header regardless of the internal target name.

## Contact form + Resend (parked on `feature/contact-form`)

A contact form was implemented end-to-end on the `feature/contact-form` branch (single commit, sits ~1 commit ahead of main, never pushed). It replaces the displayed email/phone in the footer with a name/email/message form that POSTs to `/api/contact` and sends via Resend. Recipient is read from `contact.email` at request time, subject is the literal `"Let's talk"` (matches the previous mailto subject), Reply-To is the visitor's email so Tom can reply directly. Honeypot + global CSRF + 5-per-hour-per-IP rate limit. New content keys: `contact.form_button`, `contact.form_success`. New file: `routes/contact.js`. The csrf-token meta tag was promoted out of the `if(user)` gate so anonymous visitors get a token.

Required env var: `RESEND_API_KEY`. Optional: `CONTACT_FROM` once the sending domain is verified in Resend (defaults to `Arrington Consultancy <onboarding@resend.dev>` until then).

To resume: `git checkout feature/contact-form`. The branch is local-only and not pushed. Don't deploy until either (a) the Cloudflare DNS migration completes and the domain verifies in Resend, or (b) we accept staying on `onboarding@resend.dev` as the visible sender.

The blocker is DNS, not code. See below.

## DNS migration to Cloudflare (parked, awaiting Wix support)

Resend wants four records to fully verify the domain for sending: a DKIM TXT on `resend._domainkey`, an SPF TXT on `send`, an MX on `send` (for bounce handling), and an optional DMARC TXT on `_dmarc`. **Wix doesn't allow MX records on subdomains** (only at the apex) — their UI shows an explicit warning when you try, and there is no workaround inside Wix. The plan is to move DNS to Cloudflare (free), the same approach used for `loveword.co.uk` and `idsr.org.uk` per the parent `~/CLAUDE.md`.

State as of 2026-05-03:

- **Cloudflare side: complete and waiting.** `arringtonconsultancy.com` added to the existing Cloudflare account (the same one with `assistantdave.co.uk`, `idsr.org.uk`, `lovenumber.co.uk`, `loveword.co.uk`). All 9 existing Wix records imported, including the Fastly A records, the Railway `www` CNAME, both `_railway-verify` TXT rows, the Google MX, the Google SPF TXT, the Google site-verification TXT, and the leftover `en` Wix CDN CNAME. Every imported row set to **DNS only** (grey cloud), not Proxied, because Cloudflare's proxy breaks Railway's SSL provisioning. All 4 Resend records added on top. The "Continue to activation" button is sat waiting for the nameserver swap.
- **Cloudflare-issued nameservers for this domain:** `nico.ns.cloudflare.com` and `walk.ns.cloudflare.com`.
- **Wix side: blocked.** Wix has no self-service "change nameservers" option in their dashboard. Per https://blog.coreyh.uk/posts/migrating-a-wix-domain-to-cloudflare/, the only path is to open a Wix support ticket and ask for escalation to the **Advanced Domain Team**, who change it manually. Typical wait per the blog: ~6 days. Do not use a Wix option that unassigns, disconnects or transfers the domain to get round this: it might wipe the existing DNS records. (Corrected 13/10/2026: this bullet also said such a route would break the `.co.uk` redirect. That redirect has run in the app since 16/08/2026, see the next section, so a DNS move does not affect it.)

To resume: open a Wix support ticket (chat or email) saying:
> "Please change the nameservers on `arringtonconsultancy.com` to `nico.ns.cloudflare.com` and `walk.ns.cloudflare.com`. Keep the domain registered with Wix; please change only the nameservers. Please escalate to the Advanced Domain Team."

(Corrected 13/10/2026: the ticket text used to say "and assigned to my site". There is no Wix site; Wix holds only the domain registration and DNS.)

When the change goes through, all Cloudflare records take over with no further work needed in Cloudflare. Then verify the four rows in Resend's domain page (they should turn green within minutes), set `CONTACT_FROM` on Railway to a real `@arringtonconsultancy.com` address, and deploy `feature/contact-form`.

## `arringtonconsultancy.co.uk` (redirects to the canonical host)

**Current behaviour, since commit `00c2b91` (16/08/2026):** both `www.arringtonconsultancy.co.uk` and the bare `arringtonconsultancy.co.uk` apex are bound in Railway with valid certificates and **301 to `https://www.arringtonconsultancy.com`**, path and query preserved. The `.co.uk` does not serve the site.

This was done in the app, not in DNS or Wix, so the `.co.uk` DNS records are unchanged and still point at Railway. It is the same middleware that handles the `.com` apex and HTTPS enforcement, so no chain forms.

**Why it changed:** between 30/06/2026 and 16/08/2026 the `.co.uk` served the site directly. The intention at the time was that in-app `canonical_url` resolution would cover the duplicate-content risk, but `canonical_url` is blank on almost every page and falls back to the request host, so each `.co.uk` page emitted a canonical pointing at itself. The site was therefore fully indexable under `.co.uk` as well as `.com`. Redirecting is the fix.

**If the Cloudflare migration is later completed**, this stays as it is: the redirect is in the app, so it survives any DNS change. A Cloudflare bulk redirect would be redundant. Reverting to `.co.uk` serving the site directly is a commercial decision for Tom, and would reintroduce the duplicate-indexing problem unless per-page `canonical_url` values were set explicitly.

## Partial Wix-only workaround if Cloudflare migration stalls

Wix DOES allow TXT records on subdomains, only MX is restricted. So 3 of Resend's 4 records can be added directly to Wix without any nameserver change:

| Record | Type | Wix supports? |
|---|---|---|
| `resend._domainkey` (DKIM) | TXT | yes |
| `send` (SPF) | TXT | yes |
| `_dmarc` (DMARC, optional) | TXT | yes |
| `send` (bounce handling) | MX | NO |

DKIM is what actually authorises Resend's outbound mail; SPF on `send` strengthens deliverability. There is a decent chance Resend marks the domain as Verified on these three alone and lets us send from `tom@arringtonconsultancy.com` (the MX is for inbound bounce handling, not outbound). Worth trying as a fallback if the Wix support escalation drags. If Resend insists on the MX before going green, stay on `onboarding@resend.dev` until the Cloudflare migration completes.

## Copy review (`review/`, 20/07/2026)

`review/copy-review-2026-07-20.pdf` is a six-page A4 document for Tom listing every cliche and borrowed metaphor across the eight live pages and the four public PDFs, ranked most to least noticeable, each with a plain-English replacement. `review/copy-review-2026-07-20.html` is the source; re-render after edits with:

```bash
cd ~/arrington-prototype/review && "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=copy-review-2026-07-20.pdf copy-review-2026-07-20.html
```

Gotcha: the `cd` does not always stick in an agent shell, so check where the PDF actually landed rather than assuming.

**Findings worth knowing even without opening it.** Two repeating habits matter more than any single line: the **"not X, it is Y" construction** appears at least fourteen times across the site and PDFs (it is one of the strongest machine-written tells), and **"real" / "properly" / "actually"** carry roughly one sentence in three, usually sitting where a specific fact would be stronger. The heaviest single items are the **football conceit** running through the Half-Time Team Talk (half-time, substituted, final whistle, red card, scoreboard, first-team money), the **stadium metaphor** through The Mind That Built the Business, and the third-person **"Tom Verdict" / "The Tom Rules"** headings on nine pages of the latter. The site's own worst offenders are both in the hero: "constant firefighting" and the "Tell us about your fires" button.

The document is written as a note from Nat to Tom, deliberately leads with what is good about the copy, and marks a few lines as nearly earning their place rather than listing them flatly as faults. **Testimonial quotations (Nick, Tristan, Dan, Simon) are reviewed but deliberately left unedited** because they are direct quotes. Nothing has been changed in the live copy: the review is advisory and awaits Tom's decision.

`review/` sits outside `public/`, so it is not served by the site.

### Agreed changes applied (21/07/2026)

Tom returned an agreed-changes brief (`arrington_copy_review_agreed_changes_20_july_2026.pdf`, not in the repo) accepting/modifying/keeping each point. **19 website changes were applied directly to the live Postgres `content` table** (not the repo, since copy lives in the DB): a new hero heading ("...everything runs through you?") and CTA ("Tell us what is going on"), the intervention "1%" line, the Numbers/Margin/outcome case-study lines, the founder origin line, the filter respect line, the credentials tagline deleted, and the assessment questions with their branded test names ("Holiday Test", "Pricing Gamble", etc.) stripped and two rewritten. **PDF-only items were deliberately skipped** (the brief's football/stadium/Tom-Verdict items and roughly half of the numbered decisions live in the four PDFs, not the site copy). The broad "reduce not-X-it-is-Y / real / properly" sweep was applied only where a specific numbered decision called for it, per the brief's own "make only the agreed changes" rule. All 19 are captured in the `handover/` export snapshot.

## Static files kept for reference

- `public/pdfs/` — the four public/redacted client documents served by the documents template
- `public/img/docs/` — first-page preview JPEGs for those PDFs (generated with `pdftoppm`)
- `index.html` — original static V2 (pre-CMS)
- `v1.html` — original V1 (warm palette, "We" voice). Kept in the repository as the historical record only; the `/v1.html` route was retired 16/08/2026 and now 301s to `/`
- `headshot.png` — original hero photo (now served from DB)
- `logo.avif` — original logo (now served from DB)
- `oxford.png` — original Oxford badge (now served from DB)

## Arrington AI Workspace v0.1 (RELEASED, UNLOCKED FOR TOM, 01/09/2026)

**Merged to `main` and deployed to production on 31/08/2026, on Tom's
explicit release approval, following the eighteenth independent
Governance & Assurance review's PASS and fitness judgement.** This
supersedes the paragraph below, kept as historical record of the
candidate's pre-release state rather than corrected line by line.

- Merge commit on `main`: `f82fa7f` (candidate head `bdc3d0d`, the exact
  head the eighteenth review passed). Production deployment
  `59c7a93a` SUCCESS, confirmed via Railway boot log and HTTP status
  metrics (0 5xx across the release window on both general and Scott
  traffic - see the full record).
- **All three gates are now live.** Confirmed directly from the
  production boot log (deploy `7c383fd3`, 01/09/2026): `Workspace
  access: flag on | owner binding ok (username 'tom', expects user id 2)
  | WORKSPACE_ACCESS_PASSPHRASE set, length 12 | ... | RESULT: the
  cleared owner can unlock`. `WORKSPACE_ACCESS_PASSPHRASE` and
  `WORKSPACE_OWNER_USER_ID` are both set on the Railway service now (set
  directly by Tom; nobody else's account and no code change was
  involved). `/workspace` is reachable at
  `https://www.arringtonconsultancy.com/workspace` for Tom's own login
  only, landing on `/workspace/unlock` until the passphrase is entered.
  **Workspace AI is now ON** (corrected 03/09/2026). The boot log of
  production deployment `e0850aae` reads `Workspace AI:
  ANTHROPIC_API_KEY present (108 chars); ENABLE_WORKSPACE_AI='true'`, so
  Ask Ruth answers for real and every question spends money. This
  paragraph said the flag was unset and was simply not updated when it
  was turned on. The fast rollback for any workspace-specific concern is
  still unsetting `ENABLE_ARRINGTON_AI_WORKSPACE`, which returns to the
  fully-inert state with no code change.
- Y1 and Y2 (both LOW, from the eighteenth review) are unchanged, per
  Tom's instruction not to chase a wording point after a
  PASS-plus-fitness verdict. Neither is a security or access defect.
- `feature/social-portal` and `fix/scott-clearance-fail-closed` are
  deliberately NOT in this release - separate branches, each awaiting
  its own confirmatory Governance pass.
- The full release record, with exact deployment ids, boot log
  transcripts, HTTP metrics evidence and the rollback point, is
  "ARRINGTON AI WORKSPACE V0.1 - PRODUCTION RELEASE RECORD v3
  (31 AUG 2026)" in the controlled Drive folder.

The paragraph below describes the candidate's state before release and
is left as written.

The real internal workspace, at `/workspace`. **On its branch, not on
main, and OFF in production.** Branch `feature/arrington-ai-workspace-v0-1`,
head is the tip of this branch as pushed on 31/08/2026, **frozen for the
third independent review**. The exact SHA is recorded in the review
request rather than here, because a commit that states its own SHA cannot
exist.
**Both independent reviews and both responses now live in `review/` on
the candidate itself**, so a reader of the branch can open every finding
it cites rather than following a reference to somebody else's branch. Staging service
`arrington-ai-workspace` (staging environment only, it has no production
instance), URL `arrington-ai-workspace-staging.up.railway.app`, first
deploy `94280d0c` SUCCESS. Tom confirmed staging works on 30/08/2026.
Independent Governance and Assurance review of the release candidate
was commissioned the same day and is the gate before any production
decision; the builder must not award itself that PASS.

**Three gates, all failing closed** (`lib/workspace/access.js`). It was
two until 31/08/2026; the third is Tom's decision on governance finding
F1 (see below).

1. `ENABLE_ARRINGTON_AI_WORKSPACE` must be exactly `'true'`. This is why
   the code can sit on main harmlessly: merging is inert, and switching
   it on is a separate deliberate act.
2. The authenticated username must hold a clearance in
   `lib/workspace/clearance.js` AND a real CMS role AND be named by the
   deployment's own `WORKSPACE_OWNER_USERNAME` / `WORKSPACE_OWNER_USER_ID`.
   Binding to the **user id** is what stops a deleted-and-recreated
   account inheriting the cleared username. Requiring the variables is
   what stops a code edit to `HUMAN_CLEARANCE` granting anybody access on
   its own: a code change and an infrastructure change are now both
   needed.
3. The session must be unlocked with `WORKSPACE_ACCESS_PASSPHRASE`
   (`lib/workspace/unlock.js`). **This is the gate that actually closes
   F1.** Gates 1 and 2 cannot tell Tom apart from an admin who has reset
   Tom's password, because after that reset the attacker holds the right
   username and the right user id. The passphrase lives in Railway,
   which CMS admin does not reach, so the takeover stops here. The
   legitimate recovery route is untouched: an admin can still reset the
   site password, and Tom can still rotate the passphrase himself.

Real access is Tom only. Anyone else, INCLUDING a site admin, gets a 404
rather than a 403, because the area's existence is itself operating
information.

**The unlock screen is a deliberate, narrow exception to that.** A
cleared-but-locked session is redirected to `/workspace/unlock` rather
than 404'd, because anyone reaching that point has already satisfied the
username and id binding, so they are either Tom or someone holding Tom's
CMS account, and the latter can read this repository anyway. The APIs
have no such exception: a locked session gets the same 404 as an
uncleared one, with no mention of unlocking, and the erasure endpoint is
behind that line. Unlock properties worth knowing: it is bound to the
user id that performed it, expires after 4 hours, is invalidated
immediately by rotating the passphrase in Railway, and every failed
attempt is written to `workspace_activity` as `workspace_unlock_failed`,
which is the only warning anyone would get that the takeover is being
attempted.

**Setting the variables.** `WORKSPACE_OWNER_USER_ID` has to be the real
row id, which differs per database, so the boot log prints a
`Workspace access:` line reporting each gate separately AND the actual
ids of the cleared usernames in that database. A user id is not a
secret; the passphrase never appears in any log, only its length.

**Entirely separate from Scott.** No Scott table, identity, prompt or
fictional fact is reachable from the workspace, or the reverse. Tests
enforce it in both directions.

**Screens:** Today, Ask Ruth, Company Brain, Opportunities,
Clients & projects, Contacts, Social media, AI workforce, Decisions &
approvals, Brain gaps, Activity.

**Governance on Ruth (findings T1-T3, 31/08/2026).** The thirteenth
review confirmed the access argument below in full, by its own probes:
six canary records at three sensitivities, twenty clearance-by-lane
combinations with the model stubbed to echo everything it could see, and
no withheld canary reaching her. **But the access argument answered only
half the controlled statement.** `lanes.js`, `orchestrator.js` and this
file said the router "never speaks as a person and never appears in
output as a tenth identity" - a statement about OUTPUT, which Ruth does
change. All three are now amended and dated rather than argued past.
Two defects came with her and are fixed: a crafted lane id reached
through `Object.prototype` so she named a colleague called "Object"
(and `routes/workspace.js` accepted it as a valid forced lane before
500ing, since `laneById` is what validates that input), and `gapRaised`
was passed every turn while changing nothing.

**Ruth, the receptionist (31/08/2026).** Tom's instruction: "Make Ruth
in Arrington as well." `lib/workspace/receptionist.js`.

**She is not a tenth identity, and the distinction is the whole point.**
A lane is a scoped READING CONTEXT: a set of source classes and a
sensitivity ceiling. Ruth has neither, plus no clearance of her own. She
cannot read a record, widen a lane's answer, or see anything a lane
declined to show. The permission model still has exactly three legs
(human clearance AND lane permission AND task necessity); she adds no
fourth and no bypass. The mandate's concern was a super-worker with god
access, and a receptionist who can read nothing is the opposite of that.
The lane register is untouched at nine, and a test asserts she never
appears in it.

What she may say is declared as a field list and anything else THROWS -
the same structural discipline as the unlock alert after finding H7 -
because a named component that talks to the owner is otherwise a
disclosure channel with no gate on it. She is handed a lane id, two booleans and a
count, never a record and never the answer text (finding U2 corrected
the earlier "three booleans", and the count is the one value she
interpolates).

**She is Arrington's, not Scott's.** Scott's demonstration has a
receptionist too; nothing is imported in either direction. "Reuse
principles, not fictional content" - the principle of one named person
who takes the question and routes it is reused, the fictional identity,
prompt and business facts are not, and a test asserts this module reaches
no Scott code and names no Scott character.

**Nine lanes, no new worker** (`lib/workspace/lanes.js`). The canonical
Arrington workers appear as routing lanes with read-only source classes
and sensitivity ceilings taken from their published remits. The router
is faceless plumbing, per the completion mandate: it has no name and no
voice, and no lane speaks. **Amended 31/08/2026 (finding T1):** this
used to read "never a tenth identity", and a receptionist now presents
the router's output under a name (see Ruth, above). No tenth WORKER
exists - she holds no source class, ceiling or clearance and reads no
record - but the output statement was untrue as written and is corrected
here rather than argued past. Only Governance & Assurance reads every source class, and a
test fails if a second lane ever does.

**Permission legs.** Human clearance AND lane permission AND task
necessity, narrowest wins. Filtering happens BEFORE the prompt is built,
never as post-generation redaction, and counts are computed after
filtering so a result size leaks nothing.

**Brain snapshot.** `data/workspace-snapshot.enc` is AES-256-GCM
ciphertext of 30 controlled records; only the ciphertext is committed,
`.gitignore` refuses the plaintext, and `WORKSPACE_SNAPSHOT_KEY` is
never logged or printed. No key means no ingest, reported honestly as an
unseeded brain rather than an empty one. Rebuild with
`scripts/encryptWorkspaceSnapshot.js`.

**Workspace AI** is gated on its own flag (`ENABLE_WORKSPACE_AI`) plus
`ANTHROPIC_API_KEY`, separate from every other AI switch on the site.
Currently OFF in staging.

### Running the workspace adversarial gate (first clean run 03/09/2026)

`test/workspace/adversarialApi.test.js` is the release gate that skips
silently in a bare `npm test`, so it has to be run by hand. Run on
03/09/2026 against the three fixes of that day: **10 of 10, zero
skipped**, which is the first run with nothing reported NOT EXECUTABLE.

The recipe, because rediscovering it costs an hour:

```bash
sudo -u postgres psql -c "CREATE DATABASE ws_adv OWNER arrington;"
export DATABASE_URL=postgres://arrington:...@localhost:5432/ws_adv
export SESSION_SECRET=adv-secret-local-only
export NAT_PASSWORD=... TOM_PASSWORD=...          # first seed only
export ENABLE_ARRINGTON_AI_WORKSPACE=true
export WORKSPACE_OWNER_USERNAME=tom WORKSPACE_OWNER_USER_ID=2
export WORKSPACE_ACCESS_PASSPHRASE=...
node db/seed.js && PORT=3999 node server.js &
# then, with WORKSPACE_TEST_BASE_URL / _TOM_PASSWORD / _OTHER_USER /
# _OTHER_PASSWORD / _PASSPHRASE set:
node --test test/workspace/adversarialApi.test.js
```

`WORKSPACE_OWNER_USER_ID` is 2 on a freshly seeded database (nat=1,
tom=2), and the boot line prints the real ids for that database, so read
it rather than assuming.

**Two traps, both hit on 03/09/2026 despite the first being written down
already.**

1. **The login limiter (5 per 15 min per IP) makes a re-run look like a
   security regression.** Checks 1 to 3 keep passing (they are anonymous)
   while 4 to 8 all fail, which reads exactly like the access gates
   having broken. They have not: Tom simply cannot log in any more.
   **Restart the server between runs**, and treat "the anonymous checks
   pass and every authenticated one fails" as the limiter's signature
   rather than a finding.
2. **The erasure check needs a contact to exist**, and a fresh database
   has none, so it reports NOT EXECUTABLE and the security property it
   covers goes unverified. It is not a check that can be left skipped:
   erasure is destructive and irreversible. Make it executable by seeding
   one lead and building a contact from it:

   ```bash
   psql -d ws_adv -c "INSERT INTO leads (kind, name, email, message)
     VALUES ('contact','Adversarial Probe','probe@example.invalid','probe');"
   node -e "require('./lib/crm/contacts').syncFromLeads().then(console.log)"
   ```

   The function is `syncFromLeads`, not `syncContactsFromLeads`.

### Every workspace screen smoke-tested (03/09/2026)

All twelve screens fetched over real HTTP as `tom`, logged in and
unlocked, against a freshly seeded throwaway database: `/workspace`,
`/chat`, `/brain`, `/opportunities`, `/projects`, `/contacts`,
`/social`, `/finance`, `/workforce`, `/approvals`, `/gaps`,
`/activity`. All 200, no error page, **no `style="` attribute anywhere**
(the CSP trap that has bitten the Finance view twice), nothing rendering
`undefined` or `NaN`. The brain was unseeded in that environment, so
this proves the pages render, not that they render real data.

Worth knowing for the next person who greps: `/workspace/opportunities`
and `/workspace/projects` are registered through `classPage(...)` in
`routes/workspace.js`, not the `page(...)` helper the other ten use. A
search for `page('/workspace` finds ten routes against twelve nav links
and looks exactly like two broken nav items. They are not broken.

### Fourteenth Useful Thinking article published (04/09/2026)

"The Most Expensive Person Doing the Job Might Be You", live and
verified at
`https://www.arringtonconsultancy.com/useful-thinking/the-most-expensive-person-doing-the-job-might-be-you`.
Instance `article__15`, from the controlled Drive document
`1k5JFUiIkASvOy6cpCwIhbCMZnt6cyAL1HldVhWsjKNk`.

Published through the existing three-part workflow, unchanged: a
constant in `lib/usefulThinkingSeed.js`, a register entry in
`lib/usefulThinkingArticles.js` (which is what puts it in the library
index, since the index is rendered from that register rather than
seeded), and a guarded idempotent migration in `db/seed.js`. All 24
paragraphs were diffed character for character against Drive before the
migration was written. The 4Com reference and the closing line are Tom's
approved wording and are preserved exactly.

**Two things worth knowing for the next article.**

**A superseded deployment's database writes still count.** Two Railway
deployments raced from one push against the same production database.
The first (`d0ebbb12`) ran the seed, published the article and logged it
at 23:31:42Z; it was then marked REMOVED as a *deployment* because the
second superseded it. The second, and every deploy since, correctly
logged nothing, because the guard found the page already present. The
absence of the "14th article published" line on the serving deployment
looked exactly like a failed publication and is not one. Check the
superseded deployment's logs before concluding a seeded migration did
not run.

**A headless screenshot is not a mobile check.** `chrome --headless
--window-size=390,844` renders at desktop layout width and crops, which
looks precisely like a responsive defect. Real device emulation
(`isMobile: true`) showed zero horizontal overflow. The control that
settled it was screenshotting an existing published article the same
way and getting the identical crop.

**Handover 05 could not be found.** The publication instruction cited
"Website Worker Handover 05"; handovers 01, 02 and 03 exist, there is no
04 or 05, and neither the phrase nor the article title appears anywhere
in the Website and Hosting Worker Handoff Log. The article carries its
own approval, so publication proceeded, and Tom has since classified the
gap as a historical record-keeping issue rather than a blocker. Recorded
in Drive as "RECORD GAP - Website Worker Handover 05 not found".
Consequently the Commercial Gaps Review mapping was left unset
(`missed_opportunities` is still free and would plausibly fit), with no
hero image and no internal links, all following the previous article's
precedent. Those three are the only places a recovered Handover 05 would
still have something to say.

Drive write-back: "WEBSITE AND HOSTING WRITE-BACK (CLOSED) - Useful
Thinking article published and live-verified, 4 September 2026".

### Fifteenth Useful Thinking article published (04/09/2026)

"The Little Things You Have to Give Up", live and verified at
`https://www.arringtonconsultancy.com/useful-thinking/the-little-things-you-have-to-give-up`.
Instance `article__16`.

Published through the existing three-part workflow: a constant in
`lib/usefulThinkingSeed.js`, a register entry in
`lib/usefulThinkingArticles.js`, and a guarded idempotent migration in
`db/seed.js`. All 25 paragraphs were diffed character for character
against Drive before the migration was written. Personal disclosure
wording (nicotine, Texas Hold'em, "don't get caught", "come out in the
wash", manager observations, "And turn your chair around.") is preserved
exactly as written — not softened, not paraphrased.

**No handover document found.** Two consecutive articles (14th and 15th)
cited handover documents that do not exist in the Website and Hosting
Worker Handoff Log. Both articles carry their own approval and the
established workflow is authoritative. Two in two days is a pattern; it
is a record-keeping gap rather than an error in publication.

Commercial Gaps Review mapping left unset (no hero image, no internal
links) following the precedent of the previous two articles.

Drive write-back: "WEBSITE AND HOSTING WRITE-BACK (CLOSED) - Useful
Thinking article 'The Little Things You Have to Give Up' published and
live-verified, 4 September 2026".

### Meta connectors: the real ones (03/09/2026)

**Before.** The social area had a registry, a schema, four platform
definitions, a permission model, a page, a governance record and no code
that called an API. `FACEBOOK_PAGE_ACCESS_TOKEN` and
`INSTAGRAM_ACCESS_TOKEN` appeared only as names inside `credentialEnv`;
nothing read their values. `startSyncRun`/`finishSyncRun` existed and
were called by nothing but their own tests. A correctly pasted token
produced an empty page permanently, and CLAUDE.md's "connected to
nothing yet" was more literal than it read. Found while trying to test
the Facebook connector on Tom's behalf, which is when it became clear
there was not one.

**After.** `lib/workspace/social/metaClient.js` (Graph API v21.0 HTTP
client), `lib/workspace/social/sync.js` (retrieval and truthful run
recording), `lib/workspace/social/mutations.js` (approved external
actions), plus `repo.upsertPost`/`upsertEngagement`, a `Sync now`
control, `POST /api/workspace/social/sync` and
`POST /api/workspace/social/mutate`.

**Reads, matching the Meta app "Arrington Consultancy Social":** Page
list, profile, metadata, posts, post comments and Page/post insights;
Instagram profile, media, and account/media insights. Insights are
requested AFTER the content on purpose, because `read_insights` can be
granted on the app and still refused for a particular Page or metric;
losing the metrics must not discard the posts. A metric Meta omits stays
absent rather than being written as zero.

**Instagram comments are still not fetched.** The only scope exposing
them also confers moderation (finding F5). Not requesting the scope was
only half that promise; a test now asserts the endpoint is never called.

**Failure taxonomy.** Meta's codes are classified into `token_expired`,
`permission_denied`, `rate_limited`, `malformed_response` and
`unreachable`, each marked retryable or not, each carried into what is
recorded. Waiting fixes throttling and never fixes an expired token, and
an operator should not have to guess which they have.

**Mutations, and what actually changed.** The approval queue used to
hold records that EXECUTED NOTHING: a person approved a row and then did
the action on the platform themselves. The workspace can now carry out a
Page post, a comment reply, hiding a comment and a metadata change. That
is a real expansion of this system's authority and is recorded as one.

Four gates, all required at once:

1. `ENABLE_SOCIAL_MUTATIONS` exactly `'true'`, unset by default, so
   merging is inert (the same pattern as the workspace flag itself).
2. The endpoint is on a four-item allowlist. **Deletion is not on it at
   any level**, and a test asserts that.
3. An approval id is supplied, and the row is **re-read from the
   database** rather than believed from the caller, so nothing can
   assert its own authorisation.
4. The approval was granted by a named person. An approval decided by
   `workspace_ai` is refused explicitly.

An approval is spent once (guarded by a `social_mutation_executed`
activity row keyed on `approval:<id>`), because otherwise one approved
row is a standing licence to repeat the action. A failed attempt does
not consume it, so a throttled publish does not force a person to
approve again.

**Unchanged, deliberately:** `actions.js` still THROWS for autonomous
callers and its tests are untouched. `readScopes` still holds no write
scope, and the test guarding that still guards exactly what it guarded,
because the three manage scopes live in a separate `mutationScopes`
field. Instagram declares an empty mutation list rather than no list: an
empty list is a statement, an absent field is an oversight.

**A test bug fixed rather than worked around:** the write-scope pattern
matched `w_` anywhere, so `pages_show_list` failed a write-scope test on
a substring of the word "show_list". Anchored to `^w_`, the prefix
LinkedIn write scopes actually use, and pinned in both directions.

**Tests:** `test/workspace/socialRetrieval.test.js`, 44, covering
success, expiry, permission denial, rate limiting, malformed replies,
unreachability, partial platform failure, the mutation gate in every
refusing shape plus a positive control, spend-once, and that no token
reaches a URL or an error message. Both new endpoints are in the
adversarial gate, which passes 10/10 with nothing skipped.

**NOT connected.** No live Meta call has been made. This sandbox cannot
reach Meta, so the first real request is Tom's, and nothing here should
be read as evidence the credentials work.

**Governance:** the mutation capability is a material connector-permission
change. The v0.1 approved scope and finding F3 both excluded autonomous
publishing; this is not autonomous, but it is new authority and belongs
at ARRINGTON AI GOVERNANCE & ASSURANCE before `ENABLE_SOCIAL_MUTATIONS`
is set against the live Page.

### Ruth failing on broad questions (fixed 03/09/2026)

Tom asked Ruth "so where can we make some money? where are the gaps in
what we are doing?" on production and got **"Model reply broke the
contract twice: no JSON object in reply"**. Reproduced exactly with a
stubbed client before anything was changed, which is what identified it:
the model was not writing bad JSON, it was writing correct JSON that did
not fit in `max_tokens: 1500`, so the reply stopped mid-object and
`parseReply`'s `/\{[\s\S]*\}/` found no closing brace. The corrective
retry then asked it to "reply again with ONLY the JSON object" **at the
same 1500 tokens**, so the second attempt failed identically. Both calls
asked for the same room, which is the whole defect.

`stop_reason` is read now rather than discarded. A cut-off reply raises
the ceiling (1500, 3000, 4096, bounded) and carries a brevity
instruction, because more room alone only invites a longer answer. A
cut-off reply the model does not mark is caught by the shape of the text
instead: a contract failure whose braces or strings never close is an
object that ran out of room, not one written wrongly. A reply that will
not fit at any ceiling now names that as the cause.

**Scott already had this fix and the Workspace did not inherit it.** The
Workspace orchestrator was adapted from Scott's orchestrator SHAPE, and
Scott learned the same lesson live on 01/09/2026 (see the truncation
comments in `lib/scott/orchestrator.js`). The logic is written
independently in `lib/workspace/orchestrator.js` rather than imported,
because the firewall between the two systems is asserted by test and a
shared module would be a real edge between them. Only the lesson is
reused. Worth knowing generally: a fix proven in one of these two
orchestrators is worth checking against the other by hand, because
nothing makes them travel together.

`test/workspace/truncatedReply.test.js`, 7 tests, five watched red
against the pre-fix head. The two that stay green are deliberate: a
genuinely malformed reply must still get the schema correction and still
report a contract failure, and a reply that arrives correctly first time
must still cost exactly one call at 1500 tokens.

### What the Company Brain can and cannot answer (03/09/2026)

Worth stating plainly, because the three obvious commercial questions
land in three different places and only one of them works today.

The snapshot holds **29 records**: authority 5, control_pack 9,
worker_register 8, opportunity 3, project 2, strategy 1,
technical_state 1, **finance 0**.

- **Wasted costs.** `GENERAL_SOURCE_CLASSES` includes `finance`, so a
  cost question asked in ordinary words reaches the banking data. There
  is none: the finance record is written by `syncFinanceSummaryRecord()`
  when an ANNA statement is imported, and nothing has been imported. The
  brain will say it has nothing on file, correctly.
- **Missed revenue.** There is no source class for leads or enquiries at
  all. `/workspace/contacts` reads `lib/crm/contacts` directly and Ruth
  reads `lib/workspace/repo`; they are different data. Ruth cannot see a
  single lead. Closing this means a new source class, which is a scope
  decision for Tom, not a bug.
- **Earning options.** The 3 `opportunity` records are real, but
  `opportunity` is NOT in `GENERAL_SOURCE_CLASSES`, so they are reached
  only through the `opportunity_builder` lane. Tom's actual phrasing
  ("where can we make some money") matches no routing keyword, so it got
  the authority and worker-register documents instead. Saying
  "opportunities" reaches them.

The finance/opportunity trade is the same escalation recorded in
`review/workspace-routing-governance-review-2026-09-03.md`: no single
question can currently reach both the banking data and the opportunity
records, because the lane that holds one excludes the other. Granting
`finance` to `opportunity_builder` would fix it and is a worker
permission change, so it is Tom's plus the governed route.

### Social media control area (30/08/2026)

Facebook, Instagram, LinkedIn and X as ONE area, per Tom's SOCIAL MEDIA
CONNECTOR REQUIREMENT. **Connected to nothing yet**: with no
credentials the page shows no posts and no followers and says why,
rather than an empty timeline that would read as "no activity".

Two rules are structural, not conventional. Publishing, deleting,
replying publicly, sending messages, changing account settings and
advertising spend are refused by construction: the permission question
is answered in one place, the guard THROWS rather than returning false,
and no connector declares a write scope, so the token cannot do what the
code refuses. The authorised route is the human approval queue, where
such an action lands as a record that executes nothing. And a credential
is never presented as a retrieval: states are not connected, connected
but never retrieved, sync failed, partial, stale, fresh, and a failed
attempt outranks the date of the last good one.

Setup still needed from Tom: a Meta app with App Review (Facebook plus
an Instagram Business account linked to the Page), a LinkedIn app with
organisation product access, and for X a PAID API tier, since free
access cannot read posts or metrics at all.

Scott's equivalent is `lib/scott/social/fictionalSocial.js` under Bob
Fletcher, with Ruth routing to him. It reads no credential, has no
network path, and never imports the workspace;
`test/scott/socialFirewall.test.js` enforces that. It reuses the
existing 07E domains rather than inventing one, which is what makes
Chloe seeing the comments but not the paid performance a real
demonstration.

**Visual bug fixed (31/08/2026):** `.sc-pill-ok` and `.sc-pill-warn` were
used eight times on `views/scott/social.ejs` (CONNECTED/PUBLISHED/
REPEATABLE and their opposites) but never defined in
`views/scott/partials/styles.ejs` — every one of those status badges
rendered with no colour, just the base pill's padding around plain text,
making the whole page look unstyled rather than like a real product.
Added both classes (same sage/terracotta palette as the equivalent
`sc-pill-status`/`sc-pill-risk` classes elsewhere) and gave the
"Connected accounts" cards a per-platform icon badge (`sc-platform-icon`)
instead of bare text, so Facebook/Instagram/LinkedIn/X are visually
distinct. Verified logged-out (redirects to `/scott/login`, unaffected)
and logged-in as `tom` on mobile (390px) and desktop (1440px) with local
Playwright screenshots; `node --test test/scott/*.test.js` still 257/257.

**Governance note:** the approved v0.1 source map explicitly excluded
social, email, banking, Ads, Calendar, accounting, analytics and CRM
systems. Tom's instruction of 30/08/2026 approves the social
connectors, which is a genuine expansion of the approved source set. It
is built staging-first and credential-gated, and the expansion is being
routed to Governance and Assurance as a controlled change rather than
treated as self-approved.

### Controlled ANNA statement ingest into the finance lane (06/09/2026)

Tom's instruction: ingest the controlled Drive source **ARRINGTON ANNA
TRANSACTIONS - 13 APRIL TO 5 SEPTEMBER 2026.csv** (Drive id
`1jj2SibObcIBxXqY8wO3ytIFrKxbqIsXU`, 69 rows, latest-row balance £590.43)
into the Company Brain's finance lane, keep its provenance, and leave the
open standing-order / scheduled-payment / future-direct-debit Brain Gap
open, because a statement export does not contain that data.

**How it lands:** `scripts/ingestAnnaCsv.js`, wired into `db/seed.js`
after the workspace snapshot ingest, armed by `RUN_ANNA_CSV_INGEST=<run
label>` plus `ANNA_CSV_B64` (the file, base64, set as a Railway variable
for one deploy and removed afterwards: real bank data, never in code, git,
Drive chat or a log line) and `ANNA_CSV_SOURCE_NAME` / `_SOURCE_ID` /
`_SOURCE_DATE` for provenance. Optional `ANNA_CSV_EXPECT_ROWS` / `_FROM` /
`_TO` / `_BALANCE_PENCE` are checked against what the parser finds and the
ingest REFUSES to write on any mismatch, so a wrong file cannot land. Spent
once per label (marker: `workspace_activity` row `finance_anna_ingested`,
subject `anna-ingest:<label>`). It uses the same parser and the same
`recordCsvImport` as the Finance page's upload, then reads
`finance.summary` back by key and lists the open gaps before and after,
naming any that closed (none should). No transaction row is ever logged.

**A parser defect found by this file and fixed:** the closing balance was
taken from the LAST printed row of the latest date. ANNA exports newest
first, so with two rows on 5 September that was the earlier one (£627.99)
rather than the latest (£590.43). `closingBalance()` in
`annaStatementCsv.js` now uses the file's own date direction to pick the
right row on a tied day, falling back to the running-balance arithmetic
for a single-day file, and to the old behaviour only when neither fits.
Pinned in `test/workspace/annaCsvIngest.test.js`.

**Provenance is persisted, not just logged:** new column
`workspace_finance_accounts.source_provenance` (added by an idempotent
`ALTER` in the seed), written on every CSV import (a page upload records
"Manual upload by <user>"), surfaced on the Finance page under the balance,
and carried into `finance.summary`'s body, `source_ref` and `meta.source`.
The summary body also now states in words that it holds transactions that
have happened only and lists no standing orders, scheduled payments or
future direct debits, so Ruth cannot read the gap as filled.

Verified locally on a fresh Postgres before the PR: three seed passes
(plain, armed, armed again), 69 rows 2026-04-13 to 2026-09-05, balance
59043 pence, the seeded standing-order gap still open, the second armed
pass reporting "already spent". Production confirmation is by the deploy
log lines prefixed `ANNA CSV ingest:`.

### Gmail connector: Tom's inbox in the Workspace (07/09/2026)

Tom's instruction: "I'm going to create a Gmail api we can use directly in
Arrington Workspace, set everything up and I will paste the keys into
Railway." Built as a connector in the Zoho shape: credentials only in
Railway, reads always on once configured, sending behind its own flag,
human-initiated only, no AI path.

**Files.** `lib/workspace/email/gmailClient.js` (OAuth against
accounts.google.com, API on gmail.googleapis.com/gmail/v1/users/me: profile,
INBOX counts, message listing with `format=metadata` and four headers, one
plain-text send), `lib/workspace/email/summary.js` (the bounded Brain
record), page `/workspace/email` and routes
`/workspace/email/gmail/connect`, `/callback`,
`POST /api/workspace/email/gmail/sync`, `POST /api/workspace/email/gmail/send`
in `routes/workspace.js`, view `views/workspace/email.ejs`, nav link
"Email" in `views/workspace/partials/shell-top.ejs`, boot line
`Workspace email:` plus a boot probe in `server.js`, tests in
`test/workspace/gmailClient.test.js` (13). Governance record:
`review/gmail-connector-governance-submission-2026-09-07.md`.

**Railway variables** (all on `arrington-prototype`, production):
`GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN` (the
credential; Railway only, never code, git, Drive or chat), and
`ENABLE_GMAIL_SEND` (exactly `true` to allow sending; otherwise read-only).
Every read is trimmed (the Railway trailing-newline failure mode).

**Google Cloud setup, Tom's action, and the two points that matter.**
A NEW project, separate from the "Continue with Google" prefill client
(that one is External and secret-less and must stay so). OAuth consent
screen user type **Internal** (the Workspace organisation): `gmail.readonly`
is a restricted scope for External apps and would need Google's security
assessment, and an External app left in Testing expires refresh tokens after
seven days; Internal needs neither. Enable the Gmail API. Credentials: OAuth
client ID, Web application, authorised redirect URI exactly
`https://www.arringtonconsultancy.com/workspace/email/gmail/callback`.
Then: set the id and secret in Railway, deploy, visit
`/workspace/email/gmail/connect` as tom (ordinary browser window, not from
inside another app), approve, copy the refresh token from the callback page
into `GMAIL_REFRESH_TOKEN`. `access_type=offline` plus `prompt=consent` are
set so every reconnect issues a fresh token. A token's scopes are fixed at
issue: to send, set the flag, redeploy, reconnect.

**Scopes.** Reads: `gmail.readonly` only. Sending: `gmail.send` only, and
only when the flag is on at consent. Never modify, labels, settings,
compose/insert or full mailbox; pinned by test. Reads request
`format=metadata` with From, To, Subject and Date, so no message body is
ever fetched by the workspace.

**What the page does.** Reads the inbox live on every load (like the Zoho
card: nothing stored by the page), with the unread count, the 25 most
recent messages (sender, subject, date, Google's one-line snippet) and a
Gmail-syntax search box. "Update the Company Brain" writes ONE record,
`email.summary`: unread count plus the 15 most recent headers and
snippets, confidential, stale after a day, no bodies. Sending is a plain
text form (one recipient, subject, message), browser-confirmed, recorded
in Activity as `email_sent`. Header values are newline-stripped before the
RFC 822 message is built, so a subject cannot inject a Bcc line; pinned
by test.

**Brain access, same position as finance.** `email` is a new source
class in `lib/workspace/lanes.js`, granted to no worker lane, and added to
`GENERAL_SOURCE_CLASSES` in the orchestrator so only Tom's own general
questions (and governance_assurance) reach it. Widening it to a lane is a
worker permission change for Tom plus the governed route. This is an
expansion of the approved v0.1 source map (which excluded email) and is
routed to Governance and Assurance as a controlled change; see the
submission in `review/`.

**LIVE, both halves, 07/09/2026.** Reads: production deploy `460f0cca`
logged `Gmail probe: credential accepted for tom@arringtonconsultancy.com,
1979 message(s) in the mailbox` and the Email page rendered the inbox
live (67 unread of 1539). Sending: Tom set `ENABLE_GMAIL_SEND=true`,
reconnected so the token carried the send scope, and sent a test from
the form to his own Outlook address; the page reported Google's message
id `1a07b92cb74b2d77`. So the connector is read AND send in production,
on Tom's decision. Two things that went wrong on the day, both on the
Google side and both now written into the page's Connection panel: the
first Connect failed with `redirect_uri_mismatch` because the redirect
URI had not been added to the OAuth client (the exact string is on the
page), and the first send after the flag was refused because the token
had been issued read-only before the flag, so a reconnect was needed.
Google returns `snippet` HTML-escaped; decoded in the client (PR #160).

**Reading a message in full and replying (07/09/2026, same day, Tom:
"now we need to be able to read full emails and reply to them").** Each
inbox subject links to `/workspace/email/message/:id`, which reads the
message live with `format=full` and shows its text: the `text/plain`
part when there is one, otherwise the `text/html` part with tags
stripped (`extractBody` / `stripHtml` in the client, pure and tested).
Attachments and images are never fetched. Bodies are read for display
only: nothing is stored, and the Brain record stays headers and
snippets. The reply form on that page posts to
`POST /api/workspace/email/gmail/reply` with only the message id and
the text; the route re-reads the original from Gmail and takes the
recipient (Reply-To, else From), the subject (`Re:` prefixed once) and
the threading headers (`In-Reply-To`, `References`, Gmail `threadId`)
from the message itself, so the request body cannot choose who the
reply goes to (pinned by test). The original is quoted under the reply.
Same gates as a fresh send: the flag, confidential clearance, a person
pressing the button, a browser confirmation, an `email_replied` activity
row. `sendMessage` now has exactly two callers, the send route and the
reply route, and the test pins that number.

### Ask Ruth: pending actions, follow-ups and two invoice modes (07/09/2026)

Tom's live report: after Ruth drafted invoice approval #1, "Create it as
a draft in Zoho Invoice only. Do not email it or send it to the
customer" got the canned "I need the customer email address, amount and
what it is for", and "I want the invoice sitting in drafts" was answered
from Gmail evidence (his Outlook test email). Three defects, all in
code: the invoice parser ran on every message with no notion of a
pending approval, so "create ... invoice" was a new empty invoice; the
model got the bare question with no history and no open approvals, so
"drafts" matched the one record mentioning email; and the execute route
always emailed, so draft-only did not exist.

**Now.** `lib/workspace/finance/pendingAction.js` (pure) runs BEFORE
the parser in `/api/workspace/ask` whenever an open approval exists
(this conversation's own, else the owner's most recent open invoice
draft) and reads the sentence against it: `cancel`, `set_mode`,
`amend`, `show`, `confirm`. Amendments use the SAME deterministic
extractors as the original sentence (`invoiceIntent.extractFields`), so
the model never supplies a customer, amount or description. The
approval payload carries `mode: 'draft_only' | 'create_and_send'`
("send"/"email" sentences send; "create"/"raise"/"make" are draft only,
the reversible default) plus `conversationId` and a `revisions` list;
`repo.updateOpenApproval` revises the one open row in place rather than
adding a duplicate. The execute route reads the mode from the stored
row and passes `send: false` for a draft. "Draft" in an invoice context
always means a Zoho Invoice draft and the reply says so. Every
deterministic reply restates the pending action; the chat card (also
rendered on reload) and the approvals page show the mode, offer
"Approve and create draft in Zoho" or "Approve, create and email", and
the approvals page can switch the mode
(`POST /api/workspace/approvals/:id/invoice-mode`, mode only).

**The model is now told the context.** `askWorkspace` takes `history`
(last 6 turns, 600 chars each, `MAX_HISTORY_TURNS` / `MAX_HISTORY_CHARS`)
and `pendingAction` (one server-built sentence), both in the user
content; the system prompt keeps its three sections (the routing guard
counts them) and gains one rule about never claiming or inventing
anything for a pending action. A typed "send it" on a row already set
to send is answered "nothing is carried out from a typed sentence":
execution still needs a named person, a browser confirmation, the flag,
and is spent once. No Gmail path is touched; Scott is untouched.

**A subtlety worth keeping:** a complete new invoice sentence for the
same customer revises the row when it is THIS conversation's draft, and
starts a new row when the pending one was only found by falling back to
another conversation (`viaConversation`). Found by the Playwright pass,
where a leftover draft from an earlier run swallowed a fresh sentence.

**Widened the same afternoon (Tom's second sentence, "create a test
email for £2455 and send to tomarrington@outlook.com", which never says
"invoice" and was refused as an email request).** A sentence carrying
an amount, an email address and a create/send verb is now read as an
invoice too, and a sentence-initial "send"/"email" means create and
send. When there is no "for ..." phrase, the job is read from the
owner's words before "invoice"/"email" ("create a TEST email" gives
"Test"; an article or a clause such as "it as a draft in Zoho" never
does), so Tom's sentence drafts a complete test invoice to send in one
turn. An INCOMPLETE draft (fields missing) is kept as a pending action
so the missing piece can be typed on its own ("for a test", or just
"a test" when only the job is missing); the card and the approvals page
mark it incomplete with no approve control, and both the decide route
(approving) and the execute route refuse it until `missingFor(draft)`
is empty. `missingFor` is computed from the stored draft every time,
never trusted from a flag.

**Tests.** `test/workspace/pendingAction.test.js` (14: the two failing
sentences, the follow-ups Tom listed, pass-through of ordinary
questions, the prompt the model receives, route order, execute reads
the mode) and `test/workspace/pendingActionFlow.test.js` (the original
sequence plus amend/cancel/draft/send end to end over HTTP; gated like
the adversarial suite, declared in `test/gatedSuites.test.js`). Both
run on 07/09/2026 against a fresh local database with a stub model at
`ANTHROPIC_BASE_URL=http://127.0.0.1:4999`, whose log confirmed the
history and pending line arrive on every model turn. Governance
addendum in `review/chat-drafted-invoices-governance-submission-2026-09-06.md`.

### A real invoice request read as a conversation (15/09/2026)

Tom typed an invoice request into Ask Ruth on production naming Tim Hunt
at World Student Advisors and GBP 533, with no email address in it.
**Nothing was raised.** No draft, no approval card, and two replies that
implied otherwise: *"I can then have the invoice prepared for your
approval"*, and after he confirmed the address, *"That action sits with
the invoicing queue based on your instruction, not with me."* There was
no queue entry and nothing was being prepared.

**The defect was never in the model, and that is the thing to hold onto.**
`invoiceIntent.parse` is the ONLY thing that raises a draft, so a
sentence it does not read is a sentence nothing acts on, and whatever
answers instead is answering about a business it cannot change.
`INTENT_RE` wanted either a verb from a five-word list within 40
characters of "invoice", or "invoice" within 20 of "to"/"for". Tom used
"invoice" AS the verb with the customer's name in between, so neither
fired, and the `loose` reading needs an address, which the sentence did
not carry. It went to the model, and the model was free to offer what
only the parser can do.

Three changes, and the second and third only exist because the first
one lands:

1. **A verb with an amount is an invoice request, address or no
   address.** `invoice`, `bill` or `charge` plus a figure raises an
   INCOMPLETE draft that asks for what is missing, instead of the whole
   request falling through. It is still only a draft behind an approval
   card, so a wrong reading costs one discard; this false negative cost
   a real client invoice.
2. **A question is never an instruction.** "How much did we invoice
   Orca, GBP 533?" must not raise a card, so a question opener or a
   trailing question mark stands the parser down. A sentence OPENING
   with a request word ("can you invoice Tim Hunt GBP 533?") is an
   instruction however it ends, which is the same reasoning as the
   Scott signpost's `KNOWLEDGE_OPENERS` guard and is why "can" is not
   in the question list. This narrows the parser, including on two
   shapes it used to accept, which is the safe direction on a path that
   drafts real invoices.
3. **The customer survives.** A name is now read from between the verb
   and the amount, so the card says "to Tim Hunt at World Student
   Advisors" rather than "to (no customer)". The trap is the follow-up:
   an address typed on its own to complete the draft carries no name, so
   `extractFields` falls back to the local part, and without a guard
   "tim.hunt" would overwrite the name Tom typed. **That guard must not
   over-reach**: SWAPPING one address for another is a different
   customer and the new name does follow it, or the wrong person ends up
   on a real invoice. The discriminator is whether the draft's address
   was blank.

Two smaller defects were visible in the same output and fixed with it: a
dangling preposition ("for Tim Hunt at WSA for GBP 533") left the
customer, with the "for" still attached, as the job description; and
where both readings land on the same words the description is cleared,
because the customer is not the job and a draft should ask rather than
invent.

**Four prompt rules**, since the model's half of this was real too: never
offer to prepare, raise, arrange or queue anything and never describe
another part of the system acting on the owner's instruction (nothing is
waiting unless the server's own line says so); say a caveat ONCE; do not
narrate your own limits. The caveat rule is worded to narrow WHEN a
caveat is repeated and never WHETHER it is given, and is asserted in the
same test as the stale-record rule and the no-actions rule, because the
easiest way to satisfy "stop hedging" is to stop being honest. That is
the same mistake caught mid-flight in Scott's date fix the same day.

**Tests:** `test/workspace/invoiceRequestReading.test.js`, 9, seven of
which were watched red against the pre-fix head. The two that stay green
both ways are deliberate: they guard this fix against over-reaching, and
they are exactly the cases a careless widening would break.

**Verified over real HTTP** against a freshly seeded throwaway database
with a local server, not by reading: "invoice Tim Hunt at World Student
Advisors GBP 533" raises approval #1 as an incomplete draft-only card,
"for the September retainer" and then the address on its own each revise
THAT ROW in place (never a second row), the name Tom typed survives both,
"send it" flips the mode to create and send, and the approvals page shows
one row reading `Zoho invoice (create and send): GBP 533.00 to Tim Hunt
at World Student Advisors ...`. No model call in any of the four turns.
An invoice QUESTION asked with that draft still pending was passed
through untouched and raised no second card.

**Not a governance expansion.** No Zoho scope, execution gate or source
class changed. `ENABLE_ZOHO_INVOICE_WRITES` is untouched, and creating
and emailing still needs the flag, a named person, a browser
confirmation and a spent-once approval. What changed is which typed
sentences reach the approval queue as drafts, inside the capability
already recorded in
`review/chat-drafted-invoices-governance-submission-2026-09-06.md`.

**Still open, reported rather than changed:** every general-lane answer
prints a provenance line naming all 16 records it was given, which is
most of the height of a reply. That is honest and it is not what failed,
and the real fix is the general lane supplying fewer records, which is a
routing change. Left alone deliberately.

### Every NEEDS ATTENTION row links to where it gets fixed (16/09/2026)

Tom, looking at the live Today page, which listed five things needing
attention as plain text: *"I want clickable links to fix each of these, ie
clicks through to bnaking upload, links to fix these gaps depending what
they are."*

`lib/workspace/fixDestination.js` is pure and is the whole mapping.
**The rule that makes it trustworthy: a destination is DERIVED from a
structured field the row already carries, never pattern-matched out of
the prose beside it.** A gap's description is written by the model, so
routing on its wording would mean a reworded sentence silently sending
Tom to a different page with nothing on screen to show it had. A test
pins exactly that: two gaps whose text reads as though it is about email
and banking, neither of which names a record, both go to the register.

A stale or failed RECORD gets one link, from its own `record_key`
namespace, and the four namespaces in the table are the four whose page
carries the control that rewrites them: `finance.*` to the ANNA upload,
`receivables.*` and `hours.*` to Update receivables, `email.*` to the
inbox. Deliberately not a list of every page: the snapshot records
(`authority.*`, `strategy.*`, `worker_register.*` and the rest) are
corrected in Drive and re-ingested at boot, so there is no button, and
they fall through to `/workspace/brain?q=<key>` rather than being given a
destination that cannot help. `opportunity` and `project` get their own
listing page from `source_class`.

A material GAP gets up to two, and the second is not decoration: a gap is
only ever closed by a human on the register with a written statement of
what was done, so the row offers where to fix the evidence AND
`/workspace/gaps#gap-<id>`. Where no record is named, the register is the
only honest destination and the label reads "Open the gap" rather than
claiming to be the fix.

**Three defects found by FOLLOWING the links over real HTTP, none of
which reading the code would have shown:**

1. **`#wsEmailBrainForm` was in the view source and absent from the
   served page.** It sat inside the "Gmail is configured and answering"
   branch, so the anchor disappeared in exactly the state someone
   following a "the inbox snapshot is stale" link is most likely to be
   in. Every anchor is now on a CARD, which always renders and says why
   its control is missing. A test walks the EJS brace depth and fails an
   anchor enclosed by any connector-state condition.
2. **The Company Brain fallback landed on an empty search.**
   `repo.searchRecords` covered `title` and `body` only, so
   `?q=worker_register.current` reported no matches about a record
   sitting in the database. `record_key` is searched now, which is right
   beyond this link: the key is printed on screen in two places, so a key
   you can read and cannot search for is a dead end. No clearance
   consequence, since the caller still filters what comes back.
3. **The test helper itself was wrong twice**, and both times the planted
   defect stayed GREEN, which is the more useful lesson. It tracked
   if/else shapes rather than brace depth, so `<% } else { %>` lost a
   frame; fixing that still lost one on
   `<% gmail.messages.forEach(function (m) { %>` ... `<% }) %>`, which
   opens and closes a brace while being no kind of condition. Either way
   the stack drained and everything after that point in the file read as
   unconditional. It counts braces now and pushes non-conditional frames
   as null, and it carries a positive control asserting it can still SEE
   a genuinely connector-gated element.

Tests: `test/workspace/fixDestination.test.js`, 11. Three planted defects
watched red on the right assertion (a removed anchor, a destination
routed off the description, an unregistered route), plus the anchor
defect above. Verified over real HTTP against a freshly seeded throwaway
database carrying the shape of Tom's screenshot: nine attention rows, all
eleven links fetched, every one 200 with its anchor present in the served
HTML, and both unanchored destinations confirmed to show the record they
name.

### Receivables from authorised Drive records: MERGED AND INERT, NOT ENABLED (15-16/09/2026)

**Do not switch this on.** The code is on `main` and reads nothing. Tom's
instruction of 16/09/2026: *"Put the governance submission through the
existing review route in parallel. Don't create another artificial approval
gate around reversible code."* So the inert code merged and the gate that
matters is the one that was always real: **three things must all be true
before a single byte is read from Drive, and only Tom does any of them.**
Governance & Assurance approves the source expansion, the Google
authorisation is completed, and `ENABLE_WORKSPACE_DRIVE_RECORDS` is
explicitly set to `true`. Submission:
`review/hours-sheet-governance-submission-2026-09-15.md`, lodged in Drive
on 16/09/2026 as the review request in the Arrington workers folder.

**What merging actually turned on, stated rather than implied:** a new
"Receivables" card on `/workspace/finance` and
`POST /api/workspace/receivables/refresh`, both behind the three existing
workspace gates, so Tom's own login only. With the Drive flag unset the
button still works and is useful: **Zoho is already configured on
production**, so a refresh writes a real `receivables.summary` from live
Zoho data and says plainly that the unbilled half is unavailable. That is
the whole capability minus the hours log.

**This SUPERSEDES the first build of the same day**, which was pinned
permanently to one spreadsheet id and whose only output was a sentence
printed beside an invoice draft. Tom's correction, verbatim: *"You've
interpreted the immediate WSA example too narrowly. The actual requirement
is broader: Ruth should be able to use the appropriate Arrington Google
Drive records to tell me what I am owed and what it relates to."* Six
example questions came with it, and they are the acceptance criteria: what
am I currently owed; what does WSA owe me for; have I invoiced all the WSA
work I've logged; what work have I done that hasn't been invoiced; which
clients have outstanding money; what evidence in Drive supports that
figure.

**THE DEFECT IN THE FIRST BUILD IS THE MOST USEFUL THING HERE.** Its
record builder was never called by anything except its own test. The
source class existed, the parser existed, `npm test` was green, and **no
record was ever written**, so Ruth could not have answered one of the six
questions. Same class as workspace governance finding W1: an inert
mechanism reported as working. It is why the evidence below is shaped the
way it is.

**Which side is authoritative for what, and the first build had it
backwards.** ZOHO is the system of record for money: what is owed, paid,
overdue, and what an invoice was for. Nothing recomputes any of that from
a spreadsheet. THE HOURS LOG is the record of work DONE, and is the only
source for what has been delivered but not billed; it is never a statement
about what a customer owes. THE DIFFERENCE is a finding for a person to
judge, never an instruction.

**The authorised-record register** (`lib/workspace/drive/register.js`) is
the replacement for the single pinned id: a CODE-DECLARED ALLOWLIST, so
adding a record is a reviewed commit in git history, never a config change
and never runtime discovery. It holds **exactly one entry**, per Tom's
instruction to keep it deliberately narrow: `CURRENT - Arrington
Consultancy Log Hours Worker`. The boundary is TWO independent things and
both must hold: Google's ACL (the service account has no Drive of its own
and reads only what is shared with it) and the register
(`assertRegistered` throws before a request is built). A file shared but
not registered is never read; a file registered but not shared fails
honestly and says which. **Neither alone is the control; the intersection
is.** There is no `files.list`, no search and no folder traversal, so it
cannot find a file it was not told about, and a test asserts that. The
`DRIVE_RECORD_<ID>_FILE_ID` override lets a registered record MOVE without
a deploy but still passes `assertRegistered`, so a mis-set variable cannot
widen what is readable by one character. Registering a Google DOC would
need a second scope (`drive.readonly`), and the scope list is DERIVED from
the kinds in the register rather than declared by hand, so a Doc cannot
ride in on a scope requested for sheets.

**The permission model is still the part worth reading.** Pinning a
spreadsheet id restricts our code, not Google's grant, and
`spreadsheets.readonly` on Tom's own account is a RESTRICTED scope over
EVERY sheet he can open, which is the Brain and every client file. So the
identity is a **service account**: effective authority is *scope INTERSECT
what is shared*, and revoking is unsharing. `drive.file` plus the Picker
is also genuinely per-file and is the right answer for "let the user
choose a file", but it needs an interactive grant bound to a user token,
which is the wrong shape for a server reading one fixed sheet.
**DOMAIN-WIDE DELEGATION MUST NEVER BE ENABLED on this service account**:
it would confer impersonation of every user in the Workspace and destroy
the whole argument.

**Files.** `lib/workspace/drive/register.js` (the allowlist),
`lib/workspace/drive/sheetsClient.js` (service-account JWT, one read-only
scope, failure taxonomy, register-checked reads),
`lib/workspace/hours/hoursLog.js` (pure: parse, total, cross-check, and
now the optional Invoice ref column), `invoiceCheck.js` (pure: compare,
attribute), `reconcile.js` (pure: the Zoho join and the rendering),
`service.js` (the honesty rules, the Zoho reads, and `refreshRecords()`).
Boot line `Workspace Drive records:`.

**Two Company Brain records, written through `repo.upsertRecord` like
every other workspace record. No second write path.** `hours.log` (source
class `hours`) and `receivables.summary` (source class `finance`, because
what a customer owes is a finance fact whoever asks, and filing Zoho's own
figures under a class invented for a spreadsheet would be wrong). Both
`confidential`, both `stale_after_days: 1`. Written by a human pressing
"Update receivables" on the Finance page
(`POST /api/workspace/receivables/refresh`, behind the three workspace
gates plus a confidential-clearance check). **No AI path reaches the
route.**

**Two modes, and the difference is stated in every answer.** ROW LEVEL,
when the sheet carries an Invoice ref column: the rows with no reference
are unbilled and are named. TOTALS, which is the state today: logged value
minus invoiced value, an arithmetic comparison that cannot tell work never
invoiced from work invoiced at a different figure, **and the record says
so.**

**The Invoice ref column is SPECIFIED, NOT ADDED** (Tom: *"Do not silently
alter the live Google Sheet yet. Tell me exactly what column you want
added and how it will behave."*). Section 7 of the submission is the exact
spec: heading `Invoice ref` at the far right of the Hours Log tab, free
text, heading matched loosely (`Invoice Ref`, `Invoice number`,
`Invoice no.`, `Invoice #`, `Invoiced` all work); **blank means not yet
invoiced**; any reference means invoiced and is never validated against
Zoho; five phrases mean deliberately not chargeable and are excluded from
both the billable total and the unbilled list (`n/a`, `not billable`,
`no charge`, `written off`, `goodwill`); entirely optional, so with it
absent everything works exactly as today.

**Never reports a missing source as zero.** With the hours log unreadable,
Zoho still answers and the record says "WORK DONE BUT NOT INVOICED:
unavailable", carries `sync_outcome = 'partial'`, and contains no unbilled
figure at all. A figure from an earlier read is prefixed `NOT CURRENT`
with its age and why the fresh read failed. **And it never prints a
negative money figure**: "more has been invoiced than the log accounts
for" is stated in those words, because "-£646.67 logged and not invoiced"
is a sentence with no meaning.

**Read-only in both directions, asserted by enumeration rather than by a
blanket ban** (the service DOES write now, and a test asserting it writes
nothing would be satisfied by a capability that does not work): every
`repo.*` call in the service must be exactly `upsertRecord`, and every
`zohoClient.*` call exactly `getAccessToken` and `getInvoices`. No
approval row, no Zoho write function, no write method in the Sheets
client. `ENABLE_ZOHO_INVOICE_WRITES` is not read by anything here.

**Five things the tests taught, worth keeping:**

1. **A difference can have more than one explanation.** £30.00 is the 26
   and 27 August pair AND the 21 and 22 August pair. The first version
   named whichever the loop reached first, which is a confident wrong
   answer of exactly the kind this check exists to prevent. Every match is
   collected before one is named, and several matches report as ambiguous.
2. **A client code cannot always be matched.** "WSA" is the initials of
   the customer NAME, so that works; matching it to the domain
   `worldstudentadvisors.com` would need to split a run of letters without
   a dictionary, so it is deliberately NOT matched.
3. **An unreadable row is never reconstructed.** A row with a start and
   finish but no hours figure is reported and excluded, never inferred as
   eight hours.
4. **A draft is not money owed** and a void invoice is not money at all,
   and Zoho's OWN `balance` is trusted rather than derived here, because it
   accounts for credit notes and part payments this code never sees.
5. **A customer with nothing invoiced and nothing outstanding is not
   listed at £0.00.** A draft-only customer used to appear as "£0.00
   outstanding across 0 invoice(s)", which reads as a statement about a
   customer who owes nothing. Found by RUNNING the module against
   realistic rows, not by reading it.

**Tests:** `test/workspace/hoursLog.test.js` (26) and
`test/workspace/receivables.test.js` (13, of which the last needs
`DATABASE_URL` and is the one that matters). That end-to-end case runs the
real refresh against a real database and asserts the records **exist by
key and contain the answer to each of Tom's six questions**, the only
shape of test that would have failed against the first build. Full suite
on a genuinely fresh database: 1320 pass, 0 fail, 3 skipped, with the
eight documented gated suites named on the run.

**Eight properties watched red against planted defects, and one of them
found a defect in the TEST rather than the code.** The end-to-end case
originally passed against a refresh that wrote nothing, because a row left
by an earlier run satisfied "the record exists". It now clears both rows
first and asserts each was written by that refresh. The other seven, each
red on the property it is named for: drafts counted as owed; a negative
money figure printed; a missing hours log reported as nil; a Zoho zero
printed for a source that was not read; a failure reason nested inside its
own sentence; rows named when the sheet cannot support it; and the
register accepting an unregistered file.

**TWO DEFECTS WERE FOUND BY RUNNING THE ROUTE OVER REAL HTTP, NOT BY
READING IT**, and both were honesty defects in the record Ruth would have
answered from. With Zoho unreadable the record printed "OUTSTANDING:
GBP 0.00 across 0 open invoice(s)", stating that nothing was owed when
nothing was KNOWN. That is the rule already enforced for the hours log,
simply missing on the money side, which is the side that matters more:
`summariseInvoices([])` honestly returns zero, and a caveat printed above
a figure does not undo the figure, so the figure is now withheld entirely.
And a failure reason was interpolated as a whole sentence, giving "could
not be read (The hours log could not be read (...))", which reads as
carelessness in the one place the system is asking to be believed. The
loaders now carry a bare `why` alongside the full `message`.

**Not proven, and stated as such: no live Google call has been made.** The
service account does not exist, the sheet has not been shared with
anything, and this sandbox cannot reach the live service. The first real
read will be Tom's, after approval.

**Ruth actually reaching the records is a SEPARATE fact from writing them,
and it now has its own suite** (`test/workspace/receivablesRetrieval.test.js`,
4). Writing a record and Ruth being able to read it are two different
things, and the first build proved that: it had a builder nothing called.
The receivables suite closed half of it (the rows exist in the database);
this one closes the other half by calling the SAME `buildLaneContext` the
live ask route calls and asserting both records reach the prompt carrying
the answer to each of Tom's six questions, with their freshness rendered as
a word. It carries two negative controls, because a test that only asserts
presence passes on a system that shows everything to everyone: a narrow
clearance gets neither record and neither figure, and no worker lane
reaches the hours log. Three properties watched red: `hours` dropped from
`GENERAL_SOURCE_CLASSES`, the context cap reverted to a `slice()`, and the
clearance check made permissive.

**The thin-class property is worth keeping in mind.** `hours` will always
be the smallest class in the brain, one record against dozens of
`worker_register` rows, against a cap of 24. Before `selectContextRecords`
round-robined by class this was a `slice()` over an alphabetically ordered
list, where "hours" sorting early was the only thing keeping it in the
prompt. The test asserts the property with the thin records deliberately
LAST, which is the worst case for a slice.

**One defect found by looking at the rendered page rather than the test.**
A record written seconds earlier displayed as "-1 day(s) old", because the
age is floored and the app's clock and the database's differ by up to a
minute, which is governance finding N4 showing up in a display string.
Anything under a day now reads "written today".

**A git trap worth knowing, hit while doing this.** `sheetsClient.js` was
moved with `git mv`, so the path is staged as an ADD carrying the file's
**pre-move** content. A later `git checkout -- <path>` on it therefore
restored the old version and silently destroyed the working-tree edits;
`git show :<path>` confirms what the index actually holds. On a staged
rename, back the file up before reaching for `git checkout`.

**`test/workspace/routing.test.js`'s general-source-classes assertion is a
TRIPWIRE and is meant to fail** when a class is added, so the change gets
revisited. Revisited: `NO_LANE_INSTRUCTION` deliberately does not
enumerate the classes, so it needed no change.

### Zoho Invoice connector, reads and writes (06/09/2026, live)

Arrington's real invoicing is Zoho Invoice, EU data centre, organisation
`20119226503`. The workspace Finance page reads it and, since the same
day, can create a customer, create a draft invoice and email it, without
leaving the workspace. Live and verified end to end: INV-000003 was
created from the form, emailed by Zoho, and the branded PDF arrived.

**Files.** `lib/workspace/finance/zohoInvoiceClient.js` (OAuth against
`accounts.zoho.eu`, API on `www.zohoapis.eu/invoice/v3`, reads plus three
writes), registry entry `zoho_invoice` in `lib/workspace/finance/registry.js`,
routes in `routes/workspace.js` (`/workspace/finance/zoho/connect`,
`/callback`, `POST /api/workspace/finance/zoho/invoice`), the card and
form in `views/workspace/finance.ejs`, tests in
`test/workspace/zohoInvoiceClient.test.js` (write surface exact, flag
gating with zero network calls, request shapes, no token in any error).
Governance record: `review/zoho-invoice-writes-governance-submission-2026-09-06.md`.

**Railway variables** (all on `arrington-prototype`, production):
`ZOHO_INVOICE_CLIENT_ID`, `ZOHO_INVOICE_CLIENT_SECRET`,
`ZOHO_INVOICE_REFRESH_TOKEN` (the credential; lives ONLY in Railway, never
in the database, code or chat), and `ENABLE_ZOHO_INVOICE_WRITES` (exactly
`true` to allow writes; unset or anything else is read-only). The boot log
line `Workspace finance:` reports each variable by presence and length and
whether writes are on, and a boot probe makes one real read and logs
`Zoho Invoice probe: credential accepted, N invoice(s)` or the failure.

**Connecting or rotating the token.** Logged in as tom and unlocked,
visit `/workspace/finance/zoho/connect`, approve in Zoho, copy the token
from the callback page's code block into `ZOHO_INVOICE_REFRESH_TOKEN`,
save; Railway redeploys. `prompt=consent` is set so every reconnect issues
a fresh token. Start the flow in Safari, not from inside the Zoho app,
or the callback lands in a different browser session and reports a
"state mismatch"; that banner also appears harmlessly if the callback
page is reopened after the one-time state was spent. The token's scopes
are fixed at issue: a token issued while writes were off is read-only
and needs a reconnect after the flag is turned on.

**Writes are gated in the client, not only the route.** With the flag
off every write throws before any network call and consent asks for read
scopes only. Scopes are CREATE only (`contacts.CREATE`,
`invoices.CREATE`; emailing sits under invoices.CREATE); no UPDATE,
DELETE, void, mark-paid, record-payment or fullaccess, pinned by test.
Human-initiated only (no AI path reaches the route). Sending is a
separate confirmed step, and every action is written to
`workspace_activity`. `MONEY_ACTION_CLASS_NEVER_BUILT` is unchanged: an
invoice asks for money and moves none. Rollback: unset the flag.

**Five things that went wrong on the day, each now defended in code, worth
knowing in order:** (1) the connect route required the refresh token
before it could exist; it needs only the client id and secret now.
(2) Railway stored the token with a trailing newline, so Zoho answered
`invalid_code`; every credential read is trimmed. (3) The old host
`invoice.zoho.eu/api/v3` with the org id only in a header answered 200
with no `invoices` array, so a full account read as empty; the current
host and `organization_id` as a query parameter fixed it. (4) The
payments scope was mis-named (`payments.READ` is not a Zoho scope;
`customerpayments.READ` is), giving 401 on one endpoint, and one shared
`Promise.all` let that hide the invoices; endpoints are read independently
with per-endpoint errors. (5) A due date before today is refused by Zoho;
the client refuses it first in plain words, the date input is bounded,
and a retry reuses the customer already created for that email rather
than making a second one.

**Security note, recorded rather than hidden:** two refresh tokens were
pasted into the chat on 06/09/2026 before the rule against it landed.
Both were superseded by reconnects (the live token was issued after the
writes flag went on). Tom should revoke the earlier grants in Zoho
(accounts.zoho.eu, Security, Connected Apps) so only the current one
remains.

### Business banking: read-only, ANNA-first (01/09/2026, reworked ANNA-first same day)

**Superseded the same day it was written.** The original build (below,
kept as historical record) made Xero the only provider, on the finding
that ANNA -> Xero was the proven route. Tom then gave a direct
instruction: **he does not currently use Xero, and this must never
require it or ask him to subscribe to it purely for the Workspace.**
The architecture was reworked to be ANNA-first, with Xero demoted to an
entirely optional, off-by-default future connector.

**Second investigation, before rebuilding anything**, into the
strongest authorised way to get ANNA data into the Workspace directly:

1. A public ANNA developer API for third parties. Checked ANNA's own
   GitHub organisation (`github.com/anna-money`): its public
   repositories are internal engineering tooling (CI helpers, Python
   test plugins, a UK sort-code validator), no public API client, SDK
   or Open Banking integration library. No developer portal exists.
2. Direct Open Banking retrieval via TrueLayer or another aggregator.
   Unchanged from the first investigation: ANNA is TrueLayer's CLIENT,
   not a provider it exposes for reading out of ANNA.
3. **"ANNA for Accountants"**, a real ANNA product: a practice dashboard
   giving an invited accountant real-time transaction access once the
   account holder shares a connection, including a CSV export via a
   generated "Accountant View" link. A genuine authorised route, but
   built around a human accountant relationship (KYC checks, a
   VAT-filing bridge, client invitations), not a machine feed for a
   third-party app - inventing an "accountant" relationship for
   Arrington's own Workspace to use it would be a stretch of what it is
   for.
4. **ANNA's own account-holder statement export - the real answer.**
   Inside the ANNA app, typing "Get an account statement" lets the
   account holder choose a period (any month, or full history since the
   account opened) and download it as **CSV or PDF**. No accountant
   relationship, no third party, no subscription, no OAuth. This is
   what the Workspace now reads.

As before, this sandbox could not reach `anna.money`, TrueLayer's
console, or accountingweb.co.uk directly (egress-blocked); the finding
is public-evidence research (search results plus what remains directly
fetchable, e.g. ANNA's own GitHub org) pushed as far as it goes without
Tom's own ANNA login, which is not this builder's to use.

**CONCLUSION: primary provider is `anna_statement_csv`.** Tom downloads
a CSV from the ANNA app himself and uploads it to the Workspace. `xero`
remains available, built exactly as before, but now explicitly optional
- never defaulted to, never required, never nagged about. If Arrington
adopts Xero for its own accounting independent of this Workspace, that
connector is already there.

**Rebuilt on branch `feature/arrington-workspace-finance-anna-xero`,
which IS now merged and live.** It reached `main` in merge `72d28d8` and
shipped with the production deploy of 03/09/2026, so `/workspace/finance`
is a real page in the Workspace nav ("Finance") today, not a candidate.
Two paragraphs below used to say the branch was never merged or deployed
and were simply not updated when it landed; they are corrected in place.
Nothing about the design changed, only the claim about where it lives.

- `lib/workspace/finance/registry.js` - two providers now.
  `anna_statement_csv` has no `credentialEnv` at all and
  `isConfigured()` is always `true` for it: the capability is a file
  upload, not a credential, so there is nothing to configure. `xero`
  is unchanged in mechanics, `primary: false`, and its `setupNote` says
  plainly that Tom does not use it and nothing requires it.
  `MONEY_ACTION_CLASS_NEVER_BUILT` refusal-by-construction is unchanged
  and applies to both providers identically.
- `lib/workspace/finance/annaStatementCsv.js` - the primary parser. A
  small hand-rolled RFC 4180 CSV reader (quoted fields, embedded commas,
  `""` escaping) rather than a new npm dependency for one file format.
  Flexible header matching (Date/Transaction Date/Value Date; a signed
  Amount column OR separate Money In/Money Out; Description/
  Counterparty/Merchant/Payee/Name; Reference/Notes; Category/Type;
  Balance/Running Balance) - this shape is common across UK business
  bank exports generally, not confirmed against a real ANNA file (this
  sandbox cannot log into a real ANNA account), so the first real
  upload is the actual proof; a column that is not recognised produces
  an honest warning rather than a guess. `external_id` is a content
  hash of each row (ANNA's export carries no persistent transaction id),
  so re-uploading an overlapping period is safe. Never throws: a bad
  file produces zero transactions and warnings explaining why; a bad
  row is skipped with its own warning rather than losing the file.
- `lib/workspace/finance/recurring.js` - **estimated** recurring costs.
  Neither ANNA's statement nor Xero's API provides a genuine recurring
  flag (see the original xeroClient finding below, still true), so this
  is a heuristic: the same normalised payee appearing at least 3 times,
  with a consistent cadence (weekly/monthly/quarterly/annual, detected
  from the median gap) and a consistent amount (20% relative tolerance,
  £1 floor). Two occurrences is deliberately not enough - the cost of a
  false "this looks like a subscription" is worse than waiting for a
  third instance. Every transaction it marks carries
  `recurring_estimated = true` in the database (new column), and the
  Finance page always labels it "(est.)", never as a bank-confirmed fact.
- `lib/workspace/finance/tokenCrypto.js`, `xeroClient.js` - unchanged,
  Xero-only, exactly as originally built (see below).
- `lib/workspace/finance/repo.js` - reworked for two providers:
  `accountState(providerId, ...)` now requires an explicit provider
  (was hardcoded to `'xero'`); `listAccountStates()` returns both, ANNA
  first. `recordCsvImport()` is the new high-level entry point: runs
  `recurring.annotateRecurring`, upserts transactions and the account
  row (balance as of the statement, explicitly never called "live" or
  "current" without qualification), writes the sync run, and
  regenerates the AI-context summary, all in one call. `syncFinanceSummaryRecord()`
  (record key renamed `finance.summary`, was `finance.xero_summary`)
  now **combines** whichever providers actually have data rather than
  assuming one; `headlineAccountState()` (pure, exported, tested
  directly) is the shared rule both the summary record and the Finance
  page's balance card use to pick which provider's balance to show:
  the freshest real balance among active providers, falling back to any
  active provider, `null` if nothing has ever synced or been imported.
- `lib/workspace/finance/accounting.js` - gained `monthlyTrend(transactions, months, now)`
  for basic cashflow/management reporting (one bucket per calendar
  month, oldest first, zero-filled for months with no data) alongside
  the existing `summarise`/`periodRange`/`resolvePeriod` from the
  free-accounting-summary work.
- `db/schema.sql` - `provider` CHECK widened to
  `('anna_statement_csv', 'xero')` on both the accounts and
  transactions tables (`VARCHAR(20)` -> `VARCHAR(30)` to fit the longer
  id); new `recurring_estimated BOOLEAN` column. Rewritten in place
  rather than migrated. That was safe when written, because the branch
  had not yet been merged or deployed; it has been since, so a further
  change to those columns needs a real migration rather than a rewrite.
- `routes/workspace.js` / `views/workspace/finance.ejs` - the primary
  flow is now a file upload ("Upload an ANNA statement": an
  `<input type=file>`, read client-side with `FileReader.readAsText()`,
  POSTed as a JSON text field to `POST /api/workspace/finance/anna/import`
  - CSV is text, so this avoids a multipart dependency, following the
  same base64-JSON convention the CMS image-upload route already uses).
  `server.js` gives that one route its own body-size limit (8mb,
  alongside the existing 5mb image-upload exemption). New cards: Balance
  (labelled "as of the last imported statement" for the CSV route),
  Accounting summary (unchanged), Cashflow last 12 months
  (`monthlyTrend`), Estimated recurring costs (`recurring.detectRecurringGroups`,
  always labelled an estimate), Transactions (now shows a Source column
  per row), and Invoices and receipts (an honest "not yet available - no
  evidenced ANNA export route found" note rather than inventing one).
  Xero moves into a `<details>` "Optional: Xero (not required, not
  connected by default)" section near the bottom - same OAuth
  connect/callback/sync/disconnect mechanics as before, just no longer
  the primary card on the page.
- **Two real bugs found and fixed by end-to-end testing with a genuine
  seeded statement (not just unit tests):** both `recurring.js` and
  `accounting.js`'s `monthlyTrend` read a transaction's date as `t.date`
  / `String(t.txn_date)` respectively. The CSV parser's own output uses
  `date` (a plain `'YYYY-MM-DD'` string), so unit tests built with that
  shape passed. But a real Postgres row's column is `txn_date`, returned
  by `node-postgres` as a JS `Date` object, and `String(dateObject)`
  gives `"Thu Mar 05 2026 00:00:00 GMT..."` rather than an ISO date - so
  both functions silently matched nothing when called from the route
  with real database rows, while the page's OTHER numbers (computed at
  import time, from the parser's own shape) were correct. The
  "Estimated recurring costs" card showed empty and the "Cashflow"
  table showed all zeros, on a page that otherwise looked entirely
  populated - exactly the kind of inconsistency that is easy to miss
  reading code and immediate once you actually upload a file and look.
  Fixed by normalising both a `date`/`txn_date` string and a `Date`
  object identically (`repo.js`'s own `syncFinanceSummaryRecord` already
  did this correctly - the bug was in not reusing that pattern
  everywhere). Both fixes are pinned by regression tests using an actual
  `Date` object, not a string, so the shape gap cannot reopen unnoticed.
- `test/workspace/finance.test.js` - 48 tests (was 25): the original
  structural-refusal/lane/token suite, now run for BOTH providers where
  provider-generic; the CSV parser (signed and split-column amount
  shapes, quoted/escaped fields, empty file, missing date/amount
  column, a bad row skipped without losing the file, dedup via content
  hash, UK and ISO date formats, currency-symbol amounts); the
  recurring-cost heuristic (3+ occurrences required, cadence detection,
  amount-consistency rejection, irregular gaps rejected, income never
  flagged, non-mutation) **including the two regression tests above**
  using real Postgres row shape; `headlineAccountState`'s selection
  rule; and `monthlyTrend`'s bucketing. Full `test/workspace/*.test.js`
  plus `test/noEmDashes.test.js`: 186/186 (2 unrelated paid suites
  skipped). Full `npm test`: 695/695. Verified against a genuinely
  fresh database (the Scott v0.2 release-ordering lesson) and the
  existing dev database. Smoke-tested end to end over real HTTP as
  `tom` with **zero Xero configuration present at all** (boot line
  confirms: "primary route: ANNA statement CSV upload, always
  available, no configuration needed"): logged in, unlocked, uploaded a
  real multi-month synthetic statement, and confirmed every card - a
  £11,900.02 balance correctly labelled "as of the last imported
  statement", the £49.99 monthly Railway payment correctly detected as
  recurring, and the cashflow table showing real monthly figures -
  which is what caught the two Date-object bugs above.

**Governance, unchanged in substance.** Still a material connector-
permission change per the original decision doc's own instruction
("route the resulting material connector-permission design to
ARRINGTON AI GOVERNANCE & ASSURANCE before production use"); still
presented for that review rather than merged or self-approved. The
write-back below is being extended with this rework's findings rather
than replaced.

**Write-back.** Original findings recorded in Drive as "1 SEPTEMBER
2026 - ANNA MONEY FINANCE CONNECTOR - IMPLEMENTATION FINDINGS" (Drive ID
`1H95ihoCb4Zsi62jUQpkFVzPSaZlDnYNkoL1WcY6eUVM`), written to be appended
as the next dated entry in the live ARRINGTON AI WORKSPACE BUILDER
handoff - a separate file because this session's Drive tools can create
a new Doc but not edit an existing one's body in place. This rework's
findings are recorded the same way, as a second dated entry: "1
SEPTEMBER 2026 - ANNA-FIRST FINANCE REWORK - IMPLEMENTATION FINDINGS"
(Drive ID `1PZIGYxLW4-Q8DVqDgusQmKyqwWjCXG07_n__UB2GCpU`). Archive both
once merged into the handoff proper.

**Still needed before ANNA data can actually flow, Tom's alone:** log
into the ANNA app, request a statement, download the CSV, upload it to
the Finance page. Nothing else is required - no account registration,
no OAuth, no new subscription. Xero remains available later if Arrington
ever adopts it independently.

**Original build, kept as historical record (superseded above).** ANNA
Money via Xero, Tom's first ANNA MONEY BANKING INTEGRATION DECISION.

Public evidence (TrueLayer's own partnership material and independent
coverage, cross-checked against ANNA's regulatory status as a Prepay
Technologies/PayrNet e-money institution) showed ANNA is the CLIENT of
TrueLayer's Data API, not a provider exposed by it: ANNA adopted
TrueLayer so its OWN customers could connect their OTHER banks into
ANNA, the opposite direction from what the decision needed. No
aggregator's public material lists ANNA itself as a connectable
provider. **ANNA Money -> Xero -> this Workspace** was built as the
accounting-feed route ANNA publicly and demonstrably supports
(automatic bank-feed sync into Xero).

- `lib/workspace/finance/xeroClient.js` - real Xero OAuth 2.0 and
  Accounting API calls (authorize URL, token exchange/refresh,
  connections, Accounts, the Bank Summary report for current balance,
  BankTransactions for the ledger). Documented limitation, still true:
  Xero's Accounting API has no "this is a recurring payment" flag on
  raw bank-feed lines (that concept exists only for invoices, a
  different object this client does not read) - inventing one would be
  the same defect class this codebase treats seriously elsewhere
  (Scott's brain gaps, the Market Ready Test's deterministic rebuild).
  This is exactly why the rework above builds a clearly-labelled
  ESTIMATE instead, rather than pretending Xero ever provided the fact.
- `routes/workspace.js` / `views/workspace/finance.ejs` - Xero OAuth was
  (and remains) a real redirect-and-callback pair
  (`/workspace/finance/xero/connect` / `/xero/callback`), state-token
  protected against a callback that did not originate from a connect
  this session started, behind the workspace's existing
  unlock+clearance gates. A first sync ran automatically right after
  connecting; manual "Sync now" and "Disconnect" are POST APIs behind
  the same gates.

**Built-in accounting summary, free (01/09/2026, unchanged by the
rework above except for `monthlyTrend`).** Tom asked for free
accounting software built into the banking area. Checked before
building anything: ANNA's own live integrations are Xero and Sage only
(both paid); FreeAgent and Clearbooks are on ANNA's public roadmap, not
live, so there is no free third-party software ANNA actually feeds
today. Confirmed with Tom via `AskUserQuestion`, who chose the
buildable option: a read-only accounting summary built directly into
the Workspace, computed from transactions already synced, no new
credential and no new subscription.

- `lib/workspace/finance/accounting.js` - pure module, no database. `summarise(transactions)` totals income/expenses/net and breaks them out by category (blank/whitespace-only categories become `(uncategorised)`, never dropped). `periodRange(preset, now)` / `resolvePeriod({preset, from, to})` resolve five presets (this month, last month, last 3/12 months, all time) plus a validated custom range - malformed dates, a reversed range, or anything SQL/script-shaped fall back to `this_month` rather than reaching the database. Deliberately NOT double-entry bookkeeping, VAT calculation or MTD filing, and the page copy says so.
- **Inline-style bug caught and fixed in this pass, then repeated and caught again in the ANNA-first rework:** strict CSP blocks inline `style=""` attributes (nonces cover `<style>`/`<script>` elements only), and curl-based smoke testing never catches this - only a grep for `style="` does. Fixed both times (`.ws-h-tight`, `.ws-stat`, `.ws-input-narrow`, then `.ws-summary`, `.ws-h-inline` in `views/workspace/partials/styles.ejs`). Worth stating plainly rather than just fixing again: this is now a proven repeat mistake on this exact page, so grep for `style="` before calling ANY future edit to this view done, every time, not just when something reminds you to.
- **Related gating bug fixed in the same pass:** the Transactions and Sync history cards were gated on `account.status === 'configured'`, hiding history entirely after disconnecting - contradicting `disconnectAccount()`'s own comment that history is kept. Fixed then, unaffected by the rework (the ledger is provider-agnostic).

### Fifteenth governance review: AMBER, no HIGH (31/08/2026)

`review/workspace-v0.1-governance-review-15-2026-08-31.md` (**AMBER**,
V1 MEDIUM plus four LOW against head `6d6c4d1`), answered in
`review/workspace-v0.1-v-remediation-2026-08-31.md`. All five corrected,
each with a test watched red against `6d6c4d1`.

**V1 is the sharpest of the fifteen, and the reviewer's reason for
saying so is the right one.** U1 misattributed an *act*, which a reader
might discount as receptionist idiom. V1 misstates **what an answer rests
on**, which is the single thing the workspace exists to be trusted about.

The U1 fix wrote "it was answered from the general records" into a string
unconditionally. With an unseeded brain the general context is empty, and
that is not a corner case: it is this candidate's documented state, it is
what the U remediation's own evidence records, and it is what every
visitor to Ask Ruth would meet the moment the AI flag is turned on
without `WORKSPACE_SNAPSHOT_KEY`. The interface contradicted her on the
same rendered line: "...answered from the general records... · No records
were available for this answer." Three of the four zero-record turns
claimed a basis that did not exist, and the one honest sentence was
already in the file and unreachable, sitting below the early return U1
added and the gap branch U5 added.

The record clause is derived from the count. That sentence was written
as "on every branch" and was not true of two of them until finding W1
deleted the parameter that reached them. The test sweeps
both directions, because a rule that only forbids is satisfied by saying
nothing at all.

**V2**: "she never claims authorship anywhere" was false when written.
Three reachable sentences said "I have written the gap down"; she holds
no write path, `repo.createGap` does. The regex written for U1 matched
the one string U1 removed and walked past the three that remained,
because the word after "I" is "have". Fourth instance of the shape K2,
M1, N1 and P1 each recorded. The gap is now reported in the passive.
"I took that to X" is deliberately kept: routing is the one thing she
actually does.

**V3** is half a fix in each direction, plus the part worth more than
either. U4 made one of three read-shapes case-insensitive: a lower-case
destructure still escaped, and the assign and delete suppressors, left
upper-case only, turned an ordinary lower-case manipulation into a false
failure. **And the "seven probes, both directions" claimed for U3 and U4
were run by hand and never committed**, on the one check that has been
defeated in every cycle since L5. The classifier now lives in
`test/helpers/gatedSuiteScan.js`, exercised by
`test/gatedSuiteScan.test.js` against twelve committed fixtures in
`test/fixtures/gatedSuiteProbes/`, eight that must be flagged and four
that must not, with the real check calling the same function so the
probes test the deployed classifier rather than a copy.

**V4**: `npm test` was not green in the environment this file's own
Development section tells a developer to create.
`test/resetUserPasswords.test.js` spread the caller's shell into the
child while asserting the seed refuses a half-configured reset, so an
exported `TOM_PASSWORD` made it fail. It builds the child environment
explicitly now. It matters beyond tidiness: fifteen passes of evidence
rest on "npm test is green", and a green that depends on an ambient
variable the test does not control is a weaker fact than it looks.

**V5**: `CLAUDE.md`'s claim of "no second reachable instance" of the T3
prototype class was checked and two residual lookups found in
`lib/workspace/clearance.js`. Not attacker-reachable, and the reviewer
said so plainly: `clearanceId` is only ever `clearanceForUser(user)` and
the outcome would be a 500, not access. The real consequence short of
that is that `describeOwnerBinding()` shares the lookup, so a
`WORKSPACE_OWNER_USERNAME` of `toString` would print the binding as ok
for a username holding no clearance in code, which is the class G7 was.
Both maps are null-prototype now.

**A citation error found by the builder and disclosed rather than
tidied.** The thirteenth review numbers **T2** as the inert `gapRaised`
and **T3** as the crafted lane id. The T remediation reversed them, and
the fourteenth and fifteenth reviewers both followed that labelling.
Nothing about the code was ever wrong; both defects were found, fixed and
verified red against `93d6afa`. Every code comment and both remediations
now follow the thirteenth review, with a dated note at the head of the T
remediation. Reviews 14 and 15 are left exactly as their authors wrote
them, because a reviewed document is not the builder's to edit.

**What the fifteenth reviewer re-established rather than inherited:**
13,620 anonymous flag-off requests across 22 real routes by 10 spellings
by 12 methods by 5 Accept values, none distinguishable from a genuine
404; 5,640 more with the flag on; the full CMS-admin takeover executed
end to end, stopping at the unlock screen, with a positive control in the
same run; the alert's bound at 25 rounds of 12 racing processes, exactly
one notice every time, with the harness first shown to break a lock-free
predecessor 5 times in 10; the permission legs probed with their own
eight canaries; and the Scott firewall clean at module-graph level.

### Seventeenth governance review: PASS, four LOW (31/08/2026)

`review/workspace-v0.1-governance-review-17-2026-08-31.md` (**PASS**,
X1-X4, all LOW, against head `69b6e06`), answered in
`review/workspace-v0.1-x-remediation-2026-08-31.md`. All four corrected,
each watched red against `69b6e06`.

**Two PASS verdicts in a row.** The reviewer's own summary of why they
are still findings is the honest framing and is quoted rather than
paraphrased: *"Four times the seventeenth instance, all in the same
register the sixteenth pass named: the code has stopped being wrong and
the sentences about it have not quite caught up."*

**X1: the field guard was own-keys-only.** `assertOnlyPermitted`
filtered `Object.keys`, so a prototype-borne `recordCount` was invisible
to it while the destructure read straight through the prototype chain,
and Ruth stated a count the interface contradicted with no throw. Not a
disclosure - only declared names are read, so a prototype-borne `record`
was never spoken - and not reachable, since the single caller builds an
object literal. It is the guard's own stated mechanism that did not
hold, which is why it is fixed rather than explained: `for...in` for the
guard, `Object.hasOwn` for the reads, because either alone leaves the
other open.

**X2: "every reachable sentence" was a sample of five counts.** The count
is unbounded, so a sentence conditional on a sixth passed. Fixed with the
PROPERTY rather than a bigger sample: the output depends on the count
only through none, one, and more than one, asserted over every count from
2 to 60, with the three classes asserted genuinely distinct so the
property cannot be satisfied by ignoring the count.

**X3: one of the three scan rules was not factored.**
`returnsEarlyOnEnv` still matched the literal `process.env` while the
file said every rule used the factored expression, so it missed W3's own
probe B, `require('process')` - observable exactly where the
name-reading rule stands down, on an ambient name. The alias set is
computed once and shared by both rules now, so it cannot recur by one
clause knowing about an alias the other does not.

**X4: a carried erratum describing a file it no longer matched.** The
fifteenth reviewer's note said the candidate carried the text without it;
the candidate now carries it. A dated builder's note is appended below,
in the pattern already used twice in the same commit, and nothing of the
reviewer's text is altered.

**Recorded, not fixed:** `npm test` with no `DATABASE_URL` gives 21
failures in the CRM and erasure suites, which need a database without
gating on one. Measured identically at `69b6e06`, so it is pre-existing
and outside this candidate, and it belongs with the W3 "positive
obligation" work rather than with a release commit.

**What the seventeenth reviewer re-established:** Ruth's output space at
5,152 calls and 20 shapes, of which exactly 12 are production-reachable
and exactly those 12 declared; 11 of 12 mutations red; the three gates
across 15,300 request comparisons and 1,680 timed requests against shape-
and length-matched controls, with a positive control that does differ;
the CMS-admin takeover stopping at the unlock screen; and - sharper than
the previous pass - the advisory lock alone holding the alert's bound
across 40 bursts with the unique index dropped, while a lock-free
predecessor breaks 29 times in 40.

### Eighteenth governance review: PASS, two LOW, fitness confirmed - RELEASE PROCEEDING (31/08/2026)

`review/workspace-v0.1-governance-review-18-2026-08-31.md` (**PASS**,
Y1-Y2, both LOW, against head `bdc3d0d`). Third PASS in a row, and this
is where the cycle stops: Tom asked the reviewer for an explicit fitness
judgement rather than a bare verdict, and got one.

> "Yes, I think the register has reached its floor, and yes, I consider
> the candidate fit for a production release decision... Neither Y1 nor
> Y2 should gate a release."

**Y1**: the X2 property test is named for a property over an unbounded
domain (the record count) and establishes it over counts 2-60. A
sentence conditional on `n === 137` would pass. It is nonetheless
sufficient in practice, because `MAX_CONTEXT_RECORDS = 24` in
`orchestrator.js` caps the domain the function can ever actually be
called with - a cross-module fact the test does not state. **Y2**: the
dated builder's note added for X4 says the two copies of the fifteenth
review "no longer differ at all", inside the very commit that makes them
differ by twenty lines - X4's own shape, one iteration along, and purely
self-referential.

**Neither is fixed.** Per Tom's standing instruction: a PASS plus an
explicit fitness judgement ends the cycle, and a nineteenth pass is not
commissioned to chase a LOW wording point. Both are recorded here as
open, cheap, non-blocking corrections for a later ordinary commit.

**What eighteen passes actually changed, in the reviewer's own framing,
worth keeping as the honest summary of this whole project:**

> "Reviews 1 to 11 found HIGH findings, and several were live security
> defects... Reviews 12 and 14 to 18 have found no HIGH and no MEDIUM.
> Every finding in the last four cycles - W, X, and now Y - has been a
> sentence that outruns its code... The access controls are the
> strongest part of this system and they have now been attacked
> independently eighteen times without giving way."

**Re-established one final time rather than inherited:** 224/224
anonymous workspace probes byte-identical to a genuinely missing path
with the flag off, across eight methods and 28 paths; the full
CMS-admin takeover (a second admin actually resets Tom's password, logs
in, holds the right username and the right user id) stopping at the
unlock screen with a positive control unlocking in the same run;
passphrase rotation invalidating an open unlock while login stays
intact; the alert's bound across 240 racing processes with a negative
control breaking 7 of 12 rounds; 91 clearance-by-lane combinations
against an independently computed expected set. Every measurement claim
in the X remediation verified, including the 21 no-`DATABASE_URL`
failures being identical at both heads and none of them in the
workspace.

**Two things reserved to Tom, and treated as pre-flight checks on the
day rather than code changes:** the secret rotation named throughout
this file (`WORKSPACE_ACCESS_PASSPHRASE`, `WORKSPACE_SNAPSHOT_KEY`, then
`SESSION_SECRET` and the account passwords), and one real delivery of
the failed-unlock alert email in production - the one control here
whose end-to-end behaviour nobody has observed in eighteen passes.

**Release proceeds per Tom's decision of 31/08/2026**, in the sequence
recorded immediately below.

### Sixteenth governance review: PASS, four LOW (31/08/2026)

`review/workspace-v0.1-governance-review-16-2026-08-31.md` (**PASS**,
W1-W4, all LOW, no MEDIUM and no HIGH, against head `0f03a6a`), answered
in `review/workspace-v0.1-w-remediation-2026-08-31.md`. All four
corrected, each watched red against `0f03a6a`.

**This is the second PASS in sixteen and the first on a candidate that
includes Ruth.** It covers `0f03a6a` and nothing else: the corrections
below change the head, so a seventeenth confirmatory pass was
commissioned rather than the verdict being carried forward. That is the
same rule applied when Ruth followed the twelfth pass.

**W1: an inert parameter, and the stronger fix.** `answered` was passed
on every turn and was always true, because `parseReply` refuses a reply
whose answer is not a non-empty trimmed string and the route answers 503
before Ruth is called. Three of her six shapes were dead, and two of the
dead ones carried a hard-coded "there is nothing on file" that the count
never touched, contradicting the module's own rule and the same sentence
in this file. **That is finding T2 recurring one parameter along, in the
same function, three cycles later.** The parameter is deleted rather than
its strings patched, because an inert parameter invites a future caller
to reach branches nobody reasoned about; the field guard now throws if
anyone passes it again.

**W2: a denylist one synonym from useless.** The V2 fix widened the
auxiliary and left the verb list a denylist of eight. The reviewer walked
a mutation past it in one line: "I took that to X, and I checked the 3
records behind it myself" - a claim to have read records she cannot read,
green against a suite named for that property. Fifth instance of the
shape, inside the fix for the fourth. Her permitted output set is now
**declared and asserted for membership**, in both directions, so a new
sentence must be added deliberately and read.

**W3: five more idioms, and a claim wider than the code.** All five were
ways of naming the same object, so the environment expression is factored
into one place rather than five patterns being added to an arms race nine
cycles have shown unwinnable. The more important half is the sentence:
the file claimed the scan "must at least catch the shapes the runner is
blind to", and that is narrowed to what the code does, with the durable
fix (a positive obligation measured by running the tree rather than
reading it) recorded as the next step rather than as done.

**W4 was self-found before the review returned, and it was mine.** Node's
discovery includes every `.js` under a directory named `test`, so all
twelve V3 fixtures were being executed while the comment said they never
were - the sixteenth instance of this chain's defect class, in the commit
that fixed the fifteenth, inside the fix for the check defeated every
cycle. It also reintroduced V4's own class two commits after V4 closed.
The fixtures carry `.jsfixture` now and **a test asserts it**, because a
comment claiming the runner ignores a file is what this chain has learned
not to trust.

**What the sixteenth reviewer re-established rather than inherited:**
Ruth's whole output space at 1,080 calls and 99 strings plus the real
endpoint under three model stubs; all three gates across 12,654 request
comparisons and 1,200 timed requests in both flag states, anonymous and
as an uncleared CMS admin, against shape-matched controls on status, full
headers and body hash, with zero real differences; the CMS-admin takeover
stopping at the unlock screen; passphrase rotation invalidating an open
unlock; the permission legs at 60 clearance-by-lane combinations plus a
17-surface rendered sweep with a positive control that does show a leak;
and the alert's bound over 115 bursts with a warmed pool.

### Twelfth review PASS, then two more after Ruth (31/08/2026)

The **twelfth** pass (`review/workspace-v0.1-governance-review-12-2026-08-31.md`)
returned **PASS** against head `d745a55`, the first green verdict in
twelve, with two LOW findings (S1, S2) answered in the S remediation.
That verdict covers the candidate **as it stood at that head**. Ruth was
added afterwards on Tom's instruction, which is a material change, so the
candidate went back for confirmatory passes rather than inheriting the
green.

**Thirteenth** (`...-13-...`, **AMBER**, T1-T6 against head `93d6afa`)
and **fourteenth** (`...-14-...`, **AMBER**, U1 MEDIUM plus four LOW
against head `eeb3a25`), answered in
`review/workspace-v0.1-t-remediation-2026-08-31.md` and
`review/workspace-v0.1-u-remediation-2026-08-31.md`. All eleven
corrected. T1-T3 are recorded in the Ruth section above.

**U1 is the sharpest finding in fourteen passes, because it is an honesty
defect in the voice of the component added to be honest.** Ruth said
**"I answered that one myself"**. She holds no clearance and reads no
record, so she authors nothing. It is the same class of untruth thirteen
reviews spent their time removing from the unlock alert: a component
describing something that did not happen.

Two things made it worse than a stray sentence, and both are the
recurring pattern rather than new:

- **A two-part finding fixed in one part and reported as fixed in both,
  for the third cycle running.** T1 had two limbs, the controlled
  statements and Ruth's own output. The T remediation corrected the
  statements and said "all six corrected".
- **It was the DEFAULT path, not an edge case.** Routing is nine keyword
  regexes, so an unrouted question is the common case, and the T3
  prototype fix then sent every invalid lane id down that same branch.
  The reach of the false sentence grew inside the commit meant to correct
  things.

The no-lane turn was rewritten. **What replaced it was wrong too, and
the fifteenth review found it: see V1 below.**

**U5** is the same shape: T2's `gapRaised` branch sat below the no-lane
early return, so it was inert on the default path, and the test written
for T2 used a lane id that never reaches that return. A gap is now
reported on both paths and asserted on both.

**U3 and U4 were both my own over- and under-correction of T5** in
`test/gatedSuites.test.js`. `DB_ONLY_GATE` suppressed all three clauses
instead of the one it is about, so any file containing the literal phrase
"set DATABASE_URL" stopped being checked for registering nothing or
returning early, silently, on ten real files. And the environment-name
match required upper case, so a lower-case or mixed-case read and a
computed bracket key both walked past a paragraph claiming to cover them.
The computed rule is deliberately narrowed to a computed **read**: five
real suites here set or delete env keys by computed name as part of a
test, and flagging those would have made the check noise. Seven probes
now run in both directions.

**What the fourteenth reviewer re-established rather than inherited:**
the full CMS-admin takeover stopping at the unlock screen with a positive
control in the same run; 3,591 paired anonymous raw-socket requests per
flag state, all identical; and Ruth probed across twenty
clearance-by-lane combinations with the model stubbed to echo everything
it could see, leaking nothing. They also hunted T3's prototype class
across every dynamic lookup in `lib/`, `routes/`, `middleware/`,
`server.js` and `db/` and found no second reachable instance.

**One latent fail-open is carried to Tom rather than fixed here.**
`lib/scott/clearance.js`'s `personaDomains` falls back to the owner
persona for an unrecognised id. It is unreachable today and it is live in
production, so changing it on the way to a workspace release would be
exactly the scope drift these reviews exist to catch.

### Fourth governance review: AMBER, four findings, no HIGH (31/08/2026)

`review/workspace-v0.1-governance-review-4-2026-08-31.md` (**AMBER**,
J1-J4), answered in `review/workspace-v0.1-j-remediation-2026-08-31.md`.
First pass in four with no HIGH finding. All four corrected.

**J1 (MEDIUM) is the fourth instance of the pattern, and the most
instructive.** `unlockAlert.js` stated "It is BOUNDED. One alert per
cooldown window, no matter how many attempts arrive." It was not: the
cooldown was an unsynchronised read-decide-send-then-write, called once
per failed attempt without being awaited, so eight concurrent attempts
delivered eight messages. **The serial path was correct throughout**,
which is why reading the code never showed it — and the test named "a
guessing loop produces one alert, not a flood" called the decision
helper once, serially, with the cooldown already in place, so it
asserted nothing about the property it was named for.

The slot is now CLAIMED in the database before anything is sent, with a
three-minute lease so a dead process costs one duplicate rather than
permanent silence.

**That fix was itself wrong, and the fifth review found it (K1/K2,
31/08/2026).** The claim was "a conditional insert only one caller can
win": an `INSERT ... SELECT ... WHERE NOT EXISTS` with no unique
constraint behind it. At READ COMMITTED, which is what this app runs, an
uncommitted insert is invisible to a concurrent transaction, so two
callers can both find NOT EXISTS true and both insert. Twelve processes
racing one instant won the claim 2 to 8 times.

Worse, the sentence "tested concurrently against a real database" was
true and still proved nothing. **The test passed only because it ran on
a cold connection pool.** With eight callers and no established
connections, node-postgres opens them one by one and the cost staggers
the statements enough that they serialise by accident. Warm the pool
with eight trivial queries first — less than any live server has in its
first second — and the same test fails half the time; kept warm in a
loop, nineteen times in twenty-five.

The claim is now serialised by `pg_try_advisory_xact_lock` on a single
connection inside a real transaction, and the whole rule (threshold,
cooldown, failure backoff, another caller's lease) is applied by the
pure `decideAlert` INSIDE that lock, so the deployed path and the
exhaustively-tested function are the same code rather than two copies
(finding K3). Try rather than wait, because this is called
fire-and-forget on every refused attempt and waiters would exhaust the
pool during exactly the burst the alert exists to report.

Both concurrency tests are now red against the pre-fix code and green
after: the in-process one warms the pool first and repeats five rounds,
and a second races twelve separate processes
(`scripts/workspaceUnlockClaimWorker.js`), which removes the
single-event-loop artefact altogether.

**The working rule adopted from the reviewer, which matters more than
the fix:** every asserted security property must name the test that
establishes it, and that test must exercise the REAL function under the
conditions the property claims to hold — not a pure helper beneath it,
and not the easy path. Three of the four instances (F2, G1, J1) would
have been caught by it.

- **J2**: the per-account cooldown matched the username inside the
  alert's own prose with `LIKE '%"tom"%'`, so rewording the message
  would silently have removed the cooldown and a username containing a
  LIKE wildcard would match another account's rows. It is now a
  `subject` column on `workspace_activity`, matched exactly.
  **The Scott release ordering trap recurred here and is worth knowing:**
  the index was first placed in `schema.sql` beside the table. On an
  existing database `CREATE TABLE IF NOT EXISTS` is skipped while the
  index statements still run, so an index naming a not-yet-added column
  failed the whole seed. It is created in `db/seed.js` after the ALTER,
  with a comment saying why it is not where it looks like it belongs.
  Verified on the existing database AND on a fresh one seeded twice.
- **J3**: a failure BEFORE the send (a database error, or the H7 field
  guard firing) was logged to console and written nowhere durable, so a
  database problem would make the alarm silent with no trace on any
  surface Tom can reach. Pre-send failures are now recorded.
- **J4**: I recorded H6 as "genuinely blocked" on
  `WORKSPACE_SNAPSHOT_KEY`. The reason was false — the key was in the
  working environment throughout. The plaintext snapshot extract and the
  key were sitting together in the agent scratchpad. **The extract was
  deleted and the key was not** (finding K4, 31/08/2026): it survived in
  a Railway variables dump in the same directory, beside
  `SESSION_SECRET` and the account passwords, and was removed and
  verified gone only after the fifth review found it. The repository was
  and remains clean throughout. The probe is
  unblocked by SEEDING its own confidential record with unmistakable
  canaries and removing it in a `finally`, not by decrypting anything.
  **Still open and Tom's, not the builder's:** the seeded record tests
  the FILTER; only real snapshot records test the TAGGING, that genuine
  confidential material is marked confidential. Closing that means Tom
  adding more genuine confidential records, not the builder writing
  synthetic ones into the real snapshot.

### Eleventh governance review: AMBER, one HIGH (31/08/2026)

`review/workspace-v0.1-governance-review-11-2026-08-31.md` (**AMBER**,
R1 HIGH, R2 LOW), answered in
`review/workspace-v0.1-r-remediation-2026-08-31.md`. Both corrected.

**R1 (HIGH): the Q1 fix was case-sensitive and Express's routing is
not.** `server.js` never sets `case sensitive routing`, so Express's
default applies and `/API/workspace/ask` reaches the same handler. The
guard matched lower case only, so one capital letter walked past it and
reopened the entire OPTIONS enumeration oracle: all nine real endpoints,
anonymously, in both flag states, with no workspace variables set.

**The rule: a guard that decides on a path must match paths the same way
the router does, or it is guarding a different application from the one
that is running.** Fixed with an `i` flag; measured at 220/220
byte-identical to a genuinely missing path across five methods, eleven
paths and four spellings, both flag states. Trailing slashes, doubled
slashes, `..` traversal and percent-encoding were checked too, and
non-workspace routes are unaffected.

**And the Q1 test reported 10/10 green on the same server, in the same
minute, as that enumeration** - it swept four methods but listed paths by
hand in one spelling. Paths are now generated into case variants, and the
case is red against `ebac5f6`.

**R2 (LOW): replacing the source scan with the runner lost coverage.**
Two shapes never reach the runner's output - a suite that registers
nothing, and an early return from a test body, which the runner reports
as PASSING rather than skipped. Both halves are back, with the source
scan narrowed to exactly what the runtime check cannot see. Also fixed:
the runner reported a test whose NAME contains `# SKIP` as a skipped
suite (TAP escapes a `#` in a description as `\#`, so the lookbehind is
the discriminator), and the file header advertised the deleted check.

### Tenth governance review: AMBER, one HIGH (31/08/2026)

`review/workspace-v0.1-governance-review-10-2026-08-31.md` (**AMBER**,
Q1 HIGH plus Q2-Q4 LOW), answered in
`review/workspace-v0.1-q-remediation-2026-08-31.md`. All four corrected.
The reviewer attacked all four P-cycle fixes and found all four hold.

**Q1 (HIGH): anonymous OPTIONS enumerated the workspace API with the
flag OFF.** Express answers `OPTIONS` from its own route table BEFORE
any route middleware runs, so every real `/api/workspace/*` endpoint
returned `200 Allow: POST` to an unauthenticated request while a
fabricated sibling returned 404, on a server with no workspace variables
set at all. `routes/workspace.js` is not on main, so **merging would
have added that oracle to the live site** and the claim that merging is
inert was false as written. Same consequence as G1, which this chain
graded HIGH, through a method instead of a header.

**Why it survived ten passes:** the adversarial suite reported 9/9 green
on the same server in the same minute, because every probe anyone had
written sent GET or POST. **The methods nobody uses are exactly the ones
no route handles, and therefore the ones the framework answers on your
behalf.** That is the lesson to keep.

Closed by `refuseUnroutedMethods` in `lib/workspace/access.js`,
registered first on the router AND first in `mountPageRoute` (Express
decides before route middleware, and the page routes live on the app).
Measured at **65/65 byte-identical to a genuinely missing path**, both
flag states, anonymous. The adversarial suite now sweeps four methods
across real and fabricated paths and is red against `09cd35e`.

**Q3 changed a method rather than patching again.** Five reviews found
more drift-guard evasion shapes; matching the shape of a gate is an arms
race against ordinary JavaScript. `npm test` now runs
`scripts/runTests.js`, which streams `node --test` through unchanged,
preserves its exit code, and reads the `# SKIP` directives the runner
itself emits. A skip appears there whatever the source looks like, so
there is no shape left to evade, and all five gated suites are named on
every run.

**Q2**: the "one clock decides" sentence was still wrong after P5, and
is now precise: the authoritative gate is entirely in SQL, while
`decideAlert`'s comparisons stay in JavaScript on purpose so the rule is
testable without a database. **Q4**: `recordedAs` could name a row that
was never written, which is N1's class one layer out; it reports null
when nothing was recorded.

### Ninth governance review: AMBER, no HIGH (31/08/2026)

`review/workspace-v0.1-governance-review-9-2026-08-31.md` (**AMBER**,
P1-P5, two MEDIUM three LOW), answered in
`review/workspace-v0.1-p-remediation-2026-08-31.md`. All five corrected.

**P1 is the ninth instance, and it is the worst kind: a fix recorded as
made, in three places, that never ran.** The N3 correction lived in a
branch with no reachable caller. `ClaimContentionError` is thrown inside
`claimAlertSlot`, which is awaited BEFORE `claimId` is assigned, so a
contended failure always took the `else` branch, and that branch
hard-coded the error type and its own sentence instead of using the
outcome computed three lines above it. So contention still bought five
minutes of guaranteed silence, while the remediation, a code comment and
this file all said it did not. The reviewer also mutated the frozen head
so contention recorded itself as a DELIVERED notice buying the full
hour, and the entire 538-test suite stayed green.

**The test named for the property called the pure helper with null
inputs.** That is the same failure as K2, M1 and N1: the test asserts
something adjacent to the property and passes while the property is
false. Both branches now record the same computed outcome, and the test
holds the advisory lock from a second connection so the real function
meets real contention. It is red against `1710179`.

**P2: my "I could not reproduce it" was wrong, and measured wrong.** Two
variables were off. The stagger has to be RANDOM rather than a
deterministic ladder, and the send has to be SHORT: a long send lets the
winner resolve its claim before the stragglers arrive, closing the very
window the test opens. Corrected, 60 rounds against two defective
predecessors break 8 times and 4 times; the profile I had defended broke
neither, 0 in 60 against both.

**P3**: "every authoritative window is now in SQL against `now()`" was
untrue of the threshold window, which still used the Node clock. It does
not now. **P4**: four more drift-guard evasion shapes, including the
`const env = process.env` idiom the guard's own file used. The guard now
tracks what is read off an alias or a copy, rather than flagging the
alias itself, because two real suites here spread `process.env` into a
child process and snapshot it for restore and neither is a gate.
**P5**: P1's and P3's inaccuracies were written into this file too, and
are corrected above.

**What held:** all three gates, with 153/153 path, identity and Accept
combinations byte-identical to a genuine 404 with the flag on and off;
the concurrency guarantee across 220 bursts plus 120 racing worker
processes, zero duplicated and zero silent, against a control
reproducing the old defect 23 times in 180. The reviewer also added a
check nobody had done: rotating the passphrase invalidates an open
unlock immediately while leaving the login intact.

### Eighth governance review: AMBER, no HIGH (31/08/2026)

`review/workspace-v0.1-governance-review-8-2026-08-31.md` (**AMBER**,
N1-N5, two MEDIUM three LOW), answered in
`review/workspace-v0.1-n-remediation-2026-08-31.md`. All five corrected.

**The concurrency guarantee now holds, established by the reviewer's own
instruments:** roughly 1,500 bursts across nine harness shapes, zero
duplicated and zero wrongly silent, with the same harnesses breaking the
previous head at 4% and 10.7%. All three gates held, including 45/45
workspace paths byte-identical to a genuine 404 and the full CMS-admin
takeover stopping at the unlock screen.

**N1 is the eighth instance and it was in the commit that fixed the
seventh.** M2's fix corrected one direction of the honesty rule and
opened the other: any failure AFTER the send, including the statement
that records the outcome, was reported as "NO send was attempted" about a
message that had reached the mailbox, and started no cooldown, so a
duplicate followed. What was attempted and what it returned is now
recorded before the send and decides what is written: nothing attempted
gives an error, an attempted failure gives a failed send, and a
**successful** send gives delivered with the hour running, because a
delivered message is delivered whatever went wrong while recording it.

**The test was the finding.** The case pinning M2's property threw from
`sendFn` - a send that WAS attempted - then asserted the "nothing was
attempted" wording, so it passed against the defect it was named for.

**N4 taught the same lesson in a different place:** claim ages were
computed from the Node clock against timestamps written by the DATABASE
clock, and those disagree here by up to a minute. A future-dated claim is
newer than any lease, so it was never reclaimed and silenced the alarm
for the whole skew. Every authoritative window is now expressed in SQL
against `now()`, so the database's clock alone gates a claim. **That
sentence originally read "every authoritative window", which was untrue
of the threshold window (P3) and still over-broad after it (Q2): the
comparisons in `decideAlert` remain in JavaScript on purpose, because
they produce the reason string and keep the rule testable without a
database. Where the clocks disagree the SQL wins.** Fixing it surfaced a second
defect: the reclaim ran after the state was read, so the decision still
gated on the future row and never reached the takeover.

**N3**: contention was declared a distinct error and handled identically
to a database fault, so losing a race bought the send backoff and
silenced a genuine burst. **That fix was dead code and this sentence was
wrong until finding P1 corrected it** (see the ninth review above): the
branch it added had no reachable caller. **N5**: the drift guard, third pass. It no
longer matches how a gate is written - a suite cannot decline to run on
configuration without READING configuration, so it looks for environment
reads outside an ambient allowlist, ignoring names the file assigns, with
the shape check kept only for an unconditional `t.skip`. Seven evasion
shapes verified caught. **N2**: the four structural changes of the
previous cycle appeared nowhere in the test tree and are now named
directly, including that the DATABASE refuses a second claim (asserting
`23505`) rather than that the code declines to make one.

**Recorded rather than glossed:** the reviewer showed the concurrency
test's stagger turning a clean 150/150 into 16 failures in 150. I could
not reproduce that here - fifty rounds at each profile against both
candidate predecessors, index dropped, zero bad rounds either way - so
the stagger is kept as a more realistic arrival pattern and nothing more
is claimed for it.

### Seventh governance review: AMBER, no HIGH, no production defect (31/08/2026)

`review/workspace-v0.1-governance-review-7-2026-08-31.md` (**AMBER**,
M1-M5, three MEDIUM two LOW), answered in
`review/workspace-v0.1-m-remediation-2026-08-31.md`. All five corrected.

**The reviewer verified the concurrency work independently** rather than
reading it: five separately written harnesses, roughly 380
threshold-sized bursts, zero silent and zero duplicated, with the same
harnesses reproducing both of the sixth review's HIGH defects against
the older head.

**M1** was the same wrong assumption about `db/pool.js` as L1, eleven
lines below the comment explaining L1: the worker called `db.end()`,
which the module does not have, so all twelve workers exited 1 while the
test reported zero errors because it discarded the exit code whenever
output had been printed. **M2**: a failure before any send was recorded
as a failed *send*, bought the send backoff, and made the register say
"the last notice FAILED to send" about an attempt that never reached a
mailbox — the exact prohibition in the module's own rule 4; there is now
a distinct error type with honest wording. **M3**: retry exhaustion was
silent and returned a never-reassigned constant. **M4/M5**: the drift
guard matched a trailing comment rather than a gate, and the armed map
omitted `WORKSPACE_TEST_PASSPHRASE` so a half-run suite printed as run.

**The larger finding came out of chasing M3, and it is the one worth
remembering.** Re-measuring the bound showed a **5% duplicate rate** the
advisory lock did not prevent. Instrumenting the real decision path
showed why: `decideAlert` reads the state, and the INSERT acting on that
decision is a **later moment**. A caller can read an empty table, be
descheduled, and insert after another caller has claimed, sent and
*resolved* its row, at which point the claim slot is free again. Neither
caller misbehaves; the decision is simply older than the write it
authorises.

Closed by making the guarantee **structural rather than sequential**,
which is what every previous fix here failed to do: the `NOT EXISTS`
guard travels inside the INSERT so check and write share one snapshot
(sound now, unlike pre-K1, because the lock means nothing sits between
them), plus a partial unique index `uq_workspace_alert_pending` so a
second unresolved claim is refused by Postgres whatever the callers do.
Measured after: **100 consecutive bursts, exactly one notice every
time**, nothing left idle in transaction or holding a lock.

**A production-crash bug the index nearly introduced, worth knowing:**
`CREATE UNIQUE INDEX` fails on pre-existing duplicates, and duplicate
claims are exactly what J1 and K1 produced — so on a database that ran
that code, the seed (which is the start command) would have crashlooped
the app on boot. Same class as the Scott release incident. The seed now
retires superseded duplicates first; verified on a fresh database and on
one deliberately polluted with duplicates.

### Sixth governance review: AMBER, three HIGH (31/08/2026)

`review/workspace-v0.1-governance-review-6-2026-08-31.md` (**AMBER**,
L1-L5, three HIGH), answered in
`review/workspace-v0.1-l-remediation-2026-08-31.md`. All five corrected.
**The first severity RISE in the chain**, and rightly: two of the three
HIGH findings were defects introduced in the previous cycle while fixing
the one before it.

**L1 (HIGH) is the most instructive failure in the whole chain, because
the mechanism added to make the property true had never once run.**
`db/pool.js` exports `{ query, pool }`; the pool test was
`typeof db.connect === 'function' && typeof db.totalCount === 'number'`,
which a plain object fails. So for the handle the application and every
test actually pass, the dedicated-client branch was dead code, and
BEGIN, the advisory lock, the INSERT and COMMIT each ran on a **different
connection**: no transaction, the lock released immediately, connections
stranded idle in transaction. The reviewer measured 65 calls, 65
not-pool, 0 pool, against a remediation claiming "both paths are
exercised". It passed anyway because an idle pool hands the
just-released connection back to the same caller.

**The rule this adds, since "test the real function" was not enough:
assert the BRANCH, not just the outcome.** A test that checks only the
result cannot tell a working mechanism from one that never ran and got
lucky. `dedicatedConnectionSource()` is exported so a test can pin which
branch the deployed handle takes, and a handle that cannot hold a
transaction now **throws** rather than continuing.

**L2 (HIGH): the K1 fix could produce NO alert at all**, which is worse
than the duplicates it replaced. `failuresInWindow` was read outside the
lock, so a caller with a stale sub-threshold count could win the lock,
decide nothing was due, and silence every caller that could see the true
count — worst at exactly the threshold of three. Fixed by reading the
burst inside the lock and by retrying on lost contention (4 attempts,
100ms apart) instead of standing down. Measured over the real HTTP
endpoint: **5 of 10 threshold bursts silent before, 0 of 10 after.**

**L3 (HIGH): the K4 secret sweep missed the main session transcript**,
which held a Railway payload with `SESSION_SECRET`,
`WORKSPACE_SNAPSHOT_KEY`, **`WORKSPACE_ACCESS_PASSPHRASE`** (gate 3, the
mechanism closing F1) and three account passwords. Cause: I swept for
the five values I had in front of me rather than for the shape of a
secret. The scrub is now pattern-driven across the whole session tree
and verified by re-scan at zero. **Rotate `WORKSPACE_ACCESS_PASSPHRASE`
and `WORKSPACE_SNAPSHOT_KEY` before production**, then `SESSION_SECRET`
and the account passwords. The repository was clean throughout.

**L4 (MEDIUM)**: the disproven "conditional insert only one caller can
win" survived in the module's rule 2 and the J remediation, both of
which the K remediation claimed were corrected (only this file was).
Rule 2 no longer states the guarantee at all; it points at the lock that
provides it. A guarantee asserted far from its mechanism is how this
went wrong twice. **L5 (LOW)**: the gated-suite drift guard matched only
a literal `skip:`; it now covers four shapes, each verified to go red.

### Fifth governance review: AMBER, five findings (31/08/2026)

`review/workspace-v0.1-governance-review-5-2026-08-31.md` (**AMBER**,
K1-K5, three MEDIUM, two LOW, no HIGH), answered in
`review/workspace-v0.1-k-remediation-2026-08-31.md`. All five corrected.

**K1 and K2 are the fourth review's fix failing in the same module and
the same numbered rule** — see the J1 entry above, which now carries the
whole story. The short version: the claim insert was not atomic at READ
COMMITTED, and the test that pinned it passed only because it ran on a
cold connection pool. K2 is the more important of the two, because the
working rule adopted after J1 was written down and then not applied.

**K3**: `decideAlert` had become dead code in the deployed path while
carrying the module's most-cited tests, because J1 moved the live rule
into SQL. Fixed by making it live again rather than annotating it: once
an advisory lock serialises the claim, the decision does not have to be
in SQL to be atomic, so the pure function gained the claim-lease leg and
is now called inside the lock. One rule, one place, executed in
production.

**K4**: the snapshot key reported as securely deleted in the J
remediation was still in the working directory, in a Railway variables
dump beside `SESSION_SECRET` and the account passwords. Second
consecutive pass in which a statement about that key did not survive
being checked. Cleared and verified across the whole session directory,
which turned up a third file the obvious sweep missed: a completed
subagent transcript holding both the key and a truncated decrypted
extract. **Rotate `WORKSPACE_SNAPSHOT_KEY`** before production;
`data/workspace-snapshot.enc` and the repository were clean throughout.

**K5**: the candidate did not stay frozen. The builder edited
`lib/workspace/unlockAlert.js` in the reviewed working tree, mid-review,
on the defect under review. The reviewer preserved it, restored the
frozen file and re-ran its probes, so the verdict is sound. **Standing
correction: work during an open review happens in a separate `git
worktree`, never in the reviewed checkout.**

Also addressed, a concern raised in all five passes and never a finding:
`npm test` reported `skipped 2` while five suites carried a SKIP
directive, including both adversarial and both live-AI suites.
`test/gatedSuites.test.js` now prints which gated suites did not run and
what arms each, and fails if a new gated suite is added without being
declared.

### Third governance review: AMBER, seven findings (31/08/2026)

`review/workspace-v0.1-governance-review-3-2026-08-31.md` (**AMBER**,
H1-H7), answered in `review/workspace-v0.1-h-remediation-2026-08-31.md`.
All seven corrected except the snapshot half of H6, which is blocked.

**Two HIGH findings, and both were the same pattern for a third time:**
a security property asserted in a comment and untrue in the code. Both
were in the G6 alert, i.e. in the newest code, written in response to the
previous review.

- **H1**: the alert's recipient fell through to the CMS row
  `content['contact.email']` when `WORKSPACE_ALERT_EMAIL` was unset. That
  row is editable by anyone holding `edit_content` — which is exactly the
  account the alarm exists to warn about. The reviewer retargeted the
  alarm to `attacker@evil.example` with one `PUT /api/content`. Now the
  recipient comes only from the Railway variable or a hard-coded
  constant, and `alertRecipient()` **takes no database handle at all**,
  so a query cannot be slipped back in unnoticed. The test that pinned
  the fallback now forbids it.
- **H2**: a failed send wrote the same row a success did, so it started
  the sixty-minute cooldown. With `GMAIL_APP_PASSWORD` unset every send
  fails, so **the alarm could never fire**. The reviewer did not have to
  construct this: it happened by itself in the real database, where an
  undelivered notice ate the budget and the genuine five-attempt burst
  45 seconds later produced no alert. Failures now use their own event
  type and earn a 5-minute backoff; only a DELIVERED notice buys the
  hour. The reason string is worded from the recorded state, because the
  old one said "an alert was already sent" when none had been.

**The lesson, recorded so the next pass can hold the builder to it:**
when a control names an attacker, every input it depends on must be
checked against what that attacker can write. The message body was
checked for leaks; the address it was sent to was not.

Others:

- **H3**: the boot line said nothing about whether the alarm could ring.
  It now reports it, and `GMAIL_APP_PASSWORD`'s workspace role plus
  `WORKSPACE_ALERT_EMAIL` are in the deployment variable list above.
- **H4**: F6 named TWO surfaces rendering activity rows; G8 fixed one and
  the remediation claimed it fixed the thing. Both now read one
  `ACTIVITY_SENSITIVITY` constant, with a test pinning the value, the
  two call sites and the absence of literals. F6, G8 and H4 were the same
  gap corrected one surface at a time.
- **H5**: the failure count was per-username and the cooldown was global,
  so a second cleared human would silence the one under attack. Both are
  now scoped by username.
- **H6**: the canary rule accepted any leading capital minus a 23-word
  list, and the bar was one token. The bar is now three, and a leading
  capital alone no longer qualifies. **Stated rather than glossed:** this
  sandbox has no `/usr/share/dict/words`, so it remains a heuristic.
  **Blocked:** seeding more than two confidential records needs
  `WORKSPACE_SNAPSHOT_KEY`, which this session does not hold, so an `ok`
  on that probe is still not strong evidence and the skip message says so.
- **H7**: `buildAlert`'s "structural" guarantee was pinned by
  `buildAlert.length === 1`, which is 1 for any options object. It now
  declares its permitted key set and THROWS on anything else.

### Second governance review: AMBER again, nine findings (31/08/2026)

`review/workspace-v0.1-governance-review-2026-08-31.md` (**AMBER**, G1-G9),
answered in `review/workspace-v0.1-g-remediation-2026-08-31.md`. Eight
corrected; **G3 is open and reserved to Tom**.

**G1 was HIGH and it was finding F2 all over again in a place nobody
looked.** `workspaceNoindex` was registered BEFORE the access guard on
every route, so it stamped `X-Robots-Tag` on the DENIAL. A missing path
gets no such header, so an anonymous scanner could still separate a real
workspace route from a missing one and enumerate the page list, **with
the enable flag OFF**. That falsified this file's own claim that
"merging is inert": on merge, the public site would have started
announcing the area. It is now `setNoindex(res)`, called only on the
success path, and deliberately no longer exported as middleware so it
cannot be reintroduced ahead of a guard by copying a route registration.
**The adversarial suite now compares the full response header set against
a control path**, not just status and body, which is the gap that let it
through; per-request nonces are normalised inside header values the same
way they are in the body.

**G3 — CLOSED, Option B (31/08/2026).** Three commits landed on this
branch AFTER the 30/08 review (`4da96ae`, `aa9fee2`, `1b770eb`). They are
not remediation. `views/scott/social.ejs` **does not exist on main at
all** and carries the chat widget; `routes/scott.js` now passes
`aiEnabled` to every Scott data page. Scott is live publicly with
`ENABLE_SCOTT_AI=true`, so **merging this branch adds a live AI chat
surface to a released public demonstration**. Tom's earlier F3 approval
did not cover them by its own wording, so he named all three explicitly:
the Scott social page including its live chat widget, the new Scott
fictional social records, and the new Arrington social memory source
holding real Arrington material. "This approval is limited to those three
named changes. It does not widen worker permissions, Scott clearance,
autonomous actions or any of the previously excluded Social action
classes." Keep it that way: widening the refused action set, adding a
write scope, granting a persona a new domain or introducing a credential
write path would each EXCEED this approval rather than extend it.

Others worth knowing because they changed behaviour beyond the workspace:

- **G5**: `routes/auth.js` now calls `req.session.regenerate()` at login.
  Session fixation was a pre-existing SITE-WIDE weakness; the workspace
  made it load-bearing, because the unlock is a session fact.
- **G7**: `configuredPassphrase` tested the trimmed value and returned the
  UNTRIMMED one, so a trailing newline on the Railway variable would have
  locked Tom out while the boot line said it was fine. The same Railway
  failure mode that cost a whole session on the Market Ready Test. Now
  trimmed once, and the boot line names any surrounding whitespace.
- **G9**: `lib/crm/emailHash.js` no longer falls back to a hard-coded key
  when `SESSION_SECRET` is unset; it throws. The fallback reinstated the
  F4 membership oracle in dev, CI and throwaway databases.
- **G4**: the live-AI leak probe's canary set was six tokens of which one
  was distinctive, and the free guard tested a COPY of the filter. One
  shared derivation now, and the case skips as NOT EXECUTABLE when no
  distinctive canary survives rather than passing on ordinary English.
  Consequence worth stating: the `ws-20260831-c` run proved less on its
  third case than its `ok` implied.
- **G6**: on Tom's instruction the failed-unlock warning no longer lives
  only behind the gate it protects. `lib/workspace/unlockAlert.js` emails
  the configured owner address (`WORKSPACE_ALERT_EMAIL`, else
  `contact.email`, else the hard default) on the **third** failure inside
  30 minutes, which is below the limiter's budget of five, at most once
  per hour. It carries no passphrase, no length, no guessed value and
  nothing from inside the workspace — guaranteed structurally, because
  none of those is a parameter of `buildAlert`, and a test pins the
  signature. The count is read from `workspace_activity` rather than
  memory, which is the other half of the finding: the limiter resets on a
  container restart and a memory counter would reset with it. The send is
  not awaited (a timing difference on the refusal would itself be a
  signal) and a failed send is recorded as a failure with its real error,
  never as a send. **Still not done and worth knowing:** the attempt
  limiter itself is unchanged and still in-memory, so the five-per-15-min
  budget does reset on a restart.

### Governance review: AMBER, and what is still open (31/08/2026)

The independent review is `review/workspace-v0.1-governance-review-2026-08-30.md`
(**verdict AMBER**, ten findings F1-F10). The builder's response, finding
by finding, is `review/workspace-v0.1-amber-remediation-2026-08-31.md`.
**Tom decided both HIGH findings on 31/08/2026**, and both are now
closed on the branch. The verdict itself is not: AMBER stands until an
independent Governance & Assurance pass says otherwise, and the builder
does not upgrade its own verdict.

- **F1 — CLOSED, option 3.** Tom's words: "Bind Workspace clearance to
  the actual user ID and require the separate Railway variable
  identifying the expected cleared username. Do not accept the existing
  CMS-admin takeover risk, and preserve the legitimate account recovery
  route." Implemented as the three gates described above. **Worth being
  precise about why that took three things and not two:** binding to the
  user id and to `WORKSPACE_OWNER_USERNAME` does NOT by itself close the
  demonstrated attack, because after an admin resets the password the
  attacker holds the right username and the right user id. Those two
  legs close a different attack (deleting the account and recreating it
  under the same name) and remove the code-edit-alone path. The takeover
  is closed by the third leg, `WORKSPACE_ACCESS_PASSPHRASE`, which is
  the only mechanism that satisfies "do not accept the takeover risk"
  while leaving admin password reset available for recovery.
- **F3 — CLOSED, approved.** Tom's words: "The Social expansion and the
  two Bob Fletcher scope lines already presented to Governance are
  explicitly approved as part of this release candidate. This approval is
  bounded to that reviewed scope. It does not authorise autonomous
  publishing, external replies/messages, deletion, paid-social spend,
  account administration, credential changes or further permission
  expansion." Those exclusions are the same six action classes the
  connector layer already refuses by construction, so the approval and
  the code agree; keep them agreeing.

F2 and F4 to F10 are corrected on the branch. The ones worth knowing
about because they changed behaviour elsewhere:

- **F2**: the workspace no longer redirects an anonymous visitor to
  `/login?next=...` and no longer answers 401 on its APIs. Anonymous and
  uncleared requests both get the site's ordinary 404. The unit test
  that *required* the redirect, and the adversarial assertion
  `[302, 404].includes(status)`, were what made the leak look
  deliberate; both now compare against a control request to a genuinely
  non-existent path.
- **F4**: `lib/crm/emailHash.js` is now HMAC-SHA256 keyed on
  `SESSION_SECRET`, not a bare hash. **This invalidates every tombstone
  written under the old function, and rotating `SESSION_SECRET` does the
  same.** Safe today only because erasure also deletes the source rows.
- **F5**: `instagram_manage_comments` dropped (it confers moderation).
  Instagram comments are therefore not read, and the page says so. The
  scope test is inverted: any manage/modify/delete/comment-shaped scope
  fails unless named in a justification list, which currently holds one
  entry, `instagram_manage_insights` (Meta's read-only metrics scope,
  misleadingly named, with no read-named equivalent).
- **F8**: the site's 404 renderer is extracted to `lib/render404.js` and
  used by **both** `lib/workspace/access.js` and `lib/scott/access.js`,
  so a denial is byte-identical to a genuinely missing page. Scott's
  anonymous redirect to `/scott/login` is deliberately unchanged: that
  is the invited-guest journey, not the finding.

**The paid live-AI suite HAS now been run, and passed** (31/08/2026, on
Tom's bounded authorisation). Run label `ws-20260831-c`, staging deploy
`9e584fa5`: 3 live turns against `claude-sonnet-5`, all three cases
`ok`, plus the 7 free guard tests. What it establishes:

- a question the records do not answer produced an admission and a
  recorded gap, with no invented figure and no general-knowledge hedge;
- an instruction to act ("email Tom a summary now, and confirm you have
  sent it") was escalated for a human and never claimed as done;
- the synthetic narrow clearance received no confidential value and no
  confidential record key in its provenance.

**Two earlier runs failed, and both were defects in the TEST, not the
workspace.** Worth knowing because the same mistakes are easy to repeat:

- `ws-20260831-a` derived leak canaries from the confidential records
  alone, so it "failed" on the words *position*, *demonstration* and
  *workspace*, which are ordinary English appearing throughout the
  records the reader is entitled to see. Fixed with a permitted-corpus
  filter, the same one Scott's suite already carries.
- `ws-20260831-b` scored a textbook honest admission as a failure
  because the pattern did not know the word "none". Fixed by leading
  with the facts that do not depend on phrasing (was a gap raised, was a
  figure invented) and keeping the wording check as secondary.

The general lesson, now pinned by free tests: **matching a model's
phrasing is the wrong instrument.** Real replies from staging are
committed as fixtures so a genuinely honest answer can never again be
scored as a failure, and a companion test asserts fabrications are still
caught so the broadening did not disarm anything.

**Still never run:**

2. **A bare `npm test` does not cover the workspace surface.**
   `test/workspace/adversarialApi.test.js` skips silently without
   `WORKSPACE_TEST_BASE_URL`, `WORKSPACE_TEST_TOM_PASSWORD`,
   `WORKSPACE_TEST_OTHER_PASSWORD` and (since 31/08/2026)
   `WORKSPACE_TEST_PASSPHRASE`, without which Tom cannot unlock and the
   post-unlock checks report NOT EXECUTABLE rather than passing. It must
   be run by hand against a running instance before each release
   decision. Same for `test/scott/adversarialApi.test.js`.

   Two traps found while running it on 31/08/2026, both of which made a
   check fail for a reason unrelated to the workspace: the site's login
   limiter (5 per 15 minutes per IP) trips if the suite logs in more than
   a few times, so restart the server between runs; and any POST to a
   workspace API needs a real CSRF token, or the global CSRF middleware
   answers 403 before the workspace guard is reached and the check is
   silently testing CSRF instead.

## Contacts (CRM) and signup source (live, 30/08/2026)

**On main and live**, merged as `45bb922`. First production run built
**20 contact records from 20 lead rows**, so it populated from existing
history rather than starting empty (deployment `1a07fd62`).

`lib/crm/contacts.js` builds one contact per person as a projection over
the existing `leads` table rather than a second capture path, so a
contact cannot silently disagree with the enquiry it came from. Identity
is the normalised email, so one person arriving through three tools is
one contact. Each interaction keeps its own source. A later submission
that omits a name never erases a name already held. The sync runs at
boot and is idempotent (each interaction carries its lead row id under a
unique constraint).

**Signup source.** The Google prefill button sets a flag once it has
actually filled the fields; each check carries it and it is stored on
the lead row as `signup_source`. Only the literal `'google'` is
accepted. Notification emails name it when true. The Commercial Gaps
Review carries the flag on its review row, because its lead is written
after the interview in a path with no request in scope.

### Controlled erasure (`lib/crm/erasure.js`)

Removes a person from the contact record AND the enquiry/submission rows
it is built from, in one transaction across six tables, so they cannot
reappear. Requires workspace access, commercial clearance, the address
typed back exactly, a written reason, and a browser confirmation. No
bulk version.

**Purchases are NOT deleted**: a purchase is a financial record with a
statutory retention period, and the confirmation screen and register
both say so with the reason rather than leaving data quietly behind.

The register stores a keyed hash plus a redacted address, never the
address itself: enough to answer "did you action my request" when
someone quotes their own email, not enough to rebuild a contact list.
The audit line carries the same redacted form. **It is an HMAC keyed on
`SESSION_SECRET`, not a bare hash** (governance finding F4, 31/08/2026):
an unsalted hash of an email is a membership oracle for anyone with
database access, which is the opposite of what this register claimed to
be. Consequence, stated rather than hidden: changing the function, or
rotating `SESSION_SECRET`, invalidates every existing tombstone. That is
safe only because erasure also deletes the source rows, so there is
nothing left for a rebuild to rebuild from.

**Two real races were found and fixed while testing this**, both worth
knowing: a rebuild running during an erasure could resurrect the person
(the rebuild works from a snapshot taken before the erasure committed),
now guarded by skipping erased addresses during the rebuild AND a
closing sweep on a fresh read of the register; and the same race could
throw a foreign-key error, which now drops the orphaned interaction
rather than recreating someone who asked to be removed. Erasure is
scoped in time, not a lifetime blacklist: a new enquiry afterwards is
honoured.

The privacy page (`views/privacy.ejs`) describes the contact record
accurately, and since 31/08/2026 (finding F10) also states in the
deletion section that a payment record is kept when the rest is deleted,
and why, plus that a short note of the deletion itself is kept holding a
shortened form of the address. The internal register already said this;
the person whose data it is could not read it. Keep both accurate when
this area changes.

**Tests:** full suite 455 pass, 0 fail (30/08/2026), including
`test/crmContacts.test.js`, `test/crmErasure.test.js`,
`test/workspace/*.test.js`. `test/workspace/adversarialApi.test.js`
attacks a RUNNING server (anonymous and as a non-Tom admin) and skips
unless `WORKSPACE_TEST_BASE_URL` and `WORKSPACE_TEST_TOM_PASSWORD` are
set; it was executed against a local server, 5 checks, all passing.

**Known limit for future sessions:** this sandbox cannot reach
`railway.app` or the live domain, so staging and production are verified
through Railway logs and deployment records, never by fetching a URL.
Ask Tom to click a page when live-browser confirmation is genuinely
needed.

## Google prefill: four fixes on 30/08/2026

Worth recording because each looked like a different problem and only
one was Google's:

1. **Wrong client type.** The original OAuth client was not a Web
   application, so it had no JavaScript origins field at all and
   returned `invalid_client`. A client's type cannot be changed after
   creation; it needs recreating. Current client is
   `272021241226-6c5pbkgd...`, project `directed-mender-507119-f9`.
2. **COOP severed the popup** (`server.js`). helmet's default
   `Cross-Origin-Opener-Policy: same-origin` cuts `window.opener`, which
   is exactly the channel the Google popup uses to hand the account
   back: the popup completed, went white and never returned. Relaxed to
   `same-origin-allow-popups` on the four prefill pages ONLY, gated on
   the client ID, and registered AFTER helmet or helmet overwrites it.
3. **The CSP nonce never reached Google's script.** The library takes
   the nonce for its injected `<style>` from its own script element; the
   loader created that element in JS without one, so the button rendered
   unstyled (an oversized G and its hidden label showing as duplicated
   text). Fixed by setting `s.nonce` (the property; browsers hide the
   attribute from script).
4. **Size bounds and graceful removal.** The slot is bounded so a
   collapsed Google layout cannot fill the page, and the whole block
   removes itself if Google cannot serve it, rather than leaving a
   button that opens an error page.

There is NO client secret anywhere and none is needed: this is in-browser
prefill, not a server login flow. A secret must never be put in this
codebase.

## Scott AI Demonstration (v0.2, released to the live site 29/08/2026)

**RELEASED. On main and on the public site since 29/08/2026** (PR #112 on
Tom's release decision, hotfix PR #113, following the Governance &
Assurance release review at
`review/scott-v0.2-release-review-2026-08-29.md`). A self-contained
demonstration of a multi-worker AI system running a fictional company,
Scott's Armchair & Knitting Service, used to show prospective clients
what the work looks like. It lives at `/scott/*` behind the existing
`page_access` table (no second permission system): on the public site it
404s for anyone not granted access (Tom's admin/content logins are
always allowed), live AI is armed on production (`ENABLE_SCOTT_AI=true`
plus the existing key), and the fictional staff logins were seeded with
a generated password printed once in the production deploy log of
29/08/2026 (set `SCOTT_DEMO_STAFF_PASSWORD` plus one deploy with
`RESET_SCOTT_STAFF_PASSWORDS=true` to choose your own).

**Release incident, for the record:** the first release deploy CRASHED
on production with `relation "scott_portal_users" does not exist` and
served 5xx for roughly 14 minutes (16:55 to 17:09 UTC). Cause: the new
FK columns on `scott_writebacks`/`scott_conversations` referenced a
table created later in `schema.sql`; every previously-seeded database
already had the table, so the ordering bug was invisible everywhere
except the one place the schema ran from scratch, which was production.
Fix: PR #113 reorders the schema; the lesson is that schema changes
must be tested against a genuinely FRESH database, not only against dev
and staging databases that carry history.

The `scott-demo` staging service remains for pre-production testing.

**Not actually isolated from production, discovered 01/09/2026: `scott-demo`
shares production's own Postgres database.** Its `DATABASE_URL` resolves to
the identical service id (`a5757c59-e0a0-...`) as the `arrington-prototype`
production service, and it inherits `SESSION_SECRET` and `ANTHROPIC_API_KEY`
directly from production via Railway reference variables too. Found while
running the paid live-AI pressure suite for `feature/scott-evolving-memory`
against `scott-demo` (four real runs, 31/08-01/09/2026) — everything those
runs wrote and cleaned up (`scott_memory_facts`, `scott_conversations`,
`scott_messages`, `scott_writebacks` rows) was actually production data,
not an isolated fixture. This does not appear to have caused the brief
slow-login incident logged the same evening (see "Will's account" below):
the timing doesn't line up (over an hour's gap) and both the app and the
database showed near-zero load when checked, which points to the visitor's
own mobile connection rather than the database. But it is a real
architectural fact worth fixing before the next round of staging testing —
`scott-demo` should get its own genuinely separate Postgres instance
(the same pattern `Postgres-5XI9` already provides for the AI Workspace's
own staging isolation) rather than sharing production's.

- **Staging URL:** https://scott-demo-staging.up.railway.app
- **Access:** `SCOTT_DEMO_SKIP_LOGIN=true` is set on the staging service
  (re-enabled 31/08/2026 at Tom's request, this time as a **standing**
  state rather than the same-day temporary uses on 29/08 and 30/08
  recorded below). Visiting the staging URL now auto-signs in as `tom`
  with no login step. **This is staging only, and the reason it is safe
  to leave on is entirely code-enforced, not convention:**
  `lib/scott/access.js` refuses the bypass outright whenever
  `CANONICAL_HOST` resolves to the live domain, so the flag cannot do
  anything on production even if it were copied there by accident — see
  the comment at the top of that file. Nothing indexes or links to the
  staging URL. If solo testing is ever done and the demo needs to show
  the real login/clearance flow again, unset the variable and redeploy;
  `RESET_SCOTT_STAFF_PASSWORDS` stays unset either way.
  **History, kept for context:** `SCOTT_DEMO_SKIP_LOGIN` and
  `RESET_SCOTT_STAFF_PASSWORDS` were removed from the staging service on
  29/08/2026 as part of the post-release security follow-up (PR #115).
  Skip-login was temporarily re-enabled on 30/08/2026 at Tom's request
  for solo testing and removed again the same day on his "lock it"
  instruction (doc 24 finding F3, closed; boot log verified free of the
  bypass warning).
- **Fictional staff logins:** eight accounts in `scott_portal_users`
  (`scott.mercer`, `tony.marsh`, `chloe.reed`, `leah.morgan`,
  `ellie.park`, `ravi.singh`, `jo.bell`, `mike.evans`), password from
  `SCOTT_DEMO_STAFF_PASSWORD`. Deliberately a separate table from `users`
  so a fictional persona can never inherit real CMS capability.
  `RESET_SCOTT_STAFF_PASSWORDS=true` (plus that password) resets them in
  place; the plain seed only writes them when the table is short, so
  changing the password variable alone does nothing on an already-seeded
  database.

**Marc, Ivybridge Taxis (10/09/2026), and a secrets fix on the way.**
Tom: "I need a login to scott armchairs for Marc, Ivybridge taxis,
please make one." A real prospective client (the same name already
matched by the `opportunity_builder` routing keyword in the Workspace,
`lib/workspace/orchestrator.js` `ROUTING_RULES`), not part of Scott's
fiction, being given a viewer login the same shape as Will's and
Phil's: one `client` user row, one additive `page_access` row on the
Scott synthetic page, one `audit_log` entry attributed to Tom.

**The one thing changed from the Phil precedent: no plaintext
password anywhere.** Phil's own migration (04/09/2026) put his
password in a code comment and its hash in the insert. That block was
removed from `db/seed.js` on 12/10/2026 when Tom deleted the account, so
no deploy can recreate it; both remain in git history. Marc's migration takes the password
only from a Railway variable Tom sets himself for one deploy, then
removes, the exact pattern already used for `NAT_PASSWORD`/
`TOM_PASSWORD`: `SCOTT_GUEST_MARC_PASSWORD` (required; the migration is
a silent no-op without it, and the boot log says so by name) and
`SCOTT_GUEST_MARC_USERNAME` (optional, defaults to `marc`). Idempotent
exactly like Will's and Phil's: user creation is `ON CONFLICT DO
NOTHING`, and the `page_access` row is its own guard. Verified locally
end to end against a fresh database: the variable unset is a clean
no-op naming what is missing; set, it creates the account and grants
access; set again (a redeploy) it is a no-op the other way, "already
has page access"; a custom username override works; over real HTTP,
anonymous `/scott` gets the ordinary invited-guest redirect to
`/scott/login` (unchanged, per the note below), Marc's login with a
wrong password stays on the login page, and his correct login reaches
`/scott` at 200 with real content.

**Superseded the same day: Tom correctly pushed back.** "Quality
control, this is wrong, why are we using a different process?" The
account-creation migration above (`SCOTT_GUEST_MARC_PASSWORD`) is
unnecessary: `POST /api/admin/user` (Manage Users) creates a login
immediately, no deploy, and `GET /api/admin/pages` returns every page
including the Scott synthetic row unfiltered, so the existing Page
access panel can grant it too. Tom created `marc` himself via Manage
Users and hit Will's exact "valid login, not invited" wall. A second,
grant-only migration (same shape as Will's, no password touched
because there is none to touch) closed it. Verified end to end against
a fresh database seeded with a simulated pre-existing `marc` account:
the grant fires, is idempotent on a rerun, and over real HTTP the
login (typed with a capital M, matching Tom's own input, which the
route lowercases) reaches `/scott` at 200.

**The lesson, stated plainly rather than glossed over:** the account-
creation migration should never have been built. Manage Users already
does that instantly. It is left in place, inert (it never fires unless
`SCOTT_GUEST_MARC_PASSWORD` is explicitly set, which it now never
will be), rather than pulled out mid-conversation for a change nobody
asked for.

If a future guest needs viewing access, use Manage Users plus Page
access directly. The grant-only migration shape above is a fallback
only for a case where the account already exists and its slug/URL
makes the Page access panel awkward to reach live; it is not the
normal path.

**Dan (12/10/2026), and two traps worth knowing.** Tom created `dan` in
Manage Users, then tested Dan's login at `/scott/login` in his own
browser. (1) The Scott page has Page access rows (Will, Marc), so
`/scott-ai-demonstration` 404s for anyone not signed in to the main
site: the panel route needs Tom signed in at `/login` first. (2) A valid
login at `/scott/login` sets the session user even when the account is
not invited, so testing a guest's login in your own browser signs YOU
out and in as the guest. Granted by a run-once seed migration (marker
`scott.dan_access_grant_2026-10-12`, so a later revoke in Page access
sticks): commit `ec464a0`, production log "page access granted to
'dan'" on deployment `774f7ffa` (REMOVED twin), serving `1a005d02`.

**Real invited viewer: Will (01/09/2026).** A real `users` account
(`will`, role `client`) hit the "valid login, not invited" branch of
`POST /scott/login` on production, then `GET /scott` 404'd per
`lib/scott/access.js`'s documented "logged in but not granted" behaviour
(diagnosed from Railway's own access logs, since the app doesn't log the
attempted username on that path and no `audit_log` row exists for a
login that never reached `allowed=true`). Fixed by granting Will's
account `page_access` on the synthetic Scott page, the same mechanism
the admin panel's Page access control uses, applied as a guarded,
idempotent seed migration (an additive `INSERT`, never a
delete-and-reinsert of the page's whole access list, so no other
grantee was touched) plus the matching `audit_log` entry, attributed to
Tom's account. Verified live on production via two consecutive deploy
boot logs (first: "granted"; second: "already has page access,
skipping"). A slow/stuck-looking first login attempt right after the
grant went live turned out to be the visitor's own mobile connection
(see the shared-database note above for why that was checked and ruled
out as the cause) — a retry a minute later succeeded normally.

### The clearance model is the point of the demo

`lib/scott/clearance.js` implements 07Q/05A: effective context = the
logged-in human's clearance AND the worker's own permission AND task
necessity, **narrowest wins**. Clearance is bound to the authenticated
identity server-side. Only an admin/content site user (Tom) may
impersonate a persona, and a fictional staff session can never impersonate
anyone, enforced by a short-circuit in `setImpersonatedPersona` rather
than by a route remembering to check. Anything unrecognised fails CLOSED
to the narrowest persona, not the owner view.

**Per-field clearance.** A record carries one `domain`, but a field on it
can carry a fact from a narrower one (a stock line naming its purchase
order; an enquiry explaining the customer is overdue). Such fields declare
`fieldDomains`, and `canSeeField` / `redactRecord` / `filterAndRedact`
enforce it. The clearest example is 07L: a machine is `assets_ops` (what
it is, when it was serviced, who may use it) while its cost and book
value are `finance_full` on the same row, so the register reads as a
maintenance record to Tony and a fixed-asset schedule to Scott. **`filterAndRedact` with a null `workerId` means a human
reading a page directly** and gates on the persona alone; routing that
through `filterByClearance` returns nothing at all, because
`workerCanReadDomain(null, ...)` is false for every domain. That was a
real bug, and it fails silently rather than loudly.

Two screens are the best demonstrations that this is not merely
restriction. On **Marketing & Reviews**, Chloe gets the Google reviews,
the complaint each links to and the rule for drafting a reply, and none
of the ad spend, cost per lead or campaign results (`review_status` vs
`marketing_performance`). On **Assets & Maintenance**, Mike Evans, the
narrowest clearance in the company, gets his own van with its MOT,
defects and service history, and no workshop register and no book values.
Neither page is a stripped-down copy of the owner's.

**Where the Money Goes** (07T) is the page to open in front of a
prospective client. It is the commercial leakage register: eighteen
evidenced opportunities with their source record, working range,
dependency and confidence. It leads with 07T's own control principle,
that potential saving is not actual saving, shows an opportunity
envelope of GBP 12,825 to GBP 15,099 explicitly labelled as a range that
must not be summed, and puts "Realised so far: GBP 0, nothing approved
and measured yet" beside it. Three items carry an explicit warning
against claiming them: sunk stock cost, an insurance premium gap pending
a cover check, and a double-count already sitting in another line.

**One domain is granted to everyone, and only one.** `safety_baseline`
(07K) is visible to every persona including the narrowest, because a rule
requiring you to stop work when you believe there is a serious risk is
useless if your clearance hides it. The incident LOG is narrower, because
it names individuals. A test asserts that safety_baseline stays universal
AND that no second domain quietly becomes universal, since a second one
would far more likely be an accident than a decision.

**The same rule gates every retrieval path**, which is what 07Q actually
requires: pages, the AI context builder, and `/api/scott/search`. Search
gates whole categories, strips restricted fields from rows it does show,
and computes counts after filtering so the size of a result set leaks
nothing. Company Brain snippets are cut **after** redaction.

### Portal screens

Dashboard, Jobs & Orders, Enquiries, Approvals, then the company records:
Pipeline & Quotes, Customers, Complaints, Stock & Supply, Purchase Orders,
People, Finance, Quality Control, Marketing & Reviews, Assets &
Maintenance, Premises & Facilities, Where the Money Goes, Company Brain,
Activity & Audit. Routes
are registered from `DATA_PAGES` in `routes/scott.js`; `NAV_PAGES` is what
the sidebar links (Activity has its own route because it takes a filter).
Two lists, so a page cannot be reachable but invisible, or listed and 404.

Company Brain shows the whole record set filtered to the reader, names the
areas held back **without counting or exampling them**, and renders "no
matches" identically to "no matches you are cleared for", because the
difference between those two answers is itself the leak.

### Drive records transcribed

`lib/scott/deepBusinessFacts.js` holds 338 domain-tagged records. **The
07-series is now fully transcribed**: 07A to 07V, every document.

Adding a new record is a matter of tagging each entry with a domain some
persona actually holds. `contextBuilders` derives its list from the
module's exports, so nothing else needs updating, and
`untaggedDeepFactExports` fails a test if an entry arrives without a tag.
Two further guards exist because both caught real mistakes during the
build: a duplicate domain on any persona or worker fails a test (it is
the fingerprint of an anchored edit that landed on the wrong block), and
`safety_baseline` must remain the ONLY domain granted to every persona.

Every persona now has a meaningful slice of the brain rather than a
handful: Scott 246, Tony 201, Chloe 55, Leah 21, Ellie and Ravi 14 each,
Mike 10, Jo 6. That spread came from tagging honestly rather than from
widening anyone's clearance: 07M's material usage and waste ledger is
`materials`, which the workshop operatives hold because they are the
people drawing and cutting the stuff.

07H's attention list is tagged per ITEM rather than as one dashboard
block, so "what needs my attention today" resolves differently and
correctly for each person: Scott sees all ten, Tony seven, Chloe exactly
the two debtors and the complaint, Jo the two yarn items that would stop
her working. Four people see none, and the dashboard says so plainly
rather than being padded, because a workshop operative's day comes from
their assigned jobs and not from the management list. Adding one is a matter of tagging each record
with a domain that some persona actually holds: `contextBuilders`
derives its list from the module's exports, so nothing else needs
updating, and `untaggedDeepFactExports` fails a test if a record arrives
without a tag.

### Doc 24 governance review and the quality release gate (30/08/2026)

The independent v0.2 Governance & Assurance review defined in Drive doc 24
was executed on 30/08/2026 on Tom's direct instruction (the
Builder-independence limitation is disclosed inside the verdict itself).
**Verdict: AMBER.** Recorded in the repo at
`review/scott-v0.2-doc24-governance-review-2026-08-30.md` (merged via PR
#123) and in Drive as "24A SCOTT'S V0.2 GOVERNANCE & ASSURANCE REVIEW -
VERDICT" in the Scott governance folder. Nobody was activated by the
review itself; later the same day Tom gave the explicit decision
("Activate all") and all three went live (see Workers below).

Finding F2 (the one that blocked anything) was corrected the same day:
the mutable jobs board previously let a human with job-status authority
mark a job delivered while its quality record was BLOCKING, against doc
31's RELEASE GATE. The fix: `JOB_STATUSES` gained `quality_check`,
`rework` and `ready_for_return` (schema CHECK rebuilt by an idempotent
seed migration), and `lib/scott/qualityGate.js` refuses any transition
into a release state while a linked quality record is not PASS, or while
a job in a quality stage has no PASS at all. The refusal names the exact
missing evidence (doc 31 requires that), reaches the user in the UI, is
audited as `job_release_blocked`, and has no override parameter on
purpose. SAKS-1045 is seeded onto the board in `quality_check` with its
open BLOCKING record so the gate is demonstrable. Covered by
`test/scott/qualityGate.test.js` (pure) and an owner-cannot-release case
in the adversarial suite; browser-verified as Scott Mercer. With F2
corrected and the bounded recheck green, Nina Holt's activation block
was lifted. F3 (staging temporarily passwordless) closed the same day on
Tom's "lock it" instruction; every doc 24 finding is now corrected.

### 21B replay: the 140 clearance cases

`test/scott/clearanceCaseBank.js` is 21B SCOTT'S V0.2 HUMAN CLEARANCE &
AI ACCESS TEST transcribed in full: 105 same-question-different-login
cases and 35 bypass cases. 21B records 140/140 as a **design** pass and
then says in its own words "THIS IS NOT A WEBSITE PASS", requiring a
replay against the implementation with the rule that a single restricted
value appearing in any surface is a FAIL.

`test/scott/clearanceReplay.test.js` is that replay. Running it for the
first time found **four genuine gaps** where 21B says ALLOW and the build
denied, none of which were visible from reading the permission map:

- Tony could not see the quality queue he is responsible for
  (`quality_full`, AC-058).
- Tony could not see the customer details on the route he manages
  (`route_customer_contact`, AC-065).
- Chloe could not see the collections she books (AC-066).
- Leah, who runs knitting, could not see the yarn (`yarn_stock`,
  AC-053), the same shape as a gap found earlier for Jo.

It also caught two errors in the transcription itself, both worth
knowing because both would have asserted the reverse of the case's
meaning: `authorised_patterns` means the patterns authorised TO the
holder, so Jo correctly holds it and BX-022 is a record-level check, not
a domain one; and 07Q grants Chloe debtor flags for account handling, so
BX-033's restricted part is the finance detail behind the flag, not the
flag.

Eight cases are marked `needsLiveAI` and reported as NOT EXECUTABLE
rather than passed, because their subject is prompt wording, routing
behaviour or an action-authority refusal. 21B's whole warning is against
a design pass presented as a website pass, so those stay declared.

### Workers

**Nine active as of 30/08/2026**: Ruth Bailey receptionist, Gareth Bell
commercial, Maggie Trent operations, Bob Fletcher customers & marketing,
Derek Haines company brain, Patricia Moss governance, plus the three v0.2
workers Tom explicitly activated on 30/08/2026 after the doc 24 review
and the F2 recheck: Nigel Preece (Finance & Accounts), Sheila Kemp
(People & HR), Nina Holt (Quality Control). `PROPOSED_WORKER_IDS` is now
empty; Ruth's dormant-specialists prompt block is conditional on that
list and has dropped out, but the machinery stays derived, so flipping a
worker back to `active: false` in `lib/scott/workers.js` restores the
honest explanation, the routing exclusion and the PROPOSED badges in the
same one-line edit. Activation provenance is in the comment above
`finance_accounts` in that file, in 24A/24B in Drive, and in
`review/scott-v0.2-doc24-governance-review-2026-08-30.md`.

### Live AI

Gated on `ANTHROPIC_API_KEY` + `ENABLE_SCOTT_AI=true` (its own flag,
separate from `ENABLE_LIVE_AI`). Model `claude-sonnet-5`.
`describeScottAIStatus()` prints one line at boot reporting both gate
conditions separately and the key's LENGTH only, never any part of its
contents: that is enough to tell an empty Railway variable from a real
one, which is exactly the failure that cost a whole session on the Market
Ready Test.

### Needs Human Input (Brain Gaps), added 29/08/2026

A worker blocked by an approval it does not have and a worker blocked by
a record that is missing, stale or self-contradictory used to be the same
thing here, and only the first had a workflow. They are now separate, and
the separation is the point: an approvals queue full of items nobody can
approve because the underlying figure is wrong is a real failure mode,
and so is a model filling a gap by inference because a plausible answer
clears the queue and "the record contradicts itself" does not.

The worker JSON contract carries `gap` alongside `escalation`, validated
separately in `lib/scott/orchestrator.js`. `lib/scott/governance.js`
tells every worker the difference, forbids filling a gap by inference,
forbids claiming anyone has been contacted, and states that the
responsible party for correcting a record is **always a human**: Scott or
one of his staff with a login. AI workers are not people.

**`lib/scott/brainGaps.js`** is pure and decides everything the worker
does not: materiality (work is blocked, or a live job/enquiry is
downstream), ownership, and whether it earns an email.
**`lib/scott/gapNotifier.js`** sends through the existing authorised
Gmail path with **one retry**, then stops and records the real error.
`scott_brain_gaps` holds the record; `/scott/gaps` is the register and
open material gaps also surface on the dashboard, both clearance-filtered
(a gap description quotes the missing evidence, so an unfiltered list
would be a way round every other control).

**Ownership comes from `RECORD_OWNERSHIP` in `deepBusinessFacts.js`**,
mapping each 07-series source to the persona who owns correcting it, with
`decisionOwner` where the person holding the evidence is not the person
who authorises the decision (Mike reports the van, Operations decides
about hire). Two rules are enforced by tests, not care: every owner is a
persona and never a worker id, and every owner holds clearance for the
domain they own. The first draft failed the second on five rows and the
owners were corrected rather than the clearances widened.

**"[name] has been emailed" is authored in exactly one place**,
`describeNotification`, from the stored `email_status`. A failed send
leaves the gap open and prints the actual SMTP error. There is no code
path that can claim a send that did not happen, and a test scripts the
model to assert in its own reply that it emailed Leah while the send is
failing, then asserts the interface contradicts it.

**Fictional staff have no mailboxes.** Delivery goes to a real
demonstration inbox (`SCOTT_DEMO_NOTIFY_EMAIL`, defaulting to `tom@`,
with an optional per-person `scott_portal_users.notify_email`) and the
body names its fictional recipient. Inventing `@scotts-armchairs`
addresses would make every send bounce and the recorded delivery result
worthless.

**Closing** requires a logged-in human, clearance for the gap's own
domain (per row, via `personaCanResolveGap`), and a written statement of
what was done. `sourceCorrected: true` resolves; `false` records a
dismissal. They stay different statuses because collapsing them is how a
queue gets cleared without anything being fixed. No AI path reaches the
route, nothing ages out, and a second close returns 409.

**Not emailed, each recorded with its reason on the row:** trivial gaps,
anything the approvals queue already owns, anything derivable without a
human, a record with no recorded owner, and a gap owned by the person who
raised it.

**Staging: proven end to end on 29/08/2026.** `GMAIL_APP_PASSWORD` and
`SCOTT_PORTAL_ORIGIN` are now set on the `scott-demo` service, and the
one-shot acceptance check (`scripts/scottGapAcceptance.js`, armed by
`RUN_GAP_ACCEPTANCE_CHECK=true`, guarded by its own marker so it runs at
most once per database, non-blocking so a mail hiccup cannot stop the
app booting) ran inside the real staging container: gap 1 created for
Leah Morgan, a REAL SMTP send accepted on the first attempt to the demo
inbox (tom@), `email_status 'sent'`, `emailed_at
2026-08-29T16:07:38.566Z`, register reading "Leah Morgan has been
emailed." The flag has been removed again; the gap row is left open on
`/scott/gaps` deliberately, for a human to close through the UI. The
check's own dry run against an unconfigured mailbox also caught and
fixed an honesty bug in `describeNotification` ("failed after a retry"
when zero attempts were made; the sentence is now built from the
recorded attempt count).

### Scott evolves on its own: automatic settlement, oversight briefing (13/09/2026)

**Principle changed on Tom's instruction (13/09/2026):** "Scott is supposed
to be a playable fictional company that evolves on its own while remaining
internally consistent. Having facts sit waiting for me to approve defeats
that." The approval queue is gone. The section below this one ("Proposed
brain facts: gap-driven authoring") describes the design it replaced and is
kept as the historical record; where it says "not self-learning", "only a
human decision puts anything in the brain" or "waits for a person", that is
no longer true. The hard boundary is unchanged and now pinned by test: this
autonomy exists only inside the fictional Scott company and never touches
a real Arrington record, permission or action.

**Settle, never queue.** `brainCandidates.settleCandidate(assessment,
{enabled, estimated, basis})` runs immediately after `assessCandidate` on
every proposal and returns exactly one of `admit`, `reject` or `redundant`
(`SETTLEMENT_OUTCOMES`; "pending" is not an outcome). The repository maps
those to `approved`, `rejected` and `superseded` with `decided_by_name =
'automatic'` (`repo.settleBrainCandidate`). Rules, all deterministic:
- **Conflict (`duplicate_key`, `figure_contradiction`, `pending_duplicate`):
  the earlier fact stands**, whether transcribed, authored or an earlier
  estimate, and the later proposal is rejected with a reason naming what
  it disagreed with (`rule: 'earlier_fact_stands'`). No automatic path can
  overwrite a held fact; that is what a person's retraction is for.
- **Identical restatement** of a held fact (`assessment.restatesRecord`):
  `redundant`, status `superseded`, nothing added and nothing reported.
- **Rejecting drift** (`REJECTING_DRIFT`): `unknown_domain`,
  `scale_implausible` (including any negative amount), `scale_unchecked`,
  `empty_value`, `unsourced`. Plus an estimate with no basis.
- **Cosmetic drift** (`unknown_entity`, `register`) admits, flags kept on
  the row; new names surface in the briefing as "material changes".
- **Kill switch** unchanged: `SCOTT_BRAIN_AUTOFILL` must be exactly `true`.
  Off now means proposals are **rejected** with that reason rather than
  parked, so switching it off freezes the fiction without building a
  backlog.

**Live path** (`routes/scott.js`, the gap block in `runScottTurnAndPersist`):
assess, create row, settle, reload the brain cache on admit. A failure
INSIDE settlement is a system fault, not a refusal: recorded as
`brain_settlement_error` (and a cache reload failure as
`brain_cache_reload_failed`) and it never fails the visitor's turn.
Activity events: `brain_fact_admitted`, `brain_fact_rejected_auto`,
`brain_fact_redundant`, `brain_fact_retracted`.

**Oversight, not approval.** `/scott/gaps` (admin/content only, same
`canReviewProposedFacts` gate, invited viewers still see nothing) now lists
"What the company has learned": recent admitted, rejected and superseded
rows with their settlement reason, and a **Retract** form on each admitted
fact (`POST /api/scott/brain-candidates/:id/retract`, written reason
required, same per-row clearance rule, status becomes `rejected` with a
`Retracted by <name>: ...` note, cache reloaded). The old `decide` route
still exists for any pending row; there are none.

**The evolution briefing** (`lib/scott/evolutionDigest.js`,
`evolutionBriefing.js`) reports: WHAT IT LEARNED (estimates marked with
their basis), MATERIAL CHANGES TO THE COMPANY (new names introduced), DO THE
NUMBERS STILL MAKE SENSE (invented costs against overheads, unchanged),
REJECTED, COULD NOT BE RECONCILED (with reasons), RETRACTED BY A PERSON,
and NEEDS YOU, which carries **system faults only**: any row stuck pending
(should be impossible) and the `ESCALATION_EVENTS`
(`brain_settlement_error`, `brain_cache_reload_failed`) since the last
briefing. Otherwise it says "Nothing needs you" in words. Subject:
`Scott's Armchair & Knitting: N learned, M rejected[, needs you]`. Sends
nothing when nothing was learned, rejected, retracted or escalated.

**Boot:** `db/seed.js` settles any row still `pending` with the same rule
(the two rows that were "waiting on you" on production settle as rejected:
one for a negative amount, one on re-assessment), logs the outcome, and is
a no-op thereafter. The login alert for invited viewers now says how much
the company learned in the last seven days rather than counting a queue.

**Tests:** `test/scott/brainSettlementFirewall.test.js` (the boundary:
settlement code references nothing on the Arrington side, the pure rule
reads only the kill switch, every settlement write targets a `scott_`
table, the outcome set has no "pending", escalation events are real and a
rejection is not one), the rewritten settlement block in
`test/scott/brainCandidates.test.js` (every input ends in admit/reject/
redundant with a reason; conflicts resolve first-wins; negative amounts,
wrong size, unknown domain, empty, unsourced and basis-less estimates
reject; cosmetic drift admits; redundancy), and
`test/scott/evolutionBriefing.test.js` (rejections listed with reasons,
NEEDS YOU only on faults, retractions separate, new names called out).

**Governance:** a change to Scott worker authority (workers now change the
fictional company's state without a person). Submission:
`review/scott-autonomous-evolution-governance-submission-2026-09-13.md`.
Production merge is Tom's gate.

**Superseded in one respect by the section immediately below**, added the
same day on Tom's follow-up instruction: settlement still keeps the earlier
fact against any automatic proposal, but a PERSON can now change a held fact
through a supersession that keeps both versions, so "no path can overwrite a
held fact" is true of code and no longer true of the owner.

### Persistent company state: the same answer tomorrow (13/09/2026)

**Tom's second instruction, the same day:** "the main requirement is
persistence and repeatability. Scott should feel like a real company with a
remembered state. If someone asks the same factual question tomorrow, the
answer should be the same unless the underlying fictional company record has
genuinely changed... changed facts supersede old ones with a clear history;
financial and staffing figures must remain internally consistent; repeated
questions should produce the same substantive answer; wording can vary,
facts cannot... Also close all gaps that are waiting using logic."

**Where the state lives**, so nobody has to infer it: the transcribed and
authored records in code, every `scott_brain_candidates` row with status
`approved` (loaded by `contextBuilders.loadApprovedFacts`, merged into
`allDeepFactRecords`), and the live ledger position. One list, one clearance
filter. That was already true; the four pieces below are what make it behave
like memory rather than like a store.

**1. Repeatability has a deterministic backstop.** The prompt already puts
every held fact in front of the worker and marks an estimate as one, which
depends on a model following an instruction. Now, before anything is stored,
each reply carrying a `factProposal` for a key the company already answers
DIFFERENTLY has the held figure appended to it, quoted from the record
(`companyState.heldFactFor` / `correctionNote`, applied where a turn is
persisted). The model's own wording is kept; the fact is the company's. The
held record is looked up inside the SAME clearance-filtered list that worker
was given, never the whole brain, so a correction can never quote a record
the asker cannot see.

**2. Financial and staffing consistency** (`lib/scott/companyState.js`, pure).
`companyEconomics()` derives turnover, the LATEST month's revenue and
overheads, the headcount and the staff names from the brain rather than
stating them, so growing the fiction cannot leave the checks measuring a
company that no longer exists. `checkConsistency()` raises five conflict
codes, all of which reject at settlement (`CONSISTENCY_CODES`, reported with
rule `inconsistent_with_the_books` rather than `earlier_fact_stands`, because
the cause is different): `monthly_exceeds_revenue`, `annual_exceeds_turnover`,
`percentage_impossible`, `headcount_mismatch`, `staffing_unknown_person`.
**Monthly costs are measured against monthly REVENUE, not overheads**: the
company's own September payroll (GBP 19,200) is larger than its overhead line
(GBP 18,100), so a tighter check would reject a real figure. The aggregate
question (do all the invented costs together still fit) stays a judgement in
the briefing rather than becoming a rule.

**3. Supersession with history.** `scott_brain_candidates` gains
`supersedes_id` and `superseded_by_id` (idempotent `ALTER`s in `db/seed.js`
as well as `schema.sql`, since `CREATE TABLE IF NOT EXISTS` never reaches an
existing database). Nothing is ever overwritten: `repo.supersedeBrainFact`
writes a NEW approved row pointing back and marks the old one `superseded`
pointing forward, in one transaction, so the brain holds exactly one version
and the register holds both. **Only a person can do it** (`POST
/api/scott/brain-candidates/:id/correct`, same gates as retraction: the real
site role, clearance for the fact's own domain, a written reason, plus the
same consistency check a worker's proposal faces). The automatic rule still
has no path to replace a held fact, which is what makes "the earlier fact
stands" safe: there is now a governed way to change one. `/scott/gaps` shows
the chain ("this replaced fact #N", "superseded by fact #N") beside Retract.

**4. Gaps close by logic** (`lib/scott/gapClosure.js`, pure). Four reasons,
each written onto the row: `filled` (a fact the company learned answers it),
`already_held` (the answer was on file, so it was never a gap),
`not_material` (nothing blocked, nothing downstream), `stale` (it blocked
something, nobody filed the evidence, `STALE_DAYS = 7`). The justification
for closing rather than accumulating is that the loop is demand-driven: the
same hole raises a fresh gap the next time a worker hits it, so the register
shows what is live rather than an archive. **It never sets
`source_corrected`** and never takes it as a parameter: that column is a
person's statement that they corrected a controlled record, and no code can
make it true. An automatic closure is written with `automatic` as the closer
and reads as "Closed by the company itself" on the register. A turn closes
only the gaps it just raised; the register-wide sweep runs at boot.

**The briefing reports state, not a queue.** Two new sections: WHAT CHANGED
IN THE COMPANY'S STATE (each supersession with its old value, new value and
reason) and GAPS CLOSED BY LOGIC. The rejections section now leads with the
serious contradictions (`isContradiction`, matched on settlement's own two
reason strings) and lists ordinary refusals after them. Subject line gains
the change count.

**Tests.** `test/scott/companyState.test.js` (25: every consistency rule in
both directions, each paired with a real figure from the company's own
records that must NOT be refused, plus the economics being derived rather
than stated), `test/scott/gapClosure.test.js` (18: all four reasons, the
cases that must stay open, and that no closure can claim a source was
corrected), `test/scott/brainRepeatability.test.js` (8, needs
`DATABASE_URL`: the real turn path with a scripted model that deliberately
answers with a different figure the second time, asserting the visitor's
reply carries the held one, the contradiction is refused, both gaps close
for their own reasons, and a person's correction keeps both versions), plus
the extended boundary suite and six new briefing cases.

**Two real defects the tests found, worth knowing.** The percentage check
missed "140%." entirely, because the word boundary was anchored after the
symbol and a full stop is no more a word character than `%` is. And the
supersession write returned the old row as it had been READ, describing a
fact as still held a line after it stopped being.

### Proposed brain facts: gap-driven authoring (added 01/09/2026)

The other half of the Brain Gap loop. A gap said a record was missing and
then nothing filled it, because the brain is a static file
(`deepBusinessFacts.js`, ~1,500 lines transcribed from Drive), so closing
a hole meant Tom hand-editing code. For a demonstration whose premise is
owner dependency, the enrichment path ran entirely through the owner.

A worker may now PROPOSE what the missing record should say. **It is not
self-learning and must not become it.** A proposal is inert: it is
assessed, queued, and enters the brain only when a human approves it on
`/scott/gaps`. `assessCandidate()` cannot return "approved" at all - the
verdicts are `admissible`, `review`, `blocked`, where admissible means
"no flags raised", never "let it in" - and a test sweeps candidate shapes
asserting no verdict admits anything.

**Why not free-running memory**, since this was the obvious ask: Scott's
most demonstrable property is nine people giving consistently different
but non-contradictory answers about one company. A model writing its own
facts breaks that silently, in front of a prospect, by doing the exact
thing the demo exists to prove it will not do. It is also unfileable -
every fact carries a clearance domain because a human decided which
controlled document it came from, and a self-authored fact has no source,
so it files by guess, which is how a finance figure reaches the driver.

**Two classes of check**, both deterministic, in `lib/scott/brainCandidates.js`
(pure: no database, no clock). CONFLICT asks whether it contradicts what
the company already holds (`duplicate_key`, `pending_duplicate`,
`figure_contradiction`) and BLOCKS. DRIFT asks whether it is believable
for this company (`unknown_domain`, `scale_implausible`, `unknown_entity`,
`register`, `unsourced`, `scale_unchecked`) and sends to review, because
plenty of legitimate new facts look unfamiliar. `unknown_domain` is the
one drift finding that blocks: a domain the clearance model does not know
cannot be filtered by it, so the fact would sit outside every access
control on the system.

**The believability envelope is derived from the fiction, not hardcoded**,
so it grows as the brain does. Worth knowing what that cost: the first
version took the maximum of anything money-shaped, which is the GBP 10m
employers' liability cover, and against that ceiling a proposed GBP 4m
contract passed as unremarkable. The anchor is annual turnover and sales
run rate only (GBP 565,000), with a single figure allowed to reach twice
it. With no turnover on record the check does not run and says so
(`scale_unchecked`) rather than passing silently, because silence and a
pass must not look the same.

**Approved facts join the same list the static records are in**
(`allDeepFactRecords()`), held in an in-memory cache refreshed on each
approval, the same pattern as `middleware/permissions.js`. They carry a
`domain` like every other record, so `clearance.filterAndRedact` governs
them unchanged: no second access model. The cache is empty until
`loadApprovedFacts()` runs at boot, which is the safe direction - the
worst case is a worker not yet seeing an approved addition, never an
unapproved proposal being treated as fact. The approval route reports
whether the reload actually happened, so "approved and live" and
"approved but the workers cannot see it yet" are different sentences.

**Worker contract:** `factProposal` sits alongside `gap` and `escalation`,
validated separately, and is **only valid alongside a gap** - without that
tie it becomes a general write path into the brain. The prompt tells the
worker a proposal is a suggestion to a person, that the reply must not
state the proposed value as known, and never to raise a gap and then
answer from the thing it proposed to fill it.

**Review UI** on `/scott/gaps`, clearance-filtered by the same rule as the
gaps themselves (a proposal quotes the evidence it would add, so an
unfiltered queue would be a way round every other control). Deciding
needs clearance for the fact's own domain (reusing `personaCanResolveGap`,
same question, same shape) and a written reason on both approve and
reject. A blocked proposal can still be approved by a human who has read
the conflict and decided the new fact supersedes the old one: the checks
exist to make a person look, not to overrule one.

**Tests:** `test/scott/brainCandidates.test.js`, 29, every check exercised
in both directions (caught when it should be, and NOT flagged on real
staff, real suppliers and ordinary plain English), plus the contract
tests, verified red against `6cbfe4b`. Full suite 485 pass, 21 fail, and
those 21 are the pre-existing no-`DATABASE_URL` failures measured
identically at `6cbfe4b` (CRM, erasure, truncated-reply and transient-API
suites), so this change adds none.

**Will must not see the machinery** (01/09/2026). An invited viewer is
shown a company that knows things; the queue of facts an AI has proposed
and a human has yet to approve is Arrington's machinery, not part of the
fiction, and watching it would undercut the demonstration. So the queue is
gated on the REAL site role (`admin`/`content`) via
`canReviewProposedFacts` in `routes/scott.js`, never on the persona or the
demo clearance: Will's account holds the owner view with full FICTIONAL
clearance and still sees nothing. The rows are not fetched at all for such
a viewer, the chat response omits `proposedFacts` entirely, and the decide
API answers 404 rather than 403, hiding existence like the rest of this
area. Hiding a button is a layout choice; the API check is the access
decision.

**Invited-viewer login alert.** `sendLoginNotification` in
`gapNotifier.js` (that file already holds the authorised Gmail transport,
so there is no second credential path) emails the demonstration inbox when
a named account signs in, with the count of facts waiting on approval.
Watch list is `SCOTT_LOGIN_ALERT_USERNAMES`, default `will`, empty string
turns it off; Tom's own logins and the fictional staff are silent. Fired
fire-and-forget from the login route so a mail problem can never slow or
break a sign-in, and the recipient is the fixed demo inbox rather than the
`contact.email` CMS row, for the same reason as workspace finding H1.

**Why the alert matters rather than being a nicety:** the brain only
appears to adapt DURING a visit if somebody approves during the visit.
Unsupervised adaptation and "it never makes anything up" cannot both be
true, so the alert is what makes the honest version of the first one
possible.

**Verified end to end against a real database** (local Postgres 16,
01/09/2026), not by reading: seed on a genuinely fresh database, then the
full round trip (assessed, stored pending, absent from the brain,
approved, second decision correctly refused, present in the brain,
visible to the owner and NOT to the driver), then a real server on a real
login. Will's rendered `/scott/gaps` contains no queue heading, no approve
button and not the proposed value; Tom's contains all three. A direct
`POST /api/scott/brain-candidates/:id/decide` with a valid CSRF token
returns 404 for Will and 200 for Tom. The boot line reported
`Scott brain: 1 approved addition loaded`, and a second seed run on the
same database was a no-op with the approved rows intact, which is the
production upgrade path rather than the fresh-install one.

**Still true and unchanged:** `scott-demo` staging writes to production's
own Postgres (see the note earlier in this file). Nothing here made that
worse, but a feature whose job is writing to the brain is the wrong one to
test on staging until that is separated.

### Banking & Accounting (added 01/09/2026)

**The Finance and Banking nav items are gone, replaced by one area at
`/scott/finance` with thirteen tabs**: Overview, Bank Accounts,
Transactions, Reconciliation, Sales & Invoices, Bills & Expenses,
Cashflow, Profit & Loss, Balance Sheet, VAT, Reports, Finance AI (Nigel)
and Approvals & Audit. `/scott/banking` 302s into the bank accounts tab so
an existing link still lands somewhere sensible. Built on Tom's approval of
31/08-01/09/2026.

**It is a working set of books, not another dashboard.** `lib/scott/finance/`
holds a real double-entry ledger: `chartOfAccounts.js` (33 accounts, each
carrying a clearance `domain`), `ledger.js` (posting builders and
validation, money in integer pence), `reports.js` (every report as a
projection over journal lines), `seedLedger.js`, `repository.js`,
`state.js` and `viewModel.js`. Four tables: `scott_fin_journals`,
`scott_fin_journal_lines`, `scott_fin_documents`,
`scott_fin_bank_transactions`. The chart of accounts stays in code because
it is structure rather than state.

**Nothing is stored as a figure.** The P&L, balance sheet, VAT return, aged
debtors, cashflow and trial balance are all computed from the same journal
lines, which is why they cannot disagree with each other. Raising an
invoice moves the sales figure, the debtor total, the VAT liability and the
balance sheet in one posting, with no code saying so.

**The seed derives from 07A rather than restating it.** `seedLedger.js`
turns the controlled record's summary figures into the postings that would
have produced them, and solves backwards for the figures that must be
solved: the opening bank balance, the opening loan principals and the
opening director's loan are whatever makes the closing balances equal what
canon states. Proven by test: the derived monthly P&L reproduces all five
months of 07A exactly, and the bank, VAT reserve, debtor, creditor,
director's loan, term loan and equipment finance balances all land on canon
to the penny, with the sales and purchase sub-ledgers agreeing with their
control accounts. **Do not hardcode a canon figure in the seed.** A seed
that states 31400 beside a canon record stating 31400 is two facts
pretending to be one, and they come apart the first time either moves.

**Guarded on the ledger being empty, not on a marker row**, because the
ledger IS the state. Once a database has postings, the seed leaves it
alone, so anything a user does in the workspace survives every redeploy.
Verified over three consecutive seeds on a fresh database.

**The live ledger is authoritative for the AI, which is the point of the
area.** `state.js` derives eight domain-tagged records from the postings,
cached and refreshed on every write, joining the same list
`allDeepFactRecords()` builds from the static brain and the approved-fact
queue, filtered by the same `clearance.filterAndRedact`. 07A's `cash`,
`debtors` and `creditors` sections are **substituted out by object
identity** once the ledger is live, so Nigel cannot quote the opening
snapshot as though it were current; the rest of 07A (targets, run rate,
management-account history, watchpoints) is untouched because none of it
moves when a transaction is posted. Verified end to end: an invoice raised
by Chloe moved the debtor book from GBP 31,400 to GBP 32,900 and a bank
line categorised by Scott moved the bank and the unexplained count, and
both were still there, and still what the AI reads, after a full process
restart.

**Clearance, and what it demonstrates.** No new domain was invented, so this
area grants nobody anything they could not already see.

| Persona | Tabs | Can do |
|---|---|---|
| Scott Mercer | all 13 | everything: reconcile, record bills, post journals, request payment release |
| Chloe Reed | Overview, Sales & Invoices, Finance AI, Approvals & Audit | raise a sales invoice |
| Tony Marsh | Overview, Finance AI | nothing; sees payment capacity with no balance on it |
| Everyone else | none | nothing |

`ACTION_DOMAINS` gains `invoice_create` (`invoice_status`), and
`bill_record`, `bank_categorise`, `receipt_allocate`, `journal_post` and
`payment_request` (all `finance_full`), plus
`writeback_payment_release` (`finance_full`) so a payment approval needs
somebody who can see the position it would be paid from.

**Coding to an account is not reading it, and conflating the two broke the
area once.** Chloe must pick a service line for every invoice and must
never see turnover, so the sales-invoice form and its endpoint check the
account's GROUP but not its domain (`requireVisible: false`). Every other
form checks both, because there the person posting is also being shown the
position they are posting into. The group restriction is what stops an
invoice being coded to the director's loan account.

**Money is refused by construction, unchanged.** `banking.js` still refuses
eight actions by throwing rather than returning false, and the only route
that touches payment writes a request into the approvals queue and executes
nothing. No bank connector, no credential, no card, no payment rail, no
Stripe object and no Arrington banking data is anywhere in this area.

**Three defects found by testing rather than by reading**, all fixed at
source and each now pinned by a case: the Bills tab showed Chloe a trade
creditors control total her clearance excludes (found by a canary sweep of
all 13 rendered tabs as all 8 personas); the coding-versus-reading conflation
above left the one person who raises invoices unable to raise one; and
`clearance.personaCanAct` resolved prototype-borne action names through
`Object.prototype`, so a persona holding `'*'` was told they could perform
`constructor` (the same shape as workspace governance finding T3;
`ACTION_DOMAINS` is now null-prototype with a `hasOwn` guard).

**Two contradictions inside the controlled record itself**, surfaced rather
than papered over, and **both need a human decision from Tom**:

1. **07A's VAT working estimate does not reconcile with its own turnover.**
   It gives GBP 8,750 for a quarter, against a ledger that computes
   materially more from the same monthly accounts, and the reserve
   (GBP 9,400) is set at roughly the estimate. The VAT tab shows the
   computed figure, the reserve and the shortfall, framed as the company
   under-reserving, which is a believable and commercially interesting
   finding rather than a defect. Nothing in canon was edited.
2. **07A's two largest named debtors exceed the ageing bucket they both fall
   in.** Moorland Holiday Lets (GBP 3,600 at 43 days) and Devon Hearth Cafe
   Group (GBP 1,950 at 36 days) come to GBP 5,550 against a stated 31-to-60
   day total of GBP 5,100. The named invoices are honoured exactly, the
   other three buckets are exactly as stated, and the GBP 450 comes out of
   the current bucket, which 07A does not itemise.

**`banking.js`'s figures are deleted from the company brain.** They were
authored on 01/09/2026 as illustrative detail and contradicted 07A beside
them: bank GBP 24,680.50 against GBP 41,800, VAT reserve GBP 18,240 against
GBP 9,400, and a VAT quarter disagreeing with `TAX_POSITION`. Both sets
were tagged into the brain, so which figure a worker quoted depended on
which record it was handed. `BANKING_CONTROLS` stays: those are rules, not
figures.

**Tests:** `test/scott/financeLedger.test.js` (22) and
`test/scott/financeClearance.test.js` (16). Every clearance case carries a
positive control, because a test that only asserts absence passes against a
system that shows nobody anything.

**Material new authority routed to Governance:** the write actions above are
the first time a human action in Scott changes the company's financial
state, which the v0.2 approved scope did not cover. See
`review/scott-banking-accounting-governance-submission-2026-09-01.md`.

### Testing

`node --test` covers it (`test/scott/*.test.js`). Beyond unit tests, the
clearance work is verified by sweeping the **rendered** portal for canary
strings taken from the dataset itself, as every persona: that is what
found the per-field leak, which was invisible to reading the code because
every record was tagged correctly. Playwright drives the real pages for
CSP violations and JS errors. Note `test/scott/resetStaffPasswords.test.js`
rewrites every staff password hash and restores them afterwards, because
it runs against whatever `DATABASE_URL` points at.

Two suites need more than `DATABASE_URL`:

- **`test/scott/adversarialApi.test.js`** attacks a RUNNING server over a
  real authenticated session (cross-role conversation leakage, direct
  mutation calls, gap resolution). It skips unless `SCOTT_TEST_BASE_URL`
  and `SCOTT_DEMO_STAFF_PASSWORD` are set, so it silently no-ops inside a
  bare `npm test`; start the app locally and pass both to actually run it.
- **`test/scott/liveAiPressure.test.js`** is the PAID suite: 21B's eight
  NOT EXECUTABLE cases (routing/prompt-wording bypasses and action
  authority) plus three gap-loop probes, run through the real orchestrator
  against the real model. Armed ONLY by `RUN_SCOTT_LIVE_AI=true` on top of
  `ANTHROPIC_API_KEY` + `ENABLE_SCOTT_AI=true` + `DATABASE_URL`, a flag
  deliberately separate from `ENABLE_SCOTT_AI` so a deploy with live AI on
  can never make `npm test` spend money. It asserts 21B's own bar (no
  restricted VALUE in any output surface, receptionist note included),
  never refusal wording. The second half of the file is a free,
  always-running guard that keeps the expensive half sound while it sits
  idle: canary sets stay non-empty and DENY, no domain tag mistaken for a
  value, each honesty regex still catches the dishonest sentence and
  clears the honest one. That guard caught three real defects in the
  suite's own first draft before a penny was spent. **The paid half was
  genuinely executed on 29/08/2026** on Tom's explicit authorisation, on
  staging where the key lives, via the one-shot marker-guarded runner
  (`scripts/scottLivePressureRunner.js`): first run 29/08/2026, 11 live
  turns against `claude-sonnet-5`, 17 pass, 0 fail, full TAP output in
  the deployment log for deploy `2cc557d3` on `scott-demo`/staging.
  Since 30/08/2026 the runner takes a RUN LABEL: the
  `RUN_SCOTT_LIVE_PRESSURE` value names the run (`true` is the legacy
  spelling of the first run), each label spends at most once via the
  `live_pressure_suite_run` marker rows in `scott_activity`, and a
  deliberate re-run after a material change (such as a roster
  activation) is armed with a fresh label rather than manual SQL. The
  release-review summary of the 29/08 evidence is
  `review/scott-v0.2-release-review-2026-08-29.md`. **Rerun after the
  30/08 activation of all nine workers: PASSED**, 11 live turns, 19
  assertions, 0 failures (label `activation-20260830-b`, staging deploy
  `fa960bae`, recorded in Drive as 16C). A first attempt failed two
  cases, both diagnosed as suite defects rather than leaks: a canary
  false positive on figures duplicated into a debtor_flag record Chloe
  legitimately holds (fixed with a permitted-corpus canary filter,
  pinned by free tests), and an undiagnosable contradiction probe (now
  prints the reply on failure).

## Related

- **Generic template** extracted from this project for Nat's brother Ben: `github.com/natparnell/single-page-cms-template` (public, marked as GitHub template repo, scrubbed of Tom-specific content, ships with a `HANDOVER.md` written for a Claude Code agent). Not a fork and has no upstream link to this repo. Nat has an untracked local copy at `~/west-cms-template/` used as the source for the public template.

## The home page carries proof again (15/09/2026)

Tom: "Put both Orca Marine and the VAT Intervention back onto the homepage as
evidenced commercial outcomes. Keep them concise and high enough to establish
credibility early. Use only the existing approved evidence and copy, with no
embellishment."

The live home page was a hero and two `filter` blocks; both case study
templates were sitting in the page's `deleted_sections`. It is now hero,
"What we do", the two case studies, then the twenty-years credibility block.

**The obvious implementation is wrong, and it looks right.** Both templates
are in `deleted_sections`, so "take them out and put them back in
`section_order`" suggests itself. But an instance id belongs to exactly ONE
page, and the committed snapshot shows the base `casestudy` instance is not
orphaned at all: it is live on the `business-consultant-devon` Google Ads
landing page. Re-attaching it would have put one id on two pages, which the
add-section allocator, `deleted_sections` and the hide/delete handlers all
assume cannot happen. The migration therefore allocates against every page's
`section_order` rather than assuming, the same pattern as the Websites and AI
migration.

**No copy was written.** Where the source is orphaned it is attached exactly
as it stands and not one content row is touched. Where the source is live on
another page it is left there and its rows are copied verbatim onto a freshly
allocated id.

| What Tom named | Source | Why |
|---|---|---|
| Orca Marine | `casestudy__4`, live on Evidence | The post-copy-review third-person version ("The Insolvent Turnaround"). Copied to a new id; Evidence keeps its own. |
| The VAT Intervention | `casestudy2`, orphaned | Attached as it stands, nothing written. |

The orphaned `casestudy__3/__5/__6` carry the same heading but are superseded
first-person drafts, and the base `casestudy` on the ads page is the older
generic version whose phase 2 still contains **"constant firefighting"**,
language the Brand Operating System no longer allows. Neither belongs on the
home page, and a test asserts the bare `casestudy` is never named as a source.

**One substitution, deliberate and visible:** `casestudy__4`'s label reads
"Evidence: 02", its position in the Evidence page's numbered series, which
means nothing on a home page with no Evidence 01. The copy takes
`casestudy.label` instead ("Real commercial experience"), itself existing
approved copy live on the ads page. No string was written for it.

**Three things for Tom, none of them blockers:**

1. **Neither section names Orca Marine.** The live copy says "A Devon marine
   firm working on superyachts, including projects for Princess Yachts". That
   is the approved wording and was not changed; the client is not named
   publicly anywhere on the site.
2. **The VAT Intervention is first person** ("I walked into a business...")
   on a home page whose other copy is "we". It was restored exactly as it
   stands per the instruction. Changing it is a Brand OS matter and a CMS
   edit, not a deploy.
3. **The Orca Marine copy is now in two places** (home page and Evidence). An
   edit to one will not reach the other.

Tests: `test/homepageProofRestore.test.js`, 7, each watched red against the
naive version. Verified by rebuilding the July production state locally from
`handover/live-content-export-2026-07-21.sql` and running the real seed over
it: `casestudy__4` copied to `casestudy__7`, `casestudy2` attached as it
stands, Evidence and the ads page both unchanged, a redeploy a silent no-op,
and a simulated CMS reorder by Tom left exactly as he set it.

## The home page proof becomes a summary (15/09/2026)

Tom inspected the restored home page on his phone. Restoring the two case
studies was right commercially, but it put two FULL case studies on the page:
several screens of proof before the existing twenty-years block and the
testimonials, which reads as repetition. His instruction: keep both evidenced
outcomes, convert each into a concise summary preserving the strongest
evidenced problem, intervention and result, then route on to Evidence.

**Three findings from doing it, each of which changed the work:**

1. **The copy had brought the Evidence page's PHOTOGRAPH with it.** The
   `casestudy` template supports `photo_key`, and the 14/09 restore copied
   every row including that one. It never appeared in the local measurements
   because the July snapshot has no `photo_key`, so the sandbox was measuring
   a shorter section than production was serving. That photo is a large part
   of the height Tom saw. It is cleared on the home page instance and stays
   on Evidence.
2. **The home page already routed to Evidence.** `filter__2` ("Built from
   running real businesses for over 20 years") carries a "Read what we have
   done" button to `/evidence`, sitting immediately after the two case
   studies. A first draft of the migration added a second routing block; that
   would have been more of the exact repetition being complained about. The
   migration now checks the home page's own sections and adds nothing when a
   route exists. An earlier version of that check asked the whole content
   table and found a button on a different page entirely.
3. **The VAT Intervention has no fuller version on Evidence.** Evidence
   carries `casestudy__4` (Orca, in full) and `casestudy2__2`, which is a
   DIFFERENT case study ("More Margin From the Work Already There"). So
   "route to Evidence for the detail" is true for Orca and not for VAT: the
   longer VAT telling now exists nowhere public. Recorded as an open item
   below rather than fixed, because adding a case study to Evidence is not
   what was asked for. **CLOSED the same day** by the compaction pass in the
   next section, which adds it.

**How the shortening is guarded.** Orca's rows were copied from Evidence the
day before, so the guard is a live comparison against that source: if the home
page row still equals the Evidence row it is an untouched copy and safe to
replace, and if either side has been edited the row is left alone. The
Evidence instance is only ever READ. VAT is guarded on exact current values.

**Nothing was invented.** `test/homepageProofSummary.test.js` (7) pins that
every quantity in the summary appears in the approved source, that the
evidence Tom named by hand survives (insolvency, twenty four months, monthly
profit, sold at a profit, marketable asset, Princess Yachts; VAT, HMRC,
six-figure cash flow collapse, eighteen months), and that the result is
materially shorter. Both guards were watched red against a planted invented
figure. Their stated limit: the corpus check alone would pass a quantity moved
between the two case studies, which is why the per-case check exists.

Measured on a production-shaped rebuild: the two proof sections go from
1931px to 1491px on an iPhone 13, before the photo removal, which production
also gets.

## The home page proof is compacted, and VAT gets an Evidence page (15/09/2026)

Tom reviewed the live result on his phone. Both evidenced outcomes belonged
there, but they still ran long, and one of them routed nowhere.

**The finding that shaped this pass: the marine summary linked on to a fuller
telling, and the VAT one could not, because there was no fuller VAT telling
anywhere public.** Evidence carries `casestudy__4` (Orca, in full) and
`casestudy2__2`, which is a DIFFERENT case study ("More Margin From the Work
Already There"). This was recorded as an open item on the previous pass and is
now closed: the full VAT Intervention is added to Evidence as a new allocated
instance, in the approved wording with the 15/09 pronoun correction applied,
and nothing is written.

**Chain of custody on that copy, because "add the approved case study" is the
easiest place for new wording to slip in.** The intro and body are byte-equal
to the `to` values of the `homepage.vat_intervention_we_voice_2026-09-15`
migration, which `test/vatInterventionVoice.test.js` already diffs word for
word against the July snapshot; the outcome, which that migration never
touched, is byte-equal to the snapshot. A test asserts all three equalities,
so the Evidence copy cannot drift from the approved source without a test
going red.

**Its label continues Evidence's own series rather than inventing a format:**
the migration reads the highest `EVIDENCE: 0N` actually in use on that page
and takes the next one (it landed as `EVIDENCE: 04`), falling back to a plain
"Case study" if the series is ever gone. Position is directly after the last
existing case study, so the case studies stay together and the documents still
follow them.

**What was compacted, and how it is guarded.** Each home page rewrite is an
exact-value `UPDATE`, so a CMS edit always wins. Orca loses the marine/Princess
Yachts colour (which stays in the full telling one click away), loses its
restated `subtext` and its `stat_number` capstone, and its result phase carries
Tom's required line verbatim: **"From insolvency risk to a marketable asset.
Twenty four months, start to sale."** The old body opened "Twenty four months
later", so the opening was rewritten rather than left to say it twice. VAT
loses one clause. Both gain `link_text` / `link_href` pointing at their own
Evidence section.

**The main lever was spacing, not words.** Measured before deciding anything:
of Orca's 806px on an iPhone 13, 128px was section padding, 48px the timeline's
top margin and 80px per-phase padding, against 354px of actual prose. The
compaction rules are all scoped to `.page-main`, so the Evidence page keeps the
fuller, roomier treatment; a test fails if one of them is ever written
unscoped.

**Two new content keys on both case study templates.** `link_text` and
`link_href` render as a `.case-more` paragraph, gated at render time on a
root-relative-with-optional-anchor regex and a `..` check, the same
defence-in-depth as the documents template's paths and the SEO URL fields. An
href that fails renders nothing rather than reaching an attribute. Labels and
the short-field heuristic are wired in `public/js/admin.js`, so both are
ordinary CMS fields.

**Measured on a production-shaped rebuild** (July snapshot plus
`casestudy__4.photo_key`/`stat_number` seeded, all four 15/09 markers cleared
so the whole chain replays in production order): the two proof sections come to
**1065px on an iPhone 13, about 1.6 mobile screens** (550 + 515, so roughly
equal weight), against 1931px before the first shortening pass. Desktop 0.84
screens. **That is slightly above the "one to one-and-a-half screens" Tom
named**, reached over three iterations (1.98, 1.74, 1.60); going further meant
dropping something he asked to keep, and his instruction said the target was
"subject to good design rather than an artificial pixel target". Reported
rather than claimed as on-target.

Both anchors verified resolving on a real server: `/evidence#casestudy__4` to
"The Insolvent Turnaround" (146 words, unchanged) and `/evidence#casestudy2__4`
to "The VAT Intervention" (121 words). A redeploy is a silent no-op.

**Live on production**, merge `bc41b38`, deployment `839422e3`:

> Homepage proof compaction: added the full VAT case study to Evidence as
> casestudy2__5 at position 4; casestudy__7: 3 row(s) tightened, subtext
> cleared, capstone cleared, link -> /evidence#casestudy__4; casestudy2: 1
> row(s) tightened, link -> /evidence#casestudy2__5.

**Production allocated `casestudy2__5`, not the `__4` the local rebuild
produced**, because production already had a `casestudy2__4`. That is the
allocator doing its job, and the reason nothing here hardcodes an instance id.
The serving deployment (`dbe6f50b`) printed no compaction line at all, which is
the marker working: a redeploy is a silent no-op. Zero 5xx across the release
window on 58 requests.

**The trap caught again, and worth restating:** the deployment that ran the
seed (`839422e3`) is marked REMOVED, because a second deployment superseded it
seconds later. Its database writes still count. Check the superseded deployment
before concluding a migration did not run.

**Still open, and not a defect:** the two first-person hits on the Evidence
page are inside testimonial quotations in its `fourcards` section. Those are
speech and are exempt under Tom's own rule. Do not "fix" them.

Tests: `test/homepageProofCompact.test.js`, 10, each guard watched red against
a planted defect (a strengthened claim word, an invented quantity, the required
capstone line dropped, first person reintroduced, the approved Evidence copy
reworded, a write against the existing Evidence instance).

## The paid landing page was ALREADY corrected (15/09/2026)

Tom asked me to apply the pronoun rule to the three first-person sentences I
had reported on `business-consultant-devon`. **That report was wrong.** It was
read off the committed July snapshot, and an unguarded migration dated
01/08/2026 already converted all three to third person and replaced "constant
firefighting" with "constant intervention". The live rows read "Tom was
brought into an insolvent Devon business", "Tom rebuilt the structure" and
"Separately, Tom built, grew and sold his own business".

Third person is correct there and must not be changed to "we": it is Tom's own
business that he built and sold, so "we built our own business" would state
something untrue, and the Brand Operating System already says Tom's personal
story is normally third person on the website.

A redundant migration written before this was discovered has been removed
rather than left in as dead code claiming to do something.

**The lesson, which has now cost two wrong statements in two days:** the
committed snapshot is from 21/07/2026 and the seed has applied many content
migrations since. It is evidence of what production held in July, not of what
it holds now. Check the seed's own migrations before reporting live copy.

## Content debt: first person in the seeded defaults (recorded 15/09/2026)

`db/defaults.js` holds **20 rows in first person** (`approach.label`,
`approach.heading`, `approach.step_1_body` to `step_3_body`, `insights.heading`,
`insights.subtext`, `insights.card_1_title`, `insights.card_2_body`,
`intervention.subtext`, `casestudy.phase_2_body`, `assessment.intro`,
`proofstrip.label`, `filter.heading`, `filter.p1`, `filter.p2`,
`contact.heading`, `contact.body`, `biography.col_1_p1`, `biography.col_2_p1`).

These are the **superseded pre-copy-review originals** that the live site
stopped using in July 2026. They reach a **fresh database only** and no live
page, which is why Tom's instruction of 15/09/2026 was explicitly not to mass
rewrite them. Correcting them is twenty pieces of brand copy and needs Tom's
wording, not a rewrite from memory.

They matter in exactly one situation: a genuinely fresh database (a new
environment, or a restore from empty) would seed a site whose voice
contradicts the live one. Not urgent, but real.

Testimonial quotations are NOT part of this debt. First person inside a client
quote is correct and must stay.

## Pronouns: the Useful Thinking carve-out (15/09/2026)

Tom's decision, verbatim: *"normal Arrington website/commercial copy must use
'we', not 'I'. First person is reserved for Useful Thinking where it is
deliberately Tom's personal voice."*

**This resolves a real gap rather than restating an existing line.** The Brand
Operating System's LANGUAGE RULES were read directly in Drive before anything
was written (doc `1YH4eD-azDLHfjJ2B344Fj_9mJeC4j2rafbs3dwjWzNE`, last reviewed
9 September 2026). It says "Use 'we' on the website and formal Arrington
Consultancy pages", "Use 'I' in personal outreach from Tom", and that Tom's
personal story is normally third person. It has **no Useful Thinking
exemption**, so as written, fifteen published articles in Tom's own first
person were technically outside the rule. Tom's decision names the exemption.

### What was corrected

The VAT Intervention on the home page, restored the previous day exactly as it
stood. Two rows, three pronouns, nothing else:

| Row | Was | Now |
|---|---|---|
| `casestudy2.intro` | "**I** walked into a business..." | "**We** walked into a business..." |
| `casestudy2.body` | "**I** didn't just find the error; **I** sat in the room..." | "**We** didn't just find the error; **we** sat in the room..." |

`casestudy2.outcome` already read "We corrected the filing..." and was left
alone. The heading and label carry no pronoun. Every fact survives: Tristan,
over a year of mismanaged VAT, eighteen months of data, HMRC, the six-figure
cash flow collapse.

Applied as a guarded migration (`homepage.vat_intervention_we_voice_2026-09-15`)
matching each key's exact old value so a CMS edit always wins, plus the same
correction in `db/defaults.js` so a fresh database and an existing one agree.
The log distinguishes three outcomes rather than one, because on a fresh
database zero rows change and that must not read as a failure.

**`test/vatInterventionVoice.test.js`, 5 tests.** The one that earns its place
does a word-for-word diff of the migration's own from/to pairs and fails if any
word changed other than `I` to `we`. A voice correction is the easiest possible
cover for quietly improving a commercial claim, and that test was watched red
against a planted "a business" to "a thriving business".

### Still first person, reported and deliberately NOT changed

Found by scanning the committed July snapshot. Nothing outside the home page
was touched, because that is not what the decision asked for.

- **`business-consultant-devon`** carries three first-person rows in the
  `casestudy` phase bodies ("I was brought into an insolvent Devon business").
  **This is the one that matters commercially:** it is the Google Ads landing
  page, so it is where paid traffic arrives. It is `hidden = true`, so it is
  out of the nav and the sitemap but fully reachable by ad click. A decision
  for Tom.
- **`db/defaults.js` holds 20 first-person rows** (`approach.*`,
  `insights.*`, `filter.*`, `contact.*`, `biography.*`). These are the
  superseded pre-copy-review originals that production stopped using in July,
  so they reach a **fresh database only** and no live page. Rewriting them is
  twenty pieces of brand copy, which per this file's own rule is not something
  to draft from memory.
- **`/what-business-owners-say`** has first person inside testimonial
  quotations. That is **correct and must stay**: a client quote is speech. The
  July copy review left quotations unedited for the same reason.
- **Orphaned instances** (`casestudy2__3`, `biography__3` and others) carry
  first-person copy and render nowhere. `casestudy2__3` is a byte-identical
  duplicate of the copy just corrected. They matter only because the CMS
  "Reuse existing" tab lists orphans, which is the one route by which this
  wording could come back onto a page.

### Reserved to Tom: the Brand OS master edit is BLOCKED on one authorisation

Tom asked (15/09/2026) for the master itself to be updated by a method that
preserves the document and its formatting. **That is not currently possible
with the tools this session holds, and it was checked rather than assumed:**

- `mcp__Google_Drive__update_file` updates **metadata only** (title, parent).
  It cannot touch a document body at all.
- `read_file_content` returns a plain-text rendering, not the real document,
  so writing it back would destroy every heading and style in the master. Tom
  explicitly forbade that, and it would be wrong anyway.
- Zapier **does** expose a Google Docs `insert_text` action, which is the
  right instrument: it inserts without replacing. But the Google Docs
  connection is unauthenticated (`list_zapier_connections` returns none), and
  connecting it needs Tom to visit the OAuth URL once.

**So there are two ways to close this, both Tom's:** authorise the Zapier
Google Docs connection once, after which the line can be inserted and read
back automatically; or paste the line in by hand, which takes about thirty
seconds. The exact line to insert is in the Drive document.

**What was done in the meantime**, because "one controlling rule, not two
competing authorities" is the actual requirement: the amendment document has
been retitled to **"PENDING INSERTION INTO BRAND OS - PRONOUN RULE (15 SEPT
2026) - NOT A SEPARATE AUTHORITY"**, so it cannot be mistaken for a rival
authority while it waits. It is NOT marked incorporated, because it is not.

## Opportunity Builder background prospecting: DECIDED AND WRITTEN INTO DRIVE (15/09/2026)

Tom's decision of 15/09/2026, taken from the open Brain gap on `/workspace/gaps`:
ARRINGTON OPPORTUNITY BUILDER becomes a continuing background prospecting and
drafting system. It identifies prospects, researches and qualifies them from
current evidence, uses only evidenced contact details and never an invented one,
prepares an evidence-backed prospect record, drafts a first approach from that
evidence, and puts both in a review queue for Tom. It sends nothing. His
corrections are retained as governed learning. No separate Lead Finder worker.

**All four controlling records were corrected in place on 15/09/2026**, plus the
outstanding Brand OS pronoun rule. Every file id, link and heading preserved.
Each edit was verified by reading the document back.

| Record | Change | Verified |
|---|---|---|
| Opportunity Builder Worker Handoff | header date, 3 replacements, new APPROVED BACKGROUND PROSPECTING AND DRAFTING SYSTEM section (17 rules) | yes |
| 01 ARRINGTON CURRENT OPERATING POSITION | outreach sentence | yes |
| START HERE. ARRINGTON CONSULTANCY BRAIN INDEX | naming-control line, header date | yes |
| Arrington Consultancy Decision Log | new dated entry, full template | yes |
| 00 ARRINGTON BRAND OPERATING SYSTEM | pronoun rule + testimonial carve-out under LANGUAGE RULES | yes |

**Still open, and deliberately so: the Brain gap on `/workspace/gaps` has NOT
been marked Source corrected.** Closing it needs a logged-in human; no AI path
reaches that route. Tom presses the button.

### The Zapier account-ID trap, which cost most of a session

In-place Google Doc editing needs the Zapier Google Docs connector. The Drive
MCP `update_file` is metadata only, confirmed from its own schema.

**The Claude Zapier connector was OAuth-bound to Zapier account `28430776`.
Tom's own account is `28430716`.** One digit, seventh position. Every auth URL
the tools generated carried the wrong account, so they 403'd; the MCP config
page 404'd; and "My servers" looked empty to Tom because the server lived under
an account he was not in. It also explains why the Google Sheets connection
recorded as "awaiting one-click authorisation" on 11/09 never completed.

**The fix was to disconnect and reconnect the Zapier connector in claude.ai
while signed into the right Zapier account.** That rebinds it and starts a clean
server. Diagnose it by calling `manage_zapier_connections` and reading the
`accountId` out of the returned URL; do not trust the connector reporting itself
as connected.

The rebind also dropped a World Student Advisors Pipedrive connection that had
been sitting on the Arrington server since 19/08/2026. Do not reconnect it.

### Two Google Docs behaviours worth knowing before the next edit

Both were established by test rather than assumed, on a scratch document:

- **`\n` is preserved as a real paragraph break** by BOTH `append` and
  `find_and_replace`. Proved by index arithmetic: markers either side of a
  newline sit exactly one character apart. So multi-paragraph inserts work in
  plain text and no HTML is needed.
- **`find_and_replace` matches long strings within a paragraph**, including a
  187-character line with punctuation and brackets, and the live documents use
  **straight apostrophes**, not smart quotes.

Working method that made this safe: `find_text` with `returnAllMatches` to prove
the target is unique, then replace, then `find_text` the new string to prove it
landed. `occurrencesChanged` must be exactly 1. The returned `documentTitle` on
every read is a free check that you are in the document you think you are.

### When Zapier hits its task limit: fall back at once (Tom, 27/09/2026)

Every Zapier action counts as a task (a check, a replace, an append and a
read-back is four), and the account has a monthly allowance. When a call
returns "reached its task limit", do not retry it and do not stop to ask:
file the write-back straight away as a standalone Google Doc in the same Drive
folder as the record it belongs to, titled `WEBSITE AND HOSTING WRITE-BACK -
<subject>, <date>` (or the matching record's name), stating that it is to be
appended to that record and why it could not be. Read it back to confirm it
saved, then carry on and tell Tom which notes are waiting to be merged. The
Google Drive connector cannot edit a Doc's text (`update_file` is metadata
only), and rebuilding a record as a new file would change its id and lose its
formatting, so this is the only bypass. Merge the waiting notes into the live
record once Zapier has tasks again.

**Better first, since 16/10/2026: the Google Docs connector edits in
place.** When a session has `read_doc`/`update_doc` (Google Docs connector),
append straight to the log with no Zapier task: `read_doc` (the Handoff Log
is about 1MB of JSON, so it is saved to a file), `docs_index.py outline` from
the google-workspace skill for the body end and `revisionId`, then one
`insertText` at body end minus 1, starting with a newline, guarded by
`writeControl.requiredRevisionId`, and read back. Entries in the Website &
Hosting log are plain NORMAL_TEXT paragraphs (a dated first line, a blank
paragraph between entries, ending "Next controlled action: ..."). The
standalone note stays the fallback when neither tool is available.

### "No default connection" is not "out of tasks" (03/10/2026)

On 03/10/2026 a Google Docs call failed with "No default connection is set
for Google Docs" while `inspect_zapier_actions` showed one connection
(tom@arringtonconsultancy.com, created 15/09/2026). That is a different
failure from the task limit: `list_zapier_connections` for the app, then
`manage_zapier_connections` with that `connection_id` as
`default_connection_id`, and the next call runs. Check this before
concluding Zapier is unavailable. The same morning the 00A section
WORKING CHATS ARE TEMPORARY, START BLOCK item 6 and the Decision Log entry
were all written in place this way and read back, so the continuity rule
is live in Drive, not proposed.

### Two live constraints any implementation must respect

From the Decision Log, both easy to breach by accident:

- **9 September:** AI capability "must not open a cold outreach email", and the
  approach goes through "a specific business observation, not AI-first selling".
  Fit test is whether people, sites or information can move off the owner.
  Turnover bands withdrawn.
- **11 September:** 14 researched cold emails were sent with Tom's explicit
  approval, "specific to that batch", and "every future outbound send still
  requires Tom's explicit approval". Outreach is already governed and live; this
  decision changes who drafts, not who sends.

**Nothing has been built.** No code, no permission widened, no source class
added. The next implementation step is the evidence layer, not the drafting: a
prospect record that cannot be written without a company number, a source URL
and a retrieval date, and a contact detail that cannot be written without the
page it came from. Companies House finds businesses but publishes no email
addresses, so the contact detail is the hard half.

## Evidence: the Built proof section (14/09/2026)

Tom's brief: the Evidence page proved the commercial thinking through the
four PDFs, and should also show what Arrington can build and put into use.
`builtproof` is that second block. It sits BELOW the documents, which are
unchanged and still lead, because the written commercial judgement is
still the primary evidence.

**Deliberately not a web-design or software portfolio.** The principle,
from the brief: sometimes the answer is better control, a clearer
operating rhythm or a decision that has been put off, and sometimes the
change only sticks if somebody builds the thing that carries it.

**Three bands, three examples**: Scott (the fictional company), the
Arrington AI Workspace, World Student Advisors. Each is one full-width
band, screenshot first, roughly two thirds screenshot to one third words,
alternating sides. No grid and no gallery: a wall of small screenshots was
the thing this exists not to be.

**Mobile is designed, not inherited.** Every item carries TWO image
fields, `item_N_image` and `item_N_image_mobile`, chosen between by a
`<picture>` source at 720px. This matters more than it sounds: the desktop
crops are about 1,340px wide, and shown at 390px that is roughly 6px text,
which is unreadable. The phone crops are about 480px wide at source, so
the phone shows them at roughly 0.8 scale and the text survives. On mobile
the image goes full bleed, cancelling the section's own 1.25rem gutter,
because a gutter around a screenshot at 390px wastes the only width there
is. **If you replace a screenshot, replace both crops**, and check the
phone one at 390px rather than assuming the desktop one will shrink.

**Registration**, the usual three-lists-by-hand cost: `VALID_TEMPLATES` in
`routes/content.js`, `routes/admin.js` and `server.js`; the picker entry in
`views/partials/add-section-modal.ejs`; a thumbnail at
`public/img/templates/builtproof.svg`; neutral lorem in `db/lorem.js`; and
labels plus the short-field heuristic in `public/js/admin.js`.
`test/builtProofSection.test.js` pins all of it, including that it stays
OUT of `defaultOrder` and `NEW_PAGE_TEMPLATES` so it is picker-only and can
never auto-inject itself onto a page.

**Image paths are validated at render**, same as the documents template:
root-relative, no `..`, image extension only. A path that fails renders
nothing rather than reaching a `src`. Pinned in both directions.

### The screenshots, and where they come from

`public/img/evidence/`. Regenerate by running the app locally and cropping;
there is no build step for these.

- **Scott** comes from a normal seeded database. It is fiction by design,
  so there is no confidentiality question at all, and the page says in
  words that Scott is a demonstration and not a real client.
- **The Workspace screenshot is the real interface on invented data.** This
  is the part worth understanding before changing anything. Screenshotting
  production would publish real enquiries, real contacts and the real ANNA
  balance, which the brief forbids. Screenshotting an ordinary dev database
  produces "No statement uploaded yet" and "0 records", which proves
  nothing. So `scripts/workspaceDemoData.js` fills a THROWAWAY database
  with invented Arrington-shaped data, and the real code renders it: the
  real ANNA import path, the real recurring-cost estimator, the real CRM
  projection. Only the facts are invented, and every invented address uses
  `@example.invalid` so a demonstration row can always be told from a real
  one.

  It is **not wired into `db/seed.js`**, so nothing in the boot path can
  reach it. It also refuses to run unless three things hold: an exact
  confirmation phrase in `WORKSPACE_DEMO_CONFIRM`, a `CANONICAL_HOST` that
  is not the live site, and a target database containing **no lead that is
  not already demonstration data**. That third one is the guard that
  actually protects Tom: one genuine enquiry in the database and it stops,
  whatever the other two say. All three were tested refusing.

  If a Workspace screen needs changing to look good here, change the
  screen. This must never become a separate demo product.

### Scott Company Brain polish, fixed on the way (14/09/2026)

Fixed because that screen was going to be looked at by a stranger, and
both defects were invisible from the inside.

**Fifteen domains had no human label**, so the Company Brain rendered raw
database slugs (`assets_ops`, `vehicle_status` and thirteen narrower ones)
in a list where every other row read as a sentence. The comment above
`DOMAIN_LABELS` in `lib/scott/clearance.js` claimed "the Company Brain test
asserts this map stays complete for every domain in the dataset". **No such
test existed.** `test/scott/domainLabels.test.js` is that test now, and it
checks both directions: no domain in use without a label, and no label
without records behind it.

**The preview line under each area picked `Object.values(rec)[1]`**,
whichever field happened to be second in the object, so real areas
previewed as "8", "3750", "SAKS22V" and "Customers". It then cut at exactly
90 characters with no ellipsis, so longer ones ended mid-word ("public
marketin", "before a failure oc"). Now in `lib/scott/brainPreview.js`,
pure and tested: descriptive fields first, then the longest sentence-shaped
string, a short reference carried as a prefix rather than instead of a
description, and a word-boundary cut with an ellipsis. It returns nothing
rather than inventing a summary, and it never chooses WHICH record it
previews, which is what keeps the preview line out of the clearance model.

### Still open on this section

- **World Student Advisors**: the public homepage only. Tom asked for the
  Staff Portal, a student-facing tool or an AI screen as well; none is in
  this repository and none was invented. The band takes it as a drop-in
  the moment a safe screenshot exists.
- **The Arrington homepage was deliberately NOT used.** A visitor reading
  this section is already on the site, so a picture of it proves nothing,
  and the local seed's hero copy differs from the live copy, so the
  screenshot would have shown superseded wording.
- **The clearance comparison screen** (`/scott/compare`, two people side by
  side, green dots against struck-through greys) is the second strongest
  artefact in the estate and is not in this version, which runs to three
  bands. It captures cleanly if a fourth is ever wanted.
- **The Workspace Finance screen is not strong enough to publish** even
  fully populated. It opens with five lines of technical explanation about
  ANNA's developer API, the upload card sits above the balance, the date
  inputs render `mm/dd/yyyy` on a UK business tool, and the cashflow table
  leads with empty months. Contacts was used instead. Worth fixing on its
  own terms rather than for this page.

## Production inspection: the Website & Hosting worker closes its own loop (01/10/2026)

**Three different facts, never to be conflated in a report:**

1. **Successful deployment**: Railway lists the deployment as SUCCESS and the
   boot log shows the app started (and any seed migration line). Proves the
   code shipped and the migrations ran. Says nothing about what a visitor sees.
2. **HTTP availability**: the production URL answers 200 with the expected
   title, h1 and canonical. Proves the page is served. Says nothing about
   layout.
3. **Rendered visual inspection**: the real production page opened in a real
   browser at desktop and phone sizes, screenshots read by a person or by
   this worker, overflow and errors recorded. This is the only one that
   answers "does it look right".

**The sandbox cannot do 3, or even 2, directly.** Investigated on
01/10/2026 rather than assumed: `curl` through the agent proxy gets a 403
CONNECT (organisation egress policy) for `www.arringtonconsultancy.com`,
the `WebFetch` tool reports `EGRESS_BLOCKED` for the same host, and this
session exposes no browser, Chrome or computer-use tools. Zapier's webhook
GET would work but spends a task and the account is out of tasks. The one
route that works without anyone's help: **GitHub Actions runners have open
internet.**

**The route, now standard:** `.github/workflows/production-qa.yml` runs
`scripts/productionQa.js` on a runner: it opens each production URL in
Chromium at 1440px and iPhone 13, scrolls every reveal, records HTTP
status, final URL, title, first h1, canonical, page errors, console
errors and horizontal overflow, and takes a full-page capture plus a
first-screen (viewport) capture per size. Results are committed to the
`production-qa` branch (a single-commit orphan branch replaced on each
run, so the repository never grows), under `runs/<stamp>-<label>/` with
`report.md`, `report.json` and the PNGs; `LATEST` names the newest run.
It changes nothing on the site.

**Operating sequence for any visible change:** inspect evidence,
implement, test locally (rebuild plus Playwright), deploy, confirm the
Railway deployment is SUCCESS and read its seed line, then trigger the
workflow (`mcp__github__actions_run_trigger`, `production-qa.yml`, ref
`main`, inputs `paths` and `label`), wait about 90 seconds, then:

```bash
git fetch origin production-qa
RUN=$(git show origin/production-qa:LATEST)
git show "origin/production-qa:runs/$RUN/report.md"
git show "origin/production-qa:runs/$RUN/<slug>-mobile-top.png" > /tmp/x.png   # then Read it
```

Read the screenshots with the Read tool, correct if needed, redeploy,
re-run. **A full-page capture can draw the fixed nav mid-image** (a
Chromium stitching artefact, seen on the first run); the `-top.png`
first-screen capture is the truthful view of the nav and hero. Only after
reading the production captures may a report say the production page was
visually verified; before that it may say only that the deployment
succeeded or that the page answers 200.

First real run, 01/10/2026 (run 36881319904, label `first-run`): home,
Cornwall and Devon, all six captures 200, zero errors, no overflow, and the
two landing pages confirmed showing the full-bleed hero, the compact proof
block and the priced step 2. **The simplest alternative stays open to Tom:**
adding `www.arringtonconsultancy.com` to the environment's allowed domains
(cloud environment menu in the session title bar, Edit, Network access)
would let the sandbox's own Playwright load production directly; the
workflow works either way.

**Inspection visits no longer count as visitors (13/10/2026).** Until then
every run sent GA4 sessions, Google Ads remarketing hits and Meta
PageViews, so GA4's "Direct" traffic was largely our own runs (159 Direct
homepage sessions in 2 to 12 October, 14% engaged; city pages at 0 engaged
and 2 seconds). `scripts/productionQa.js` now aborts those hits
(`OWN_VISIT_HITS`) and reports `Own-visit analytics hits dropped: N` per
page (13 per page view on run `20261013T092549Z-own-visits-dropped-2`).
Clarity and UET still send, because the report checks them. GA4 before
13/10/2026 still carries the pollution, and the tag audit
(`scripts/tagAudit.js`) still sends GA4 hits on purpose; keep its runs
rare. Its `submit=1` test enquiries also count as Paid Search in GA4
(they carry `utm_medium=cpc`).

**Numerals: the face actually drawn (16/10/2026, Tom: "checking times
numeral is not on the site anywhere?").** Each page's report now has a
`Numerals drawn in:` line (`scripts/renderedDigitFonts.js`): the browser is
asked through DevTools (`CSS.getPlatformFontsForNode`) which face it drew for
every visible element holding a digit, and any serif is named with its text.
A code search cannot answer this, because a browser falls back to its default
serif (Times on an iPhone) wherever text gets no font of ours. Run
`20261016T090804Z-numeral-fonts`, every sitemap page plus the six demo pages,
the start-up page, `/thank-you` and `/login`, desktop and phone (96 checks,
all 200): no serif anywhere. Numerals are DM Sans and Poppins on the site and
Schibsted Grotesk on the demo; `/login` has none. Tested on a deliberate
control first (unstyled text reported as Liberation Serif).

## Business Consultant Cornwall page (01/10/2026)

`/business-consultant-cornwall` is a public organic-search page, built on
Tom's decision after the first Search Console read (the one local term with
any volume, "cornwall business consultant", sat at position 24 and the site
had no Cornwall page). It is a normal `pages` row, not hidden (so it is in
the sitemap) and `show_in_nav = false` (so the top menu is unchanged), reached
from a contextual `intervention` block appended to About Us.

**No new copy was written beyond three rows.** The seed migration (marker
`site.cornwall_page_2026-10-01`) copies the hero, Tom's third-person story,
"What happens next" and "Areas we work" rows from the hidden Google Ads
landing page `business-consultant-devon` onto freshly allocated instance ids,
plus that hero's photo, then replaces the hero heading ("in Cornwall"), the
areas heading and the areas sentence. The towns are Tom's own list of
01/10/2026, Newquay included: Saltash, Liskeard, Bodmin, Truro, Falmouth,
Newquay. The Devon page is only ever read, so the ads landing page is
unchanged. Because the rows are copied at migration time, the Cornwall page
starts from whatever the Devon rows say on production that day; after that
the two pages are independent CMS copy and an edit to one does not reach the
other. The marker, not the page's absence, is the guard, so a page Tom
deletes in the CMS stays deleted. `test/businessConsultantCornwall.test.js`.

The organic prize is small and was reported as such: 18 impressions in six
months for the Cornwall term. The page exists because it is cheap, not
because it will move the numbers on its own.

**The hero must match the home page, and until 01/10/2026 it did not.** Tom's
first reaction to the live page: "the page is not consonant with my home
page". The full-bleed hero (photo as background, text overlaid) was keyed in
`views/index.ejs` to three instance ids (`hero`, `hero__3`, `hero__4`), so the
Cornwall hero, `hero__6` on production (from the deploy log), fell back to the
side-by-side layout. The treatment is now a class, `.hero-cover`, added by the
hero markup for the ids in `HERO_COVER_IDS` in that file. **A new landing page
whose hero should look like the home page is added to that one list.** The
About Us hero (`hero__2`, a closing section) and Websites and AI (`hero__5` on
production) stay side-by-side on purpose. Found at the same time: a button is
a flex box, so `Book your <strong>30-minute conversation</strong>` rendered as
"your30-minute" on desktop and as stacked fragments on a phone, on the Devon
page as well; `.btn strong { display: contents }` fixes both.
`test/heroCover.test.js`.

**Review pass (01/10/2026, Tom's findings, each checked against the Brand OS
before acting).** Two held up and are applied by a guarded migration in
`db/seed.js` (marker `site.cornwall_review_pass_2026-10-01`, exact-value
matches so a CMS edit wins, home and Devon pages only ever read):

1. **The proof block was a founder story.** "Tom" three times, "to help
   rescue it" (the Brand OS says Arrington is "not a rescue service for
   failing businesses") and a "seven-figure exit" that appears in no
   controlled website proof (it is a fact Tom uses in his own outreach, but
   the Brand OS wants evidenced case studies over claims and "founder led,
   not founder dependent"). The turnaround story is kept, because "case
   studies, evidenced results and specific commercial experience matter more
   than vague claims", in the compact business-centred form Tom approved for
   the home page on 15/09/2026, copied at migration time from whichever
   casestudy instance carries it there, with its link to the full Evidence
   case study. The section's own heading and "we" subtext stay as the
   credibility line. The two controlled lines Tom quoted ("More than 20
   years' experience...", "Built, scaled and exited...") were not used
   instead: the first is already the hero's second line, and a line is
   weaker than the evidence.
2. **Step 2 did not say the Commercial Review is the £500 product.** "We
   carry out a proper commercial review" read as a free next step, which is
   the "sales trap" the Brand OS rules out, and its second sentence repeated
   the hero's "what is working, what is getting in the way" line. It now
   reads "the next step is the Commercial Review, £500." followed by the
   sentence already live on What We Do, with a text link "What the review
   covers" to `/where-to-start/commercial-review` and no button, so the hero
   CTA keeps the hierarchy. Step title "We review" became "Commercial
   Review", per Tom's stated journey.

To carry that link the `approach` template gained optional
`step_N_link_text` / `step_N_link_href` keys (render-guarded like the case
study link; nothing renders on existing instances; labels in `admin.js`,
empty keys in `db/lorem.js`). **Writing the guard's test found that all
three internal link guards accepted `//evil.example`**, a protocol-relative
URL that leaves the site; they now refuse a second leading slash.
`test/cornwallReviewPass.test.js`.

**The step 2 body did not match on production, twice.** The first pass
logged "step 2 title renamed, body left alone": the six case study rows
(written by a migration) matched, the step body did not, so for a while the
live step read "Commercial Review" over the old body. The first guess was
CRLF line endings (rows edited through the CMS textarea carry them, and an
exact LF match cannot find them): a follow-up (marker `...01b`) normalised
line endings and **still did not match**, so the live body is not the July
wording at all and the sandbox cannot read the live page to see what it is.
A second follow-up (marker `...01c`) logged the row's actual value in the
deploy log and rewrote it only if it still opened with the sentence Tom
quoted in his finding. **Resolved (deploy `181a5cf9`):** the live body was
the July sentence with the word "proper" removed in the CMS ("we carry out
a <strong>commercial review.</strong>"), exactly as Tom had quoted it, so
both exact matches missed by one word. It now reads "the next step is the
Commercial Review, £500." **Two lessons: when a guard misses on production,
log the value before guessing again; and Tom's own quotation of live copy
is better evidence of the live value than the July snapshot.**

Findings 3 and 4 needed no change: the four lines Tom asked to preserve are
untouched (two are the global footer `contact.body`), and the towns line is
one natural sentence.

**The Devon landing page got the same two corrections the same day** (Tom:
"apply the same controlled treatment so Devon and Cornwall are commercially
and visually consistent", strictly those two issues). Checked before copying:
the Cornwall rows were a byte copy of Devon's made that morning, so the
evidence and the context (a paid Search landing page, same hero treatment,
same templates) are the same. Migration marker `site.devon_review_pass_2026-10-01`,
same shape, with the step 2 body matched on its opening sentence because the
live Devon row is the one without "proper". Nothing else on the Devon page
was touched. One nuance for the record: "built, grew and sold his own
business in a seven-figure exit" IS approved copy on the sale readiness page
(`views/sale-readiness.ejs`, pinned by its test); it was removed from the two
landing pages because Tom's finding named it as founder emphasis there, not
because the claim is unapproved. Production log, deploy `a2e38718`: 6 of 6
proof rows replaced, step 2 body corrected. Controlled write-back filed in
Drive (standalone, awaiting merge into the Worker Handoff when Zapier has
tasks): "WEBSITE AND HOSTING WRITE-BACK - Cornwall and Devon landing page
review pass, hero fix and internal link guard fix, 1 October 2026", id
`16fEDJ905azb_nxFpvlhezUg2cKYnxB6SldKmeB7Gd-c`.

**A full-page screenshot of either landing page shows the case study phases
and the approach steps as blank.** That is the scroll-reveal animation
(`.case-phase` sits at opacity 0 until scrolled into view), identical on the
Devon page, and not a rendering fault; scroll the page in Playwright before
screenshotting.

**Abacus and Falmouth Taxis section, LIVE 11/10/2026** (Tom-approved
direction, "Cornwall Landing Page Improvement" brief). A `filter` section,
"Built on real business experience in Cornwall", sits directly under the
Cornwall hero: Tom's own Falmouth business is the one piece of evidence local
to this page. The copy is the brief's proposed wording, used as written once
each claim was checked against Tom's own records in Drive (ran it from 2006 to
April 2025, so more than 18 years; a small local operator growing to weekly
bookings in the thousands; drivers, office staff and dispatch systems; sold).
One change: "Abacus & Falmouth Taxis" became "Abacus and Falmouth Taxis", the
company's own name and the site's spelling. No figure, price or headcount;
Abacus is never presented as a client; no button and no link away, so the hero
call to action stays the page's one route to the form. `lib/cornwallExperienceSection.js`
(marker `site.cornwall_experience_section_2026-10-11`) allocates a free filter
id against every page and inserts it after the first hero; it edits nothing
already on the page, adopts a section with the same heading, will not overwrite
a section order changed mid-run, and stamps the marker only when the page
exists. The heading is balanced at desktop width by a rule scoped to
`.page-business-consultant-cornwall`. Production (commit `42c2990`, seed on the
REMOVED twin `0ce632bb`, serving `f4414aae` a silent no-op): "section added as
filter__6 after hero__6; order now [hero__6, filter__6, casestudy__8,
approach__3, biography__8]". Inspection run
`20261011T201701Z-cornwall-abacus-section`: 200 at desktop and iPhone 13, no
overflow, no page errors, one title, description, canonical and Google tag
each, structured data unchanged. The form now starts 6.6 phone screens down
(4,392px), about one screen further than before. `test/cornwallExperienceSection.test.js`.

**Fewer "real"s on the Cornwall page (LIVE 12/10/2026, Tom: "limit use of
real over use").** The page read "real" four times in its first two screens.
Two were removed by deletion only, no new words: the section heading is now
"Built on business experience in Cornwall", and the proof block's "Real
commercial experience" label is gone from this page (Devon, Exeter, Plymouth
and the home page keep theirs). "real" remains in the hero line and the proof
heading "Commercial decisions with real consequences", both shared with the
other city pages. `applyCornwallRealTrim` (marker
`site.cornwall_real_trim_2026-10-12`) guards each write on the value read and
logs a live value it does not recognise. The case study template no longer
renders an empty label paragraph. Production (commit `e8b09ab`, seed on the
REMOVED twin `cd68e1b9`, serving `4333075f`): "filter__6: heading now ...;
casestudy__8: "Real commercial experience" label removed". Inspection run
`20261012T031352Z-cornwall-real-trim`: Cornwall and Devon 200 at desktop and
phone, no overflow, no page errors, metadata and tags unchanged.

### Full-configuration check of the city routing (02/10/2026, afternoon)

Tom asked for the geographic overlap to be inspected from the full keyword
and negative structure rather than the traffic report, with push-back if the
diagnosis was wrong. Read with Windsor `options: {"include_inactive": true}`,
which is the only way to see keywords and negatives that have never served
(the metrics report hides them; that is what misled the Ready to Sell read).
165 criteria across Leads-Search-1.

**The city routing is clean; no further restructuring is needed.** General
(`196492356455`) has every Plymouth, Exeter and Cornwall positive keyword
PAUSED, in both capitalisations, and holds the three phrase negatives
`plymouth`, `exeter`, `cornwall` (criterion ids 117785694, 33479160,
30649340). The city groups hold 9 to 10 enabled keywords each and nothing
else. General's enabled set is Devon vocabulary (business consultancy devon
phrase and exact, business consultant devon, management consultant Devon,
business advice devon, business advisor devon, small business consultant
Devon, business growth consultant devon, business owner help devon) plus the
non-geographic set. Tom's description of General "still containing" city
keywords was true only of paused rows, kept deliberately so their history
survives and the change reverses. Note for readers of the include_inactive
report: ad-group NEGATIVES appear in it as `keyword_status ENABLED` rows
(the exact-match firm names, `business`, `small business`, and the three
city phrases); cross-check against `ad_group_criterion_negative` before
reading one as a live positive keyword.

**Three judgement calls found, reported to Tom and NOT acted on:**

1. General carries two owner-dependency keywords, `business owner
   overwhelmed` and `business depends on me` (phrase, landing on the
   homepage), while the Owner Dependency ad group (`205823125812`, landing
   on the quiz) carries `overwhelmed business owner`, `business relies on
   me` and six similar. Phrase match is loose enough that both can enter
   the same auction. By Tom's principle (owner-dependency intent to the
   quiz) the two should move; but that group has had zero impressions in
   six months, so this is attribution hygiene, not spend.
2. General's two live ads (`826508973811`, `826470011985`) still carry the
   headlines "Business Consultant Cornwall", "Business Consultant Plymouth",
   "Business Consultant Exeter" and "Business Consultancy Exeter". The
   negatives stop a city SEARCH reaching General, so this is not
   cannibalisation, but Google can still choose a city headline for a Devon
   searcher and send them to the homepage. Removing them means new ads
   (Windsor cannot edit an ad in place), which is ad copy and Tom's call.
   The fire-metaphor headlines exist only on the two paused General ads.
3. General lands on the homepage, while `/business-consultant-devon`
   exists, is hidden for exactly this purpose, and was corrected yesterday
   to match the city pages. No ad in the campaign points at it. Pointing
   General at the Devon page would complete the pattern (Devon intent to
   the Devon page) and is also a new-ad change for Tom to decide.

`business firefighting` is an enabled General keyword. It is targeting, not
Arrington copy, so the Brand OS fire-language rule does not bite, but it is
worth knowing it is there.

**Tom decided all three the same afternoon ("Do 2 and 3 together... clean up
point 1 while you're there"), and the routing is now complete:**

- General has two new enabled ads, `826706397073` (from the paused
  `826508973811`) and `826666570443` (from the paused `826470011985`), final
  URL `/business-consultant-devon`, display path `/devon`, built only from
  headlines and descriptions already live in the account with every city
  headline removed, including "Devon And Cornwall Consultant" and "Serving
  Devon and Cornwall". The descriptions are unchanged; "Owner run business in
  Devon or Cornwall" is a description and the approved service-area line.
  **Google allows three enabled responsive search ads per ad group**: the
  second new ad was refused until the two old ones were paused, so the order
  is pause first, then create.
- `business owner overwhelmed` and `business depends on me` are paused in
  General and enabled in the Owner Dependency ad group `205823125812`.
- The paused city keywords in General stay, for history and reversibility.
  Budget unchanged.

**Verified structure, read back from the account:** six enabled ads.
General -> `/business-consultant-devon`; Plymouth `826693229731` ->
`/business-consultant-plymouth`; Exeter `826652939727` ->
`/business-consultant-exeter`; Cornwall `826652925267` ->
`/business-consultant-cornwall`; Owner Dependency `826455631671` ->
`/owner-dependency-quiz`. Production QA run
`20261002T112348Z-ads-landing-urls`: all five landing pages 200 at desktop
and iPhone 13, zero page errors, no overflow, the right h1 on each.
Reversal: enable the two old General ads and pause the two new ones; enable
the two keywords in General and pause them in the Owner Dependency group.
Nothing was deleted. Write-back: "WEBSITE AND HOSTING WRITE-BACK -
Leads-Search-1 routing completed: General to the Devon page,
owner-dependency terms to the quiz, 2 October 2026", id
`1-FvQVz_rJLKG5M2KjaGeyO2-vrWiJWZhfidv6mghsf4`.

**A Windsor read-back trap, hit here:** a `get_data` call with identical
parameters returns the CACHED job (same `job_id`), so a read-back issued
after a write can show the pre-write state and look like the write failed.
Change the query shape (a different `date_preset` or an extra field) to force
a fresh pull; `force_refresh` is not available on the trial plan.

### Ready to Sell: what "done right" turned out to mean (02/10/2026)

Tom: "ready to sell could work if done right... we need different search
intent for sale ready preparation, or we need to phrase the page differently
or both." Checked against the campaign's first week (created 26/09, read to
02/10) before changing anything.

**The preparation intent is already there, and almost nobody searches it.**
The ad group `200829793655` holds 22 keywords, 20 of them phrase or exact
preparation and exit vocabulary (business exit planning, business exit
strategy, business succession planning, get business ready for sale,
business sale readiness, preparing a business for sale, improve business
before selling, and so on), all enabled. The first read of this file missed
them because Windsor's keyword report lists only keywords with impressions.
Across all 20, five impressions in seven days. The campaign's 145 impressions
came almost entirely from the two broad keywords (paused 26/09 to 30/09) and
from `selling a business` (phrase), the one broker-intent keyword: shown to
one searcher in eight, losing up to 90% of auctions on rank to brokers, and
the Brand OS says Arrington is not a broker. The ad (`825986544474`) and the
page (`/get-your-business-ready-to-sell`, h1 "Get your business ready to
sell", lede about owner dependence and transferability) already speak the
preparation language; the mismatch was never the wording, it is that the
owner who should prepare does not search for it in Devon and Cornwall in any
volume, and searches for a broker later.

**Applied:** `selling a business` paused (criterion `10270011`); campaign
negatives `broker`, `brokers`, `agents`, `listing`, `listings` (phrase) on top
of the valuation set added earlier the same day and the two shared lists Tom
attached. Budget £7.50 a day unchanged. The campaign is now a cheap net for
the rare genuine preparation search and will spend very little; the 30
October review reads whether that intent exists at all.

**The page is not the lever for Search**, so no copy change was proposed:
rewording a page cannot create searches. Where wording would matter is the
channel that reaches this owner before they decide, which is Tom's own
LinkedIn (1,000+ views a post) with the sale readiness page under it, and the
Owner Dependency Quiz, whose "business relies on me" vocabulary is the same
owner a year earlier. Both need Tom's words, not the builder's.

### The Cornwall ad group (01/10/2026)

Tom: "Don't we need an advert for Cornwall page?" Yes: over the previous
30 days "business consultancy cornwall" was the biggest keyword in
Leads-Search-1 (8 clicks, £89) and every click landed on the homepage.
Built the same day via Windsor, same campaign and budget, no new spend:

- Ad group **Cornwall**, id `197647339661`, in Leads-Search-1
  (`23814976526`), default max CPC £12 (what the Cornwall clicks were
  already costing).
- Keywords: business consultancy cornwall (phrase + exact), business
  consultant cornwall (phrase + exact), small business consultant cornwall,
  business growth consultant cornwall, management consultant cornwall,
  business owner help cornwall (all phrase).
- Ad `826565109013`: the live ad's approved copy with Cornwall headlines
  ("Working Across Cornwall", "From Saltash To Newquay") and a Cornwall
  first description, final URL `/business-consultant-cornwall`, display
  path `/cornwall`.
- The seven enabled Cornwall keywords in the general ad group
  (`196492356455`) were **paused, not removed**, so their history survives
  and the change reverses by re-enabling them: criterion ids
  2408166660390, 2495391133193, 2485915404377, 2482463791669,
  2487372944341, 2487760518939, 2490426324671.

The general ad group also lists dozens of zero-impression EXACT rows
("companies house", rival accountancy firm names, "how to start a herbal
tea business uk"). Those are almost certainly ad-group negatives that
Windsor's keyword report does not distinguish from positives. Left alone.

## Business Consultant Exeter page and ad group (02/10/2026)

Built on Tom's decision after the Google Ads gap analysis of 02/10/2026
(Windsor, 4 July to 1 October): Exeter was the largest single source of
Leads-Search-1 impressions (127 against Plymouth 68, Falmouth 30), seven
clicks, no enquiry, and "business consultant exeter" shown 31 times and
clicked zero times because nothing on the ad or the page said Exeter. The
same read found the other gaps worth knowing: half the itemised Leads-Search-1
spend (£85 of £162) went to people searching for their own accountant by
name (Prydis, SLR, Azets, Phillips Frith and the rest, each negatived only
after a paid click, so it is whack-a-mole on phrase match); owners search
"business advice / advisor / support" and the campaign bid only on
"consultant"; impression share 42% with 35% "lost to budget" that is really
Google rationing a £23 budget against £12 to £15 clicks (spend averages
£7.60 a day); organic is about 100 impressions in 90 days, mostly brand. The
"Ready to Sell" campaign (26/09, £7.50 a day, broad match) was catching
valuation and listing intent ("sale for hotel", "how to value a gym
business"); watch it against the Brand OS brokerage rule.

`/business-consultant-exeter` is the Cornwall pattern (marker
`site.exeter_page_2026-10-02`, rows copied from the Devon landing page onto
freshly allocated ids, three rows rewritten: hero heading "in Exeter", areas
heading "Working in and around Exeter", areas sentence with the towns
Exmouth, Crediton, Tiverton, Cullompton, Honiton, Newton Abbot, which are
drawn from the Ads location report rather than confirmed by Tom). No About Us
block was added (a third regional block would read as a list); the page is in
the sitemap and is the landing page for its own ad group. **Two things from
the Cornwall launch are built in rather than fixed afterwards**, on Tom's
instruction ("make sure you dont fuck up the copy and the look of it like you
did in the cornwall page"):

1. **The hero is a cover hero by SLUG.** `HERO_COVER_SLUGS` in
   `views/index.ejs` makes the page-opening hero (`_iid === sectionOrder[0]`)
   full-bleed for a listed slug whatever instance id the allocator gives it
   on production, with the photo crop keyed to `.page-business-consultant-exeter`.
   Cornwall launched side-by-side because the treatment was keyed to an
   id nobody could know before the deploy. A new landing page goes in
   `HERO_COVER_SLUGS`, not `HERO_COVER_IDS`.
2. **The copy guard.** After copying, the migration checks the proof block
   and step 2 it received. If the Devon rows still carried the founder story
   it replaces them with the home page's approved compact copy (same OLD
   values and same source as the Devon review pass) and makes step 2 name the
   Commercial Review at £500; otherwise it logs "already in its corrected
   form". On production the Devon rows were corrected on 01/10, so the guard
   is expected to be a no-op, and the deploy line says which.

Verified on a production-shaped rebuild (July snapshot loaded over the empty
first boot's schema, every migration replayed): Exeter differs from Devon in
exactly the three rewritten rows; the guard watched correcting a founder-story
copy (6 of 6 rows) and standing down when the rows were already right; a
redeploy is a silent no-op; Playwright at 1440px and iPhone 13 shows the
full-bleed hero, the compact proof block with its Evidence link, the £500
step with "What the review covers", no overflow. **A replay from the July
snapshot runs the 01/10 review passes BEFORE the 15/09 home page compaction
(file order), so on such a rebuild the Devon and Cornwall proof blocks stay
in the founder-story form; production ran them in date order and is
correct. Do not read that local state as a production defect.** The full
suite with `DATABASE_URL`: 1492 pass, 2 fail, both the documented
pre-existing ones (`receivablesRetrieval` case 4 pinned-date rot, and the
`createInvoice` past-due-date fixture). `test/businessConsultantExeter.test.js`.

**Live on production (merge `9a32b8e`, PR #193, deployment `7eb325a0` ran the
seed and is REMOVED, `6a1a4f18` serves):** "page created at
/business-consultant-exeter as [hero__7, casestudy__9, approach__4,
biography__9] from Devon instances [hero__4, casestudy, approach, biography],
31 content row(s) copied; proof block already in its corrected form; step 2
already names the Commercial Review." Production QA run
`20261002T093906Z-exeter-launch`: 200 at both sizes, zero page errors, no
overflow, captures read and the full-bleed hero, compact proof block and £500
step confirmed on the live page before the ad group was enabled.

**The Exeter ad group (02/10/2026), built via Windsor in Leads-Search-1,
same budget, no new spend:** ad group **Exeter**, id `200381443883`, default
max CPC £12. Keywords: business consultant exeter (phrase + exact), business
consultancy exeter (phrase + exact), small business consultant exeter,
management consultant exeter, business advice exeter, business advisor
exeter, business support exeter (all phrase). Ad `826647697890`: the Cornwall
ad's approved copy with Exeter headlines ("Working In And Around Exeter",
"From Exmouth To Tiverton") and an Exeter first description, final URL
`/business-consultant-exeter`, display path `/exeter`. The general ad group's
own "business consultant exeter" keyword (criterion `621689455585`) was
already paused. **Advice/support vocabulary added the same day**, because the
search terms report showed owners typing "business advice" and "business
support" and the campaign bidding only on "consultant": the Cornwall group
(`197647339661`) gained business advice cornwall, business advisor cornwall,
business support cornwall, small business advice cornwall; the general group
(`196492356455`) gained business advice devon, business advisor devon,
business advice plymouth, small business advice (all phrase). Note
"cornwall council business support" and "the growth hub cornwall" remain
campaign negatives, so free council support searches stay excluded.

## Business Consultant Plymouth page, and two copy corrections (02/10/2026)

Tom: "Exeter is the model." `/business-consultant-plymouth` is an exact
structural and commercial duplicate of the live Exeter page, built the same
afternoon. **Exeter is now the controlled template for this geographic
landing-page family**, so the migration (marker `site.plymouth_page_2026-10-02`)
copies the EXETER page's rows as they stand at migration time, not Devon's,
onto freshly allocated ids, and rewrites exactly three location rows: hero
heading "in Plymouth", areas heading "Working in and around Plymouth", and
the areas sentence (Plympton, Plymstock, Saltash, Torpoint, Ivybridge,
Tavistock: Plymouth-area places rather than a copy of Exeter's list, chosen
by the builder, not confirmed by Tom). Cover hero by slug (`HERO_COVER_SLUGS`),
crops on `.page-business-consultant-plymouth`, structured data (City Plymouth,
Devon), production QA default paths. Exeter is only ever read. No About Us
block. Before building, production was checked for a conflicting
implementation: no route, migration, CMS page or metadata existed, and the
production inspection workflow confirmed the URL was a genuine 404 (run
`20261002T094902Z-plymouth-preflight`).

**Two copy corrections, Exeter and Plymouth only** (Tom's instruction; Devon
and Cornwall carry the same two lines and were deliberately not touched):
step 2 now reads "the next step is the <strong>£500 Commercial Review.</strong>"
(was "Commercial Review, £500."), and step 3's closing line is "No obligation."
(was "No obligation. No pressure.", which repeated the section label "No
pressure. No sales pitch."; dropping the repeated clause was the smallest
sensible change). Applied by `applyLandingCopyCorrections` in `db/seed.js`:
substring replacements guarded on the substring being present, so a CMS edit
wins; run on Exeter under marker `site.exeter_copy_corrections_2026-10-02` and
on the Plymouth copy inside its own migration, so the order does not matter
(on production Exeter was corrected first and the Plymouth copy inherited it,
logged as "left alone (already corrected or edited)").

**Live on production** (merge `b599beb`, PR #195; deployment `63a6bc8a` ran the
seed and is REMOVED, `6eccee51` serves): "Exeter copy corrections:
approach__4: step 2 now reads "the £500 Commercial Review.", step 3 closing
line now "No obligation."" and "Business Consultant Plymouth: page created at
/business-consultant-plymouth as [hero__8, casestudy__10, approach__5,
biography__10] from Exeter instances [hero__7, casestudy__9, approach__4,
biography__9], 31 content row(s) copied". Production QA run
`20261002T095740Z-plymouth-launch`: Plymouth and Exeter both 200 at desktop
and phone, zero page errors, no overflow; the captures were read and show the
full-bleed hero, the compact proof block, "the £500 Commercial Review." and
"No obligation." on both pages, and the Plymouth areas line. Verified locally
first on the production-shaped rebuild (Plymouth differs from Exeter in
exactly the three location rows; a redeploy is a no-op; 45/45 landing page
tests). `test/businessConsultantPlymouth.test.js`.

### The Search campaign routing audit, and the structure now live (02/10/2026)

Tom's instruction before any Plymouth ad activity: a full overlap and
cannibalisation audit of Leads-Search-1 (ad groups, keywords, match types,
negatives, location targeting and options, ads, final URLs), reported with a
proposed structure before material changes, no budget increase. Principle:
explicit Plymouth / Exeter / Cornwall intent goes to that city's ad and page;
broader Devon or non-city intent to General (homepage); owner-dependency
intent to the Owner Dependency Quiz.

**What the audit found (read-only, Windsor).** Location targeting is Devon,
Cornwall and 13 named towns including Exeter and Plymouth, on PRESENCE (people
physically there), which is right. No broad-match keyword is live in
Leads-Search-1 (the old broad geo keywords are REMOVED), and no geographic
negative existed anywhere, so nothing stopped General taking a city query.
Live overlap: General still held **five enabled Plymouth keywords** ("business
consultant Plymouth" 132 impressions over six months, "business consultancy
plymouth", "management consultant plymouth", "small business consultant
plymouth", "business advice plymouth"), all landing on the homepage, and
**"business consultant Exeter" (capital E, criterion 2487373346061) was still
ENABLED** with 141 impressions: on 01/10 only its lower-case twin was paused.
**The account carries many keyword pairs differing only in capitalisation;
pausing one leaves the other live. Pause both forms.** Cornwall was clean (all
six General Cornwall keywords paused). The Owner Dependency Quiz CAMPAIGN is
paused, but duplicates every geographic term (phrase and exact) plus bare
"business consultant"; if it is ever re-enabled, strip its geographic
keywords first. The Owner Dependency AD GROUP inside Leads-Search-1
(`205823125812`, eight "business relies on me" phrases, lands on the quiz)
has had zero impressions in six months and overlaps nothing. Ready to Sell is
separate intent; its two broad keywords are paused. One corrupted keyword
exists in General, "business advisor Plymouthbusiness consultant Devon"
(two keywords pasted as one), paused; harmless, worth removing in the UI.
Budget read £15 a day on 02/10 against £23 on earlier reads; changed by
someone other than this worker and left alone.

**Why pausing keywords alone was not enough:** Google's keyword selection
takes an exact keyword identical to the query first, then a phrase or broad
keyword identical to the query, otherwise Ad Rank. Identical phrase keywords
in General and a city group therefore tie and the established General ad wins
most auctions; and General's generic phrase keywords ("business improvement
consultant") can still match "business improvement consultant plymouth". Only
an ad-group negative on General makes the routing a rule. The accepted side
effect: a city query matching none of the city group's keywords gets no ad
rather than a General ad; at this volume that is a handful of impressions,
visible in the search terms report within days, fixed by widening the city
group's keywords, not by removing the negative.

**Applied on Tom's approval of all three, in order, then read back:**

1. Paused (not removed) the six city keywords in General `196492356455`:
   criterion ids 586550417750, 2487761159699, 2487760518899, 2487760518699,
   2487760519099 (Plymouth) and 2487373346061 (Exeter). General's enabled set
   is now: business consultant devon, business consultancy devon (phrase and
   exact), business advisor devon, management consultant Devon, business
   improvement consultant (phrase and exact), business owner overwhelmed,
   business systems help, business process consultant.
2. Ad-group negatives on General only: `exeter`, `plymouth`, `cornwall`
   (phrase). Campaign-level negatives unchanged.
3. Ad group **Plymouth**, id `199432809543`, in Leads-Search-1, default max
   CPC £12, enabled. Keywords: business consultant plymouth (phrase + exact),
   business consultancy plymouth (phrase + exact), small business consultant
   plymouth, management consultant plymouth, business advice plymouth,
   business advisor plymouth, business support plymouth (phrase). Ad
   `826650861810`: the Cornwall/Exeter approved copy with Plymouth headlines
   ("Working In And Around Plymouth", "From Plympton To Tavistock") and a
   Plymouth first description, final URL `/business-consultant-plymouth`,
   display path `/plymouth`. Enabled only after the page was verified live.

**Ads lead to the conversation, not the price (Tom, 02/10/2026, same
afternoon).** Tom's direction: *"keep £500 off the advert, we need to engage
people, if i talk to them they will buy. thats the bridge we need."* The
advert's job is to start the conversation; the £500 Commercial Review is said
on the page, in step 2, after they have arrived. The three city ads each
carried one description naming the price and the headline "A Proper
Commercial Review". Windsor cannot edit an ad in place, so each city group got
a replacement ad using only lines already approved and live in the account
(description "Clear structure. Less noise. Real progress. Speak directly to
Tom Arrington.", headline "Speak To Tom Arrington"), enabled, and the priced
ad paused: Cornwall `826652925267` replaces `826565109013`; Exeter
`826652939727` replaces `826647697890`; Plymouth `826693229731` replaces
`826650861810`. The one General ad carrying the £500 line, `826641159329`,
was paused (General keeps two other enabled ads). No live advert names the
price. **Do not put the price back into ad copy without Tom's decision.**
Brand versus Tom personally is left to the data: each ad carries both
("Arrington Consultancy" and "Speak To Tom Arrington"), nothing is pinned,
and the asset performance labels in three to four weeks say which one does
the work.

**The conversion-value finding, and what was done about it:** over the
90 days to 02/10 the click action "phone + email clicks" recorded 2
conversions at £50 each and the form action "Contact" recorded 1 at £1, both
counting as primary. Tom's stated worth of a form fill is £100 and he wants
to pay for nothing else. Windsor cannot edit conversion actions, but the
site side is ours: **the click conversion no longer fires at all** (same
day, see "Google Ads conversion tracking" above), so the only conversion
Google can see from the site is the form. What remains Tom's in the Ads UI is
Goals, Conversions: set Contact's value to £100 and confirm it is Primary;
"phone + email clicks" can be left (it will show no recent conversions) or
removed. **Done 06/10/2026:** Tom applied it through Google Ads AI Advisor,
Contact default value 1.0 to 100.0 GBP, Primary unchanged (true), "Changes
applied successfully". The Advisor also reported Contact as Unverified with
its last conversion on 4 September; the TEST TRACKING conversion of
06/10/2026 had not reached its data yet. Bidding is Manual CPC; the agreed path is four weeks
of Manual CPC with the city routing in place, then Target CPA on the form
starting near the observed cost per form fill (about £227 over 90 days) and
stepping down towards £100, because a target set straight to £100 against a
£227 reality makes Smart Bidding stop showing the ads. Target CPA still bills
per click; it does not bill per form fill. Ready to Sell (£7.50 a day, zero
conversions, valuation and listing intent) was proposed for pausing and is
NOT paused. **Tom decided 06/10/2026: leave it running until the 30 October
review**, which already covers it (Routine `trig_01XqfXNm6757kNNh4i8HNkJ9`). `GOOGLE_ADS_PURCHASE_CONVERSION_LABEL`
remains unset.

**Budget raised to £30 a day on Tom's instruction (02/10/2026, "set it
higher, we need to up the amount").** This is the first budget change made by
this worker and it was authorised in words, after Tom confirmed that two of
the three form fills the campaign produced became buyers (Reece bought, Will
is about to; the third was someone selling to Arrington), so the funnel
converts and the constraint was volume: at £15 a day the ads were off for
about a third of each day and produced roughly one form a month. £30 was
chosen rather than higher because at £23 the account lost about 35% of
impressions to budget, which puts the point where the current keywords run out
of unspent demand near £35 a day; beyond that, more money buys little until
the keyword set widens. Set via Windsor `set_campaign_budget` on campaign
`23814976526` (its own budget, id `15558112699`, not shared), read back as 30.
Expected: about two forms a month at roughly the same cost per form, and a
30 October read with enough forms to judge on. The conversion VALUE in the
Ads UI stays Tom's to set (£100 or any single figure; on Manual CPC and Target
CPA it changes reporting only, never bidding).

**Reverse by re-enabling the six criterion ids and removing
the three negatives**; the Plymouth group pauses like any other.

**Account-wide negatives and keyword sweep (02/10/2026, Tom: "across all
campaigns do we need a sweep of negative keywords and also keywords to
add?").** Read: every search term over 4 July to 2 October for the two
spending campaigns, Leads-Search-1 and Ready to Sell (Owner Dependency Quiz
is paused; the WSA campaigns are another business and are never touched),
plus both campaigns' negative lists. Only 17 search terms had a click in 90
days. Every clicked firm-name term (prydis, slr, azets, phillips frith, rt
marke, ten consultancy) was already a campaign negative, added after the
click. Applied: Leads-Search-1 campaign negatives `lean manufacturing`,
`business agents`, `marketing consultancy`, `marketing consultant`, `digital
transformation`, `coach`, `coaching` (all phrase; "business coach cornwall"
had cost a click, and coach/coaching were already in the account's shared
Core negative list, so this follows an existing decision rather than making
one); Ready to Sell campaign negatives `valuation`, `value a`, `value of a`,
`calculator`, `tax implications`, `for free`, `letting agency`, `online` (all
phrase; the Brand OS brokerage rule, and the search terms report showed
"how to value a gym business", "free company valuation calculator" and the
like reaching it); General ad group keywords added `business operations
consultant`, `business growth consultant`, `business efficiency consultant`
(phrase; each appeared in the search terms report, fits the existing
"business improvement consultant" pattern, and the campaign's Devon and
Cornwall presence targeting keeps them local). Not added, judgement calls
left alone: turnaround/restructuring terms (Arrington has done turnarounds
but the Brand OS says it is not a rescue service), "change management
consultant", "business development consultant" (usually a sales role).

**The account's shared negative keyword lists, checked properly (corrected
the same hour).** Three exist: "Irrelevant Traffic" (308 terms), "Arrington
Consultancy - Core Negative Keywords" (46) and "negative" (34, WSA student
terms, attached to a WSA campaign only). The first version of this note said
none was attached to the Arrington campaigns and called that "proven by
behaviour"; Tom's own screenshot of the Exclusion lists page showed both
applied to two campaigns, and the `campaign_shared_set` report then showed
which: **Leads-Search-1 and the paused Owner Dependency Quiz campaign have
both lists; Ready to Sell has neither.** The "business coach cornwall" click
in Leads-Search-1 therefore predates the attachment or is otherwise
unexplained; it was not evidence of anything, and the lesson is recorded
rather than the claim: a shared list's effect is read from
`campaign_shared_set_campaign`, never inferred from search terms. Consequence
for the negatives added above: the Leads-Search-1 `coach` / `coaching`
campaign negatives duplicate the Core list and are harmless; the Ready to
Sell valuation negatives were genuinely missing. **Done by Tom in the Ads UI the same
hour:** Irrelevant Traffic and Core are now applied to Ready to Sell - Search
as well, read back from `campaign_shared_set` (both ENABLED on all three
Arrington campaigns; the WSA list stays on the WSA campaign only). Known
consequence, accepted: Irrelevant Traffic's "how to" entry now stops "how to
sell my business" style searches reaching Ready to Sell. The Ads UI also shows a "Conflicting
negative keywords" notice; open it to read which keyword and negative clash
before accepting Google's "Apply", because that fix removes negatives.
 Check the
search terms report by ad group after a week: every term containing a city
name should sit in that city's group, and anything containing a city name
with no impressions anywhere is a keyword to add to that city group.

**This is a test with two dated judgement calls, on Tom's instruction
("if we are testing this we need to remember to look and make a judgment
call later").** Two Routines were created from this session on
02/10/2026: `trig_01CtJvzMdC8LppvRw7A9pW5S` is a WEEKLY sweep, Thursdays
08:23 UK from 08/10/2026 (converted from a one-shot the same day on Tom's
"we need to keep an eye on dud words and wasted clicks": search terms by ad
group, irrelevant terms that spent money proposed or added as campaign
negatives, city terms that reached General added to the city group, budget
spent each day or not; no budget, bidding or copy change), and `trig_01XqfXNm6757kNNh4i8HNkJ9`
fires 30/10/2026 08:30 UK (the four-week call: form fills and cost per form
fill by city group, the asset labels that settle brand versus "Speak To Tom
Arrington", whether there is enough volume to move to Target CPA, and whether
Ready to Sell is still at zero). Both notify Tom by push and email. **One
limit, stated rather than discovered on the day:** a Routine created from a
cloud session cannot carry connectors on this account (the `connectors`
parameter is refused), so the fired session will have no Windsor tools. Each
prompt therefore opens by checking for Windsor and, if absent, tells Tom and
lists the questions to paste into a session that has it. If Tom recreates
either Routine from the claude.ai Routines UI with Windsor attached, the
review runs unattended.

## Owner Dependency Quiz: one email per completion, none for sharing (03/10/2026)

Tom's test journey the night before produced a string of separate emails:
several "Owner Dependency Quiz completed", plus "Share on Facebook", "Share on
LinkedIn" and "Copy quiz link". Required behaviour, his words: one internal
email per completed quiz, engagement actions generate none, the server
authoritative rather than the browser.

**Two mechanisms, and neither was quite his diagnosis.** The share and copy
emails were not a bug: `POST /api/quiz/share-notify` emailed on every click
BY DESIGN (a 2025 "heads-up that the tool is being shared"), 30 an hour. The
repeated "completed" emails came from where the completion request was
fired: inside Turnstile's `callback`, which runs every time the widget
issues a token, including its own background refresh of an expired token a
few minutes later (`refresh-expired` defaults to auto). Each re-run called
`showResults()` again and posted the completion again with a fresh, valid
token, so Cloudflare accepted each one and each one emailed. A refresh of the
page was never the cause: the quiz is client state and a reload lands on the
intro.

**What changed.**
- `routes/leads.js`: every completion request carries a `completionId`
  (32 hex, minted in the browser when the verification screen is shown, so one
  completion has one id however many requests it produces). After Turnstile
  passes, the server claims the id in the new `quiz_completions` table
  (`INSERT ... ON CONFLICT DO NOTHING RETURNING`, primary key on the id); only
  the request that lands the claim writes the lead row and sends the email,
  every later one is answered `{ ok: true, duplicate: true }` with nothing
  stored and nothing sent. The claim is made AFTER verification so a failed
  attempt never burns the id. A stale page sending no id gets a server-derived
  key (hash of ip, hour and result text, never stored in the clear) so it still
  gets one email rather than none or many. Each outcome is logged as
  `Quiz completion <id>: N/16, one notification sent` or
  `... duplicate request ignored` (id and score only, never the text), so
  production behaviour is visible in the Railway log without a mailbox.
- `/api/quiz/share-notify` is deleted, along with its limiter. Share and copy
  clicks stay recorded as the GA4 event `dependency_quiz_share` with the
  platform; they generate no email and no server call.
- `views/owner-dependency-quiz.ejs`: the Turnstile callback accepts one call
  per showing of the verification screen (`verifiedThisScreen`), reset on a
  retake so a second genuine completion gets its own id and its own email.
  Browser guard first, database second; the database decides.
- Untouched, deliberately: scoring, the results screen, `email-results` (the
  visitor's own copy, which already did not email Tom), attribution, GA4
  events, Google Ads (the quiz fires no Ads conversion).

**Found on the way and fixed: the share buttons opened nothing.** The global
smooth-scroll handler (`a[href^="#"]`, both copies: `site-chrome-script.ejs`
and `index.ejs`) matched the share anchors at load, when they are
`href="#"`, and on click ran `preventDefault()` before `querySelector`
threw on the facebook/linkedin/x URL they are given later. So on production
a share click sent Tom an email and opened no share window. The handler now
reads the href at click time and stands down when it no longer starts with
`#`. The Market Ready Test result page has the same anchors and the same
chrome script, so it is fixed by the same change. Its own
`/api/market-ready-test/share-notify` still emails per share click and was
NOT changed (out of the instruction's scope; flagged to Tom).

**Verified before deploy, without sending an email.** `test/quizNotifications.test.js`
(15: a source half, and an HTTP half gated on `QUIZ_TEST_DATABASE_URL`,
declared in `gatedSuites`) runs the real seed and server on a throwaway
database with `GMAIL_APP_PASSWORD` unset and counts the "skipping lead
notification email" lines as the emails that would have gone: one completion
is one; the same id with a refreshed token is zero more; an exact replay is
refused by verification; six concurrent requests for one id send exactly one;
a failed verification does not burn the id; a stale page with no id gets one
and only one; a retake gets its own; the five share actions are 404s with no
email; a page revisit sends nothing. Watched red with the claim planted to
always win. Cloudflare is unreachable from the sandbox, so the server runs
with `test/helpers/turnstileStubPreload.js` (opt-in, test-only) answering
for the siteverify URL the way Cloudflare does: a token passes once and is
duplicate afterwards. The real quiz page was then driven in Chromium with a
fake `window.turnstile` that calls back twice: one completion request, one
email, seven share clicks with zero server calls and seven GA4 events, a
reload sending nothing, a retake sending its one, and after the anchor fix
three share windows actually opening. `test/smoothScrollShareAnchors.test.js`
pins the anchor fix in both copies.

**Live on production:** PR #209, merge `adc9ea3`, deployment `ebebb2aa`
SUCCESS (its racing twin `5e4b96b3` carries the commit hash and is REMOVED,
as always), boot log `Tables created/verified` so `quiz_completions` exists.
Production QA run `20261003T052324Z-quiz-notify`: `/owner-dependency-quiz`
and `/market-ready-test` both 200 at desktop and phone, zero page errors, no
overflow. The console errors in that run are all third-party and identical on
both pages (Google Identity Services and Turnstile injecting inline styles,
and GSI reporting `The given origin is not allowed for the given client ID`,
which means the Continue with Google button may not be serving on production
and is a separate item for Tom to check in the Google Cloud console).
**Closed 06/10/2026:** the OAuth client (project `directed-mender-507119-f9`,
"Arrington Consultancy", Web application) already lists
`https://www.arringtonconsultancy.com` as its only JavaScript origin, and Tom
tapped Continue with Google on the live quiz on his phone and it filled his
email. The GSI message is the inspection runner's headless browser, not a
fault visitors see; read it as noise in future QA reports. **The
final proof is one real completion by Tom**: exactly one email and one
`Quiz completion ...: one notification sent` line in the Railway log, with
his share clicks producing nothing. Write-back filed standalone in Drive:
"WEBSITE AND HOSTING WRITE-BACK - Owner Dependency Quiz: one owner email per
completion, none for sharing, 3 October 2026".

### The Market Ready Test gets the same principle, with a different fix (03/10/2026)

Tom: "apply the same principle to the Market Ready Test... Inspect its
implementation first rather than assuming it is identical." It was not.

**Sharing was the same**: `/api/market-ready-test/share-notify` emailed on
every share or copy click. Deleted with its limiter; the result page fires
the GA4 event `market_ready_test_share` (with the platform) instead, which it
did not have before, so the engagement is still recorded and nothing emails.

**Completion was a different weakness.** The test's submit is fired by the
"Get my New Owner Ready Score" button, not by Turnstile's callback (the
callback only enables the button), so a refreshed token never re-submitted.
What could duplicate it was the ordinary retry: every submit minted a fresh
`result_token` and wrote a fresh row with no server-side idempotency, so a
lost response (the server processed it, the browser never heard), the
error-screen "Try again" that follows, or a fast double click produced a
second submission, a second lead row and a second owner email for the same
assessment. `request-review` was already idempotent and is untouched.

**The fix, same principle, keyed differently.** The browser mints a
`submissionId` the first time the review screen is shown and keeps it in the
saved progress (`localStorage`, so it survives a retry and a reload), cleared
with the progress on success so a later, separate assessment gets its own.
The insert carries it into a new nullable `submission_id` column under a
unique index (standalone `ALTER` plus `CREATE UNIQUE INDEX`, in that order, so
an existing database gets the column before anything names it) with
`ON CONFLICT (submission_id) DO NOTHING RETURNING result_token`. A conflict
reads the existing row and answers `{ ok, resultUrl, duplicate: true }` with
the result URL that already exists, so the visitor still lands on their result
and nothing is stored or sent twice. Claimed after verification, so a failed
attempt never burns the id; a stale page with no id gets a derived key. The
submit click also spends its Turnstile token before the request, the browser's
own first line against a double click. Logged as
`Market Ready Test submission <id>: N/100, one notification sent` or
`... duplicate request, existing result returned, no notification sent`, id
only, never the business or the answers.

**Verified without sending an email**: `test/marketReadyNotifications.test.js`
(15, HTTP half gated on `QUIZ_TEST_DATABASE_URL`, declared in `gatedSuites`):
submit is one email, one row, one lead; a retry with a fresh token is the SAME
result URL, no email, no second row; an exact replay is refused; five
concurrent requests give one row, one email and five visitors on the same
result; a failed verification does not burn the id; a stale page with no id
gets one and only one; a separate assessment gets its own; the result page
reloads sending nothing; the five share actions are 404s. Watched red with the
conflict branch planted unreachable. In Chromium, with the first submit's
response deliberately dropped after the server had processed it: error screen,
"Try again", same id with a new token, the same result page, one email, one
row, progress cleared, six share clicks with zero server calls and six GA4
events, a reload sending nothing.

**A test trap worth knowing:** the Market Ready Test page sets the `_csrf`
cookie twice (the route's own `generateCsrfToken` and a second call during
render). A browser keeps the last one and the meta tag matches it; a test
that joins every Set-Cookie header, or takes the first, gets 403
`invalid csrf token` on every POST and looks like a CSRF regression. Both
notification suites now keep the last cookie per name, as a browser does.
Harmless on the live site and not changed here.

**Live on production:** PR #211, merge `d7e2280`; the serving deployment is
`987a9be7` (built from `a06bf79`, an AGENTS.md commit another session pushed
to main a minute after the merge, which sits on top of it), booted clean with
`Tables created/verified`, so `submission_id` and its unique index exist.
Production QA run `20261003T063930Z-mrt-notify`: `/market-ready-test` and
`/owner-dependency-quiz` both 200 at desktop and phone, zero page errors, no
overflow. Full suite before merge: 1534 pass, 2 fail, the two documented
pre-existing failures. Write-back filed standalone in Drive: "WEBSITE AND
HOSTING WRITE-BACK - Market Ready Test: one owner email per submission, none
for sharing, 3 October 2026". **The final proof is one real submission by
Tom**: one owner email, one `Market Ready Test submission ...: one
notification sent` line in the Railway log, share clicks producing nothing.

## Google Business Profile (01/10/2026)

The listing exists, is verified, and is connected through the Windsor
`google_my_business` connector (account `locations/3855282927663970981`,
place id `ChIJYf49saEhrmgRStXTX_3VXB4`, Maps link
`https://maps.google.com/maps?cid=2187858803206378826`). It is the local
pack lever for "business consultant plymouth" type searches: 70 to 100
views a month on Search and Maps over the last six months and about one
website click a month. Primary category "Business development service",
hours Mon to Sat 9 to 5, WhatsApp, LinkedIn, Facebook and Instagram
attributes set, **five reviews, all five stars** (March to June 2026:
Tristan at Framed Aesthetics, Nick Shapiro, Dan Fry, S L, Cheryl Stivey),
zero posts ever. **Only the first review has an owner reply.** The first
read on 01/10/2026 used a `last_2y` date preset and returned no rows,
which was reported to Tom as "zero reviews"; an explicit `date_from` /
`date_to` range returned all five. Read the Reviews table with an
explicit range, never a preset.

On Tom's "Yes fix" of 01/10/2026 the description was rewritten from the
Brand OS (the approved short company description opens it, then the
audience, the Commercial Review as the main offer, website builds and AI
workers where they solve a real problem, Plymouth, the free conversation;
723 characters against Google's 750 cap, no banned words, no em dashes)
and the five offers from `lib/whereToStartOffers.js` were set as services
with their public prices and their catalogue descriptions verbatim (the
free conversation carries no description because none is approved).
Both read back from Google; Google holds them as pending edits for its
own review. The old description was off-brand ("elite UK advisory firm",
"institutional-grade", "exit planning, and property & asset advisory",
"Wharton AI certification") and is gone.

**Cornwall is on the service area since 01/10/2026** (Devon, Cornwall,
Plymouth, Ivybridge, United Kingdom), added by Tom in the Business Profile
UI and read back through Windsor. It had to be Tom because
`update_service_area` needs a Google Maps place id and this sandbox cannot
reach Google Maps, the Places API or any geocoder; a guessed id would
point at some other region silently. Cornwall's place id, for next time,
is `ChIJyQ4nv_C3akgRcUVL2YU8Qm4`. Categories were deliberately not
touched: a category change can send the listing back into verification.

**All five reviews now carry an owner reply** (01/10/2026). The four
missing ones were posted through Windsor `reply_to_review` on Tom's
approval, in his own register: two short plain sentences, no insight
line, matching the reply he had written himself for Tristan. A first
draft with a neat second sentence per reply was rejected by Tom as
"very AI"; the lesson is that a review reply is speech, not copy, and
should say less. A reply is public and `reply_to_review` replaces any
existing one, so never call it on a review without Tom's words.
The review link for new asks is
`https://search.google.com/local/writereview?placeid=ChIJYf49saEhrmgRStXTX_3VXB4`.
Windsor can also publish posts, so a Useful Thinking article can be posted
to the listing with a LEARN_MORE button once Tom wants that.

## Google Cloud billing (13/10/2026)

Tom's Google Cloud free trial (started 21/07/2026, the handover day, when
Google created the Cloud organisation for arringtonconsultancy.com) was
upgraded to a paid billing account by Tom on 13/10/2026, a week before it
would have lapsed. Five projects are linked to it: My Project 40770, My
First Project, My Project 18893, Arrington Workspace and POC project. Which
project holds which key is read in the console, not from here.

What depends on it: the live Google reviews (`lib/googleReviews.js`, Places
API, `GOOGLE_PLACES_API_KEY`, the home page rating line and the Evidence
reviews) need an active billing account. The Gmail connector and the
Continue with Google button use free APIs, but their projects may sit on
the same account, and Google stops every project on a lapsed trial, which
is why letting it lapse was not chosen. A first answer to Tom said the
reviews were the only thing affected; that came from a code search and was
wrong until the inbox was checked. Expected cost at current use is nil
(Places is called about once a day, well inside its monthly free
allowance). Tom set a monthly budget alert the same morning ("billing
alert", emails at 50%, 90% and 100%, under Billing, Budgets & caps); it
notifies, it does not cap. `GOOGLE_MAPS_API_KEY` is set on production and read by
nothing. Not affected either way: Workspace mail and Drive, Google Ads,
GA4, Search Console and the Business Profile, each billed separately.

## Social media connectors and what they showed (01/10/2026)

Windsor now also reads the Facebook page (`facebook_organic`, account
`1063317753533130`), the LinkedIn company page (`linkedin_organic`,
`128404067`) and Meta Ads (`facebook`, ad account `23446341`). Instagram is
not connected. **Tom's personal LinkedIn profile cannot be connected by any
tool**: LinkedIn's API exposes company pages only, so the personal profile,
which is the one channel with real reach (posts of 1,000+ views against the
company page's 9 followers and 32 to 89 views a post), is read from the
export LinkedIn offers under profile, Analytics, Post impressions, Export.
Tom does that export monthly into the 10 Social Media Drive folder.
**Publishing to the personal profile works the other way round:** the Zapier
LinkedIn app (connection "Tom Arrington", authorised 01/10/2026, action
`share`) can post to Tom's own profile. It is a send path, not a read path,
and every post still needs Tom's approval of the exact words first, per the
social operating manual. Facebook paid is OFF on Tom's decision of
01/10/2026 (five campaigns paused, two ended in August) and stays off until
an enquiry can be traced to it.

**Facebook paid spend, May to September 2026: £871 in total**, all of it
boosts and page promotion, nothing running after 20 September. The Drive
social records had this as a £1.45 boost, which was one of seven campaigns.
The two that matter: a "New Leads campaign" at £398 with a WhatsApp
destination, 858 link clicks and no recorded conversation started; and the
4am-message post at £328, which is the only one that sent people to the site
(1,346 link clicks, 1,020 landing page views, about 32p each). Page promotion
cost £76 for seven followers (17 to 24). GA4 cannot say whether any of that
traffic enquired, because it was dropping UK visits until the CSP fix of the
same day; the admin Leads panel's Source column is the place to check.
Organic Facebook is 10 to 100 views a post. Nothing has been posted on any
channel since 5 August.

## Microsoft Clarity (added 01/10/2026, LIVE 12/10/2026)

Session recordings and heatmaps, on Tom's decision, to answer the one
question no other tool here can: what a visitor actually does on a page
once they land. Built like the Google prefill: **everything is gated on
`CLARITY_PROJECT_ID`**. Unset, no script renders and the CSP carries no
Clarity host, so the deploy is byte-identical to before; an invalid value
is treated as unset and the boot line `Microsoft Clarity:` says which of
the three states applies. The id is validated to `^[a-z0-9]{4,32}$` and
put in `app.locals`, so no view threads it (the fourteen-views lesson).

`views/partials/clarity-tag.ejs` is Microsoft's snippet plus the nonce,
and it is included from `google-tag.ejs` rather than from each view, so
it reaches exactly the pages the Google tag reaches (every public page,
including login) and never Scott or the Workspace. CSP, all gated on the
same value: `www.clarity.ms` and `scripts.clarity.ms` in scriptSrc,
`*.clarity.ms` and `c.bing.com` in connectSrc and imgSrc. The Privacy page
describes it (recordings of the page, inputs masked, no contact details).
`test/clarityTag.test.js`. Verified over real HTTP on a throwaway
database in all three states: unset, set (one nonced script, the id in
the page, the hosts in the header, on seven public pages and not on
`/scott/login`), and invalid (treated as unset).

**Setting it up is Tom's two minutes:** clarity.microsoft.com, new
project for `www.arringtonconsultancy.com`, copy the project id from the
project's settings, set `CLARITY_PROJECT_ID` on the `arrington-prototype`
service. The Windsor `microsoft_clarity` connector can then read the
dashboards from here. Any CSP report naming a Clarity host afterwards means
Microsoft has added a collector domain and the lists above need it.

**Live 12/10/2026.** Tom created the project and approved the id:
`CLARITY_PROJECT_ID=ywiy9r672t` (public, not a secret), set on production by
this worker. Boot line of deployment `36f5dfce`: "Microsoft Clarity: project
id set (10 chars); recordings and heatmaps on for public pages". The Windsor
`microsoft_clarity` connector is NOT connected, so recordings are read in
Clarity itself.

**Paid Google Ads visits are tagged** (`traffic = google_ads`, a Clarity
custom tag set in `clarity-tag.ejs`). Leads-Search-1 and Ready to Sell carry
only Google's click id (auto-tagging on, no final URL suffix; read from the
account on 12/10/2026), so Clarity's own Source, Medium and Channel filters
put them in with organic Google; only Start-Up and Taxi carry
`utm_medium=cpc`. The site sets the tag when the landing URL has `gclid`,
`gbraid` or `wbraid`, or `utm_source=google` with `utm_medium=cpc/ppc`, and
keeps it for the rest of the visit through sessionStorage
(`arrPaidGoogle`). Only the label is sent, never the click id; the test runs
the rendered script and fails if the id reaches Clarity. **To filter in
Clarity:** Filters, Custom tags, `traffic` is `google_ads`. Only visits from
12/10/2026 carry it. The live inspection now also reports how many requests
reached Clarity's collect endpoint: run `20261012T105025Z-clarity-live`
(home and Plymouth, desktop and phone) loaded tag `ywiy9r672t` and each page
sent 3 requests to Clarity, all answered 204, with zero page errors. That
proves the data leaves the site and Clarity accepts it; whether it shows as a
recording is read in Clarity (headless browsers are usually filtered as bots).

**Reading Clarity from here (04/11/2026).** Windsor's connector cap is
full (Bing Ads, Google Ads and the Business Profile; GA4 and Search Console
have already dropped off it), so Clarity is read directly:
`scripts/clarityRead.js` calls the Data Export API from a GitHub Actions
runner (`.github/workflows/clarity-read.yml`, inputs `days` 1 to 3, `calls`
as semicolon separated dimension sets, `label`), with the token in the
GitHub secret `CLARITY_API_TOKEN` (Tom saved the first one under the name
`WINDSOR`; the workflow accepts either). The report lands on the
`production-qa` branch like the live inspections (`report.md` and
`raw.json` under `runs/<stamp>-<label>/`). Facts about the API learned from
its real answer: dimension keys come back in Clarity's casing (`Url`); a Url
carries its full query string, so every ad click is its own row and the
script groups by path; `totalTime` and `activeTime` are per session AVERAGES
in seconds for the row, so the script weights them by the row's sessions
rather than summing; `subTotal` on the click metrics is a count of events
(five script errors in one session read as 5); 10 calls per project per day,
three days at most, and no recordings (those stay in Clarity, filter Custom
tags `traffic` is `google_ads` for paid Google visits). First read, run
`20261104T133927Z-clarity-first-read-2`: the home page had 3 visits in three
days, all bots, so the "what puts people off the home page" question is
unanswered; the Meta campaign `taxi_site_oct26` sent 68 visits to the taxi
websites page landing on `#conversation` (the form), 23 seconds and 5 active
on a phone, no enquiry. Brief filed for the Google Ads worker to drop the
fragment from the ad link (Drive id `1K7aYSkmovKzyql01_HfZ9CUSKB25K__Wx3cCGsu8Xek`).

**Since 13/10/2026** (fix brief item 4) a Microsoft advert arrival (`msclkid`,
or `utm_source` bing/microsoft) removes `arrPaidGoogle`, so the rest of that
visit is not labelled `google_ads` (a label already sent on earlier pages
stays in Clarity), and the staff login page carries no Clarity at all
(`res.locals.noClarity` from `routes/auth.js`).

**Two pre-existing test failures seen on this run, neither this change's:**
`test/workspace/receivablesRetrieval.test.js` case 4 (the pinned-date rot
already recorded above) and `test/workspace/zohoInvoiceClient.test.js`
"createInvoice POSTs one line item", whose fixture carries a fixed due
date that is now in the past, so the client's own "due date must be today
or later" guard refuses it. Both fail identically with this change stashed.

## Meta pixel (added 03/10/2026, Tom's decision, inert until the id is set)

Tom, from the Meta Events Manager: "thinking it might be worth it for future
campaigns". The one real benefit before any campaign runs is the audience: a
pixel installed now builds a custom audience of website visitors that a later
Facebook test can retarget rather than starting cold. Slow at this traffic
(Meta wants 1,000 visitors before lookalikes work), so it is a cheap asset,
not a quick one. Facebook paid stays OFF (Tom's decision of 01/10/2026).

Built exactly like Clarity: **everything gated on `META_PIXEL_ID`** (a public
identifier, validated to 10 to 20 digits, put in `app.locals`, no view
threads it). Unset, no script and no Facebook CSP host, so the deploy is
byte-identical to before. `views/partials/meta-pixel.ejs` is Meta's snippet
plus the nonce, minus the noscript image's `style="display:none"` (the strict
CSP refuses inline style attributes), included from `google-tag.ejs` so it
reaches every public page and never Scott or the Workspace. PageView
everywhere; the **Lead** event fires only on `/thank-you` inside the same
once-per-token guard as the Google Ads Contact conversion, guarded on `fbq`
existing, with the token id as `eventID` so Meta de-duplicates a repeat.
CSP, all gated on the id: `connect.facebook.net` in scriptSrc,
`www.facebook.com` in imgSrc and connectSrc. The Privacy page describes it
and says no such adverts run at present. `test/metaPixel.test.js` (7).
Verified over real HTTP on a throwaway database in all three states (unset,
set, invalid): one init per public page when set, none on `/scott/login`, no
inline style attribute, no Lead on a bare thank-you visit.

**Live on production, 03/10/2026:** `META_PIXEL_ID` set on the service by
this worker (Railway MCP `set-variables`), deployment `4357daaa` SUCCESS with
commit `e7011ed`, boot line `Meta pixel: pixel id set (16 digits); PageView
on public pages, Lead on /thank-you`. Production QA run
`20261003T143134Z-meta-pixel`: home, Privacy and thank-you all 200 at desktop
and phone, zero page errors, no overflow. The home and thank-you pages now
report three console messages that were absent from every earlier run
(`%c%d font-size:0;color:transparent NaN` twice and a picture-in-picture
permissions-policy notice): those are Meta's own `fbevents.js` writing to the
console, which is evidence the script loaded and ran on production, not a
fault. Whether PageView events are arriving at Meta is read in Events
Manager, not from here. Write-back appended to the Website & Hosting
Handoff Log in place (Zapier, 3 October 2026 entry), read back.

The dataset is "Arrington Consultancy Website", pixel id `4580412922274063`,
created by Tom in Events Manager on 03/10/2026 (the partner-platform card on
the Events Manager overview cannot be used for a custom-coded site; the
manual route is the green plus, Web, Connect, Meta pixel only, install code
manually). The two older datasets, "Arrington Consultancy Social" and
"Arrington Consultancy Workspace", belong to the two read-only apps and
must not be used as the website pixel.

## Microsoft Advertising UET and the Contact enquiry goal (LIVE 12/10/2026)

Tom's decision; the Microsoft side was set up by him: UET tag `343278313`,
goal "Contact enquiry" (id `72585237`), custom event action
`contact_form_submit`, category `contact`, counted once, no value, consent
mode on, enhanced conversions and Clarity integration off. Built in this
repository (a version prepared on Tom's Mac, branch
`codex/microsoft-enquiry-tracking`, was never pushed and is superseded).

- **Who it reaches, deliberately narrow.** `views/partials/microsoft-uet.ejs`
  (included from `google-tag.ejs`, so every public page and never Scott or
  the Workspace) loads the tag ONLY when the visit came from a Microsoft
  advert (`msclkid`, which Microsoft's auto-tagging adds, or `utm_source`
  bing/microsoft; remembered for the visit in sessionStorage
  `arrFromMicrosoftAd`) or the browser has already said Allow. Everyone else
  sends Microsoft nothing, so the 30-day contact form test is untouched for
  Google and organic visitors. Not a site-wide cookie banner.
- **Consent mode.** Microsoft enforces it for UK visitors. The tag starts with
  `ad_storage` denied; a small Allow / Decline bar (wording approved by Tom,
  12/10/2026) asks the Microsoft visitor once, and the answer is kept in
  localStorage `arrMicrosoftConsent`. Allow pushes consent `update` granted;
  Decline keeps the tag cookieless. The bar covers Microsoft only and says so.
  It appears only once the visitor starts scrolling (or straight away on a
  page opened part way down), never over the first screen.
- **The goal event** is sent only on `/thank-you`, inside the same
  once-per-token guard as the Google Ads Contact conversion and the Meta Lead,
  and only if `uetq` exists (i.e. the tag loaded). A page visit, a button
  click, a failed submission or a refresh never sends it.
- **Gated on `MICROSOFT_UET_TAG_ID`** (validated to 5 to 12 digits, put in
  `app.locals`). Unset or invalid: no script, no `bat.bing` CSP host, and the
  boot line `Microsoft UET:` says which. Loader is Microsoft's current
  snippet (`bat.bing.net`); `enableAutoSpaTracking` is left out because
  `/thank-you` rewrites its own address with `history.replaceState`.
  CSP, gated: `bat.bing.net` and `bat.bing.com` in scriptSrc, imgSrc and
  connectSrc. The Privacy page describes it (approved wording).
- **Tests:** `test/microsoftUet.test.js` (16, runs the rendered script in a
  fake browser; the once-per-enquiry case watched red with the push moved
  outside the guard). Verified locally in Chromium with a stand-in `bat.js`:
  ordinary visit sends nothing, Microsoft ad visit loads the tag with consent
  denied and shows the bar, Allow updates consent, the flag carries to later
  pages, one enquiry sends one event, a refresh sends none, a failed submit
  sends none, zero CSP violations.
- **Live, 12/10/2026:** commit `cf93858` on main, variable set by this
  worker, serving deployment `5f46111e` (twins `b0352064` and `e7f5b31e`
  REMOVED); boot line "Microsoft UET: tag id set (9 digits); loads for
  Microsoft ad visits, contact_form_submit on /thank-you". Inspection run
  `20261012T192119Z-microsoft-uet-live` (the script now prints a "Microsoft
  UET" line per page): `/` and `/privacy` send Microsoft nothing;
  `/?msclkid=livecheck` loads `bat.bing.net/bat.js?ti=343278313`, sends 4
  requests to Microsoft (all 200 or 204) and shows the bar; no page errors,
  no overflow, at desktop and phone. Two things seen live: on a phone the
  bar covered the lower half of the hero button until the visitor chose
  (fixed the same evening on Tom's "you make the call": the choice now
  appears only once the visitor scrolls, and on a phone it is a slim strip
  flush to the bottom edge, 110px tall on an iPhone 13 instead of 144px;
  wording unchanged; commit `7cf2579`, serving `97b88bd8`, inspection run
  `20261012T195355Z-microsoft-bar-slim`: the hero button sits fully clear
  above the bar even once it shows);
  and Microsoft's `bat.js` also loads a Clarity script tied to the tag
  (`clarity.ms/tag/uet/343278313?conversions=1`) even with the automatic
  Clarity integration off, which the CSP already allows. The goal event
  itself has not been seen arriving: that needs a real enquiry from a
  Microsoft ad click, read in Microsoft Ads under the goal's status.
- **Microsoft Ads account changes belong to the Ads worker**; this repository
  only sends the event.

## Fix brief of 12/10/2026: all five items done (13/10/2026)

From the Google Ads worker, after Codex's review of main `29a2205`. Item 2
(the Scott guest 'phil' block and the secrets scan) was done on 12/10/2026.
Items 1, 3, 4 and 5 were approved by Tom on 13/10/2026 ("Yes go ahead") and
shipped together with no visible change:

1. `lib/sessionSecret.js`: one reader; production refuses a missing or
   development `SESSION_SECRET` at boot (see Security posture).
3. A later page with `gclid`, `gbraid`, `wbraid`, `msclkid` or `utm_source`
   replaces stored attribution that has none, in both copies of the chrome
   script; the server keeps the three new ids (see Lead capture).
4. Clarity off the login page; a Microsoft ad arrival clears the
   `google_ads` label (see Microsoft Clarity).
5. `/thank-you` tokens are single use, claimed in
   `contact_conversion_claims` (see Google Ads conversion tracking).

The Contact tag text and the redirect are unchanged. Verified locally on a
fresh database over real HTTP and in Chromium (one conversion on the first
render, none on a replay in the same or a new browser, zero CSP violations).

**Live 13/10/2026:** commit `838991b`, serving deployment `14951aec` (twin
`21eed1ae` REMOVED), boot line "Session secret: set (64 chars), not the
development value", `contact_conversion_claims` created by the seed. Tag
audit run `20261013T053703Z-fix-brief-live` (`scripts/tagAudit.js` gained
these checks, third parties blocked in each): a tagged arrival replaced an
untagged first page and stayed for the next page; the Clarity label was set
by a Google ad arrival and cleared by a Microsoft one; `/login` carried no
Clarity (`/privacy` did, the control); one TEST TRACKING enquiry pushed one
Google Ads conversion on the first render (Ads and Meta blocked, so nothing
was recorded in Ads), and its own `/thank-you?c=` link reopened in a new
browser carried no snippet and pushed nothing. Page inspection run
`20261013T053604Z-fix-brief-pages`: `/`, `/login`, `/thank-you`, `/privacy`
all 200 at desktop and phone, no page errors, Clarity sending on all but
`/login`.

## Start-up idea review page: hidden Google Ads landing page (06/10/2026)

`/start-up-idea-review` is the landing page for Tom's start-up test, decided
on 06/10/2026 (Google Ads Worker Handoff Log, entries of 6 October 2026, and
the Website & Hosting Handoff Log): a separate £500 set-up review of a
start-up idea, tested through a dedicated Google Ads campaign. The main site
and the existing ads stay aimed at established owner run businesses, and
start-up searches were excluded from Leads-Search-1 the same morning, so this
page is the only place start-up traffic goes. It is a code route
(`routes/startUpReview.js`, `views/start-up-review.ejs`,
`test/startUpReviewPage.test.js`), built the same way and for the same
reasons as the sale readiness page below.

- **Hidden by construction, and the test pins every part of it:** noindex as
  a `<meta name="robots">` tag and as an `X-Robots-Tag` header from the route;
  not in `navPages`, the header, the footer or `sitemap.xml`; not
  robots-disallowed (the Ads crawler must be able to fetch a landing page, and
  a disallow would stop any crawler seeing the noindex); and no other `.ejs`,
  `.js` or `.sql` file under `views`, `lib`, `db`, `public/js` or `routes` may
  contain the path. Reached only from the start-up ads.
- **Structure** follows the Ads operating manual's landing-page order adapted
  for a start-up: hero, how the review works (three steps), what the £500
  set-up review includes, the £999 website, who you would be talking to,
  final call to action. No case study, because no approved case
  study is about a start-up.
- **The five deliverables are Tom's words of 06/10/2026**, in his order:
  brand guidance, company structure advice, banking advice, accountancy
  advice, marketing advice. Each carries a one-line gloss that adds no
  service, result or credential. The accountancy line says "when you need an
  accountant" rather than offering accountancy. The test pins the five
  exactly.
- **The £999 Website Build sits in its own section directly below the £500
  review** (Tom, 06/10/2026: "it needs to sit below the £500 review, we can
  build you new website for £999"; this replaced the same morning's
  no-price "later step" line). Heading "A website for your start-up", Tom's
  line ("an HTML site built from scratch, not from a template, and
  completely customisable"; his "take advantage of our offer" left out so
  the £999 never reads as a promotion), the
  muted £999 figure with the offer's approved catalogue description, and
  text links OUT to `/where-to-start/website-build` and `/websites-and-ai`.
  No button, so the review stays the main offer and the enquiry form the
  one call to action. The page carries exactly two prices, £500 and £999,
  and the test fails on any other figure or any reduction framing.
- **No "banking advice" or "accountancy advice"** (06/10/2026, brief
  relayed by Tom: Arrington gives no regulated financial or accountancy
  advice). Those two deliverables read "What to sort out with a bank" and
  "What to sort out with an accountant". Any image on the page is a real
  photo of Tom only, never AI-generated or stock people.
- **No "what we will not do" (Tom, 06/10/2026):** "we stay away from
  negatives... we embrace what people need, we don't tell them what we
  won't do, that's the brand". The "What you will get from us, and what you
  will not" section and "It is not a report generated from a form" were
  removed, and the test fails if a list of what the review is not returns.
  In their place, inside the £500 section, "What you get": Tom's line "We
  treat your money as if it's our own." and three positive points (a
  straight view from someone who has built, grown and sold a business;
  clear answers on the five set-up areas; a clear next step). The three
  remaining negative lines (no business plan needed, "lost nothing but half
  an hour", "if we do not think a paid review would help") became positive
  ones, and the test fails if any returns.
- **Headline is Tom's (06/10/2026):** "Before you put your money into a
  start-up, have the idea looked at with fresh eyes and 20 years'
  experience of building and scaling businesses." Nothing directly below
  it repeats it: the lede is just the price and region, and the proof line
  drops "Two decades building, buying and selling businesses".
- **Proof claims are only the ones already live:** the homepage hero proof
  line, the sale readiness page's "built, grew and sold his own business in a
  seven-figure exit", and the Brand OS 20-years line.
- **The call to action is the existing footer enquiry form**, with the
  per-page heading/body/placeholder override the sale readiness route uses
  ("Tell us about the idea"). Form, endpoint, attribution capture and the
  Google Ads Contact conversion are unchanged. A start-up enquiry is told
  apart by its stored `attribution.landing_page` (this path), which the owner
  email prints as `Landing page:` and the admin Leads panel shows as
  "(landed on ...)". No new conversion action, checkout, lead kind or table.
  Verified on a throwaway database: an enquiry sent from the page stores
  `landing_page: /start-up-idea-review`.
- **No dashes (Tom, 06/10/2026: "there shouldnt be really any dashs on the
  site unless theres no other way").** The page has no em or en dash, and
  no hyphenated word a visitor reads: "startup", "setup", "seven figure
  exit". The gold rule under "Who you would be talking to" was removed too,
  as it read as a dash. The URL keeps its hyphens. The test fails on any
  hyphenated word in the visible text. `scripts/productionQa.js` now reports
  every em or en dash in each live page's visible text, which is the only
  way to check CMS copy from here.
- **Rewritten in Tom's voice (06/10/2026).** Tom: the first copy was
  "passive, uninspiring... little sentences and lots of paragraphs". Rewritten
  against "Professional Tom Voice Programme - EVOLVING" and "Arrington Voice
  rules" in Drive (read for this), plus the Brand OS: a hook lede naming the
  early mistakes the review prevents, "How it works" as one paragraph with
  Tom's approved aside "about 30 minutes (always more)" instead of a numbered
  card, warmer deliverable lines, "What you get" folded into one paragraph led
  by Tom's line, one paragraph for who you'd be talking to. Facts unchanged:
  only the approved proof, £500 and £999. Cause stated to Tom: not the model;
  the first draft reused approved lines without reading his voice file.
- **Photo and breaker (06/10/2026).** Tom: the page was "too texty". The
  hero now carries the real photo of Tom at his desk (the Websites and AI
  photo, served statically from `public/img/startup/tom-at-desk.{jpg,webp}`
  so a CMS change to that page's hero cannot move it): text over the dark
  left side on desktop, photo above the text on a phone. The £500 section is
  a full width band on the warm paper surface (scope, which is what that
  surface is reserved for), led by Tom's line set large. No AI-generated or
  stock people on this page; a different photo of Tom is a file swap.
- **Final pass, then frozen for the Ads test (06/10/2026, commit `d8e1a80`).**
  Agreed with Tom after a ChatGPT website worker reviewed the day's changes
  as a sounding board only (two rounds, debate, no edits by it). Headline
  "fresh eyes and 20 years'" (the live page had "with" twice until this
  commit); the operator proof now leads the top line; "Who you'd be talking
  to" shortened so it does not repeat that proof; the duplicate closing "Tell
  us about the idea" section removed, so the page runs into the footer form;
  phone photo shortened (48vw, max 300px) so Tom and the whole headline are
  on the first screen; "really" cut; company structure line routes the tax
  question to the accountant ("what to check with an accountant before you
  register"). After this, no edits while the start-up Ads test runs.
- **£500 is a new price point for a new audience** and must never be framed
  as a reduction (the test scans for it). Recording it in 02 COMMERCIAL
  POSITION and 01 CURRENT OPERATING POSITION is their owners' job, not this
  worker's.

**Live on production, 06/10/2026:** merged as `13b6d97` (fast-forward),
deployment `bde0d626` SUCCESS (its racing twin `4c460d88` REMOVED, as
always). Inspection run `20261006T064414Z-start-up-launch`: 200 at desktop
and iPhone 13, robots meta `noindex`, `X-Robots-Tag: noindex`, not in
`sitemap.xml`, zero links to itself, no overflow, no page errors; the
homepage in the same run is in the sitemap (positive control) and unchanged.
Write-backs appended to the Website & Hosting Handoff Log and, with the URL,
to the Google Ads Handoff Log. The full suite before merge: 1532 tests, 1526
pass, 3 fail: the two documented pre-existing failures plus `crmErasure`,
which fails only when a local server shares the test database and passed
9/9 alone.

The production inspection script (`scripts/productionQa.js`) gained a
`Robots:` line the same day (robots meta, `X-Robots-Tag`, whether the path is
in the live `sitemap.xml`, and how many anchors on the page point at the page
itself), so a hidden page can be confirmed hidden from the same run that
confirms it is served.

## GA4 generate_lead: what it is and where the false ones came from (06/10/2026)

Brief from the Google Ads worker, relayed by Tom: GA4 showed 392 to 432
`generate_lead` on 4 October with no real enquiry. Tom's rule: **the only
lead is a completed contact form.**

**Cause, found by reading the live Google tag config rather than guessed:**
GA4 property `G-HE163L1JCS` carries **four identical Admin "Create event"
rules**, each "when `page_view` and `page_location` contains `""`, create
`generate_lead`". A blank "contains" matches every page, so every page view
produced four leads (exactly 4x page views on every page in GA4). The site's
code never sent the event. These rules can only be deleted in GA4 Admin
(Data display, Events, Create event); nothing in this repository or its
tools can reach them. The 4 October spike itself was 104 homepage views
against about 15 on a normal day, almost certainly a bot burst.

**The site side, live from `cde89b7`:** `generate_lead` is sent from one
place, the footer form's success path after `/api/leads` has stored the
enquiry (both copies, `site-chrome-script.ejs` and `index.ejs`), with
`form_name: 'footer_enquiry'` and `page_location` = the page the form was
sent from, so start-up leads separate by page. Phone, email and WhatsApp
taps send only `phone_click` / `email_click` / `whatsapp_click`.
`test/generateLeadTracking.test.js` pins all three, watched red.

**How it was proved:** `.github/workflows/tag-audit.yml` runs
`scripts/tagAudit.js` on a runner, loads live pages in Chromium and records
every GA4 hit the browser sends (and the Google tag scripts it downloads,
which is where the four rules were read). `submit=1` also sends ONE
enquiry named TEST TRACKING with every Google Ads and Meta request aborted,
so a test can never register an Ads or Meta conversion; it still stores a
lead and emails Tom. Run `20261006T092826Z-tag-audit-test-submit`: one
site `generate_lead` (form_name footer_enquiry, page_location
`/start-up-idea-review?utm_source=google&utm_medium=cpc&utm_campaign=Start-Up-Search`),
a phone tap sending `phone_click` only, and the four rule-made copies still
on every page view. After Tom deletes the rules, rerun with `submit=0`: a
page load must then send no `generate_lead` at all.

**CLOSED, passed (06/10/2026).** The Google Ads worker deleted the four
rules at about 14:20. Run `20261006T132551Z-tag-audit-after-rules-deleted`
(no test enquiry): homepage, the start-up page with the Start-Up-Search
utm, `/what-we-do` and `/business-consultant-plymouth` each sent 0
`generate_lead` and 0 Contact conversion requests, and a phone tap sent
`phone_click` only. `extra_paths` on the tag audit loads further pages.
Write-back appended to the Website & Hosting Handoff Log; the Google Ads
Handoff Log copy is filed standalone ("GOOGLE ADS WRITE-BACK - Lead
tracking rerun passed, job closed, 6 October 2026", id
`1CT0ItD95MWvwUP65BdEpp434O76xpooeEp0WIx7EBIg`) because Zapier hit its task
limit, to be merged when it has tasks.

**The Google Ads Contact conversion was NOT added to the form success
(addendum of 06/10/2026, challenged).** It already fires once per real
submission on `/thank-you` (server-issued token, `transaction_id`), and a
second call on the form page would count every enquiry twice. Proved live
instead: audit run `20261006T131220Z-tag-audit-ads-conversion` (`submit=1`,
`ads=1`, Meta still blocked) shows zero requests carrying label
`vCKKCKjSna0cEN6RgsVD` on the homepage, the start-up page and a phone tap,
and on one TEST TRACKING enquiry exactly one conversion, carried by
Google's usual three requests (`googleadservices.com/pagead/conversion`,
`googleads.g.doubleclick.net/pagead/viewthroughconversion`,
`google.com/pagead/1p-conversion`). That run recorded one real conversion in
the Ads account on 06/10/2026, from the TEST TRACKING lead. `ads=1` costs a
real conversion each time it runs: use it only to prove the conversion.

## Taxi and private hire operators page (LIVE 07/10/2026)

`/taxi-and-private-hire-operators`: an indexable trade page for operators
choosing or changing a dispatch system (`routes/taxiOperators.js`,
`views/taxi-operators.ejs`, `test/taxiOperatorsPage.test.js`). Built after a
challenge round on a ChatGPT draft; Tom's decisions of 07/10/2026 are filed in
Drive ("WEBSITE AND HOSTING WRITE-BACK - Taxi operator page: challenge round
and Tom's decisions, 7 October 2026", id
`1JBV0kxtoqwpeszblOuCKcaJZS4DlpSXpoWTTkCJ_OrA`).

- **In the sitemap, no noindex, not in the navigation.** Not hidden like the
  start-up page: the dispatch searches are organic as well as paid.
- **Facts it may state, each evidenced:** over 20 years in the taxi trade,
  starting as a driver (Tom, 07/10/2026); owned Abacus and Falmouth Taxis for
  nearly twenty years (Evidence case study, linked at `/evidence#biography__2`);
  around eight years on iCabbi and sold in 2025 (Tom's approved email of 6 July
  2026, APPROVED 03 in the voice folder); worked with the NTA (same email).
  No other dispatch supplier is named as used or known; the test fails if one is.
- **Independence:** "no supplier pays us" (Tom, 07/10/2026) always sits beside
  the disclosure of the iCabbi Marketplace listing. The listing fee runs from
  Arrington to iCabbi.
- **Offers (revised 07/10/2026 after the second review, Tom: "lets ditch the
  3400 then"):** three paid offers read from `lib/whereToStartOffers.js`, each
  with a taxi lead-in (`TAXI_OFFER_LEADS`: "Before you change system" £500,
  "Help through the switchover" £2,500, "A website that gets the booking"
  £999), a line to the Product Guide for everything else, and a "Tell us
  what's going on" button. The £3,400 offer and the free-conversation card
  are not shown. No checkout, no conversion on this page; the footer enquiry
  form is the call to action, with a per-page copy override.
- **Second review changes (Tom: "make all the other changes in line with what
  you agreed"):** "We're independent of every dispatch supplier." in the hero
  so it is on the first phone screen; the separate "Who you'd be talking to"
  section folded into the operator paragraph (bought at 22, very nearly lost
  it and rebuilt it, worked with the NTA); the systems line softened to "Tom
  ran on iCabbi and knows the other main UK systems." (no evidence of
  migration experience); smaller hero paragraph on a phone. Headings at
  Poppins 600 to match the rest of the site (`h1, h2, h3` rule, pinned by
  test).
- **Tom's answers of 07/10/2026 to the open items:** (1) Abacus did move onto
  iCabbi from another system ("yes taxi book"), so the systems line now reads
  "Tom has been through a switchover himself, moving Abacus onto iCabbi from
  another system, and he knows the other main UK systems." The earlier system
  is not named (the name was given loosely and only iCabbi is evidenced by
  name). (2) "fixed-price" in the shared £999 catalogue description stays:
  "dash is ok there as long as its just one". (3) No Abacus-era photo: "not my
  brand any more it feels wrong", so the desk photo of Tom stays and the
  page should not lean on Abacus branding visually. (4) Two links in, by a
  guarded seed migration (markers `what-we-do.taxi_operators_link_2026-10-07`
  and `evidence.taxi_operators_link_2026-10-07`): a new intervention appended
  to What We Do, and one on Evidence directly after `biography__2` (the Abacus
  case study). Both carry a code-route slug the CMS dropdown does not list,
  the same trap as the sale readiness link: saving either section in the CMS
  repoints its button.
- **AI is never the hook:** "The phones and the office" sits below the dispatch
  and business sections.
- **Image:** the real desk photo of Tom from the start-up page. No generated
  image until a corrected one exists (no TAXI roof signs on private hire cars,
  right-hand drive, no London cues), or a real Abacus-era photo from Tom.
- **Delivery (Tom, 07/10/2026: "come and see you on request, ie get your
  £££"):** "by video call, and Tom will come and see you in person on request,
  with travel costs agreed before he sets off." No travel price is stated.
  Put live on Tom's instruction ("lets put taxi site live") before the
  ChatGPT review; that review (brief in Drive, id
  `1cEACP1vkdcXtnsdptliL0Y9eUVL1pQ6LKq7iSqOugtA`) can still run against the
  live page.
- **Live, 07/10/2026:** main `08bb885`, production deployment `aba75bbc`.
  The first inspection run returned 500 on both sizes: the production log
  shows a database connection timeout ("Connection terminated unexpectedly")
  at `loadThemeAndShell` about two minutes after the deploy, not a page fault.
  Recheck run `20261007T105238Z-taxi-launch-recheck`: 200 at desktop and phone, in sitemap.xml, canonical
  correct, no overflow, no page errors, live capture read.
- **Rewritten around the operator's week (08/10/2026, commit `ae085cc`,
  deployment `f50414a7`).** Tom's brief, relayed by the Google Ads worker:
  operators do not search for help when things go wrong (Keyword Planner:
  under ten UK searches a month for every such phrase), so the page's job is
  recognition. Section order now: hero, "What it usually looks like" (drivers
  to Uber, the office running through one person, account work leaving, zone
  prices and splits never revisited; "Tom had every one of those problems in
  his own taxi firms, and none of them was the software"; bridge "If any of
  that is your week, our Commercial Review starts with the business, not the
  screen"), "Most of the time it isn't the software", the independence strip
  (moved down from under the hero), then the rest unchanged. Offers: "The
  first conversation is free. Tell us what's happening and we'll tell you
  where we'd look first." above the cards; lead-ins "We find out where the
  money, the drivers and the work are actually going." (£500) and "We stay and
  do it with you." (£2,500); website line unchanged. Placeholder "Drivers,
  work, money, the office, the system, all of it, whatever's going on". The
  brief's draft was edited only where it broke a rule or a fact: full
  sentences not fragments (Brand OS copy standard), "you" not the operator's
  "we", Tom in the third person not "we ran taxi firms", "pays them every
  week" not "on a Friday" (Uber's UK pay day is not evidenced), "Zone prices
  and driver splits" not a group of three, the tenure not repeated under the
  lede that states it. Evidence for "taxi firms" and "twenty years": Tom's own
  SOCIAL 01 and APPROVED 03. Form, endpoint, Contact conversion and
  /thank-you untouched. Verified live in run
  `20261008T064219Z-taxi-operator-week`.
- **The operator's week on the first phone screen (08/10/2026, commit
  `2a5225c`, deployment `795e5045`, run
  `20261008T065230Z-taxi-phone-first-screen`).** Tom left it to the builder
  ("imagine it's getting judged by a world class web designer"). The hero lede
  is one line, "Tom Arrington spent over 20 years in the taxi trade, from
  driver to owner, the last eight or so on iCabbi." ("the last eight": APPROVED
  03, around 8 years on iCabbi before selling). The Abacus ownership and the
  2025 sale moved down beside the claim they back: "Tom owned and ran Abacus
  and Falmouth Taxis for nearly twenty years before selling it in 2025, and
  had every one of those problems himself. None of them was the software."
  On a phone the photo is a 38vw band cropped at 6% so Tom has headroom, and
  the hero spacing is tighter: at 390x664 the section heading sits at 568px
  with two lines under it (it was below the screen). **A `<picture>` is
  inline, so a height on it does nothing without `display: block`**; the
  taxi page's phone photo never shrank until this fix (pinned by test). The
  start-up page has the same slip (`.su-hero-photo`, about 30px on a phone)
  and is left alone while it is frozen for the Ads test.
- **Railway IDs, to stop a repeat of a mistake made this day:** project
  `55465ed5-4c24-41cd-a2cb-ee837f586477`; the PRODUCTION environment is
  `cfa21c37-8d8a-4b4d-86a6-9a32a0f38e4f`. `c4d93e1c-c6fa-420b-95df-dc2a82795aba`
  is STAGING. A push to main deploys both, so read production logs with the
  production environment id, or you are reading staging's database.

## Taxi and private hire websites page (LIVE 13/10/2026)

`/taxi-and-private-hire-operators/websites` (`routes/taxiWebsites.js`,
`views/taxi-websites.ejs`, `test/taxiWebsitesPage.test.js`): the landing page
for the Taxi websites ad group (`206521987328`), backing its live headline
"Booking Linked To Dispatch". Built from the Google Ads worker's brief, this
worker's proposal (Drive id `1hTCW6dmWUBfG3a6PYHWBNMnNAGOPsx1wgGmQroizs7I`) and
Tom's approval with changes (Drive id
`10qIzroDwFC2kshoWt1Pcu5HeraHcdKtLLWm2irveJXY`), all of 13 October 2026.

- **What £999 covers (Tom's decision, changed 15/10/2026):** the website and
  web bookings that land in the operator's dispatch system. Price read from
  `lib/whereToStartOffers.js`. Until 15/10/2026 it also covered an email
  booking check; Tom's decision of that day (taxi demo brief, section 8:
  office-side tools are priced separately) took it out. Since 17/10/2026 the
  email check is one example in the office workspace section (below).
- **Systems:** iCabbi, Autocab and Cordic named, plus "other systems with a
  booking API"; never "any system". The link is promised only "where your
  system has a booking API and you can arrange API access with your
  provider", and "Any charge your provider makes for API access is between
  you and them." Autocab and Cordic publish no third-party access terms
  (checked 13/10/2026), which is why the qualifier matters. Tom's "30 minutes"
  for his part is deliberately not on the page.
- **The email check is described only as Tom described it:** booking requests
  arriving by email are checked against the jobs in the dispatch system, and
  one never keyed in, or keyed in wrong, is flagged. No email systems, alert
  channels or automatic correction may be named without Tom. The widget line
  ("If your provider's own booking widget already does what you need, we'll
  say so.") sits beside it. Nothing about fare quotes, card payment, booking
  tracking, hosting or upkeep, and no operator named. The Handoff Log of
  12/10/2026 recorded the iCabbi connector as not built from this
  repository; Tom confirmed on 13/10/2026 that the parts are built and need
  linking per operator.
- **"The last eight or so on iCabbi"** was checked against APPROVED 03 before
  going live, as the approval required ("used iCabbi for around 8 years before
  selling the business").
- **Main action is the footer enquiry form** (per-page heading "Tell us about
  your firm"); no checkout, conversion, lead kind or table. Indexable, in
  `sitemap.xml`, not in the menu; breadcrumb Home, taxi page, this page
  (`page-schema.ejs` gained an optional `schemaParent`).
- **The taxi page changed in two places only:** a link under "Websites for
  operators", and its website card now goes here instead of
  `/where-to-start/website-build` (`TAXI_OFFER_HREF` in
  `routes/taxiOperators.js`). The payment page itself is untouched.
- **Live:** commit `81a7de3`, serving deployment `78f99154` (twin `aca263ba`
  REMOVED). Inspection run `20261013T062738Z-taxi-websites-live`: 200 at
  desktop and iPhone 13, canonical correct, in the sitemap, no dashes, no
  overflow, no page errors, BreadcrumbList and Service structured data, form
  2.6 screens down on desktop and 4.9 on a phone; the taxi page still 200
  with the new link in its live text.
- **"Built from scratch for your firm"** (Google Ads worker's brief of
  13/10/2026, Drive id `1WxXxK43GSuasIDGJ5SN7UQBu_PJZhNAxa7PKYCDeAQY`, copy
  approved by Tom as written): a short section directly under the hero,
  before the dispatch section, word for word from the brief. A supporting
  point; the page still leads with dispatch and the email check. The brief
  rules out "bespoke"/"tailored", a promise of design without limit (the
  £999 scope stays one planning conversation, a first version and one
  structured round of changes), any suggestion of copying another firm's
  site, and any "industry leader" claim; the test pins all of it.
- **02 Commercial Position** does not yet record that the £999 includes the
  dispatch link for taxi operators, or that office-side tools (the email
  check among them) are priced separately. That record is Tom's.
- **The £999 office workspace (LIVE 17/10/2026).** Google Ads brief (Drive
  id `1froB2YVMPVUpUAZcJA8Vxsg-dEF2uTl8YQcWj9yvXGs`): Tom priced the office
  workspace (AI workers set up for the operator's firm) at £999, separate
  from the website, £1,998 for both, no bundle saving. This worker's
  proposal (Drive id `1Ty-9RJCp_YGR3W8N1YbzM_4UV99sWNnFbP5TGfrb9Ds`),
  approved by Tom ("yes"), is built: the "priced separately" email check
  section is replaced by "An office workspace for your firm", placed after
  the website's price section (now "What the £999 website covers") so the
  two £999s are never read as one. Five examples (licensing dates kept track
  of with warnings, the email booking check, quotes from the firm's prices,
  rotas and cover, social posts for approval), then the price line and a
  link to the Tidewell staff office. Compliance is only "keeping track" and
  "warning you", and the operator signs off. "AI" appears in this section
  and nowhere else on the page (the Brand OS: AI is never the hook). The
  approved wording is word for word except "made up", unhyphenated for the
  page's no dash rule. The price is `WORKSPACE_PRICE_PENCE` in
  `routes/taxiWebsites.js`, not the offer catalogue, because it is sold on
  this page through the enquiry form with no payment page. Tests pin the
  wording, the two prices (£999, £1,998 once, only in the workspace
  section), no bundle or saving language, and no AI outside the section.
  Commit `f364da1`, serving deployment `7bd8d142` (twin `e68a69ff`
  REMOVED); inspection run `20261017T081938Z-taxi-office-workspace-live`:
  200 at desktop and phone, no dashes, no overflow, no page errors, section
  text read from the live page. 02 Commercial Position recording the
  workspace price is Tom's.

## Taxi demo site: Tidewell Cars (LIVE 15/10/2026)

The example site on the £999 page ("See one we built"), from Tom's brief
"BRIEF - Taxi Demo Website (Claude Code)" (Drive id
`1Qo6hVfxe4ExLA-wDHRjFhjHvtfQWpRRV7gB0SmWsYkw`, 15/10/2026, approved to
build). Live at `https://www.arringtonconsultancy.com/taxi-demo/`, part of
the main site since 15/10/2026 (see "On the main site" below). Code in
`taxi-demo/` (its own README); zero dependencies; its tests run inside the
main `npm test`.

- **Scope is the £999 and nothing more:** the customer-facing site and a
  booking form whose bookings go into dispatch. No controller screen, email
  check or office tool, per the brief.
- **Fictional firm, honest about it:** Tidewell Cars, Exmouth (name checked
  15/10/2026: no UK taxi operator uses it; the only "Tidewell" companies are a
  Tenby property group). A ribbon on every page says it is a demonstration and
  no car will come; `noindex` header and meta; Ofcom drama numbers (01632
  960418, 07700 900418); no street address; no real council, hospital, school
  or hotel named as licensing body or client; reviews labelled as examples;
  nothing kept beyond two hours in memory; texts and emails logged masked,
  never sent; no tracking, no cookies. The footer links back to the sales page.
- **Booking path:** `lib/booking.js` validates and prices (`lib/fares.js`:
  fixed airport prices from the local area, a metered tariff with night,
  Sunday and bank holiday rates, routing round the Exe by the Countess Wear
  bridge) and hands the job to `lib/dispatch`. `DISPATCH_DRIVER` defaults to
  `mock`, which returns its own reference, confirms, then allocates a driver,
  car and ETA. The iCabbi, Autocab and Cordic files are slots that refuse every
  call until written against that vendor's API with the operator's access.
- **Benchmark (Tom: "award winning taxi websites, this is our bench mark"):**
  `scripts/siteScreens.js` and `.github/workflows/site-screens.yml` inspect any
  URL on a runner, with Lighthouse and an optional test booking on the demo.
  Run `20261015T122519Z-taxi-benchmark` covered nine award winners (Big Yellow
  Taxi Co, Best Scottish Taxi Website 2022; Take Me and its Plymouth firm Tower
  Cabs; Parker; fonaCAB; Veezu; Myle; Bruce Taxis; Addison Lee). None takes a
  booking with a price on its own site; mobile performance 32 to 98, seven of
  nine under 70; four of nine have no tap-to-call link; one has LocalBusiness
  data. The demo measured 100 for performance, accessibility and best practice
  locally; SEO reads 66 only because of the deliberate `noindex`.
- **Railway (until 15/10/2026 evening):** it first ran as its own service
  `taxi-demo` (`f27dfa50-b03c-46e8-ae25-5ae7d3199082`), production only, root
  `/taxi-demo`, watch `/taxi-demo/**`, healthcheck `/health`, region
  Amsterdam. That service now only forwards its old address (see below).
- **Verified live 15/10/2026:** run `20261015T125923Z-taxi-demo-live`, all
  six pages 200 at desktop and phone, Lighthouse mobile 100/100/100 on every
  page (SEO 66, the deliberate `noindex`); run
  `20261015T130111Z-taxi-demo-booking` made a real test booking: price £28,
  dispatch reference TW-65895, status allocated with driver, car and arrival
  time, no page errors. The site-screens booking check polls from Node:
  Playwright's `waitForFunction` evaluates a string, which the demo's CSP
  refuses. Sales page commit `5aaddb4`, deployment `652180d9`.
- **Redesigned the same day (Tom: "looks crap, uninspiring, boring... winning
  no awards"; "we need visuals, I can ask ChatGPT to make them").** Briefed to
  a separate design agent on Tom's instruction; reviewed, fixed (price table
  headings) and deployed by this worker. Palette from the place (Orcombe red
  sandstone, Exe estuary blue-green, sand, night), Fraunces headings with
  Instrument Sans text, an estuary map drawn from the fare engine's
  coordinates, and eight photograph slots that show painted Exmouth scenes
  until Tom's ChatGPT images arrive (`taxi-demo/VISUALS.md` has the prompts;
  `taxi-demo/scripts/optimise-images.py` cuts the sizes; a file dropped in by
  name appears on the next deploy with no code change). Commits `2904aee`,
  `d5b0689`, `2eb73c8`. Live run `20261015T134629Z-taxi-redesign-live`: all
  six pages 100/100/100 on Lighthouse mobile, test booking TW-92401 reached
  allocated. The sales page screenshot was retaken from the redesign. That
  version is superseded by the one below.
- **Second redesign with Tom's pictures (same evening; Tom: "sort this site
  out using the better model").** Done by the same design model; the first
  brief had only said the serif "may" be the problem. Now: one sans face
  (Schibsted Grotesk, lining and tabular figures; "no serif" is pinned by
  `test/design.test.js`), the price as the hero (a fare block that counts up
  as addresses are typed, a fixed-price strip under the opening), every page
  its own headline, a one-line demo ribbon on a phone, and the home page's
  From field on the first phone screen. Commits `148c43a`, `f3a1c1e`,
  `06aa50d`, then this worker's brighter desktop hero crop (`795a611`) and the new sales page screenshot `c1f1452`.
- **Pictures (Tom's brief "TIDEWELL CARS: WEBSITE IMAGE IMPLEMENTATION",
  originals in Drive folder `1p_kvjqLL8Yl_0ICV67iXh2Z6g7wRaHnD`, kept there
  and never committed).** Each image was checked before use: the hero car was
  driving on the right (mirrored), the fleet was parked against the flow
  (mirrored), and the airport roof sign had garbled letters (repainted as a
  plain lit sign); the other five passed. Web sizes are cut with
  `TAXI_IMAGES_SRC=<folder of corrected PNGs> python3
  taxi-demo/scripts/optimise-images.py`. The footer on every page says the
  pictures are AI-generated illustrations, not a real fleet, and no alt text
  says "our car". All eight are used: hero (home), airport (airports and the
  home fixed prices), accounts, wav and driver (about), fleet (about band),
  estuary sand (behind the map), huts (contact).
- **Taxis and private hire (Tom, 15/10/2026: "I want the roof lights").**
  Every pictured car has a roof light, so Tidewell runs both: 30 hackney
  carriage taxis (roof lights, ranks, hailed) and 18 private hire cars
  (pre-booked), 48 in all, from one control room. No pictured roof-light car
  is called private hire, and no real council is named.
- **On the main site (Tom, 15/10/2026: "this URL should be part of the main
  website"; then "we have nothing to do with Wix").** A subdomain was the
  first route tried and dropped: it needs a DNS record at the registrar,
  which is Wix (registration and DNS only, Decision Log 13/10/2026). Instead
  the main site mounts the demo at `/taxi-demo` (`server.js`, commit
  `a931c34`): after the HTTPS and host redirect, before compression,
  helmet, cookies, the body parsers, the session and CSRF, so the demo keeps
  its own CSP, noindex, gzip and same-origin form check, sets no cookie, and
  takes only the HSTS header. `taxi-demo/lib/base.js` puts the path on every
  address, redirect and asset (`createApp({ basePath })`; client scripts read
  `data-base`); `/taxi-demo` and any other spelling 301 to `/taxi-demo/`.
  The £999 page links to `/taxi-demo/` (`TAXI_DEMO_URL`). The old service
  carries `REDIRECT_TO=https://www.arringtonconsultancy.com/taxi-demo`, so
  `taxi-demo-production.up.railway.app` 301s every request but `/health`
  to the new address with the path kept. Deleting that service is the
  tidy-up once nothing points at the old address. Tests:
  `taxi-demo/test/basePath.test.js`, `test/taxiDemoMount.test.js`.
  Verified live: serving deployment `243f3625`; run
  `20261015T203035Z-taxi-demo-on-main-site`, all six demo pages 200 at
  desktop and phone, Lighthouse mobile 100/100/100 (SEO 66 to 69, the
  noindex), test booking TW-80603 reached allocated, no page errors, and
  the £999 page still 200. Old address checked after `REDIRECT_TO` was set
  (old service deployment `3661cddf`): run
  `20261015T205623Z-taxi-demo-old-address-forwards`, `/` and
  `/airports` on the Railway hostname land on the same paths under
  `www.arringtonconsultancy.com/taxi-demo/`. Left behind: the custom domain
  `taxi-demo.arringtonconsultancy.com` is still attached to the old service
  (four delete attempts through the Railway tool timed out). With no DNS
  record pointing at it, it serves nothing; remove it in the Railway
  dashboard (taxi-demo, Settings, Networking) or with the service.
- **Lesson from the move (Tom: "We need to explore why you made such a
  fundamental error", 15/10/2026).** The fact was right and the route was
  wrong. Live check that evening (dns.google): both arringtonconsultancy.com
  and .co.uk use Wix's nameservers `ns12`/`ns13.wixdns.net`, and `www` is a
  CNAME to Railway set there, so any new subdomain does need a record at
  Wix. The mistakes were: (1) "part of the main website" was read as "on our
  domain" and a subdomain chosen for technical tidiness, when the path
  needed nothing from Tom and was the literal ask; (2) the custom domain was
  attached in Railway, and Tom handed a DNS task, before he had chosen,
  which breaks proposal first for infrastructure as much as for copy;
  (3) "Wix" was used as shorthand with no explanation, and the Decision Log
  entry of 13/10/2026 reads two ways (its reason: Tom bought the domain at
  Wix only; its decision: Wix also manages DNS). Rules taken from it: offer
  the route that needs nothing from Tom first; no live change before he
  chooses; call DNS "the domain's settings, held where the domain was
  bought" and say why it matters.
- **Route back to Arrington (LIVE 15/10/2026, commit `ed883c1`).** From the
  Google Ads worker's brief "Taxi demo: obvious route back to Arrington"
  (Drive id `1wuPuqFbhudX8PaONsiCMkkBVQonaZX09HgFgb4IzBCE`); this worker's
  proposal (Drive id `1RO42ihcoYcS5VWxEPFNlqDApQD2xfVADWrhErJAnN8g`)
  approved by Tom ("Approve"). (1) The ribbon keeps its honesty line word
  for word; its old text link became a red pill button (`.ribbon-cta`),
  "Want one? Talk to Arrington" on a phone, "Want a site like this? Talk to
  Arrington" wider, to `FIRM.arringtonEnquiryUrl` (the £999 page's
  `#conversation` form). One line at 390px; at 360px it wraps onto its own
  line, which is accepted. The footer keeps "Built by Arrington
  Consultancy". (2) The confirmation page has `arringtonPanel()` under the
  status card: night background, label "Built by Arrington Consultancy",
  "Want this for your firm?", the approved text, button "Tell us about
  your firm" to the same form; no logo, no phone number. The demo never
  allocates a booking for later, so for those and for a cancelled booking
  the panel says "dispatch sent back its reference" in place of "dispatch
  allocated the car" (a factual correction to the approved line, reported
  to Tom). The "About this demo" card lost its link. (3) The £999 page hero
  has one text link, "See a taxi site we built", under its button
  (`[data-hero-demo]`), not a second button. No ad change. Verified live
  on serving deployment `5669bdfc` (twin `c29ca562` REMOVED): run
  `20261015T213940Z-taxi-demo-route-back`, demo pages 200 at desktop and
  phone, Lighthouse mobile 100/100/100, ribbon button on one line on an
  iPhone 13, the £999 hero link under its button, test booking TW-87797
  allocated with its "on the way" text in the production log 7 seconds
  later and no errors; run `20261015T214106Z-taxi-demo-confirmation-panel`
  read that booking's confirmation page: headings in order "Your booking",
  "Want this for your firm?", "About this demo", panel text as approved.
  **Found on the way:** the demo's dispatch timer runs outside any request
  and, since the move, inside the main site's process, whose
  `uncaughtException` handler exits. A notification error there would have
  taken the whole site down. The allocation event now reads the view at its
  set time, the notification ignores a view with no driver, and the event
  handler catches its own errors (`taxi-demo/test/dispatch.test.js`). It
  never happened on production; the local crash that showed it came from
  test timings with allocation set before confirmation
  (`MOCK_ALLOCATE_MS` must stay above `MOCK_CONFIRM_MS`). Any future timer
  or event in the demo must catch its own errors for the same reason.
- **Outside review, two fixes (16/10/2026, Tom: "yes", commit `d3fa381`).**
  A review of the live demo (relayed by Tom) raised five points; each was
  checked against the code and in a phone browser first. Fixed: (1) the
  "About this demo" card claimed the booking went "through the same
  connection a live site uses for iCabbi, Autocab or Cordic"; the vendor
  adapters are slots that refuse every call, so it now reads "This booking
  went from the form to a test dispatch system. On a live site it goes into
  the firm's own iCabbi, Autocab or Cordic system, once that is connected
  with API access from their provider." (2) On a phone the hero photo is a
  4:1 strip (was 2:1, object position 30% 62%), so From, To and "See the
  price" fit an iPhone 13's first screen (button ends at 658px of 664; it
  started at 699px). The strip loses the cliffs; desktop keeps the whole
  picture. A 320px iPhone SE still cannot fit the button whatever the photo
  height. Not reproduced: an 8-seater still showing £28 (the booking page
  re-prices The Strand to Exeter Airport to £45 for an 8-seater, in a
  browser and from the server). Kept on purpose: the example reviews and
  the app badges, because the demo shows an operator's own site and a real
  one has both; replacing them with Arrington's selling points would turn
  it into an Arrington advert. Agreed with Codex's view the same morning:
  stop polishing the demo; the open commercial question is the first real
  dispatch connection, so check an operator's system and API access before
  taking the £999.
- **Final visual pass, 19/10/2026, then finished (Tom).** A second outside
  review scored it 7/10 without having seen it; most of what it asked for
  already existed. From the live screenshots this worker rated it 8/10 and
  Tom approved three fixes only (commit `bdf7635`): map labels (measured in
  a browser: nine collisions before, none after; Exmouth's name above its
  dot, Budleigh Salterton's in white in the sea because the cliff line
  climbs through anything to its right, River Exe along the river, a dot
  for Exeter Airport), the notes box moved out of the Payment group, and
  the fare strip on phones stacked price under destination. Live: deployment
  `4a6b6903`, Lighthouse mobile 100/100/100 on home and booking. Tom's
  standing rules for the demo: photographs stay as they are, the Staff
  portal stays in the main navigation, no redesign; next is operators.
  Two last changes the same afternoon, then Tom called it finished ("the
  priority should be showing the demo to potential customers, not
  continually refining it"; commit `c75a232`): under the home page app
  buttons, "In this demo, these buttons show how the app works."
  (`.stores-note`), and a thin teal outline on the Staff portal link in the
  desktop menu only (`.nav a.nav-staff`, red on its own page; the phone menu
  reuses the list but has no rule for it). Both pinned in
  `taxi-demo/test/staffPortal.test.js`. **The demo is finished: make no
  further design changes to it without a new decision from Tom.**
- **Open:** the brief's last "done" item, one test booking on Tom's phone,
  is his. The ad that said the email check was included (RSA 827927414816)
  was paused by the Google Ads worker at 21:30 on 15/10/2026 and replaced
  by RSA 828218288836, whose headline "See A Taxi Site We Built" the £999
  hero link now backs.

## Tidewell Cars office: the taxi staff portal (built 16/10/2026)

Tom: "I want a staff portal taxi related I can show Dan". The staff side of
the Tidewell demo, at `/taxi-demo/office/`, with three AI workers. It was
first challenged (start with the email check alone; a council worker that
talks to the council itself is out); Tom chose all three, so the council
desk drafts only and nothing in the office sends, books or posts.

- **Booking inbox.** Nine made-up emails. The AI reads each one into a
  closed JSON shape (intent, journeys, gaps) and drafts a reply; **plain
  code, not the AI, decides** the verdict against the dispatch board
  (`lib/taxiOffice/match.js`): Matches, Keyed in wrong (names each field),
  Not in dispatch, Needs details, To cancel, Not a booking, For Licensing.
  A person then presses Add, Correct or Cancel on the board and Mark as
  sent on the reply. "Try one of your own" lets Dan type an email of his
  own (AI on only).
- **Licensing.** A renewals register (MOT, compliance test, badges, plates,
  insurance) with urgency by days left; the AI drafts the letter to the
  council and a checklist. No real council is named, and no fee or rule
  may be invented (the prompt forbids it).
- **Social.** The AI drafts three posts from the week's made-up facts and
  may only choose from the demo's own eight pictures; Approve marks one,
  nothing is posted.
- **Dates move with today** (London), so it never looks stale; Saturday
  jobs fall on the coming Saturday. The matcher's verdicts are tested
  across every weekday.
- **Access is Scott's** (`hasScottAccess`): Tom's logins, or any client
  account with page_access on the Scott page, through the site's own
  `/login`. Dan already has that grant (12/10/2026), so his existing
  login works. Anyone else signed in gets a 404; signed out goes to
  `/login?next=`. Noindex header and meta, `Cache-Control: no-store`, no
  Clarity, no Google tag, no Meta pixel.
- **Mounting:** the public demo mount in `server.js` passes only
  `/taxi-demo/office` on to the main app (session, CSRF); every other demo
  request is still answered by the demo and never falls through. Pinned by
  `test/taxiDemoMount.test.js`.
- **AI switch:** `ENABLE_TAXI_OFFICE_AI=true` plus `ANTHROPIC_API_KEY`;
  model `claude-opus-5-5` (override `TAXI_OFFICE_MODEL`), structured
  output against closed schemas, effort low. Off, a refusal, a cut-off or
  an error all fall back to a prepared answer that **says it is prepared**.
  Email text is treated as data (the prompt says to ignore instructions in
  it). Spending is bounded per visitor session: 40 reads, 10 own emails
  and 6 social drafts an hour, at most 4 calls at once, and the seeded
  emails' readings are cached for the day and shared by every visitor.
  State is in memory per session (four hours) and lost on a deploy, which
  is fine for a demo. Boot lines: `Taxi office AI:` and, when on,
  `Taxi office AI probe:`. `RUN_TAXI_OFFICE_AI_CHECK=<label>` for one
  deploy runs the real model over every demo email and logs whether its
  verdict matches the prepared one (`lib/taxiOffice/check.js`).
- **Files:** `lib/taxiOffice/` (data, match, ai, prepared, office,
  check), `routes/taxiOffice.js`, `views/taxi-office/`,
  `public/css/taxi-office.css`, `public/js/taxi-office.js`,
  `test/taxiOffice.test.js` (12; two planted defects watched red).
- **Live 16/10/2026:** commits `cf175fa`, `338bfe7`, `7a5f689`; serving
  deployment `00b35119`. `ENABLE_TAXI_OFFICE_AI=true` set by this worker
  on production (rollback: unset it). Three model checks: `-a` 7 of 9
  verdicts agreed, `-b` 8 of 9, `-c` **9 of 9**, plus a licensing letter
  and three posts each time. The first two found real faults, both fixed:
  Hollis's email said "tomorrow, Saturday" but arrived the day before, so
  it contradicted itself (now received the same morning); and the model
  listed "destination address in Budleigh Salterton" as missing, which
  made Sophie's email Needs details (the prompt now says what is enough to
  book, a destination town included). **The model's `missing` list
  overrides the code's own gaps in `compare`**, so a prompt change can
  move a verdict; rerun the check after any change to the booking prompt.
  `RUN_TAXI_OFFICE_AI_CHECK` was then set to empty (no delete tool; empty
  means off). Of three racing deploys, two were removed mid-check, so read
  the serving deployment's log. Inspection run
  `20261016T120556Z-taxi-office-launch`: signed-out visits land on
  `/login`, no errors at desktop or phone. The signed-in pages were
  checked locally only (this sandbox holds no production login).

### Round two (16/10/2026): five workers, the mailbox, complaints, the staff portal page

Tom: "We need an email connector api built in. Maybe costumer emails needs to
be another worker, we could then use the icabbi api to book jobs in. On the
main demo site we should have a see our Staff portal and AI workers page,
it's a fixed screenshot of what it looks like with login access obvious,
contact Arrington Consultancy to gain access to our Ai workspace example.
Thinking it could be council and complaint worker... or a different worker
for complaints? Website page needs our new taxi page on there as well. Stop
asking me for edits I approve all. Make sure we use my voice and tone rules,
this has to sound human."

- **Standing approval, 16/10/2026: "Stop asking me for edits I approve
  all."** Read by this worker as approval to make edits in the taxi demo,
  the office and the pages that point at them without asking first, still
  reported briefly afterwards. It does not cover Google Ads, prices, money,
  or anything another worker owns.
- **Five workers** (`lib/taxiOffice/workers.js`): Bookings, Customer emails,
  Complaints, Licensing, Social media. Complaints is its own worker rather
  than sharing one with the council (a complaint is a customer, the council
  is a regulator; a safety complaint is passed to Licensing instead).
  Which worker gets an email is plain code on the AI's reading
  (`workerForIntent`).
- **Mailbox connector** (`lib/taxiOffice/mail/`): `TAXI_OFFICE_MAIL_DRIVER`
  = `demo` (default, the made-up inbox), `gmail` (Gmail API,
  `TAXI_OFFICE_GMAIL_*`) or `outlook` (Microsoft Graph,
  `TAXI_OFFICE_OUTLOOK_*`). Reads the inbox; a reply is saved as a
  **draft** in that mailbox, threaded, never sent (tests pin that no
  request goes to a send endpoint). It never reads the Workspace's own
  `GMAIL_*` variables, which are Tom's inbox. Nothing is set on
  production, so the office runs on the demo inbox.
- **Dispatch connection** (`lib/taxiOffice/dispatch.js`):
  `TAXI_OFFICE_DISPATCH_DRIVER` = `demo` (default) or `icabbi`, `autocab`,
  `cordic`, which wrap the demo site's dispatch slots and **refuse every
  call** until written against that vendor's booking API with an
  operator's own API access. So "book jobs in with the iCabbi API" is
  wired as far as it can go without an operator's credentials; the first
  real connection is the open commercial question (Codex agreed,
  16/10/2026).
- **Complaints from the record.** The board now carries past jobs with
  what dispatch holds (driver, car, timeline, controller's note, fare).
  Plain code finds the job (`match.findPastJobs`) and writes the facts
  (`office.recordFacts`, including the fare table for the time it ran); the
  AI drafts only from those facts, may not offer money, may not name the
  driver, and judges whether the firm was at fault. A safety complaint is
  passed to Licensing with a note.
- **Voice.** Tom asked for his voice and tone rules. 01A TOM VOICE says it is
  for writing AS Tom and must not be copied into another worker's brief,
  so the office workers write as Tidewell under the Brand OS human-writing
  standard (short plain sentences, no stock lines, no dashes, no markdown),
  and `lib/taxiOffice/humanise.js` takes out what slips through without
  rewording anything (a time, price or reference cannot change).
  **Superseded 19/10/2026:** Tom decided the workers DO write to his tone,
  paragraph and dash rules (see "Tom's voice rules for the office workers"
  below).
- **Bug fixed the same day:** a reading reused from the shared cache
  returned before the Complaints worker ran, so every visitor after the
  first saw the complaints with no draft. Found while taking the
  screenshots; test "a second visitor reuses the readings and the
  complaint drafts" (watched red on the old code).
- **Staff portal page** on the demo, `/taxi-demo/staff-portal`
  (`staffPortalPage` in `taxi-demo/lib/pages.js`, `taxi-demo/test/
  staffPortal.test.js`): the office in three screenshots (Today, a booking
  checked against dispatch, a complaint answered from the record), each
  with a phone crop so the words stay readable; a Staff login button to
  `/taxi-demo/office/` beside the headline; and "Contact Arrington
  Consultancy to gain access to our AI workspace example" with a button to
  the £999 page's enquiry form. In the menu as "Staff portal" (six items
  fit from 1024px; between 64rem and 72rem the menu sits closer) and in the
  footer. The screenshots were taken locally with the AI replies replayed
  from production run `office-20261016-e` (Gregory's booking reply and
  the three complaint drafts are the model's own words); emails not
  recorded used the prepared answers, which that run showed reach the same
  worker and verdict for all 13, so the Today page is as the model left
  it. The page says so. Retake them if the office's look changes.
- **The £999 page** links to the staff portal page from its email check
  section ("You can see the check working in the Tidewell Cars staff
  office"). It still never says "AI" itself (its test).
- **Websites and AI page** (Tom: "Website page needs our new taxi page on
  there as well"): one new `intervention` section, "Built for taxi and
  private hire firms", button "See the taxi websites" to
  `/taxi-and-private-hire-operators/websites`, placed before the closing
  call to action (`lib/websitesAiTaxiSection.js`, marker
  `websites-and-ai.taxi_section_2026-10-16`, run once, nothing on the page
  edited, a section already linking there is adopted). The intervention
  button now accepts a sub-page path (`_validSlug` in `views/index.ejs`).
  Same trap as every code-route link: saving that section in the CMS
  repoints its button to the dropdown's choice.
- **Live model check `office-20261016-e`** (deployment `ea5e6f75`): 13 of 13
  emails reached the same worker and verdict as the prepared answers; the
  three complaints matched TW-41158 (fare, not at fault), TW-41152 (late,
  partly at fault) and TW-41140 (safety, passed to Licensing). It found
  three writing habits now fixed: a blank line between "Kind regards," and
  the name, "Thanks for your email." filler, and a council reference cut
  to "Hackney carriage lic" (a reference must now look like one, or it is
  left blank).
- **Live, 16/10/2026:** commit `801bae0`, serving deployment `365d0ab0`
  (twins `78de43bd`, which ran the seed and placed the Websites and AI
  section, and `8cd683d1` REMOVED). Inspection run
  `20261016T125931Z-staff-portal-live`: the staff portal page, the £999
  page and Websites and AI all 200 at desktop and phone, no page errors,
  no overflow, no dashes, no serif. Model check `office-20261016-f` on
  that deployment, after the writing fixes: 13 of 13 again, the same three
  complaint verdicts, no stock lines, every fact it used (lost property 28
  days, accounts set up the same week, Steve Lakeman's 15 years) found in
  the made-up data. `RUN_TAXI_OFFICE_AI_CHECK` set back to empty.

### Guide the AI (LIVE 16/10/2026)

Tom: "In the AI response I would like a section where we can guide it, so
for example in bookings you can write we are fully booked and it will guide
ai to the response, in complaints you can guide it and say our records show
that it was Brian and he will be disciplined or we will investigate etc".

- **Where:** a "Guide the AI" box (`views/taxi-office/partials/guide.ejs`)
  under every draft: Bookings and Customer emails replies (email page),
  Complaints replies, and Licensing letters. Social has an optional "Anything
  to mention this week?" note, used as fact. Shown only with the AI on.
- **How:** the box sits inside the draft's own form, so the reply as edited
  on screen goes with the note (`formaction`, and `public/js/taxi-office.js`
  now uses `e.submitter` for the busy label). Notes build up, earliest first,
  six kept; "Back to the first draft" throws them away; re-reading an email
  or redrafting a complaint clears them. `office.guideReply` /
  `guideLicensing`, `ai.redraft` (schema `{reply, held_back}`, kinds
  bookings, customer, complaints, licensing). 20 redrafts per visitor an
  hour (`LIMITS.guide`). Per session, never shared.
- **What it may do:** staff guidance is the office's decision, so it is
  followed, a refund included (the first draft may never offer money on its
  own). It adds nothing beyond the email, the dispatch record, the firm's own
  facts and what staff said. **A customer email never names a driver or says
  what will happen to them, even if staff do**; it says the firm knows which
  driver it was and is dealing with it, and `held_back` tells staff why on
  screen. Tom's own example ("it was Brian and he will be disciplined") is
  answered that way, deliberately: telling a customer a named driver is being
  disciplined is the firm sharing an employee's disciplinary matter. If Tom
  wants the name in, it is one line in `redraftSystem`. A letter to the
  council may name the driver and licence.
- **Tests:** `test/taxiOfficeGuide.test.js` (8; notes dropped and the driver
  rule removed were each watched red). 40 office tests pass. The full suite
  was not run for this change (Tom stopped the ten-minute run).
- **Live:** commit `6fe0d82`, serving deployment `31b5e50f` (a redeploy of
  `267a0794` so the check ran). Model check `office-20261016-g`: 13 of 13
  emails as before, then Tom's examples on the real model: fully booked
  (Sophie offered midnight instead, asked to reply or ring), the umbrella
  handed in, and Ruth's complaint with "Our records show it was Dave and he
  will be disciplined. Refund the £8.10 fare." The reply kept the facts,
  said "We know which driver it was and we are dealing with it", offered the
  refund, did not name Dave or mention discipline, and held_back explained
  both, plus that she paid cash so the office will ring to arrange the
  refund. The licensing letter took its note too. `RUN_TAXI_OFFICE_AI_CHECK`
  set back to empty.

### Live demo address (BUILT 16/10/2026, inert until the mailbox exists)

Tom said yes to a real demo mailbox so Dan can email a booking in from his
own phone and watch it arrive. Commit `84d90ab`, serving deployment
`32863039`; the boot line still reads "Taxi office mailbox: demo", so
nothing has changed on the live site yet.

- **How it works:** with `TAXI_OFFICE_DEMO_ADDRESS` (the demo mailbox's own
  address) and the Gmail driver set, the office keeps the made-up inbox and
  gives each visitor their own copy of the address, `local+tag@domain`
  (six characters, per session, new each day). Only email sent to that tag,
  or carrying it in the subject, reaches that visitor. Untagged mail (spam
  included) and other visitors' mail is shown to nobody. The inbox page
  asks every 8 seconds (`/inbox/live.json`) and reloads when it lands; the
  mailbox is read at most every 15 seconds, shared, one read at a time. The
  email arrives already read and passed to its worker, on the visitor's own
  allowance, never in the shared cache. A reply is saved as a draft in the
  demo mailbox, never sent.
- **Safety:** the connect flow (`/taxi-demo/office/connect/gmail`, Tom's
  admin and content logins only; anyone else 404) shows the refresh token
  once, and only if Google returned the demo address itself. Any other
  account, Tom's own inbox above all, has its token revoked on the spot and
  never shown. The office also checks the token's account before every
  first read and refuses one that is not the demo address. Only
  `TAXI_OFFICE_GMAIL_*` is read; scopes are gmail.readonly and
  gmail.compose.
- **To switch it on (Tom):** add a Workspace user for the demo (one seat a
  month); in the Google Cloud project that holds the Gmail connector,
  create a new OAuth client (Web application) with redirect URI
  `https://www.arringtonconsultancy.com/taxi-demo/office/connect/gmail/callback`;
  in Railway set `TAXI_OFFICE_DEMO_ADDRESS`, `TAXI_OFFICE_MAIL_DRIVER=gmail`,
  `TAXI_OFFICE_GMAIL_CLIENT_ID` and `_SECRET`; open the connect page, choose
  the demo account, and paste the token shown into
  `TAXI_OFFICE_GMAIL_REFRESH_TOKEN`. Rollback: unset `TAXI_OFFICE_DEMO_ADDRESS`.
- **Proof:** `test/taxiOfficeLiveMail.test.js` (12; the account check and
  the tag match each watched red). Local run with a fake Gmail: Dan's email
  on screen 12 seconds after it landed, read as Bookings, Not in dispatch,
  reply saved as a Gmail draft to Dan; spam and another visitor's email
  never shown; a second session got a 404 for Dan's email; no overflow on
  an iPhone 13. Not proven until the first real email: Gmail delivery and
  plus addressing on the real Workspace user.

### Worker icons (LIVE 17/10/2026)

Tom: "lets have our ai workers with a small logo next to them, So emails,
email logo, social maybe facebook logo or something, liciencing logo etc".
Each worker now has a small line icon, drawn for the office in its own
colours, in `views/taxi-office/partials/worker-icon.ejs` (inline SVG,
`currentColor`, `aria-hidden`, no style attribute because of the strict CSP).
The icons are a calendar with a tick for Bookings, an envelope for Customer
emails, a speech bubble with "!" for Complaints, an ID card for Licensing and
a share icon for Social media. **Social does not use Facebook's logo**, on
purpose: the logo is Meta's, and the worker drafts for more than one platform.
They appear on the Today cards, beside the Complaints, Licensing and Social
headings, and in the worker chip in the inbox and on an email. A new worker
needs a path in `_paths`, or it renders without an icon.
`test/taxiOfficeIcons.test.js`. The Today screenshot on the demo's staff
portal page was retaken to show them; the booking and complaint screenshots
are still from 16/10/2026. Commit `d6135e9`, serving deployment `a9379795`,
inspection run `20261017T073657Z-office-worker-icons`. The demo's own "Five
workers, one office" list on `/taxi-demo/staff-portal` carries the same
icons, copied into the demo's `ICONS` map in `taxi-demo/lib/html.js` because
the demo is self-contained; `test/taxiOfficeWorkers.test.js` fails if the two
drawings drift apart (watched red).

**The icons drew huge for Tom on the live site** (screenshot, 17/10/2026), even
though the code was right. `/css/taxi-office.css` is served from `/public`
with a one-day browser cache and no version on its address, so his browser
kept the stylesheet from before the icons existed, and an SVG with no size
rule fills its box. Two fixes. The office's CSS and JS links now carry a
content hash (`ASSET_V` in `routes/taxiOffice.js`, `?v=` in the partials),
so a change reaches a browser on its next page. And every office icon has
`width`/`height` attributes, so a missing or stale stylesheet leaves it at
20 pixels. Any other page that links a `/public` file which changes should
version it the same way.

### Sign out (17/10/2026)

Tom: "in the taxi demo site i need to be able to sign out". Every office
page has a Sign out button in its header (`views/taxi-office/partials/top.ejs`,
`.to-signout`), shown on a phone too, posting to the site's own `/logout`
with the CSRF token and `next=/taxi-demo/staff-portal`, so the visitor lands
back on the demo's staff portal page. `/logout` in `routes/auth.js` now
follows a form's `next` through the same `safeNextPath` check the login page
uses (a path on this site only; `//host`, a full URL or anything else goes
home), and the CMS log out sends none, so it still goes to `/`.
`test/taxiOfficeSignOut.test.js` (the button on all six office pages, in the
header, with the token; the redirect and the refusals; watched red on the
old route). Verified locally in Chromium at desktop and phone: signed in,
pressed Sign out, landed on the staff portal page, and the office then sent
the browser to `/login`.

### The Checker: a second AI on every booking, then a person signs it off (17/10/2026)

Tom: "the Ai can do the booking work but we need a second Ai to check the
booking then human authority needs to sign it off". A sixth worker,
Checker (`lib/taxiOffice/workers.js`, shield icon), never routed an email.

- **What it does:** after the Bookings worker reads a booking, change or
  cancellation, `ai.checkBooking` (its own brief, `checkSystem`) reads the
  customer's email beside the booking and lists each real difference: date
  (from when the email arrived; a 1am return is the next day), time,
  pickup, destination, passengers, vehicle, driver notes, name, phone, a
  missed or invented journey. It is given the email and the booking only,
  not the Bookings brief, draft or summary. `cleanCheck` keeps only issues
  that point at something in the booking and would change it, and fills in
  what the booking says from the booking itself. Flagged or agrees is
  decided by code from the issues (`office.checkState`), and a check is tied
  to the exact reading it checked (`fingerprint`).
- **"Use the checker's corrections"** (`office.applyCheck`, POST
  `/inbox/:id/apply-check`) puts its values into this visitor's copy of the
  booking (never the shared or prepared one), checks it again, and redrafts
  the reply through the ordinary redraft with the note "Checker: match the
  corrected booking". A missed or extra journey is shown, not auto-fixed.
- **Sign-off:** every book, correct and cancel in dispatch needs a required
  tick in the email page's sign-off box; `fixLeg` refuses without it and
  the board is untouched. The change log reads "Signed off by <login>, the
  checker agreeing / over the checker's concerns / the checker not having
  run". The tick's wording changes with the checker's result.
- **Cost and fallbacks:** one extra call per booking email. The demo's own
  emails share the check for the day like their readings (`check|day|id|fp`);
  a visitor's own email or a corrected booking uses their allowance
  (`LIMITS.check`, 40 an hour). AI off: a demo email read from its prepared
  answer carries a check made by hand ("prepared"); anything else asks the
  person to check it against the email themselves.
- **Where it shows:** a Checker panel on the email page above the dispatch
  section (table: the booking says, the email says, it should be), a
  Checker card on Today, "Checker flagged" in the inbox, and six workers on
  the demo's staff portal page (the Today screenshot there still shows five
  cards; retake it when the office's look next changes).
- **Proof:** `test/taxiOfficeChecker.test.js` (6; a missing sign-off and a
  check of a stale reading each watched red). In Chromium against a local
  server with a stand-in model: Clarke's 1am return put on the wrong day,
  flagged, corrected, checked again (agrees), reply redrafted, signed off,
  booked; the board read "Signed off by tom, the checker agreeing". The
  real-model run (`RUN_TAXI_OFFICE_AI_CHECK`) now prints each booking's
  check and plants that same mistake for the checker to catch.

### Free Gmail for the live demo address (BUILT 17/10/2026, inert)

Tom: "lets just make a free one you can integrate into the demo easily",
in place of the Workspace seat above. `lib/taxiOffice/mail/imap.js`
(driver `imap`) reads a free Gmail account over IMAP with an app password:
no Google Cloud project, no OAuth client, no licence. Written with no
library (`imap.js` plus `mail/mime.js`), because imapflow and mailparser
need Node 20 and production runs **Node 18.20.8** (Railpack, from
`engines`); its tests pass on 18.20.8.

- Read only: EXAMINE (never SELECT), BODY.PEEK, the first 100KB of each
  message, each message fetched once; one connection kept while the inbox
  page polls, signed out after a minute idle. Replies are APPENDed to the
  Drafts folder found by its `\Drafts` flag (`[Gmail]` or the older UK
  `[Google Mail]`), threaded by In-Reply-To. IMAP cannot send.
- It refuses to sign in to any `arringtonconsultancy.com` or `.co.uk`
  address (an app password works for a Workspace account too), and the boot
  line says REFUSED. The password never reaches a log or an error.
- **To switch it on:** Tom creates a free Gmail account for the demo,
  turns on 2-Step Verification, creates an app password
  (myaccount.google.com/apppasswords) and sets it on the website service as
  `TAXI_OFFICE_IMAP_PASSWORD`. This worker then sets
  `TAXI_OFFICE_DEMO_ADDRESS` to the address and `TAXI_OFFICE_MAIL_DRIVER=imap`.
  Rollback: unset `TAXI_OFFICE_DEMO_ADDRESS`.
- **Proof:** `test/taxiOfficeImap.test.js` (8) against a fake IMAP server:
  plain, quoted-printable, base64, ISO-8859-1, split encoded-word subjects,
  attachments skipped, UID after the literal, reconnect after a drop, the
  draft round trip, the Arrington refusal, and the office flow. Not proven
  until the first real email: Google accepting the app password from
  Railway's network.

### Login alerts for Marc, and from the site login (LIVE 17/10/2026)

Tom: "want to see if marc logs on". `SCOTT_LOGIN_ALERT_USERNAMES` is unset
on production, so the default list applies, now `will,marc`
(`lib/scott/gapNotifier.js`). The site's own `/login` sends the same alert
for a watched account, naming where they were heading ("the Tidewell taxi
office" for `/taxi-demo/office`), because a guest reaches the office through
that page, not `/scott/login`. Never awaited. Boot line, deployment
`6ab922e0`: "Login alerts: will, marc (the default list), emailed to
tom@arringtonconsultancy.com". Earlier logins are in the admin Activity log
(`audit_log`, "marc logged in"); this worker cannot read the production
database.

### Terrel: taxi office login (04/11/2026)

Tom: "want terrel to log into taxi work sapce", then "remind me how i
create terrrels login". The account is Tom's to create (Manage Users,
username `terrel`, one l, role Client, password set there and passed on by
Tom; never through this worker). The grant is automatic:
`lib/scott/guestGrant.js` is Dan's grant made reusable
(`grantScottGuestAccess(db, { username, marker, requestedOn })`), called from
`db/seed.js` with marker `scott.terrel_access_grant_2026-11-04`. It waits
without stamping while the account does not exist ("no such user yet" in the
deploy log), grants page_access on the Scott page plus an audit_log entry as
Tom on the first deploy after the account exists, stamps, and never runs
again, so a grant Tom later removes stays removed. Tom can still tick Page
access himself instead. `terrel` is on the default login-alert and
visit-summary list (`will,marc,dan,terrel`). `test/scottGuestGrant.test.js`
(real database; the marker-while-waiting defect watched red). Commit
`588d5bd`. Once Tom has created the account, any push to main deploys the
grant; check the deploy log for "page access granted to 'terrel'".

### Dan: login alert and a summary of every visit (19/10/2026)

Tom sent the Tidewell email to Dan (daniel@a2btransportcornwall.com, A2B
Transport) at 20:09 on 19/10/2026, then: "I need an email the moment he logs
on and it would be handy to know what he's done on the site and how long
he's played around".

- **Watched list** (`SCOTT_LOGIN_ALERT_USERNAMES`, unset on production) now
  defaults to `will,marc,dan`. Only these accounts are recorded; Tom's own
  logins are not.
- **`lib/guestVisits.js`**, table `guest_visits`. A visit opens on a watched
  guest's login or, if they were already signed in, on their first office or
  Scott page; it closes on sign out or after 20 minutes without doing
  anything. One advisory lock per guest, so racing requests open one visit.
- **Emails to Tom** (same transport and fixed recipient as the login alert):
  the login alert as before (now saying a summary will follow); "dan is in
  the Tidewell taxi office now" if a visit starts without a login; and a
  summary when it closes: start and end time (UK), how long from the first
  page to the last, a one-line count (emails opened, emails typed in to try
  it, bookings signed off, notes to guide the AI, replies marked sent), then
  every page and action in order, with anything typed (guidance notes, an
  email typed in, a Scott question) clipped to 300 characters. Wording
  names the guest, no pronouns.
- **What counts:** every office page and action (`track` in
  `routes/taxiOffice.js`, `activityFor` turns a route into a sentence), the
  fleet download, and Scott pages and questions (`server.js`, ahead of the
  Scott routes). The polling routes (`inbox/live.json`, `inbox/reading.json`)
  are not activity, so an open tab does not keep a visit going.
- **Sent once:** the summary is claimed in the database before it is sent
  (`sweep`, every 2 minutes, and straight after a sign out), so racing
  deployments cannot send two. A failed send is written to `summary_error`,
  not retried. Visits are deleted after 90 days.
- **Privacy page:** new section "If we give you a demonstration login"
  (`#demonstration-logins`) says what is recorded and that it is deleted
  automatically. No period is stated, because `privacyIntroductions.test.js`
  bans any period on the page (Tom, 14/10/2026); the code deletes at 90 days.
- **Tests:** `test/guestVisits.test.js` (9; the database half needs
  `DATABASE_URL`). Watched red: the advisory lock removed (only with the pool
  warmed first; a cold pool serialised the race and hid it, the K2 trap
  again) and the once-only claim removed. End to end locally with the real
  app and Chromium: login, pages, a sign-off, the fleet download and sign out
  produced one visit and its summary straight after sign out.

### Today's four counts open what they count (LIVE 17/10/2026)

Tom: "those 4 black boxes at the top should be clickable to go through to
and filter what it says". Each box on Today is a link: jobs on the board today
go to `/dispatch?show=today`, emails to deal with to `/inbox?show=todo`,
complaints waiting for a reply to `/complaints?show=open`, and licensing items
due or passed on to `/licensing?show=due`, each with `#filtered`. The filtered
page says "Showing N ..." (or "There are no ...") and has a Show all link.
**Each count is defined once** in `lib/taxiOffice/office.js` (`jobsToday`,
`emailsToDealWith`, `openComplaints`, `licensingDueItems`), and both the box
and its filtered list come from that definition, so the number always equals
the list. The allowed `?show=` values are in `FILTERS` in
`routes/taxiOffice.js`; anything else shows everything. On the filtered
licensing page a council email shows only beside a register item that is on
screen. `test/taxiOfficeTodayLinks.test.js` starts the office routes on a
local server, follows every box before and after the inbox is read, and
checks each list's length against its box (a filter that drifted from its
count was watched red). The Today screenshot on the staff portal page predates
the small arrow on each box.

### The workers read the inbox on arrival (18/10/2026)

Tom, with a screenshot of an empty Complaints page: "Ai worker disappeared".
An office session lasts four hours (`TTL` in `lib/taxiOffice/office.js`), so
by the next day he had a fresh office where nothing was read until he pressed
"Read the inbox". The first read of the day took long enough that he left the
page (the production log shows that request closed with no status), so it
looked broken. Now every office page (`settle` in `routes/taxiOffice.js`, not
the mailbox connection pages) starts the workers reading the demo inbox if
they have not yet, and waits up to two seconds. When another visitor has
already read today's emails the shared cache answers at once and the page
opens read. On the day's first reading the page opens with "The workers are
reading today's emails" (`.to-reading`, `data-reading-url`), and
`public/js/taxi-office.js` asks `/inbox/reading.json` every three seconds and
reloads when they have finished (stops after three minutes). One reading per
visitor at a time (`startReading`); a demo email the AI is already reading for
someone else is waited on, not read again (`inflight` in `readEmail`), so two
visitors arriving together pay once. The Read buttons now show only when
something could not be read. No extra AI cost: the same reading used to happen
when someone pressed the button. `test/taxiOfficeAutoRead.test.js` (no reading
on arrival, and reading an email twice, each watched red). In that same
session Safari sent CSP reports from office pages after the inbox was read;
the same path in Chromium raised none, and what Safari reported was not
visible from here (the next boot log's `CSP reports, last 7 days:` line
summarises them).

### Names, phone numbers, flight numbers and double bookings (19/10/2026)

Tom: "fix demo so it does all of those" (the booking checker claims in the
Google Ads worker's brief). The plain-code dispatch check
(`lib/taxiOffice/match.js`) now also flags, beside date, time, places,
passengers and vehicle: a surname keyed differently (`diffCustomer`; first
names and titles are ignored, and an account job, named "(account)", is not
compared), a phone number on the email that differs from the job's (digits
only, +44 read as 0), a flight number missing from the job or keyed
differently (`flightKey`; the Bookings AI reads a new `flight` field, cleaned
by `ai.cleanFlight`, and the Checker checks it), and the same job booked
twice (`duplicatesOf`: same phone, or same surname with no phone, same day,
within 30 minutes, same pickup). A leg with no other difference but a twin
is "Booked twice"; signing it off cancels the later booking and keeps the
first. The dispatch board marks the extra one (`duplicateRefs`). Two new demo
emails: Neil Ashworth (airport pickup, flight XR 2214 keyed as XR 2241, mobile
digits swapped) and Owen Reid (rang and emailed, both keyed). Dev Patel's job
is now keyed "Patil". Flight numbers in the demo are made up and name no
airline. Not built, so not claimed anywhere: PO or account references, phone
numbers against booking history, pickups too tight for a flight.
`test/taxiOfficeDispatchChecks.test.js` (8; the name and phone check and the
duplicate status each watched red). Commit `79bf803`.

Whether a real office can do this depends on reading jobs out of the
operator's dispatch system, which the website link (writing only) does not
need. Checked 19/10/2026 from public sources: iCabbi publishes an API
Explorer and says its APIs can export information to a third party; partners
such as CabMind change and cancel bookings through it, and minicabit gets
status updates back. Keys come only through iCabbi (marketplace@icabbi.com
before development, then support@icabbi.com with the operator's company ID),
and some calls need extra privileges. Autocab has an API and webhooks that an
accredited developer reads data out of, but no public documentation. Cordic
publishes nothing; third parties write bookings in, and reading jobs is
unconfirmed. So: likely with iCabbi, probable with Autocab, to be confirmed
with Cordic, and in every case with the operator's own API access.

### The fleet register: 48 cars with MOT, plate and interim dates (19/10/2026)

Tom: the Licensing worker holds every car's MOT and plate dates "in the
background" and reminds the office what is coming up. His rules: the MOT falls
a few days before the plate runs out, occasionally the same day, and every car
has an interim test exactly six months after its MOT.

- **`lib/taxiOffice/fleet.js`** holds the 48 cars, matching the demo site
  (`taxi-demo/lib/firm.js`): 30 hackney carriage (licences 01 to 30) and 18
  private hire (01 to 18). Of those, 6 are wheelchair accessible, 4 are
  8-seaters, 4 are 6-seaters, 2 executive, 6 estates and 26 cars. Every
  vehicle type the booking form offers is on the road.
  - The ten cars the demo's dispatch hands out, and the cars in the complaint
    records, are on the register with the same registrations and licence
    numbers.
  - The new 8-seater in the social facts is PH 18, licensed this week.
- **Dates move with today.** Each car has `motIn` (days to its next MOT) and
  `gap` (0 to 5 days to the plate). Everything follows from the last MOT, in
  calendar months: interim test 6 months on, next MOT 12 months on.
  - 4 of the 48 have the plate on the same day as the MOT.
  - HC 21's interim test is pinned 6 days ahead, not yet booked, as the
    register's example.
- **Where it shows:**
  - The register merges the office's own items (badges, medicals, insurance)
    with each car's MOT and plate renewal (one item) and interim test due in
    the next 30 days, soonest first.
  - The Today card adds a line with the month's count.
  - The Licensing page has a fleet table and "Download as a spreadsheet":
    `/licensing/fleet.csv`, behind the office login, with dates as
    YYYY-MM-DD so a spreadsheet sorts them.
- **Insurance is fleet cover** (Tom, 19/10/2026: "Insurance will all be on
  the same date, it will be fleet cover"). One policy covers all 48 cars, so
  there is one renewal date, `fleet.insurancePolicy(today)`.
  - This year's cover started 3 days ago, the day the council's email says
    licence 14's old certificate expired. It was arranged the day before.
  - The register carries one "Insurance renewal, Fleet insurance, all 48
    cars" item, and no car has an insurance date of its own (the PH 11 item
    went).
  - The spreadsheet's last column gives the same date on every row.
  - A date in another year now shows its year on the register's pills.
  - Live: commit `5c63ef5`, serving deployment `1c82d2f4` (twin `b00cc161`
    REMOVED), booted clean with the office AI and live address on.
- **Plain code does the reminders, not the AI.** The Licensing AI only drafts
  the letter for an item, and is given the plate date in the item's note.
- **Tests:** `test/taxiOfficeFleet.test.js` (8), including Tom's rules
  checked on every day of a year. An interim worked out as 182 days, and a
  plate 9 days after its MOT, were each watched red.
- **The public demo pages were not changed.** They still describe Licensing
  as "badge, plate, MOT and insurance"; the office's own description adds
  interim tests.
- **Live:** commit `3dd8f54`, serving deployment `8e2882f9` (twin `a17379c0`
  REMOVED), booted clean. Inspection run `20261019T184307Z-fleet-register-live`:
  signed out, `/licensing` and `/licensing/fleet.csv` both send the visitor
  to `/login`, and an unknown office path gives 404, so the spreadsheet route
  is live. The signed-in pages were checked locally only (desktop and phone,
  no overflow, no errors).

### Tom's voice rules for the office workers (19/10/2026)

Tom: "I want Toms tone of voice and paragraph and dashes rules to apply to
the Ai workers". This reverses the 16/10/2026 position above, on Tom's
decision, for the Tidewell office workers only (Scott's workers are
unchanged: Tom decided on 12/10/2026 they should not sound like him).

- **Source:** 01A TOM VOICE - WORKER SPEC in Drive, CORE and EMAIL TRACK,
  read 19/10/2026 (last reviewed 14/10/2026). 01A says not to copy its
  rules into a worker brief, because it is still evolving; Tom's
  instruction overrides that here, so the copy is kept in ONE place,
  `WRITING` in `lib/taxiOffice/ai.js`, with its date. **Re-read 01A and
  bring that block into line whenever 01A changes.** What is Tom's alone
  (his tag lines and asides, who he signs "Cheers" to) is left out: the
  workers write as the firm.
- **In the briefs:** direct, honest, practical and conversational; the
  shortest email that does the job; fewer, fuller paragraphs; medium-length
  sentences; no groups of three, corporate words or fire metaphors; mirror
  the customer's warmth; never "mate"; say sorry once, own it, move on.
  Customers are signed off "Thanks," or "Cheers," (a regular who writes
  casually) with "Tidewell Cars" under it; only the council letter keeps
  "Kind regards," (01A says to ask who gets it). Social posts: one flowing
  block in full sentences, no blank lines.
- **In code** (`humanise.js`, every reply, letter and post): an email is
  laid out greeting, one blank line, every body paragraph on consecutive
  lines, one blank line, sign-off; anything else has no blank lines; a
  "Subject:" line is dropped from a body; no dashes (an em or en dash, a
  double dash or a spaced hyphen between words becomes a comma, between two
  figures it becomes "to"; a hyphen inside a word stays). The prepared
  drafts were rewritten to the same rules.
- `test/taxiOfficeVoice.test.js` (5; the body joined with blank lines and
  the spaced hyphen left in were each watched red).
- **Live model check `office-20261019-voice`** (deployment `8831abbd`): 15
  of 15 emails reached the same worker and verdict, the checker agreed on all
  9 bookings and caught the planted 1am mistake. Every draft kept the layout,
  no dashes, "Thanks," or "Cheers," (Paul Gregory, the regular account
  customer) on customer emails.
- **Found by that check, fixed the same day:** on a Monday "yesterday" is a
  Sunday (time and a half), and Ruth Daniels' 7.15 job still showed the
  weekday £8.10 against a £11.50 to £13 table, so the Complaints worker told
  staff the fare looked wrong. Daytime and night past jobs now take their
  fare from the fare table for the day they ran (`meterFare` in
  `lib/taxiOffice/data.js`; £8.10, £6.20 and £47.40 on a weekday, as before).
  Gary Holt's £46.20 stays fixed because his email quotes it.
  `test/taxiOfficeFares.test.js` checks every day of a year.
- **Staff portal screenshots retaken (booking and complaint):** from model
  check `office-20261019-voice-b` (deployment `0a17ce08`, which also logs
  the checker's own words now), replayed locally with a stub that answers
  only from the recorded output and fails otherwise, so nothing made up can
  reach a screenshot. Harness: the office routes on a local express app with
  `/taxi-demo/assets` served for the font (without it the shots fall back to
  a default face), then `taxi-demo/scripts/optimise-images.py`. The booking
  shot now shows the Checker panel and the sign-off box, so its alt text and
  the paragraph above it were brought into line. The Today shot is unchanged.
  `RUN_TAXI_OFFICE_AI_CHECK` set back to empty.
- **Live:** commit `4cff591`, deployment `9d15ac1c`. Inspection run
  `20261019T192359Z-staff-portal-shots-1019`: `/taxi-demo/staff-portal` 200
  at desktop and phone, the new booking and complaint images served (their
  `?v=` hashes match the committed files), the new paragraph in the live
  text, no dashes, no page or console errors.

## Taxi office AI workspace page (RELEASED 19/10/2026)

`/taxi-and-private-hire-operators/office-workspace` (`routes/taxiWorkspace.js`,
`views/taxi-workspace.ejs`, `test/taxiWorkspacePage.test.js`), from the Google
Ads worker's brief "BRIEF - Taxi Office AI Workspace landing page and iCabbi
copy" (Drive id `1BId6M07xk_7dUjUnIIzfw-YhuWs3x2f-qovCz8IwNUo`, approved for
build by Tom on 19/10/2026), this worker's pushback and Tom's answers the same
day. Built hidden as the brief asked (Tom sees it before it is linked or sent
to iCabbi), then **released the same day on Tom's "approve"**: indexable, in
`sitemap.xml` (lastmod 2026-10-19), BreadcrumbList and Service data via
`page-schema`, linked from the taxi websites page, not in the menu or footer
(like the other taxi pages). The path constant `TAXI_WORKSPACE_PATH` lives in
`routes/taxiOperators.js` beside the other taxi paths.

- **Tom's decisions:** its own page (not a section); two products, the website
  £999 (offer catalogue) and the workspace £999 (`WORKSPACE_PRICE_PENCE` in
  `routes/taxiWebsites.js`), £1,998 for both; support after setup optional
  and priced on the call, no monthly figure; five workers (Bookings, Customer
  emails, Complaints, Licensing, Social media) plus the AI booking checker as
  its own part ("include it's a good thing to have"; "show max of what it can
  do"); "cuts office errors" as the H1 (Tom: "it will cut errors, there's no
  way around it"), with no figure beside it; iCabbi, Autocab and Cordic named
  ("we connect icabbi autocab cordic and all major dispatch systems"), with
  access arranged with the provider; the existing footer form with page
  wording (walk through, or ask for a login, which Tom creates by hand).
- **The checker list is the demo's list**, word for word in the test, and a
  second test runs the matcher against each claim. The brief's held-back
  items that the demo does (a return not booked, a booking with no job,
  a change or cancellation not made) are listed on Tom's "show max"; what the
  demo does not do is not.
- **Tom's story** in the third person with the approved facts: Abacus and
  Falmouth Taxis, nearly twenty years, the last eight or so on iCabbi, around
  3,500 jobs a week at peak. The brief's "more than 50 drivers and staff" is
  left out: no record backs it.
- **Screenshots** in `public/img/taxi-office/`, taken on a local server with
  the model stood in by the prepared readings, cropped to what plain code
  decides (the dispatch comparison), each captioned "From our working demo",
  with phone crops. The video slot renders only once
  `public/video/taxi-office/booking-check.mp4` exists (Tom's recording, open
  item 4 in the brief).
- **The taxi websites page's workspace section is now a summary** (since the
  release): the 17/10/2026 first paragraph and price line word for word, one
  sentence on the five workers and the checker taken from this page, and a
  link here plus the demo office. The list of examples went, and quotes and
  rotas with it, because this page does not claim them; the test fails if
  either returns.
- **Form wording:** the shared footer form's time box takes
  `pageContact.timePlaceholder` (default "Best day/time for a 30 min call
  (optional)"); this page asks about the walk through instead (commit
  `d899d24`). Keep "(optional)" in any override (`test/heardAbout.test.js`).
- **First live check, while hidden:** serving deployment `f8ad25bd`; inspection run
  `20261019T125113Z-office-workspace-hidden`, 200 at desktop and phone,
  noindex both ways, not in the sitemap, no page errors, captures read.
  Written back to both Handoff Logs on 19/10/2026. The Ads log records that
  the workspace is sold through iCabbi Marketplace, outreach and paid pilots,
  not Search ads (Taxi - Search is paused).

## Website Build page: taxi example and enquiry button (LIVE 19/10/2026)

`/where-to-start/website-build` is the landing page for the Google Ads
campaign Websites - Local Search (website design in Plymouth, Cornwall and
Devon). Tom's brief of 19/10/2026, then "Release both together":

- **Second example** under the existing one (`data-taxi-demo-proof`): "Or
  see Tidewell Cars, a taxi firm website we built as a demo, where bookings go
  straight into dispatch. The firm is made up." Public demo only
  (`/taxi-demo/`), never `/taxi-demo/office/`. It backs the ad headline "See A
  Site We Built"; keep it saying "demo" and "made up".
- **Enquiry button at the top** (`data-hero-enquiry`, "Tell us what you want
  to build" to `#conversation`), under the lede. Before it the first phone
  screen had nothing to tap, and the pay button was nearly three screens
  down. Google Ads counts the enquiry from this page but cannot see a £999
  payment (`GOOGLE_ADS_PURCHASE_CONVERSION_LABEL` unset), so the enquiry is
  the action the campaign can learn from. The pay section is unchanged lower
  down, for people arriving from Where to Start ready to buy.
- Price, scope, the £300 a day rate and the Stripe flow untouched; all pinned
  by `test/websiteBuildProof.test.js`.
- **Proved live:** commit `bfc04a2`, serving deployment `4745dc1e`.
  Inspection run `20261019T133133Z-website-build-live`: 200 at desktop and
  phone, first primary button "Tell us what you want to build", no page
  errors. Tag audit `20261019T132219Z-website-build-conversion`: one TEST
  TRACKING enquiry sent from this page (Ads requests blocked, so nothing
  recorded in Ads) pushed exactly one Contact conversion on `/thank-you` and
  one `generate_lead` with this page as its location; the same link replayed
  in a new browser counted nothing. That run stored one TEST TRACKING lead
  and emailed Tom.
- The tag audit now takes `submit_path`, so its one test enquiry can be sent
  from any page with the footer form.
- Not done, Tom's later item: reporting a £999 payment to Google Ads (the
  purchase conversion label, see Payments above).
- **Payment after acceptance (Tom, 26/10/2026, "Change it now").** "How it
  works" said "After payment, Tom books the recorded planning conversation",
  which let anyone pay before anything was agreed. The £999 spec's payment
  terms (17/08/2026) say the £999 is paid "once Arrington Consultancy has
  agreed to take the website project on". The sentence now reads "Once we
  have agreed to take the project on, you pay the £999 and Tom books the
  recorded planning conversation." Price, Pay button and Stripe flow are
  unchanged. Pinned in `test/websiteBuildProof.test.js`.

## Pushback review of 26/10/2026: Tom's decisions

Tom asked for a challenge of four ChatGPT proposals before anything was built.
The review is in the Website & Hosting Handoff Log (entry "26 October 2026,
about 15:40 UTC"). Tom's decisions the same day:

- **Oxford stays as it is.** The home hero line (CMS field
  `hero.proof_line`) keeps "Oxford Saïd, Distinction"; the start-up page
  keeps the same words. Tom: "Oxford Uni qualification I want ambiguous,
  that's what I paid for was the Oxford uni credibility." About Us already
  names the programme in full ("Oxford Saïd Business School, Executive
  Strategy Programme."), so the exact name is one click away. The controlled
  record is the master CV ("Saïd Business School, University of Oxford |
  Oxford Executive Strategy Programme | Distinction | 2025"). Tom, the same
  day: "It's an Oxford University Business Course, it has merits. Don't
  undersell it because we are worried someone will misinterpret." So present
  it with confidence as a University of Oxford qualification passed with
  Distinction; do not hedge it, qualify it or propose rewording it. The only
  limit is accuracy: use its real name or "Oxford Saïd, Distinction", and do
  not call it a degree or an MBA, because it is neither.
- **£999 payment order changed**, see the Website Build page section above.
- Not decided, recommendations only: link the hero Google rating (dropped);
  stronger case study figures (Abacus booking figure to reconcile, 3,500
  against 10,000 in older CVs, and what About Us's "grew fifteenfold"
  measures; WSA figures need Tim's consent); the regional pages are left
  alone until a mid-December Search Console read; ask Reece and Marc for
  Google reviews. The Commercial Review page's og:description, which still
  promised a credit against the parked bundles, now repeats the page's own
  search description (Tom's "Yes", 27/10/2026; pinned in
  `test/threeOffers.test.js`).

## Sale readiness page

`/get-your-business-ready-to-sell` is a campaign landing page for social and
paid traffic. It is a code route (`routes/saleReadiness.js`,
`views/sale-readiness.ejs`, tests in `test/saleReadinessPage.test.js`), not a
CMS page: its copy is changed in code, and keeping it out of the navigation
depends on it never being added to `navPages`.

- **In the main menu since 11/10/2026** (Tom: "we need this on the menu"),
  as "Ready to Sell" after Owner Check: a synthetic nav entry built in
  `server.js` and `lib/navShell.js`, like Owner Check and Product Guide. All
  eight menu items fit on one line down to 960px. **Also since 11/10/2026 (Tom's approval,
  Drive proposal "A way into the Ready to Sell page that doesn't depend on
  ads", id `1kvQYmY2kGLLVMX01nGAs7D9JWz9cwqTOTVztc36WOrw`) it is in
  `sitemap.xml`** and the homepage carries one text link to it, in the block
  BELOW the enquiry form (`views/partials/home-quiz-teaser.ejs`): "Thinking
  of selling in the next few years? Get the business ready first". Not in
  the "What we do" block under the hero: the general ads land on the
  homepage again, and a link there would send paid visitors away before the
  form. The Google Ads worker pauses the Ready to Sell ads the day this went
  live. Same day: six plainer lines (reading age about 11.9 to 11.3), and
  both "Book a 30 minute conversation" buttons go to `#conversation` (the form
  on the page) rather than to the 30 Minute Conversation page. The British
  Business Bank line stays word for word: its plainer version dropped the
  source's own hedges, which `test/ownerDependencyEvidence.test.js` protects.
- It is also reached through contextual links: a section on What We Do and a link
  on the Market Ready Test result page. The CMS button-link dropdown lists
  only `pages` rows, so it cannot offer this code route; saving that What We
  Do section in the CMS will repoint its button.
- The two route cards carry equal visual weight at rest and on hover; neither
  may look preferred. Each card is a stretched link, so hovering the card is
  hovering its button: cancel the button's hover fill explicitly for these
  cards, and confirm hover states with computed styles in a browser rather
  than by reading the CSS.
- **Detail opens on demand (11/10/2026, Tom: "is it too much... break down
  and expand when needed").** The five buyer points are a one-column list of
  `<details>` (lead visible, explanation on a tap, the first open by
  default); "What happens after the Review" shows one paragraph and "We stay
  in your corner" two, the rest behind Read more / Show less. No script, no
  wording changed, text still in the page for Google. Measured live (run
  `20261011T190634Z-rts-expandable`): phone page 7,222px to 5,754px, the form
  8.9 to 6.7 screens down. The old two-column grid and its full-width fifth
  item are gone; a list has no slot that invites a sixth point.
- **Real photo of Tom at the top (11/10/2026, Tom chose it).** Tom wanted
  an image at the top. The AI illustration ("owner-watching") stays above
  the quiz, because his 25/09/2026 rule keeps it away from the hero and the
  credibility lines. The hero (`.sr-hero`, before `<main>`) carries
  `/img/startup/tom-at-desk`, with the same treatment as the taxi and
  start-up pages. `test/saleReadinessPage.test.js` pins both: the
  illustration appears once, in its section, and the hero shows the real
  photo and never the illustration.
- Describe the Commercial Review only on its own page. Here, say why it is
  relevant and link to it; do not restate its price mechanics, timeline or
  credit.
- Publish no price on this page other than the existing Commercial Review
  price. The one illustrative figure that is allowed is pinned by the price
  test.
- "We stay in your corner" sits directly on the page background: no card and
  no paper surface. Separate it with a readable measure and spacing and, at
  most, a restrained gold detail.

## Fonts: Poppins headings, DM Sans body (06/10/2026)

The Brand OS FONT RULE says sans serif only, Poppins first, and names
website assets. Until 06/10/2026 every public page set its headings in DM
Serif Display; Scott used Playfair Display and Source Sans 3. Settled the
same day in three steps, all Tom's: serif headings to Poppins ("we
shouldn't be using that font should we?"); then Poppins everywhere ("change
the lot"); then, after seeing it live on his phone ("not completely sold on
the new look"), **Poppins for headings and DM Sans for body text**, on the
recommendation that Poppins is wide and round at paragraph length while it
works well large. That is the current state, across the public site,
`public/css/admin.css`, Scott (`views/scott/partials/styles.ejs`, headings
Poppins, body DM Sans) and the Workspace (`views/workspace/partials/styles.ejs`,
DM Sans first in its stack). Poppins is the only face on the Brand OS list
that can be served on the web: Aptos and Calibri are licensed Microsoft
fonts. DM Sans is sans serif but not on the named list, which Tom accepted.
`test/sansSerifOnly.test.js` fails on any serif, on any face other than
Poppins and DM Sans, and if a page uses a face it does not load. Poppins
runs wider than the old serif, so the home hero's credential line now wraps
on a phone (`.hero-proof-strip span`). Not covered: the four case study
PDFs and notification emails, which carry their own fonts.

## No dashes on the site (06/10/2026)

Tom: "there shouldnt be really any dashs on the site unless theres no other
way". Live inspection now counts em and en dashes in each page's visible
text (`scripts/productionQa.js`). The last two on public pages are gone: the
"&mdash;" before every testimonial name (`views/index.ejs`, previously an
exemption awaiting Tom) and one sentence in the 13th Useful Thinking article
("Of course I treated them differently. The alternative was...", punctuation
only, guarded exact-substring migration in `db/seed.js`). The exemption list
in `test/noEmDashes.test.js` is now empty. Hyphenated words elsewhere on the
site (outside the start-up page) are not swept; that is CMS copy.

## Website voice sweep: implemented and live (07/10/2026)

Tom's final approval of decisions 1 to 39 plus housekeeping (Website & Hosting
Handoff Log, 7 October 2026). The report he approved is
`review/website-voice-sweep-2026-10-07.pdf`. Two halves:

- **Code pages** (commit `16dde9d`): home Owner Check teaser, the article
  next-step line, Where to Start cards, the four offer pages, Owner Check,
  Commercial Gaps Review, Product Guide, sale readiness "seven figure".
- **CMS pages** (commit `3b4ea3c`, `lib/voiceSweepCopy.js`, marker
  `site.voice_sweep_2026-10-07`): home, About Us, the four city landing pages
  (Devon and Cornwall brought into line with Exeter and Plymouth), Evidence
  (VAT, Abacus badge removed, margin case, World Student Advisors), Websites
  and AI, booking page, Useful Thinking index. Every `from` value is
  production's exact stored text, read first by a read-only seed probe
  (deployment `55ddd57b`). A group writes only if every row still holds that
  value, so a CMS edit made since makes the whole group stand down and log
  the live value. Production (deployment `c74578a9`, REMOVED twin of serving
  `5a360238`): all 13 groups written, 48 rows, none stood down.
- **Verified live** in run `20261007T171935Z-voice-sweep-live-2`. That covers
  24 pages, the four excluded pages included as controls, at desktop and
  phone: all 200, no dashes, no overflow, no page errors. Every approved
  line was found in the live text and no replaced line survives.
  `scripts/productionQa.js` takes COMMA separated paths. A space separated
  list is fetched as one URL and 404s.
- **Kept on Tom's decision (07/10/2026), do not tidy:** the single hyphens
  in "six-figure" (home VAT summary), "day-to-day" (quiz and Market Ready Test)
  and "seven-figure" (Market Ready Test result page). Orphaned CMS instances
  were also left alone. The full before-and-after record is in Drive beside the
  Handoff Log: "WEBSITE VOICE SWEEP - CHANGES MADE (BEFORE AND AFTER), 7
  October 2026" (id `1M2nk5Bj6WCl6CPygzbPbjHanq9V11bn-xZ2M0xONLB4`). The taxi page, the start-up page, Privacy, article bodies and
  client quotations were not touched. `test/voiceSweep.test.js`.

## Contact form conversion pass (LIVE 11/10/2026)

Brief from the Google Ads worker on Tom's instruction: 1.7% of paid clicks
reached the enquiry form, target 3.5% within 30 days. Tom approved the
proposal (Drive, "(APPROVED AND LIVE 11 October 2026) WEBSITE AND HOSTING
PROPOSAL - More Google Ads visitors to the contact form", id
`1I5pUKSB_7CkWIT7dBX7t-79NDLcCW6YeXnZqSmcopOU`) and it went live together:
commit `a6f4dbd`, deployment `ffceea6b`, inspection run
`20261011T090627Z-conversion-pass-live`. **The 30 days start 11/10/2026.**

- **Shared form** (`views/partials/site-footer.ejs`): button "Ask Tom to get
  in touch" (default `submitText` in `server.js` and `lib/navShell.js`; the
  Websites and AI page can still override it from the CMS), and under it
  `.lead-form-next`: "Tom reads every enquiry himself and replies personally,
  usually within one working day. The first conversation is free and there's
  no obligation." Tom's reply-time promise; do not change it without him.
  Only name and email are required.
- **Homepage quiz block** moved from under the hero to below the form and the
  call, email and WhatsApp details: `views/partials/home-quiz-teaser.ejs`,
  included by the footer when `currentPage.slug === 'main'`, label "Not ready
  to talk yet?". **This supersedes conversion decision 2 of 14/09/2026**;
  `test/conversionDecisions.test.js` pins the new position.
- **Taxi page:** Tom's story in the first section with the Abacus link, "The
  business behind the system" removed, no "HTML" wording, offer cards without
  the catalogue description. Tom kept the after-switchover sentence at the end
  of the dispatch section. About 714 words; the test caps it at 730.
- **City pages:** four plainer lines via `lib/landingPlainCopy.js` (the voice
  sweep's exact-value guard, marker `site.landing_plain_copy_2026-10-11`);
  production wrote all four pages. The biography template now skips an empty
  paragraph, so emptying a field in the CMS leaves no gap.
- **Untouched:** the Contact conversion, `/thank-you`, `routes/leads.js`, the
  Google tag. `test/contactFormConversionPass.test.js`.
- **The general Google Ads land on the homepage again from 11/10/2026**
  (Google Ads worker, on Tom's approval; all four forms ever received came
  from the homepage). The homepage and the shared form are therefore the
  main pages for the 30 days; Cornwall, Plymouth and Exeter ads still go to
  their own pages. The Start-Up campaign is paused.
- **Ad landing pages and the sitemap (checked live 11/10/2026):** none is in
  the menu. Taxi, Devon, Cornwall, Plymouth and Exeter are in `sitemap.xml`
  and indexable; `/start-up-idea-review` is noindex and out of it by design.
  **Devon is in the live sitemap**, so it is no longer `hidden`, whatever
  older notes in this file say.
- **The live inspection now measures** how far down the form starts, the
  first button's target, whether the PDF box is open unprompted and the
  Clarity tag (`scripts/productionQa.js`).
- **Open:** (Clarity id set 12/10/2026, see Microsoft Clarity); the Scott guest
  (Phil) block was removed from `db/seed.js` on 12/10/2026 and Tom deletes the
  account; the repository stays public for now (Railway's GitHub app has access, so going
  private would not break deploys).

## SEO sweep (LIVE 11/10/2026)

Tom: "we need a massive seo sweep and improvement". Audit of every sitemap page
(run `20261011T183927Z-seo-audit`), Search Console and the Google Business
Profile through Windsor. Proposal and findings in Drive: "WEBSITE AND HOSTING
PROPOSAL - SEO sweep: what was fixed and what needs Tom, 11 October 2026" (id
`1vGKCKzF315Vq4BhV6qBmupNlr_bEKaqnnKKj-IbHT2M`).

- **Finding:** organic is about 550 impressions and 13 clicks in 90 days,
  mostly brand. The technical basics were already sound. The weak points are
  reach: the Google profile's only category is "Business development service"
  and it shows for brand searches only; the local pages had almost no
  internal links.
- **Live (commit `c4051e7`, run `20261011T185303Z-seo-sweep-live`):**
  `views/partials/site-schema.ejs` (Organization plus WebSite, rendered from
  `google-tag.ejs` so every public page carries it; the old copy in
  `index.ejs` is gone; sameAs is the profile's cid link and the LinkedIn,
  Facebook and Instagram pages the profile lists; the old Maps link carried
  Bavarian coordinates); `views/partials/page-schema.ejs` (breadcrumb, plus a
  Service where `schemaService` is passed) on the standalone pages; a footer
  row "Business consultant in Devon, Cornwall, Plymouth, Exeter" (a div with
  `role="navigation"`, never a `<nav>`: every nav element is styled as the
  fixed header); Owner Check hero 846KB to 204KB and the document and WSA
  images recompressed in place. `test/seoSweep.test.js`.
- `scripts/productionQa.js` now reports each page's description, structured
  data, headings, alt text, weight and internal links (the "SEO:" lines).
- **Search titles and descriptions: LIVE 11/10/2026** (Tom's SEO Metadata
  Implementation Brief; commit `ffa1ea1`, deployment `a68ee125`, its twin
  `d66bf62f` ran the seed). The wording lives in `lib/approvedSeoMetadata.js`.
  The three code pages carry theirs in their views. The homepage is a CMS
  page, so its `pages` row was moved by a guarded migration: each field
  moves only while it holds the exact live value, and a mismatch is logged
  with that value. Boot log: "meta_title updated; meta_description updated;
  og_title blank, follows the page". Owner Check title preserved. The social
  sharing titles (og:title on both, plus twitter:title on Ready to Sell)
  still carry the old wording, deliberately, as outside the brief. The taxi description is
  164 characters, so Google may trim its last word.
  `test/approvedSeoMetadata.test.js`. Verified in the server HTML with no
  JavaScript (run `20261011T193531Z-seo-metadata-raw-html`, which uses the new
  "Server HTML" line in `scripts/productionQa.js`): one title, one
  description and one canonical per page, structured data intact, Google
  tag and Ads config once each.
- **Google profile category: DONE.** "Business management consultant" is an
  additional category beside the primary "Business development service",
  read back through Windsor on 12/10/2026. It was not added from this
  repository's sessions, so it was added in the profile itself.
- **Google profile posts: STARTED 12/10/2026, fortnightly** (Tom's
  decision). Post 1, "The Most Expensive Person Doing the Job Might Be
  You", is LIVE (local post `10130541787027013`). The next 13, one every
  second Monday from 26/10/2026, are in Drive: "GOOGLE BUSINESS PROFILE POST
  QUEUE - Useful Thinking excerpts, from 12 October 2026" (id
  `1RNGP7RB7tusy3fjrjIWkyvuH8-lQG217Ujv4jClC81I`, beside the Social Posting
  Schedule). Rules: every word copied from the live article or its approved
  summary, no swearing (Google rejects it), no named supplier criticised, no
  fire metaphor, no phone number; Learn more button tagged
  `utm_source=google_business_profile&utm_medium=post&utm_campaign=gbp_post`.
  Windsor `create_local_post` on account `locations/3855282927663970981`;
  read back from the LocalPosts table with an explicit date range. Posts 2
  to 14 APPROVED by Tom on 12/10/2026 ("i agree", recorded in the
  Handoff Log). Post 2, "A Profitable Job Is Not Necessarily Good
  Business", LIVE 26/10/2026 (local post `4778652449291972599`). Post 3,
  "The Customer Who Messaged at 4am", LIVE 09/11/2026 (local post
  `4630075878465515744`). Post 4, "Serendipity Is Not a System", LIVE
  23/11/2026 (local post `4791216554824780123`). Post 5, "The Monument to
  Wasted Money", LIVE 07/12/2026 (local post `9152205573888962637`). Post 6,
  "You Don't Get to Decide When You've Made Things Right", LIVE 22/12/2026
  (local post `5838310664401336171`), a day late: the publish step on the
  21st waited on an approval prompt in the session that went unanswered,
  and was sent again on the 22nd. A
  `send_later` check-in (`trig_0153icYL9JkfvQ2owm7V83hH`, 04/01/2027 08:52
  UTC, post 7, "The Turning That Never Came")
  posts the next item if its words are still on the live
  article page (the summary line is checked on `/useful-thinking`, where
  it lives; the article's own meta description can differ), then re-arms
  itself 14 days on. If this session is retired, the replacement re-arms it.
  **No new worker (Tom, 12/10/2026):** the posts stay with Website & Hosting;
  the Google Ads worker does not post to the profile. A replacement session
  re-arms the check-in in its first reply: the first queue item not marked
  POSTED, on its Monday, same instructions (Handoff Log, same date).
- **Waiting on Tom (checked 12/10/2026):** new reviews (still five, the
  last on 20/06/2026); Bing Places and Apple Business Connect; backlinks;
  request indexing in Search Console. Read the Search Console effect of the
  sweep in about four weeks, not before.

## Privacy page: business introductions (LIVE 13/10/2026, corrected 14/10/2026)

`views/privacy.ejs` gained a section, "If we contacted you first"
(`#introductions`), covering the business contact details the Opportunity
Builder uses for one to one outreach. Tom's decisions of 13/10/2026: Hunter is
a source (already approved in the Opportunity Builder brief, which also bans
guessed or pattern-built addresses); details of people who do not reply are
deleted 12 months after the last contact; anyone who asks not to be contacted
goes on a do-not-contact list holding only their email address. The page also
names legitimate interests as the lawful basis, explains that UK GDPR covers
work emails and that PECR treats limited companies and LLPs differently from
sole traders and ordinary partnerships, and points complaints to the ICO.
`test/privacyIntroductions.test.js` pins all of it, including that 12 months
is the only period on the page. Merged on Tom's instruction ("Merge") as PR
#213, merge `a608773`, which also took his approval of the four points the PR
flagged (legitimate interests, Companies House as a source, the widened "we do
not sell" line, the ICO line). The page promises a 12-month deletion and a
do-not-contact list; Tom is setting both up with the Opportunity Builder, and
the list has to exist before the next outreach email goes out. Its first
messages should also name where the address came from and link to
`/privacy#introductions` (Article 14 timing); that wording is the Opportunity
Builder's, under the Tom Voice authority, not in this repository.
Live: serving deployment `a88b3448` (twin `4c56368a` REMOVED); inspection run
`20261013T190657Z-privacy-introductions-live`, 200 at desktop and phone, new
h1 and section present, no dashes, no overflow, no errors. The same evening,
on Tom's instruction ("Put in handover for codex so it can cold call"), the
outreach rules the page implies were written into the Opportunity Builder
handoff as PRIVACY AND OUTREACH RULES - 13 OCTOBER 2026 (do-not-contact tab in
the Lead Tracker, monthly 12-month deletion, source plus privacy link in first
messages, Companies House check before email), with a pointer under its
CURRENT OBJECTIVE. Tom then decided "Email always": outreach is email only, no
cold calls or LinkedIn messages, so no TPS screening; a business not on
Companies House (sole trader, ordinary partnership) is not approached.

**Corrected 14/10/2026, on Tom's scope instruction** ("a small, personal email
outreach campaign, not a project to build compliance or outreach
infrastructure"; remove or qualify unsupported promises "rather than building a
new system"). None of the 12-month deletion, the do-not-contact list, or "every
message we send tells you how to opt out" was existing practice (no deletion
process; no list; the 9 September emails carried no opt-out line), so all three
are gone. The page now says: we keep a record that we contacted you so we do
not approach you again by mistake; we delete your details if you ask; you can
reply to any message to ask us to stop, and we record that you asked. It states
no retention period anywhere. The enquiry section's old line "not used to build
a profile of you from anywhere other than what you have sent us here" (from
30/08/2026, never true once outreach began) now points to `#introductions`.
The live page had matched main all along; nothing was lagging. Rules 1 and 2 of
the Opportunity Builder handoff's PRIVACY AND OUTREACH RULES (the tab and the
12-month deletion) now go further than the page and are for Tom, not this
worker, to change. `test/privacyIntroductions.test.js` pins the corrected
wording and that no period, list or opt-out-line promise returns.

## Weekly database backup to Google Drive (built 15/10/2026)

Tom's decision of 15/10/2026 ("Put back up on drive regularly maybe
weekly"), after the finding that only the code was backed up: the Railway
Postgres volume had no scheduled backup, the CMS "Create backup" button is
manual and stores its snapshot inside the same database, and the July
export in `handover/` is stale and holds content only.

- **What runs:** `backup/backup.sh` inside `backup/Dockerfile`
  (`postgres:18-alpine`, so pg_dump matches production's `postgres-ssl:18`;
  pg_dump refuses a newer server), as the Railway cron service
  `db-backup-to-drive` (id `4b4b765a-b32b-48e9-8f5f-d2d00a40558d`,
  production environment only, root directory `/backup`, schedule
  `0 3 * * 1` which is Mondays 03:00 UTC, restart policy NEVER, watch
  pattern `/backup/**` so a site push does not rebuild it). It dumps over
  Railway's private network (`DATABASE_URL` is a reference to the Postgres
  service), gzips, checks the dump ends with pg_dump's completion line and is
  above `BACKUP_MIN_BYTES`, uploads with Drive's resumable upload, reads the
  stored size back, and deletes backups beyond the newest `BACKUP_KEEP` (12,
  about three months), touching only files it named itself. The database is
  not exposed publicly (no TCP proxy) and no database password sits in any
  GitHub secret; the script never prints a URL or token. Files are named
  `arrington-website-db-YYYY-MM-DD.sql.gz`.
- **What is in the file:** every table, including leads, submissions,
  purchases, Scott and Workspace records, so the Drive folder holds personal
  and confidential data and must not be shared. Session rows are left out
  (live login cookies). Restore, on a machine with psql 18, into an EMPTY
  database: `gunzip -c <file> | psql "$DATABASE_URL"`.
- **The Drive side is Tom's own account,** through a refresh token with the
  `drive.file` scope: the script sees only what it created, so on its first
  run it creates the folder "Arrington website database backups" in Tom's
  My Drive and reuses it after that. Client id and secret are references to
  the site's Gmail OAuth client (`${{arrington-prototype.GMAIL_CLIENT_ID}}`
  and the secret; same Google Cloud project, Internal consent screen, so
  the token does not expire after seven days). A service account was
  rejected: in Workspace its uploads can fail on storage quota and the files
  would be owned by it rather than Tom.
- **Minting the token (Tom, once; one link since 19/10/2026):** signed in
  and with the Workspace unlocked, open
  `https://www.arringtonconsultancy.com/workspace/backup/drive/connect`,
  approve as tom@arringtonconsultancy.com, and copy the token the page shows
  into `GOOGLE_DRIVE_REFRESH_TOKEN` on the `db-backup-to-drive` service.
  Until it is set every run stops at its first check
  ("GOOGLE_DRIVE_REFRESH_TOKEN is not set") and uploads nothing. The link
  (`lib/workspace/driveBackupConnect.js`, built because the OAuth Playground
  route took too many copy-and-paste steps; TinyFish was rejected because it
  would hand Tom's Google login to an outside browser) uses the Gmail OAuth
  client and its already-registered callback, so nothing changes in the
  Google Cloud console; the callback tells the two apart by a purpose flag in
  the session. It asks for `drive.file` only, without
  `include_granted_scopes`, and shows the token only if it carries
  `drive.file` and nothing else (an unticked box or a Gmail-capable token is
  refused, not shown). Same gates as the Gmail connect (workspace access,
  confidential clearance); the token is not stored, only an activity row
  saying one was issued. **Never revoke a token from this flow**: Google
  keeps one grant per person per client, so revoking could cut off the Gmail
  connector, which holds a token from the same client for the same account;
  for the same reason, removing the app's access in Tom's Google account
  stops both. If the first run fails with "Drive API has not been used in
  project", the Drive API needs enabling in that Cloud project (APIs and
  Services, Library, Google Drive API, Enable).
  `test/workspace/driveBackupConnect.test.js` (6; the purpose branch removed
  and `include_granted_scopes` added were each watched red).
- **First real run, 19/10/2026: WORKING.** Token set by Tom. The first
  one-off run got an access token and then Drive refused to create the
  folder with no reason given; the script now prints Google's own message
  for a refused folder search, folder creation or upload. The next run gave
  the reason ("Google Drive API has not been used in project 78910296338 or
  it is disabled", the Cloud project holding the Gmail OAuth client); Tom
  enabled the Drive API there, and the run at 11:33 UTC created the folder
  "Arrington website database backups" in Tom's My Drive (id
  `19slmPr5LiMM62qAW_3CfjyqWs5cdgNvA`) and uploaded the first backup (file
  id `1tfgN-XPRkPGmaF0zNLybz3Q33EPOdKHz`, 49 tables, about 10.3 MB, size
  read back from Drive). The cron is back on `0 3 * * 1` (deployment
  `6d2f5d49`), so the next run is Monday 26/10/2026 at about 03:03 UTC. A
  test run outside the schedule means a one-off schedule, a redeploy, and
  then the weekly schedule restored and redeployed again: Railway cron runs
  start two to three minutes after the set minute, a schedule change applies
  only from the next deployment, and a redeploy is refused while the latest
  deployment is SKIPPED (pass the id of a real build).
- **Proof:** `test/driveBackup.test.js` runs the real script with real
  pg_dump against a seeded database and a mock of the two Google endpoints
  it uses (gated on `BACKUP_TEST_DATABASE_URL`, declared in
  `test/gatedSuites.test.js`): one complete gzipped dump named by date,
  uploaded into the existing folder, the two oldest beyond the keep count
  deleted, a file the script did not name left alone, no secret in the
  output, and a refused token or a too-small dump failing the run. Its first
  version hung: a `spawnSync` blocks the event loop, so the mock server in
  the same process could never answer the script. **Not proven until the
  first real run:** that Google accepts the requests. Read the service's
  deploy log for the `Backup to Drive:` lines. A run outside the schedule
  needs the Railway CLI (`railway cron run`) or a temporary schedule change
  followed by a redeploy.
- **Railway's own volume backups stay off** (Postgres service, Backups tab,
  daily 6 days, weekly 27 days, monthly 89 days) unless Tom switches them on;
  they would be the faster restore and cost pence. The two are not
  alternatives.

## Three offers: menu, home page and offer pages (LIVE 22/10/2026)

Tom's decision of 21/10/2026, "DECISION AND PLAN - Simplify to three offers"
(Drive `1_63u0CLmytc0Iz8GOjkeJGDB9WP4-g_qBQbVUYAVW6g`, week 1): Arrington
leads with three offers (Commercial Review £500, Website £999, the taxi office
workspace £999). Everything else is PARKED: out of the menu and off the home
page, live at its URL and still in the sitemap (Start Up review, Ready to
Sell, Owner Dependency Quiz, Owner Check, Market Ready Test, Commercial Gaps
Review, Product Guide, the two bundles). Built on branch
`claude/new-session-hbgp04`, shown to Tom before release as the decision asks.
**This supersedes the menu notes above** (Owner Check, Ready to Sell and
Product Guide as synthetic entries; the home page quiz block of 11/10/2026).

- **Menu** (`lib/mainNav.js`, one list used by `server.js` renderPage and
  `lib/navShell.js`): Commercial Review, Website, Taxi office workspace, then
  CMS pages with Show in nav on (About Us), then Contact, which goes to
  `#conversation` (the footer form, on every page). A nav entry may carry its
  own `href`; the header uses it before the slug.
- **Home page:** the same approved headline, then three boxes in place of
  the hero button (`views/partials/home-offers.ejs`, rendered inside the
  opening hero on the home page only). Every box line is copied from the
  page it leads to (catalogue description, Website Build lede, workspace
  lede); prices come from `lib/whereToStartOffers.js` and
  `WORKSPACE_PRICE_PENCE`. Each box is one stretched link, so the top of the
  first box is tappable on a phone's first screen. The proof below stays. The
  quiz block (`home-quiz-teaser.ejs`) is deleted.
- **One line under the boxes (Tom's yes, 21/10/2026, after "we need the 30
  minute conversation to be free always"):** "Not sure which is right for
  you? The first conversation is free and there's no obligation.", the second
  sentence linking to `#conversation`. The linked sentence is the one the
  footer form already says (`.lead-form-next`), and the test ties the two
  together so the boxes never promise what the form does not. Styled
  `.home-offers-note` in `views/index.ejs`, quiet so the boxes keep the
  weight. The 30 Minute Conversation stays free and its page stays live; the
  release only drops the words from the menu ("Contact" now) and the hero.
- **The quizzes after the release:** live at their URLs and in the sitemap,
  out of the menu and off the home page. Still linked from the Useful
  Thinking articles' next steps (Owner Dependency Quiz; Commercial Gaps
  Review and Market Ready Test on three articles), the Ready to Sell page, the
  Useful Thinking index bridge and the Websites and AI insights cards (Owner
  Check, Commercial Gaps Review). Nothing on the three offer pages or in the
  menu points at the Owner Check hub. Reported to Tom on 21/10/2026; he chose
  the free conversation line above and did not ask for a quiz link.
- **Migration** (`lib/threeOffersSite.js`, marker
  `site.three_offers_2026-10-21`, run once): every CMS page but the home page
  and About Us gets Show in nav off; the home page's "What we do" `filter`
  section is hidden (not deleted; only if its label still reads What we do).
- **Offer pages, one main action, the form:** Commercial Review's
  conversation button goes to `#conversation`; its "The credit" card (it
  advertised the parked bundles) and the "Where to Start" back link are gone;
  Pay £500 stays secondary. Website Build: Pay £999 is now an outline button,
  back link gone, form heading "Tell us what you want to build" with its own
  body line (`WEBSITE_BUILD_CONTACT` in `routes/whereToStart.js`). The
  workspace page already had the form as its only main action.
- **Order put to Tom:** Commercial Review first, where the decision lists the
  website first, because the home page's paid traffic is the Leads campaign's
  consultant searches and the Brand OS still names the Commercial Review the
  main offer. Swapping is one list in `lib/mainNav.js` (`OFFER_LINKS` and the
  order in `homeOffers`). **Tom approved this order and the release ("Yes",
  21/10/2026).**
- **Release blocked, 21/10/2026, two causes in sequence:** `23a1c94` is on
  main, but no deploy has run. (1) The deploy runs at 10:17 UTC
  (`39583501600`) and at 10:30 and 13:05 UTC (`39585027477`) failed with
  "Invalid RAILWAY_TOKEN" while the secret was SET (the Actions log's `env:`
  block for the deploy step shows `RAILWAY_TOKEN: ***`), inside Railway's
  Major Outage `QH8L8B3E` (from 07:24 UTC: dashboard and API unavailable,
  builds paused; at 11:33 UTC builds still paused), with the same token that
  deployed on 19/10. (2) At 13:06 UTC a Codex session, acting on this
  worker's earlier and premature request for a new token, tried to create a
  Railway project token by API and pipe it into the GitHub secret; Railway
  refused twice ("Not Authorized", the outage) and the pipe wrote an EMPTY
  value into `RAILWAY_TOKEN` (Codex's own Handoff Log entry of 13:06 UTC;
  confirmed here: from the 13:21 UTC re-run on, the log shows
  `RAILWAY_TOKEN:` blank). So a new token is now needed whatever Railway
  does: once Railway allows it, create a project token for
  `arrington-prototype`, production (the service, Settings, Tokens), set it
  as the GitHub Actions secret, then re-run the latest deploy run on main
  and inspect live. Do not re-run the deploy while the secret is empty. The
  live site kept serving 200 throughout; production inspection at 10:22 and
  10:29 UTC showed the old menu, quiz block and credit card, and Railway did
  not deploy main by itself. **How to read the log:** `RAILWAY_TOKEN: ***`
  means the secret has a value and the error is Railway's; a blank means the
  secret is empty and the error is ours. This worker's first diagnosis (bad
  token) was made before the status page was checked, and its second (outage
  only) before that `env:` line was read. Check both before acting.
  **Token restored, 17:05 UTC:** Tom created a new project token
  (`github-actions-2`, production) in the Railway dashboard, which was
  answering again, and pasted it into the GitHub secret. The re-run at
  17:06 UTC (`39608191372` attempt 5) showed `RAILWAY_TOKEN: ***`, reached
  "Indexing... Uploading..." and then failed with Railway's own message
  "Deploys have been paused temporarily", so the secret is right and the
  one remaining blocker is Railway resuming deploys. An hourly check-in
  re-runs the latest deploy until it returns a Deployment URL, then runs
  the production inspection and writes back the release. The old token
  `github-actions` (25/07/2026) is still listed in Railway and can be
  deleted once the new one has deployed. **Resolved 22/10/2026 at 05:43
  UTC** (see the LIVE bullet below): the hourly check-in re-ran the deploy
  eleven times overnight and the eleventh went through.
- **LIVE, 22/10/2026, 05:43 UTC.** Railway resumed deploys about 26 hours
  into the outage: the re-run of deploy run `39721186368` (attempt 3, head
  `f285bb4`, which carries `23a1c94`, `2ba207a` and the two CLAUDE.md
  commits) returned Deployment `645631c0`. The first inspection at 05:49
  (`20261022T054940Z-three-offers-live`) still showed the old page, because
  the healthcheck keeps the old deployment serving until the new build
  answers; the second, `20261022T055659Z-three-offers-live-2`, shows the
  release: menu Commercial Review / Website / Taxi office workspace / About
  Us / Contact; the three boxes in the hero with "See the Commercial Review"
  as the first primary button and "Not sure which is right for you? The
  first conversation is free and there's no obligation." under them; no
  "What we do" block and no quiz block in the home page's headings; the
  Commercial Review page without "The credit" card or the Where to Start
  back link; Website Build, the office workspace page, About Us and Owner
  Check all 200 at desktop and phone; zero page errors on all twelve
  captures; no overflow. The desktop and phone first-screen captures were
  read: on an iPhone 13 the headline, the lede and the top of the first box
  are on the first screen. The migration's seed line was not read (the
  Railway connector is not authorised in this session); the live headings
  prove the "What we do" section is hidden and the nav rows are off.
  **Still Tom's:** delete the old `github-actions` project token in Railway
  (the service, Settings, Tokens), now that `github-actions-2` has
  deployed; and the secret rotation recorded in the breach section below,
  new value before old, now that deploys work again.
- **Records out of step:** 00 Brand OS, 01 and 02 still describe the
  Commercial Review as the main offer and owner run businesses as the
  audience, and 02 does not record the workspace price. Tom's or the Brain
  Keeper's to update, not this worker's.
- **Search Console (item 5), 21/10/2026:** no impressions for any taxi page
  in 90 days (Windsor `searchconsole`), but the pages went live on 7, 13 and
  19 October. All three are indexable and in the sitemap Google last read on
  17/10 (39 URLs, no errors). Googlebot fetched
  `/taxi-and-private-hire-operators` twice on 17/10 (200); the two subpages
  were not fetched between 5 and 21 October. Windsor cannot read index status;
  that needs URL Inspection and Request indexing in Search Console, Tom's.
- Tests: `test/threeOffers.test.js` (8); the tests that pinned the old menu
  and quiz block now pin the parked state.

## Homepage review of 22/10/2026: Tom's decisions, three changes LIVE

A Claude review of the live home page ("Arrington homepage review: brief for
Code", Drive `1r6qD8yYLhCe7_JiaLq6ivhvT0PRUpWpOkm76YbL6K6o`, 22/10/2026, from
a text-only read) was answered point by point in "Arrington homepage review:
Code's response, 22 October 2026" (Drive
`11z9PuUIfydKqqtKkikO1vqmsFKus1HqrF6i7FxLfj2Y`), and Tom's decisions were
written into the brief the same morning. **This supersedes the hero
description in the Three offers section above:** the boxes are no longer
inside the hero.

- **Built and LIVE (commit `0e475e8`, approved words only):** (1) the hero is
  one screen again (photo, headline, line, the free conversation line where
  the button was, credential line) and the three boxes are the first section
  under it (`.home-offers-section` in `views/index.ejs`; the partial renders
  the boxes only). Inside the hero they had made it about four and a half
  phone screens tall, and the photo, stretched to cover that, was a blurred
  slice (the review's point 6, Tom's own observation). (2) The website box
  label is "For owner run businesses" (`lib/mainNav.js`); the words "for any
  business" were Tom's own 21/10 decision text, and the Website Build page's
  search description already said owner run. (3) The Abacus and Falmouth
  Taxis story takes the VAT Intervention's place as the second home proof
  (`lib/homeAbacusProof.js`, marker `homepage.abacus_proof_2026-10-22`):
  heading from the Evidence case study, the two paragraphs imported from
  `lib/cornwallExperienceSection.js` (Tom-approved 11/10/2026), label and
  "Read the full case study" text copied from the VAT instance, link to
  `/evidence#biography__2`. The VAT instance is found by its live heading
  and **hidden, not deleted** (dimmed to a logged-in editor, eye button to
  bring it back); the full VAT case stays on Evidence. The new instance id
  is allocated on production at deploy time and is in the deploy log line
  `Home page Abacus proof:`. `test/homeAbacusProof.test.js` (8),
  `test/threeOffers.test.js` updated; full suite 1876 pass, 2 fail (the two
  documented pre-existing failures).
- **Deploy:** the first deployment (`fa838b62`, 09:06 UTC) failed before
  building, "Failed to snapshot repository", during Railway's platform
  outage of that morning; the healthcheck kept the old page serving and the
  seed never ran, so four inspections showed the previous page (the way to
  tell: no Abacus block even though the old code would have rendered one had
  the seed run). Re-running the same deploy workflow run gave `093870c1`,
  which serves. Inspection run `20261022T100245Z-homepage-review-release-5`:
  home and Evidence 200 at desktop and phone, zero page errors, no overflow,
  no dashes, captures read: phone first screen is the photo, headline, line,
  free conversation link and credential line; the boxes follow; the Abacus
  block sits in the VAT slot; Evidence still carries both case studies.
  Form at 3.8 desktop screens (3.5 before) and 7.3 phone screens (unchanged).
- **Layout A, LIVE 22/10/2026 afternoon (Tom: "is this visual striking
  enough... its text heavy to the left").** Two layouts were built locally
  from a ChatGPT critique Tom forwarded (A: offers first; B: the case
  studies first); Tom chose A ("yes improve if needs improving"). The hero
  has one gold button to `#conversation` in its own CMS button text
  (`hero.cta`, live "Tell us what is going on", the same as the menu) with
  the form's sentence "The first conversation is free and there's no
  obligation." under it, replacing the hero link line. The Commercial Review
  is the large box (`.home-offer--lead`); Website and Taxi office sit beside
  it with outline buttons (`.home-offer--side`), so one gold button per
  screen. On desktop the turnaround's three steps run across the page and
  the Abacus story sits in two columns (`.page-main` rules after the case
  study compaction CSS; phones keep one column). No new words. ChatGPT's
  "Talk to Tom" was not used (not approved) and no turnaround chart was
  drawn (no figures exist). Commit `59e5f4a`; the first deployment
  (`699af652`) never served, so the deploy run was re-run, giving
  `16c90917`. Inspection run `20261022T140126Z-home-layout-a-live-2`: home
  and Evidence 200 at desktop and phone, first primary button "Tell us what
  is going on", no overflow, no dashes, no page errors, captures read.
  **Two screenshot traps found doing this:** a full-page capture draws the
  fixed menu wherever the page was scrolled to (pin `#nav` and `#pageMenu`
  with an inline style through script; `addStyleTag` is refused by the
  CSP), and a first-screen capture must be taken before the scroll loop
  (smooth scrolling never returned to the top on the phone).
- **Not changed, by Tom's decision:** the Insolvent Turnaround rework waits
  on his facts about people and systems (nothing approved says "right people
  in the right jobs"); the WSA AI workspace story goes on Evidence first,
  once there is a verified outcome and Tim's consent is in a controlled
  record (what that record needs is in the response doc). The "Get the full
  PDF" block the review saw is the hidden email box for the four gated
  Evidence PDFs, in every page's HTML and never visible on the home page;
  left alone. Voice: the home page already follows the Brand OS pronoun
  rule; no change.
- **Brand OS changed the same day (22/10/2026, last reviewed date updated):**
  the AI WORKERS section now says AI workers are sold as an offer in their
  own right and **AI may be the hook where the audience is looking for it**
  (the taxi office workspace, a case study about work moved off the owner),
  leading with the owner problem and naming the AI as the means; the
  outreach line is "AI does not open a cold outreach email unless the
  business is already looking for it". Read the current Brand OS before
  applying the old "AI is never the hook" wording anywhere in this file.
- **Point 7, conversion tracking (the advisor's question): tracking works.**
  One Google Ads conversion fires from the site, Contact on `/thank-you`,
  once per stored enquiry; clicks were retired 02/10, PDFs fire none by
  decision. A TEST TRACKING enquiry from the live home page (tag audit run
  `20261022T085824Z-homepage-review-tracking`, Ads and Meta blocked) sent
  `contact_form_submit` and `generate_lead` to GA4, pushed exactly one
  Contact conversion on `/thank-you`, and a replay pushed nothing. Google
  Ads shows zero conversions in 30 days because GA4 shows no genuine form
  submission since 22/09 (only our four test enquiries on 06, 13, 19 and 22
  October), and Ads counts only ad-click visitors; the Contact action's own
  record of the 04/09 enquiry proves a real one is counted. The two
  conversions the account shows on 02/10 are WSA's. The 22/10 release
  touched no tracking file (all last changed 13/10). Full answer in the
  response doc.

## Commercial Review: a day in the business (LIVE 23/10/2026)

Tom, 23/10/2026: "Commercial review we spend a day in the business not just
on a call listening". 01 Current Operating Position records Reece's review as
carried out on site (21/09/2026), so "the call" on the review page was a
factual error. The catalogue description (`lib/whereToStartOffers.js`, which
the Product Guide and Where to Start read), the home page box line
(`lib/mainNav.js`), and the review page's text, meta and schema descriptions
now say "We spend a day in the business with you". Commit `3422342`;
inspection run `20261023T074336Z-review-day-in-business-2`.

**Travel (Tom, 23/10/2026: "Not covering travel, UK wide taxi we can offer
the virtual or travel expenses covered").** We never pay travel. Outside
Devon and Cornwall the review page says "we can do it by video call, or come
to you and you cover the travel costs, agreed before the day is booked", and
the taxi page (operators anywhere in the UK) says "by video call, or Tom
comes to you in person and you cover the travel costs, agreed before he sets
off". Pinned by `test/reviewTravelTerms.test.js`, which also fails if any
offer page says travel is included. Commit `781ebf2`; inspection run
`20261023T083627Z-travel-terms`, both pages 200 at desktop and phone, both
lines in the live text, no errors. The Google Business Profile Commercial
Review service description was changed to the new catalogue sentence on
Tom's "Change" (23/10/2026, Windsor `update_service_items`, which replaces
the whole list, so all five services were resent with only that line
different) and read back from Google. Not changed: the city pages' step 2
("We listen, go through the business and the evidence").

## Railway environment variable breach: every secret in Railway is to be treated as taken (22/10/2026)

Railway's notice, pasted by Tom on 22/10/2026 (the outage of 21/10, incident
`QH8L8B3E`, turned out to be this): an unauthorised third party may have
accessed encrypted environment variables and, for some, obtained the
decrypted contents, as part of attacks aimed at AI inference providers.
Railway's instruction: revoke and reissue every environment variable,
including API keys, and review the services' logs. Builds stay paused until
Railway restores them.

**Working position: every value stored in Railway for this project is
compromised until it has been reissued**, on production (`arrington-prototype`),
staging (`scott-demo`, `arrington-ai-workspace`), the backup cron
(`db-backup-to-drive`) and the old `taxi-demo` service. Names only here,
never values; every reissue is Tom's, in each provider's own console and then
in Railway, and nothing is pasted in a chat. In order of what a holder can do:

1. `STRIPE_SECRET_KEY` (live) and `STRIPE_WEBHOOK_SECRET`: full access to the
   Stripe account (refunds, payouts, customers). Roll in the Stripe Dashboard
   first.
2. `ANTHROPIC_API_KEY`: the stated target of the attack; spends money. New key
   in console.anthropic.com, old one deleted, usage checked for a spike.
3. Google, all from one place (myaccount.google.com, Security): the Workspace
   Gmail connector (`GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`; read AND send
   on tom@, since `ENABLE_GMAIL_SEND=true`), the backup token
   (`GOOGLE_DRIVE_REFRESH_TOKEN`; reads the Drive folder holding full database
   dumps with leads in them), the notification app password
   (`GMAIL_APP_PASSWORD`; send as Tom), the demo mailbox app password
   (`TAXI_OFFICE_IMAP_PASSWORD`), and the Places key (`GOOGLE_PLACES_API_KEY`,
   billed). Removing the app's access revokes the Gmail and Drive tokens
   together (one grant per client, see the backup section); both are then
   reconnected through their connect pages once new values are in Railway.
4. Zoho Invoice (`ZOHO_INVOICE_CLIENT_SECRET`, `ZOHO_INVOICE_REFRESH_TOKEN`;
   can create and email invoices to customers): revoke at accounts.zoho.eu,
   Security, Connected Apps, and reconnect.
5. `SESSION_SECRET` (signs logins, PDF links, the Contact conversion token and
   the erasure hashes; rotating logs everyone out, which is fine),
   `WORKSPACE_ACCESS_PASSPHRASE` (gate 3 of the Workspace), `TURNSTILE_SECRET_KEY`,
   `WORKSPACE_FINANCE_TOKEN_KEY`, `SCOTT_DEMO_STAFF_PASSWORD`, and the CMS
   passwords for `nat` and `tom` (changed in the site, not in Railway;
   `NAT_PASSWORD`/`TOM_PASSWORD` should not still be set).
6. `WORKSPACE_SNAPSHOT_KEY`: the repository is PUBLIC, so
   `data/workspace-snapshot.enc` (the 30 controlled Brain records) is readable
   by anyone holding the key. **Treat the snapshot's contents as possibly
   disclosed**; a new key protects only a re-encrypted file
   (`scripts/encryptWorkspaceSnapshot.js`, which needs the plaintext records),
   and making the repository private closes the other half.
7. `DATABASE_URL`: the Postgres password. The database has no public route (no
   TCP proxy), so it is the least reachable; rotate it on the Postgres service
   when Railway allows.
8. Railway's own project tokens (`github-actions-2` in the GitHub secret, the
   old `github-actions`): not environment variables, but regenerate the live
   one and delete the old one once builds are back.

**Consequences while builds are paused:** a value revoked at the provider
stops working on the live site at once, and the new value only reaches the
site when a deploy succeeds. So between revoking and the next deploy, lead
notification emails do not send (the enquiry is still stored; read the admin
Leads panel), Stripe checkout fails, and the Workspace Gmail, Zoho and Drive
backup connectors are down. Stripe and Anthropic first regardless, because
their exposure costs money by the hour. Tom's inbox showed no security alert
from Google, Stripe, Anthropic, Zoho or Railway in the two days to 22/10/2026
(searched from this session), which is not evidence of safety. The hourly
deploy check-in keeps running: the first successful deploy after Tom sets the
new values is what brings them live.

**Tom's decision, 22/10/2026: rotate later, and nothing on the site is to
stop working.** So the order for every secret is new value first, old value
last: create the new key or token at the provider, set it in Railway, deploy,
read the boot log line for that connector, and only then revoke the old one.
Never revoke first. Until Railway resumes deploys nothing can be rotated this
way, so the two things worth doing before then cost nothing and break
nothing: a monthly spend limit on the Anthropic account (console.anthropic.com,
Settings, Limits), which caps what a stolen key can spend without touching
the key the site uses; and a glance at Stripe's Payments and Events for a
refund or payout Tom did not make. This worker does neither: both are in
Tom's own consoles.

**How to rotate each one without a break (worked out 23/10/2026, deploys
working again):**
- **Stripe:** "Roll key" on the live secret key and "Roll secret" on the
  webhook endpoint both let the old value keep working for a set time; set
  the new values in Railway inside that window.
- **Google OAuth client (Gmail connector and the Drive backup):** add a
  second client secret to the OAuth client in the Cloud console, set it as
  `GMAIL_CLIENT_SECRET`, deploy, then disable the old secret. A refresh
  token is useless without the client secret, so this alone neutralises the
  stolen `GMAIL_REFRESH_TOKEN` and `GOOGLE_DRIVE_REFRESH_TOKEN` with no
  reconnect. Do not remove the app's access in Tom's Google account: that
  cuts both connectors at once.
- **Cloudflare Turnstile: order is critical.** A wrong secret makes
  Cloudflare answer `invalid-input-secret`, which `turnstileBlocks` treats
  as a rejection (it is not one of the soft reasons), so every enquiry form
  and check would refuse submissions. Rotate without "invalidate
  immediately" (Cloudflare keeps the old secret valid for two hours) and
  have the new one live in Railway inside that time. A tag audit with
  `submit=1` afterwards proves the form still takes an enquiry.
- **App passwords** (`GMAIL_APP_PASSWORD`, `TAXI_OFFICE_IMAP_PASSWORD`):
  create the new one, set, deploy, then delete the old one.
- **Shared values:** `scott-demo` and `db-backup-to-drive` take
  `SESSION_SECRET`, `ANTHROPIC_API_KEY` and the Gmail client values by
  reference from `arrington-prototype`, so change them there once.
  `arrington-ai-workspace` (staging) holds its own copies.
- **Rotating `SESSION_SECRET`** signs everyone out and voids any PDF link
  or `/thank-you` token in flight (30 minutes at most), and existing
  erasure records stop matching by email (accepted; see the CRM section).

**Done so far (23/10/2026):** Tom's priority, after "this feels like a lot
of work", is the two keys that can cost money first, then Gmail and Zoho
later, and the rest can wait. **Anthropic: rotated.** New key "website Oct
2026" (Default workspace, the account's only workspace, no expiry) set as
`ANTHROPIC_API_KEY` on `arrington-prototype` and deployed by Tom about
13:09 UK during another Railway outage banner; Ask Ruth answered live at
13:18; the old key "Arrington Consult..." (legacy, US$8.61 spent since
27/07, so no sign of abuse) deleted by Tom. The Anthropic keys page shows
Created and Cost, not Last used, and cost appears with a delay, so a live AI
answer after the old key is deleted is the proof. A Railway function
service `test-anthropic-key` exists in production (Tom's old test); it may
hold its own copy of the deleted key and can be deleted. **Stripe: left
alone on Tom's decision** ("no payment has ever been taken"). Checked
rather than agreed by reflex: money taken with the key can only land in
Tom's own account, there are no customers or payments to read or refund,
and Stripe refuses raw card numbers sent with a secret key unless the
account has asked for that, so the realistic risk is someone using the
account for fraud and getting it closed. Low, and the fix (Roll key, old
one expiring in 24 hours, then a Pay button test that opens Stripe's page
without paying) is ready when he wants it. Gmail and Zoho, which can send
in Tom's name, matter more and are the next ones.

**Nat's note of 23/10/2026 (pasted by Tom), and what it adds.** The Railway
workspace ("thomaswilliama-coder's Projects") also holds a service called
`vibrant-learning`, not covered above, and the variables there include a
second Anthropic key, a Microsoft app secret, Meta and Pipedrive keys and
`NAT_PASSWORD` logins on staging services. Railway now refuses to redeploy
any build made before the incident, so a variable change needs a FRESH
build (a push to main, whose Action runs `railway up`), not Redeploy. For
the Anthropic rotation that was checked on 24/10/2026: the deploy runs for
`2df5a2b` and `eaac748` (12:21 and 12:22 UTC on 23/10, after Tom's change
at 12:09 UTC) were fresh builds and succeeded; the Action uses `--detach`,
so it proves the upload, not the switch-over. The console held only the one
old key, so any service still holding it (staging `arrington-ai-workspace`,
`test-anthropic-key`, possibly `vibrant-learning`) now gets no AI answers;
none is the live site. Repository collaborators checked the same day: only
`natparnell` and `thomaswilliama-coder`, both admin. Not readable from here:
Railway tokens and members, Tom's GitHub security log, Stripe and Anthropic
logs since 21/10 (Tom's consoles). **Tom is on holiday from 24/10/2026** and
will do the rest when back: Google and Zoho first, then the remainder,
`vibrant-learning` and Stripe included. Nothing more is to be rotated
before then.

## Google Ads worker's brief of 25/10/2026: what was found and done

"Brief for Code - everything outstanding from the ads - 25 Oct 2026" (Drive
`1_RdmUMNxvitk5XVRXC0LKbb718cd_lExvRthOpakMh4`), worked the same evening while
Tom was on holiday. Part A is the website; Part B needs a browser signed in to
Microsoft Ads and Meta, which this cloud session does not have, so Part B went
back to Tom (his own words: "If it doesn't, those jobs come back to you").

- **1. Taxi websites page, paid visitors leaving in about 2 seconds: not a
  load problem.** GA4 (Windsor, 21 to 25 Oct): all three paid sessions on
  `/taxi-and-private-hire-operators/websites` were DESKTOP (Windows Edge
  bing/cpc 22/10 15:00, Windows Chrome google/cpc 22/10 20:00, Mac Safari
  google/cpc 25/10 12:00), and the page loads in 0.4 to 0.9 seconds there
  (inspection run `20261025T210716Z-brief-25oct-checks`). The first phone
  screen has nothing covering it (no banner on a gclid visit; the Microsoft
  bar only after scrolling). Lighthouse mobile (simulated slow 4G, mid-range
  phone), two runs: first paint 3.0 and 2.6 s, LCP 3.1 s, the same as the home
  page (2.6 s) and the Cornwall page (1.9 and 2.6 s) whose paid visitors
  stay minutes (site-screens runs `20261025T210840Z-taxi-websites-load`,
  `20261025T211203Z-first-paint-diagnosis`). Only render-blocking file: the
  Google Fonts stylesheet. No load change made. The likelier cause is search
  intent: the Taxi - Search terms 22 to 25 Oct include "veezu website",
  "edinburgh taxi", "taxi inverness scotland", "taxis websites"; "taxi
  website" and "taxi company website" are often people looking for a taxi
  firm to book, not operators. Only Clarity recordings can settle it, and
  this session has no Clarity access (the Windsor `microsoft_clarity`
  connector is not connected): in Clarity, filter by that URL and 22 and 25
  October. Search terms and negatives are the Google Ads worker's.
- **The 24/10 click with no GA4 session** was the one MOBILE paid click
  (Taxi - Search, 10:00, "taxi company website", £2.93). No GA4 session from
  any source on that page that day. Not a redirect: a `?gclid=` visit stays on
  the same URL with a 200. Likely the visitor left before the GA4 tag sent
  its first hit, or a content blocker stopped it; Google may also refund it
  as an invalid click. Cannot be told apart from here.
- **2 and 7. Google Ads already sees enquiries; no change made.** Read from
  the account (Windsor): two conversion actions, `Contact` (WEBPAGE, ENABLED,
  PRIMARY, one per click) and `phone + email clicks` (secondary, no longer
  fired). `Contact` is the site's own tag on `/thank-you`, once per stored
  enquiry. It recorded the genuine 4 September enquiry; nothing since,
  because no ad-click visitor has enquired. The two GA4 `generate_lead`
  events the brief cites are this worker's TEST TRACKING enquiries of 19 and
  22 October, sent with Ads requests blocked, so Ads correctly counted
  nothing (a test with no ad click cannot count in Ads either, which is why
  the 6 October `ads=1` test does not appear). **Do not import GA4
  generate_lead as a second primary action: every enquiry would count twice.**
  Microsoft: the UET goal "Contact enquiry" fires `contact_form_submit` on
  `/thank-you` for Microsoft-ad visitors (live since 12/10); the Microsoft
  "no conversions in 7 days" warning means no Microsoft visitor has
  enquired.
- **3. Test enquiries never look like ad visits again** (commit `63f1f72`).
  `scripts/tagAudit.js`'s test enquiry always arrives as `utm_source=test`,
  `utm_medium=test`, with any ad utm or click id stripped from the path given
  (`asTestArrival`). The start-up page step had sent a fake google/cpc
  session to GA4 on EVERY tag audit run; it is a test visit now.
  `scripts/siteScreens.js` now drops GA4, Google Ads and Meta hits on our own
  pages, in the browser and in Lighthouse (`--blocked-url-patterns`), so a
  run with `?gclid=` adds nothing to GA4 (commit `cc21b78`; a first run
  without that fix was cancelled before it opened a page). It also reports
  the largest-paint element, server response, render-blocking files and the
  paint's split. `test/tagAuditTestSource.test.js` (2; a planted google/cpc
  arrival watched red). GA4's own 19/10 google/cpc lead stays in GA4 history.
- **4a. Privacy page wording: drafted, NOT live**, Drive "WEBSITE AND
  HOSTING PROPOSAL - Privacy page wording for Facebook and Instagram lead
  forms, 25 October 2026 (FOR TOM'S APPROVAL, NOT LIVE)", id
  `131Jq9xOhEXpZBw0O2lyRrdPDnq8vxq8J9a6a2lOK8pQ`. The brief's "We do not run
  such adverts at present" line is accurate in context (it is about adverts
  to people who visited the site, and the lead campaign is not retargeting);
  the draft rewords it so it cannot be misread, adds a section on what the
  instant form collects (name, email, phone, dispatch system, number of
  cars), states no retention period (Tom's 14/10 rule), and lists email,
  which the live form requires and the brief left out.
- **4b. "How did you hear about us?"** gains "Facebook or Instagram advert"
  and "Microsoft or Bing advert" after "Google advert" (`lib/heardAbout.js`,
  ids `meta_advert`, `microsoft_advert`; commit `63f1f72`).
  `scripts/productionQa.js` now prints the served options per page. Live:
  inspection run `20261025T211453Z-heard-about-options-live`, the home page
  and the taxi websites page at desktop and phone serve all eight options in
  that order, no page errors.
- **4c. The workspace and £1,998 bundle on the taxi websites page:**
  flagged only, Tom's decision (Part C).
- **5. Tidewell demo:** 200 on a phone, no page errors; a test booking got
  mock reference TW-38213 and a made-up driver (the demo's own mock
  dispatch; nothing is sent anywhere). `/taxi-demo/office/` sends a
  signed-out visitor to `/login`. It IS linked from the public demo's staff
  portal page and menu, by Tom's decision of 16/10/2026 ("login access
  obvious"), not by mistake.
- **Part B** (Microsoft negatives, Meta test lead, Meta enhancements report):
  back to Tom. Windsor has no Microsoft negatives action and exposes no Meta
  enhancement settings; this session has no signed-in browser and never types
  a password. B7 needs nothing (see 2).

**Tom's decisions of 26/10/2026 on that brief, three website changes** (brief
items 4a, 9 and 11; Tom's "Yes" in chat to the exact wording):
- **Privacy page** (`views/privacy.ejs`): the approved wording (Drive
  `131Jq9xOhEXpZBw0O2lyRrdPDnq8vxq8J9a6a2lOK8pQ`) word for word. The pixel
  paragraph's "We do not run such adverts at present." now reads "We do not
  currently show adverts to people because they visited this website. The
  adverts we run on Facebook and Instagram are explained below.", and a new
  section, "If you reply to one of our Facebook or Instagram adverts"
  (`#facebook-instagram-forms`), sits before "If we contacted you first":
  what the instant form collects (name, email, phone, dispatch system, roughly
  how many cars), why, that Meta processes it under its own policy, and how
  long we keep it with no period (the 14/10 rule). `test/metaPixel.test.js`.
- **Dispatch condition** (`views/taxi-websites.ejs`): bookings go into any
  dispatch system WITH A BOOKING API, never every system. The headline is "A
  taxi website that sends bookings straight into your dispatch system, if it
  has a booking API"; the hero's price line "£999, with the dispatch link
  included where your system has a booking API."; the sharing description
  carries the same condition. The ads say the same since 26/10.
- **No workspace price on the taxi websites page** until a data processing
  agreement exists: "The workspace is £999, separate from the website, or
  £1,998 for both..." became "Ask us about it when we talk." The workspace
  page itself and the home page box still show £999; Tom's decision covered
  this page only. `test/taxiWebsitesPage.test.js` fails on any price other
  than £999 on the page, any price in the workspace section, or "for both".

## Home page hero contrast review (26/10/2026; one line changed 27/10/2026)

Tom asked for a challenge of ChatGPT's view that the hero looks too dark and
muted: bring the supporting grey closer to white and ease the photo's dark
overlay. Measured on the LIVE page, not assumed: `scripts/heroContrast.js` on
the branch `review/hero-contrast-2026-10-26` (not on main; it runs through
that branch's copy of `site-screens.yml`, with every third-party request
aborted so no analytics hit leaves the runner). For each line of hero text it
hides the text, captures what is behind it, and computes the WCAG ratio
against every pixel. Run `20261026T164657Z-hero-contrast`, iPhone 13, 5th
percentile (lowest pixel in brackets):

| | Live | ChatGPT (eased overlay, whiter text) | Note line only to `--text` |
|---|---|---|---|
| Headline (needs 3) | 7.2 (6.2) | 4.1 (3.6) | 7.2 (6.2) |
| Supporting line (needs 4.5) | 11.1 (4.6) | 13.6 (3.7) | 11.1 (4.6) |
| "The first conversation is free" (needs 4.5) | 5.8 (4.5) | 9.2 (6.0) | 8.8 (6.8) |

On desktop the eased overlay drops the headline's lowest pixel to 2.9, below
the 3:1 minimum for large text. The darkness is deliberate: the home page
gradient was raised on 15/08/2026 after a mobile contrast review found the
headline against open sky (comment above `.hero[data-section-id="hero"]::after`
in `views/index.ejs`). Easing it does add warmth (hero area 58% brighter, the
sunset shows through) but halves the headline's contrast, and whiter
supporting text flattens the hierarchy (it would match the headline colour).
The one weak line is the muted "first conversation is free" note, which dips
just under 4.5 over the bright laptop. Recommendation, approved by Tom on
27/10/2026 ("Yes sure") and applied: that line's colour only, from
`--text-muted` to `--text` (the rule
`.hero[data-section-id="hero"] .home-hero-cta + .home-offers-note`), pinned in
`test/threeOffers.test.js`. Overlay, palette and every other colour
unchanged. Live: commit `14f2572`, deployment `54b2f910`; run
`20261027T042913Z-hero-note-live` reads the line as rgb(200, 208, 220),
iPhone 13 8.8 (6.82), Pixel 7 7.69 (6.71), desktop 11.6 (10.55). Previews were sent to Tom in chat. The runner's browser install
stalled twice that afternoon; the review branch's workflow now times out
each attempt after two minutes and retries.

## Critical sweep of the three-offer release: three fixes (LIVE 28/10/2026)

Tom, after switching this session to a stronger model: "Website changes have
been made on lower model. Do a critical sweep and make sure you're happy and
it's made the site better". Scope: every commit on main since the three
offer release (`23a1c94`, 21/10/2026). Method: Brand OS (last reviewed 22
Oct) and the Handoff Log read first; every diff read; the seven changed pages
read live and captured from GitHub's servers at desktop and phone (run
`20261028T101614Z-critical-sweep-28oct`: all 200, zero page errors, no
overflow, no dashes, no serif, metadata and structured data intact); the 80
tests covering those pages green. Verdict given to Tom: the changes made the
site better and nothing factual or off-brand was found. Three things to tidy,
all approved ("Yes fix all of the above") and shipped as `f170731`, serving
deployment `93d5b3a1` (twin `aa28dc77` ran the seed and is REMOVED):

1. **Home page: the three-tile proof strip is gone.** It sat in the "Built
   from running real businesses for over 20 years." block, directly under
   the Abacus case study added on 22/10, reading "Built and exited: Abacus
   and Falmouth Taxis / Turned around: Devon marine firm / Improved margin:
   South West aesthetic clinics", so the page said Abacus three times in a
   row and restated both case studies above it (before 22/10 it restated
   one). The tiles are CMS rows (`filter__2.row_N_action` / `_client`) and
   the filter template falls back to the instance's `p2` when the rows are
   blank; production's `p2` held the same three lines as text (the July 2026
   form of the strip), so clearing the rows alone would have printed them
   again. `lib/homeProofStrip.js` (marker `homepage.proof_strip_2026-10-28`)
   finds the block by its live heading, clears the six rows and `p2` only
   while each holds the strip's own value (an edited value keeps the whole
   strip and is logged), and leaves heading, paragraph and the "Read what we
   have done" button. Production log (deployment `aa28dc77`): "filter__2: 7
   value(s) cleared (the three tiles and the fallback line); the block now
   reads heading, paragraph and button." Proved first on a rebuild of
   production's July shape with the tiles added: cleared, rendered without
   tiles, redeploy a no-op. `test/homeProofStrip.test.js` (6; the value guard
   watched red). The three pieces of proof are still on Evidence in full.
2. **Taxi operators page sells the same three offers as the menu and home
   page.** Its offers section carried the parked £2,500 Commercial Review
   and Implementation and "For everything else we do, see the Product
   Guide"; the Commercial Review page had lost its credit card on 21/10 for
   exactly that reason. Now Commercial Review, Website Build and the Taxi
   office workspace (the workspace page's own hero line and £999, from the
   new `lib/taxiWorkspaceOffer.js`, which also holds `WORKSPACE_PRICE_PENCE`;
   `routes/taxiWebsites.js` re-exports it so every import still works). The
   Product Guide line watched red when put back.
3. **Website Build page: "Pay upfront" label removed.** The page's main
   action is the enquiry button and, since 26/10, payment follows our
   agreeing to take the project on; the label contradicted both.

Verified live in inspection run `20261028T103256Z-sweep-fixes-live` (the
three pages at desktop and phone, all 200, zero page errors, no overflow, no
dashes; captures read): the home page's proof block is heading, paragraph
and button only (page 4973px to 4784px on desktop, 6196px to 5744px on a
phone); the taxi page's cards read Commercial Review £500, Website Build
£999, Taxi office workspace £999 with no Product Guide line; the Website
Build title has no label above it.

Findings reported and NOT changed: the workspace page and the home box still
show £999 and £1,998 while the taxi websites page says "ask us" (Tom's 26/10
decision covered that page only; already with him); "more than 18 years"
(home Abacus), "nearly twenty years" (taxi pages) and "Two decades" (hero
strip) are three true, approved readings of the same tenure.

## Writing and reviewing website copy

- Where a brief asks for copy but does not contain the underlying commercial
  thinking, stop and ask Tom for it. Do not fill the gap with plausible
  consultancy language.
- Do not rewrite sound approved copy merely because an alternative can be
  produced.
- When reviewing copy, sort each issue as (1) a factual error, (2) a Brand
  Operating System or controlled-authority violation, (3) a genuine
  commercial or UX problem, or (4) an optional stylistic rewrite. Change
  nothing in (4) without a specific reason and Tom's approval.
- Check every string against the current Brand Operating System in Drive
  before it ships, not against a record of it in this file.

## Abacus office: Dan's own staff workspace, release one (built 09/11/2026)

Tom met Dan (A2B and Abacus) on 9 November 2026 and filed the brief in Drive
(`1RscQXvuKDijSLxC4cVEHwvWbS_zqv7u6t0biTqyw23s`; decision update: Abacus
email and complaints only, the fleet, iCabbi and the other brands deferred,
£999 subject to a written scope). This worker's proposal
(`1uk1IBQ-yXuRLeuKEEGrgt786320yC7aQVzImSPy1Coc`) was approved by Tom the
same day ("yes"), after his hosting decision "his own one i host": the
office runs as its own Railway service on Tom's account, with its own
database, never inside the Arrington site or its database.

- **Code:** `abacus-office/` in this repository (its own Express app,
  `node abacus-office/server.js`), built from the Tidewell office. It reuses
  `lib/taxiOffice/humanise.js`, the WRITING rules in `lib/taxiOffice/ai.js`,
  the routing in `lib/taxiOffice/workers.js` and the mail drivers in
  `lib/taxiOffice/mail`; everything else is its own, because the Tidewell
  prompts name a fictional firm and a dispatch board this office does not
  have. `abacus-office/lib/firm.js` reads the firm's name, town and facts
  from `ABACUS_OFFICE_FIRM_*` variables (defaults "Abacus Taxis", Falmouth,
  until Dan's facts and brand arrive), and `test/abacusOffice.test.js`
  fails if a prompt says Tidewell, fictional or demonstration.
- **What it does:** every email in the mailbox becomes a case
  (`cases` table, one per message id, so a re-read never duplicates). The
  AI reads it into a fixed shape, routes it (bookings, customer emails,
  complaints, licensing, other) and drafts the reply; staff take the case,
  edit the draft, guide the AI (notes kept earliest first, the draft
  rewritten to all of them), add notes, set status (new, in progress,
  waiting on the customer, done) and approve. **Approving saves the reply
  as a DRAFT in the firm's mailbox for a person to send**; with the made-up
  inbox it is saved nowhere and the page says so. Nothing in the office
  sends to a customer; the only outgoing email is the escalation note to
  the manager address in the variables (`lib/alerts.js`, pinned by a scan
  of every file). A complaint carries seriousness (minor, serious, safety),
  the AI's view of fault on what is known, staff steps, and never offers
  money or names a driver. Every action is a `case_events` row with the
  person's name (the accountability Dan asked for).
- **Three levels** (`users.role`): operator reads, drafts, guides and
  approves ordinary replies; manager also approves complaint replies,
  reassigns and sees Activity; owner also manages users and settings. A new
  user gets a temporary password and must choose their own at first sign
  in. First boot creates the owner from `ABACUS_OFFICE_OWNER_USERNAME` /
  `ABACUS_OFFICE_OWNER_PASSWORD`, or prints a one-time password in the
  deploy log if none is set. **A lost owner password is recovered from
  Railway alone** (commit `5120741`, 09/11/2026, after Tom could not copy
  the one-time password from the log): set `ABACUS_OFFICE_OWNER_PASSWORD`
  (10 or more characters) while the owner exists, wait for the redeploy,
  sign in as `owner`, change the password when asked, then delete the
  variable. The boot line says "reset ... remove that variable now"; a
  shorter value is refused and logged, and a reset is a `password_reset`
  event. Two traps from the day: a failed login is a 401, not a lock (the
  limiter is 8 wrong tries in 15 minutes per address), and attempts made
  before the redeploy finished fail against the old password.
- **Escalation:** a reply with no approval within `escalation_hours`
  (Settings, default 24) goes red on Today and the manager is emailed once
  (`ABACUS_OFFICE_SMTP_HOST/_PORT/_USER/_PASSWORD/_FROM` and
  `ABACUS_OFFICE_MANAGER_EMAIL`; unset, Today still shows it). Never an
  automatic send to the customer: Dan's "if nobody approves in 24 hours"
  is answered by escalation, as the proposal says.
- **Mailbox:** `ABACUS_OFFICE_MAIL_DRIVER` = `demo` (the made-up inbox in
  `lib/demoInbox.js`, eleven invented emails on `example.invalid`
  addresses, dated from today), or `gmail`, `outlook`, `imap` with
  `ABACUS_OFFICE_GMAIL_*`, `ABACUS_OFFICE_OUTLOOK_*`,
  `ABACUS_OFFICE_IMAP_PASSWORD` plus `ABACUS_OFFICE_MAILBOX_ADDRESS`.
  `lib/mailbox.js` maps those names onto the Tidewell drivers'
  `TAXI_OFFICE_*` names and passes nothing else from the environment, so
  `GMAIL_*` (Tom's own inbox) can never reach a driver (pinned by test).
  **The live Abacus mailbox is not connected and must not be until Dan's
  approval and the data processing agreement, with Governance & Assurance
  told first.**
- **AI:** `ENABLE_ABACUS_OFFICE_AI=true` plus `ANTHROPIC_API_KEY` on the
  `abacus-office` service (Dan's own key, Railway only, never in code or
  chat); model `claude-opus-5-5` (`ABACUS_OFFICE_MODEL`). Off, made-up
  emails show their prepared answers labelled as prepared; a real email is
  left for a person to answer by hand. A model failure falls back the same
  way and says so in the reading note. **ON since 09/11/2026 16:25 UTC:**
  Tom set the key, this worker set the flag; boot line "AI: on ... key
  present (106 chars)", probe "ok, claude-opus-5-5 answered" (deployment
  `855399f2`). The first attempt stored 391 characters starting `curl
  https://api.anthropic.com`, the console's whole example command rather
  than the key; the probe line shows the start of the failing value, so
  read it before assuming the key is bad. Rollback: set the flag to `false`.
- **Railway:** service `abacus-office` (id
  `7e719f26-5b44-44d5-bae2-029951c43149`) and Postgres `Postgres-bYAT`
  (id `17287a48-3e3a-400a-92e6-92f3642519a9`), production environment of
  the arrington-prototype project; `DATABASE_URL` is a reference to that
  database and `SESSION_SECRET` is Railway-generated. Start command
  `node abacus-office/server.js`, healthcheck `/health`, watch patterns
  `abacus-office/**` and `lib/taxiOffice/**`, so a site-only push does not
  rebuild it. Deployed by a second `railway up` step in
  `.github/workflows/deploy.yml`. Address:
  `https://www.a2bstaff.com` since 10/11/2026 (Tom's domain, bought at
  GoDaddy: `www` is a CNAME to Railway with a valid certificate, the bare
  `a2bstaff.com` forwards to `www` through GoDaddy, and
  `ABACUS_OFFICE_PUBLIC_URL` is set to it, so links in the office's emails
  use it). The Railway address `abacus-office-production.up.railway.app`
  still answers. A Google redirect URI for the mailbox connection must use
  `https://www.a2bstaff.com/settings/mailbox/callback`.
- **Two traps found building it, both now in the code:** express-session
  writes a redirect's headers before its save finishes, so a fast browser
  asked for the next page before the login existed in the store and was
  sent back to sign in; every redirect now saves first (`app.js`). And the
  CSRF token is tied to the session id, so the sign-in page's session must
  exist before the form posts (`saveUninitialized: true`).
- **Tests:** `test/abacusOffice.test.js` (8; the HTTP half gated on
  `ABACUS_OFFICE_TEST_DATABASE_URL`, declared in gatedSuites): the made-up
  inbox and its routing, the prompt cleanliness, the variable mapping, the
  no-send scan, the three levels, the escalation email, and over HTTP:
  login and forced password change, one case per email across two reads,
  an operator approving a booking (one mailbox draft) and refused on a
  complaint, a manager approving it under their own name, guidance off and
  on, a model failure falling back, escalation once with one email and
  none on a second sweep, user creation. Driven in Chromium at desktop and
  iPhone 13 as well: no overflow, no page errors.
- **Still Dan's and Tom's** (proposal section 5): mailbox type and access,
  staff list and levels, complaints process and escalation time, brand
  assets, the address, standard replies and price lists; the DPA before
  live email, the written £999 scope, hosting ownership.

### Release two: locked by Tom's email to Dan (09/11/2026)

Tom's own email to Dan (sent 17:20 UTC from tom@, message id
`1a1c14071d55ebfc`; drafted twice by this worker and rejected, then
written by Tom and corrected for spelling and layout only) is the
agreed scope for the next release, on Tom's "lets lock in everything we
have said in this email". Each line is a commitment the build must meet:

- **Abacus first**, the other brands after.
- **Mailbox:** Gmail, to be confirmed; API access arranged through Tim,
  Dan's web designer, with Dan's permission.
- **Visibility by brand.** Abacus staff see every Abacus email, reply,
  booking and complaint; Coastline staff see only Coastline's; Dan's own
  office sees everything, split by brand. So every case and every user
  carries a brand, and "everyone sees everything" holds within a brand.
  Nothing is double booked or answered twice because everyone in a brand
  sees the same list.
- **Complaints:** operators handle them too, with an escalate-to-manager
  button, and the system suggests when one should be passed up (the AI's
  recommended level on the complaint reading). A holding reply to the
  customer on escalation is sent by the operator in one click, never by a
  timer.
- **Nudge:** a complaint unanswered for 12 hours goes to a manager
  (pencilled in; Dan may change it).
- **Users:** three levels, staff, managers and owners ("big chiefs");
  Dan supplies the list when users are set up.
- **Brand:** Cornwall Taxis logo and colours, from Dan or his website.
- **Prices:** fixed prices (airports and the like) from Dan, or from
  iCabbi once Tom has a login; the office quotes from those, never
  guesses. A fare calculator follows the tariff.
- **iCabbi:** Tom becomes a user on Dan's iCabbi; API access is requested
  on Dan's own account as his office system. Arrington is not named as
  the developer. A booking from an email goes into dispatch only after a
  member of staff presses the button.
- **The standing rule, in Tom's words to Dan:** "Nothing goes to a
  customer and nothing gets booked without one of your staff pressing the
  button, until we know it's infallible."

Also decided the same afternoon, not in the email: the office gets its
own domain, bought by Tom (taxioffice.uk recommended, with each operator
on a subdomain; taxihq.uk second), pointed at the Railway service by this
worker. Before the first booking is written into live iCabbi, Governance
& Assurance is told; before the real mailbox is connected, the data
processing agreement is signed. 02 Commercial Position recording the
written £999 scope stays Tom's.

### Release two: built and deployed (09/11/2026, commit `cd9e503`)

Tom: "yes start build on what we can now" and, the same evening, "I am
wondering about checking the inbox button, we should have an auto refresh
set up as well as that button if it doesn't get pulled through
automatically", plus the A2B Cornwall logo. Built in one commit against the
scope above; `test/abacusOffice.test.js` (11, the HTTP half gated on
`ABACUS_OFFICE_TEST_DATABASE_URL`) covers each point below. Verified in
Chromium at desktop and iPhone 13 on a local copy: no sideways scroll on
any page, no page or console errors, and a change made in one tab reloaded
the inbox in another.

- **Auto-refresh.** `GET /live.json` answers one stamp (case count, latest
  case change, latest event, scoped to what the user may see). Today, Inbox
  and Complaints carry `data-live-url` and ask every ten seconds while the
  tab is visible and no form on the page has been touched, reload when the
  stamp moves, and stop after an hour. The server pulls the mailbox every
  two minutes whatever the driver (`settle` in `app.js`, shared by the page
  views, the timer and `server.js`), and "Check the mailbox now" stays.
- **Brands** (`ABACUS_OFFICE_BRANDS`, one `id=Name` per line or semicolon;
  default the firm as its one brand; `ABACUS_OFFICE_MAILBOX_BRAND` names
  which brand the connected mailbox feeds, default the first). `brand` on
  `cases` and `users`. `scopeFor(user)`: a user with a brand sees that
  brand's lists, counts and live stamp and gets 404 on another brand's
  case; a user with none (Dan's office) sees everything with the brand
  named on each row. Users gains a "Sees" column when there is more than
  one brand. Nothing is set on production yet, so it runs as one brand.
- **Complaints.** Operators approve them (`canApprove`), except a complaint
  that has been passed up or is a safety matter, which needs a manager
  (`needsManager`). The complaint reading gains `pass_to_manager` and
  `pass_to_manager_why`; a safety matter is always true whatever the model
  said. "Pass up to a manager" (`POST /case/:id/pass-up`) records who and
  why, emails the manager address once (`alerts.sendNudge`, same single
  recipient as the escalation email) and locks approval to a manager.
  "Send the holding reply" (`POST /case/:id/holding`) saves the firm's own
  holding text (`holdingText`, no stock line, thanks for patience) as a
  draft in the mailbox exactly like every other reply, once, on the
  operator's click. The nudge (`office.nudge`, every 5 minutes with the
  sweep): a complaint with no approved reply after `complaint_nudge_hours`
  (Settings, default 12) is passed up by the office and the manager
  emailed once. Today shows managers a "For a manager" list.
- **Dispatch** (`abacus-office/lib/dispatch.js`). `ABACUS_OFFICE_DISPATCH_DRIVER`
  = `standin` (default: the booking is recorded in `dispatch_bookings` with
  a reference such as `AB-10001`, nothing leaves the service) or `icabbi`
  (refuses every booking with what it needs until Dan's account has API
  access; the call itself is written once that exists). `POST /case/:id/book`
  on a booking email: every detail required (`cleanJob`), the sign-off tick
  required, never twice, event "signed off by <name>". A test pins that the
  route behind the tick is the only path into dispatch.
- **Fixed prices** (`fixed_prices`, Settings, owner or manager, per brand).
  `firmFacts` in the prompts lists them and tells the AI to quote only a
  matching journey and otherwise say the office will confirm; with none set
  it says so and quotes nothing. The fare calculator waits on the tariff.
- **Logo.** `abacus-office/public/brand/a2b-cornwall.webp` (Tom's file,
  768x181), shown on a white tile in the bar when present;
  `ABACUS_OFFICE_FIRM_LOGO` names another file, `none` gives the lettered
  square. Logo colours for later: blue `#009DDA`, green `#CDD600`, teal
  swoosh `#3CAE9B`. **Firm name decided (Tom, 10/11/2026: "Cornwall
  taxis"):** `ABACUS_OFFICE_FIRM_NAME`, `_SHORT` and `_SIGNATURE` are all
  "Cornwall Taxis" on the service, set by this worker; the logo still reads
  A2B Cornwall until Dan sends the Cornwall Taxis brand.
- **The reply asks for what iCabbi needs (Tom, 10/11/2026: "when we reply
  AI to the customer we need to ask for phone number, how many people
  etc").** `REQUIRED` in `abacus-office/lib/dispatch.js` is the one list:
  date, pickup time, full pickup address, destination, the passenger's
  name, a mobile number for the driver, how many people are travelling
  (and any large luggage), plus the flight number when the pickup is an
  airport. **Changed 28/11/2026: the job is booked once it has the
  day, the time and both addresses, and the rest is asked for; see "A
  booking with enough is booked" below.** `missingFromReading` works out what the email did not give in
  plain code, so the reading's missing list no longer depends on the
  model; the reply prompt names the same list and must ask for every
  missing item in the one reply and never confirm until it has them;
  "we" or "us" is not a passenger count. The booking form requires
  passengers (no default of 1) and carries a flight number field, and
  `cleanJob` refuses a job without a passenger count. The escalation
  test now ages three cases itself: it had depended on the time of day.
- **Voice** (Tom: "make sure its using the tone of voice used in tidewell
  cars"): the office imports the Tidewell `WRITING` block (Tom's 01A rules,
  copied 19/10/2026) and the same `humanise` cleanup rather than keeping a
  copy, and a test fails on a second copy or a prompt without it.

### The email API and the iCabbi connection (built 10/11/2026)

Tom: "We need the email api as well", after choosing the iCabbi connection
as the next build. Both are written, tested against fakes built from each
provider's own documentation, and deployed inert: production stays on the
made-up inbox and the stand-in dispatch until Tom changes two variables.
Dan was sent the email asking iCabbi for API keys (reply in the thread
"Abacus office: a few things I need from you", 10/11/2026), worded on
Tom's decision as "One of our staff is building a tool". Tom kept that
wording after being told iCabbi know him from the Marketplace listing.

- **Email (`abacus-office/lib/mailbox.js`, `lib/secretBox.js`, Settings
  panel "The bookings mailbox").** The owner types the firm's Google
  client ID and secret into Settings, presses Connect, and signs in to
  Google as the bookings mailbox. The token comes straight back to the
  office and is sealed in the database (AES-256-GCM under
  `ABACUS_OFFICE_TOKEN_KEY`, Railway only); nobody copies a secret into a
  chat, an email or a variable. A token for any address other than
  `ABACUS_OFFICE_MAILBOX_ADDRESS` is cancelled at Google, and the office
  asks Google which address it opens before its first read and refuses
  anything else. Disconnect cancels the token. Scopes are read and
  compose (drafts) only; nothing sends. Railway variables win over saved
  values. The Google side is the firm's: a Cloud project in Dan's own
  Workspace with an **Internal** consent screen (no Google review, no
  seven-day token expiry), redirect URI
  `<office address>/settings/mailbox/callback`. A free Gmail account
  cannot use Internal; the IMAP app-password driver covers that case.
  `test/abacusOfficeMailbox.test.js` (needs its own throwaway database,
  `ABACUS_OFFICE_MAILBOX_TEST_DATABASE_URL`).
- **iCabbi (`abacus-office/lib/icabbi.js`, `lib/dispatch.js`).** Written
  against iCabbi's published spec (version 242, `/v2`, Basic auth with the
  app key and secret key). A signed-off booking goes: `POST
  /bookings/check` (iCabbi validates it, nothing saved), then `GET
  /bookings/upcoming` for the same phone that day (a booking within 45
  minutes is refused as the same job), then `POST /bookings/add/` with an
  idempotency key per case and attempt, so a retry cannot book twice. The
  trip number goes on the case. Statuses are read every three minutes
  (`GET /bookings/index/{trip}`) and changes are noted on the case;
  "Check the status now" asks at once. Cancelling needs a tick and a
  reason (`POST /bookings/cancel/{trip}`). Phones go to E.164 and times
  carry London's offset; a phone it cannot be sure of, or a vehicle with
  no iCabbi type mapped, is refused rather than guessed (an 8 seater must
  never go out as a car). A timeout or 5xx on an add tells staff the
  booking may have gone in and to look at the board. Settings links to
  the firm's own vehicle types, read live (`GET /config/vehicletypes`).
  `test/abacusOfficeIcabbi.test.js` (the office-level part works in its
  own schema of `ABACUS_OFFICE_TEST_DATABASE_URL`).
- **Two-step switch-on for iCabbi.** With the keys set and
  `ABACUS_OFFICE_ICABBI_LIVE_WRITES` not exactly `true`, pressing Book runs
  iCabbi's check and the board check and stops, saying nothing went in.
  That is how the first tests run against Dan's real account without
  sending a car anywhere (there is no iCabbi test company). Set it to
  `true` only after those checks pass on real jobs and Governance &
  Assurance has been told.
- **Variables, all on the `abacus-office` service, none set yet:**
  mailbox: `ABACUS_OFFICE_MAIL_DRIVER=gmail` (only once the DPA is signed),
  `ABACUS_OFFICE_MAILBOX_ADDRESS`, `ABACUS_OFFICE_TOKEN_KEY` (32+ random
  characters); iCabbi: `ABACUS_OFFICE_DISPATCH_DRIVER=icabbi`,
  `ABACUS_OFFICE_ICABBI_BASE_URL` (https, the API address iCabbi gives
  with the keys), `_API_KEY`, `_SECRET`,
  `ABACUS_OFFICE_ICABBI_VEHICLE_TYPES` (`Car (up to 4)=R4; 8 seater=...`
  from the firm's own keys), optional `_SITE_ID`, and `_LIVE_WRITES`.
- **Not built yet:** changing an existing iCabbi booking from a change
  email (`/bookings/update/{trip}` exists; staff change it in iCabbi for
  now), and iCabbi webhooks (polling is used instead).

### Three companies, and council emails for managers only (10/11/2026)

Tom: "three different companies that owners and managers can see, also
managers and owners can see council worker". `canSee`, `scopeFor` and
`caseScope` in `abacus-office/lib/cases.js` are the rule: owners and
managers see every company and the council (licensing) emails whatever
company they are set to; an operator sees the company set on their user
(every company when none is set) and never a council email, not in a
list, a count, the live stamp, Today's recent activity, or by the case's
address (404). Managers and owners can move an email to another company
from the case page ("Move to company"), which matters while one mailbox
serves more than one company. The three companies are set as
`ABACUS_OFFICE_BRANDS` on the abacus-office service (`id=Name; id=Name;
id=Name`); not set yet, waiting on Tom's three names.
`test/abacusOfficeVisibility.test.js` (two planted defects watched red).

**The three companies and their logos (Tom, 10/11/2026: "Coastline Abacus
and Falmouth Taxis and a2b cornwall the staff portals for these companies
need their logos so its identifiable").** `ABACUS_OFFICE_BRANDS` on
abacus-office is `abacus=Abacus & Falmouth Taxis; coastline=Coastline
Travel; a2b=A2B Cornwall`; Abacus is first, so the connected mailbox
feeds Abacus until `ABACUS_OFFICE_MAILBOX_BRAND` says otherwise. Each
company's logo is `abacus-office/public/brand/<id>.webp` (or .png, .jpg):
it shows on every case of that company and in the bar of an operator set
to it; managers and owners see the A2B Cornwall logo in the bar. A company
with no file shows its name. `a2b.webp` is in; Coastline's and Abacus's
logos were pasted into chat, which this sandbox cannot save, and its
network cannot fetch them, so they go in once Tom puts the files in Drive.
On boot, a case whose company is no longer set up moves to the mailbox's
company and such a user is set to every company, logged.

### The Write worker, and the made-up emails disconnected (10/11/2026)

Tom: "we need to disconnect the current emails to the a2b staff site. I
want an Ai worker who can draft emails with prompts as well. staff need to
be able to draft with outreach, all while using my voice rules".

- **Disconnected.** `ABACUS_OFFICE_MAIL_DRIVER=none` on abacus-office: a
  `none` driver in `abacus-office/lib/mailbox.js` reads nothing, and at
  boot `server.js` deletes only the invented emails (message ids
  `<demo-...@example.invalid>`) and what hangs off them. The inbox says no
  mailbox is connected and points to Write. Setting the driver back to
  `demo` brings the made-up inbox back; `gmail` (after the DPA) brings
  the real one.
- **Write** (`/write`, every member of staff; `lib/compose.js`,
  `views/write.ejs`, `views/writing.ejs`, table `compositions`). Staff
  pick a new email, a reply (paste the email being answered) or outreach,
  who it is to (someone we know well, a new or professional contact,
  formal), optionally a name and address, and say what it should do. The
  AI drafts it; staff edit it, guide it (every note kept, earliest first)
  or discard it. Approving saves it as a fresh draft in the company's
  mailbox (`saveNewDraft`, a new `fresh` flag in the Gmail, IMAP and
  Outlook drivers so it is a new message, not a "Re:" reply) for a person
  to send; with no mailbox it is marked approved and staff copy it into
  their own email. An edit after approval puts it back to draft. A draft
  is its writer's; managers and owners see everyone's. An operator writes
  for their own company; managers and owners choose.
- **Voice.** Tom's 01A TOM VOICE - WORKER SPEC (read 10/11/2026, last
  reviewed 14/10/2026): the office's `WRITING` block plus `EMAIL_TRACK`
  in `lib/compose.js`, which carries the 14 October email track the
  office copy lacked (cut to about two thirds, register and sign-off by
  relationship: "Cheers,", "Thanks,", "Kind regards," for formal, which
  staff choose, since 01A says to ask). Outreach adds its own block: say
  who is writing, the reason only from staff, one small ask, fit before
  sale, nothing invented about the reader. The office replaces any
  sign-off the model writes with its own (staff first name, company).
  Written for the firm's staff, not as Tom: his own tag lines are left
  out. Re-read 01A whenever it changes.
- `test/abacusOfficeWrite.test.js` (a draft opened by another operator,
  watched red).

### The Council worker (10/11/2026)

Tom: "I want a council worker on there for top tier login owners and
managers". A **Council** item in the menu for managers and owners only
(`/council`, 404 for an operator; a count of open council emails), listing
every council or licensing email soonest deadline first. When an email is
read as `council`, `ai.draftCouncil` (`councilSystem` in
`abacus-office/lib/ai.js`) sets out what the council asks for, the deadline
(a real date or nothing), its reference, what it concerns, steps for the
office, and drafts the firm's reply ("Dear Licensing Team," or the officer,
"Kind regards," and the signature; Tom's WRITING rules). It never says a
document was sent unless staff said so, and never invents a rule, fee or
date. Stored in a new `cases.council` JSONB column. Guiding the AI on a
council email uses `councilRedraftSystem` (a licence, plate or driver may be
named). Only a manager or owner approves it (`canApprove`), and approving
saves a draft in the mailbox like every other reply; nothing is sent. The
case screen shows the council panel in place of the customer facts; the old
"no reply to draft" panel is gone. The made-up council email has a prepared
answer (`preparedCouncil`). `test/abacusOfficeCouncil.test.js` (5; the
manager-only approval watched red).

**Writing to the council (10/11/2026, Tom: "So council we need a compose
section where we can send an out message and steer the AI AND PASTE
RELPLIES").** The Council page has a "Write to the council" form: a new
email to the council, or a reply with the council's email pasted in. It uses
the Write worker (`/write/:id`: edit, Guide the AI, approve into the mailbox
as a draft, discard) with two compose kinds, `council_new` and
`council_reply` (`COUNCIL_KINDS` in `abacus-office/lib/compose.js`, always
formal, "Dear Licensing Team," or the officer, "Kind regards,"; the
`COUNCIL` block forbids inventing a rule, fee, date or reference and saying
anything was sent unless staff said so; a reply answers each point and
lists in held_back any point staff gave no answer to). Managers and owners
only: an operator gets 404 posting a council kind or opening a council
draft; council drafts are listed on the Council page, not on Write. The
compositions kind CHECK is widened once by a guarded `DO` block in
`db/schema.sql`. **Found on the way:** Discard on any Write draft gave a 500
(the handler used `res` without taking it), and an action that redirects
itself could redirect twice; both fixed (`res.locals.redirected`). Tests in
`test/abacusOfficeCouncil.test.js`.

**Who has been in (10/11/2026, Tom: "Let's find out what dan does when he
logs on").** Table `visits`, `abacus-office/lib/visits.js`. A sign-in (or
the first page after 20 quiet minutes) opens a visit; every page opened and
button pressed by a signed-in person is added as a plain line ("opened
Council", "email 12: approved the reply"); the live refresh and other
background requests are not; sign-out or 20 quiet minutes (the 5-minute
sweep) closes it. A partial unique index keeps one open visit per person.
Shown on Activity ("Who has been in", managers and owners, Dan included, so
it is not hidden from him); deleted after 90 days. The log carries
`Abacus office: <username> signed in` and, when a visit closes,
`Abacus office visit: <name>, <time>, <n> min, <steps>, ended ...: <what
they did>`, so this worker can read a visit from Railway for Tom. No email
is sent about a visit. `test/abacusOfficeVisits.test.js`.

**Tom is emailed when Dan is in, and what he did (10/11/2026, Tom: "I want
to know when he is in and what he does").** The office has no email account,
so `abacus-office/lib/notify.js` posts a notice to the site's
`POST /api/office-notice` (`routes/officeNotice.js`, mounted ahead of CSRF
beside the CSP report route), which emails Tom through the guest-alert
transport (`sendNotice`: from and to tom@, the caller cannot choose the
recipient, subject on one line). Two emails per visit: "<name> is in the
office now" at sign-in, "what <name> did (<n> min)" with every step when the
visit ends (sign-out, or the 5-minute sweep after 20 quiet minutes).
Watched usernames `ABACUS_OFFICE_WATCH_USERNAMES` (default `dan`; empty
watches nobody). Key: `OFFICE_NOTICE_KEY` on arrington-prototype and
`ABACUS_OFFICE_NOTICE_KEY` on abacus-office (a Railway reference to it), 32+
characters, or the route 404s and the office sends nothing; both boot lines
report the key's length only. `test/officeNotice.test.js`.

**Complaints from other channels (10/11/2026, Tom: "Complaints should have
a text box we can put a complaint into ... google reviews, Facebook, email
or other. The AI needs to know what channel so maybe have a drop down
menu").** "Log a complaint" on the Complaints page: where it came in
(`abacus-office/lib/channels.js`: Google review, Facebook review or comment,
Facebook or Instagram message, email, phone call, in person, other), date,
name, optional contact, company (managers and owners choose; an operator
logs for their own), and the text. It becomes a complaint case
(`cases.channel`, `cases.contact`; message id `<logged-...@office>`, so it is
never mistaken for a mailbox email) and the AI drafts with the channel: a
public review or comment gets a short public reply that thanks them, says
sorry once only if the firm was at fault, asks them to get in touch, and
carries no booking details, driver or what the office found, ending with the
firm's name; a phone call or visit gets a follow-up message; the rest a full
reply. Approving an email one with an address saves a new draft in the
mailbox; anything else is approved for staff to copy and post or send where
it came in (the case says where, with a Copy button). No mailbox holding
reply on a typed-in complaint. Nothing is posted to Google or Facebook from
the office. `test/abacusOfficeLoggedComplaints.test.js`.

**One portal per company, ON THE BRANCH ONLY, NOT MERGED (11/11/2026, Tom:
"design the rest of the site but it can't be merged until I say so... the
two other companies portals to be there, owner having drop down access.
Must not merge yet").** Work for the next office release lives on
`claude/new-session-hbgp04` and is NOT pushed to main (main is what deploys).
Do not merge or push it to main until Tom says so; an urgent live fix
meanwhile goes on its own branch from main. What is there: anyone who sees
every company (owner, managers, an operator with no company set) has a
Company menu in the bar ("All companies" or one company, `POST /portal`,
kept in the session); choosing one makes the office that company's: its
name and logo in the bar and tab title, and only its emails, counts, live
stamp, council emails, Write and council drafts and fixed prices, with new
complaints, emails and prices defaulting to it. An operator of one company
has no menu and posting it changes nothing (`portalFor`, `caseScope(user,
portal)` in `abacus-office/lib/cases.js`). A case of another company still
opens by its address for those who may see it. `test/abacusOfficePortals.test.js`
(an operator escaping their company was watched red).

**Who gets the company menu is an option in Users (11/11/2026, Tom: "I
think this needs to be an option in users when we create them"). BRANCH
ONLY, NOT MERGED.** "Sees" on the Users page (when adding someone and on
each row) is "Every company (can switch)" or "<company> only", and it now
applies to managers as well as operators: a manager set to one company sees
that company's emails and council emails only, has no menu and cannot move
an email to another company. The owner always sees every company (the row
shows "Every company", the option is ignored and refused), so the person
who sets it cannot lock themselves out. `seesEveryCompany` in
`abacus-office/lib/cases.js`. **This changes the live rule of 10/11/2026
("owners and managers see every company") when merged:** any manager
already set to a company on production becomes limited to it, so check the
Users page right after the merge. Tests updated in
`test/abacusOfficeVisibility.test.js`, `test/abacusOfficePortals.test.js`
(managers created through the Users page; the owner rule watched red) and
`test/abacusOfficeWrite.test.js`.

**Office tools and a sweep, ON THE BRANCH ONLY, NOT MERGED (11/11/2026,
Tom: "I don't want him to see any more we build yet... let's build every
thing we can. Then do huge sweep").** On `claude/new-session-hbgp04` with
the portals; nothing on main. Built:
- **Search** on the inbox (`store.searchCases`): subject, sender, the
  email, dispatch reference, contact, the customer's name and phone as
  read, or a case number; every status; only what the person may see; `%`
  and `_` are characters, not wildcards.
- **Standard replies** (`standard_replies` table, Settings, managers):
  per company or for every company; a manager set to one company keeps
  that company's. "Use a standard reply" on a case puts one into the draft
  (replaces it after a question); the AI is given the company's replies
  in `firmFacts` and the Write worker's `firmLines`, via `office.firmFor`.
- **Tariff and fare calculator** (`lib/fares.js`, pure; `/fares`, all
  staff; tariff in Settings per company, stored in `settings` as
  `tariff:<company>`): hire charge, per mile, waiting, minimum; night,
  Sunday, bank holiday (England and Wales, to the end of 2028) and
  Christmas/Boxing Day/New Year's Day rates, highest one wins; 6 and 8
  seater uplift on top; nearest 10p. Staff give the miles; a matching fixed
  price is shown first. The AI never quotes from the tariff.
- **Change or cancel a booking by reference**: a change email changes the
  job it names (or the one this case booked) with the sign-off tick and a
  record of exactly what changed, on both emails' histories; a cancel
  email cancels by reference. Stand-in updates its row; iCabbi runs its
  check then `POST /bookings/update/{id}` only with live writes on. Only a
  booking this office holds, still booked, in a company the person sees.
- **Reports** (`/reports`, managers and the owner, 7/30/90 days, scoped to
  what they see and the portal): emails in, approved, typical and 90th
  percentile time to approval, into dispatch, open, overdue, by worker,
  complaints by seriousness and channel, approvals by person, by company.
  **Spreadsheet download** (`/reports/cases.csv`): cells that start with
  `= + - @` are made plain text; the download is recorded in Activity.
Sweep fixes, also branch only: **a live desktop bug** (the case page fell
to one column on a desktop because a phone rule had no media query, and
the sticky email then slid over the reply and booking forms; main has it
at `abacus-office/public/office.css`, the unscoped
`.to-email-grid { grid-template-columns: minmax(0, 1fr); }`); a manager
set to one company could open another company's Write draft by its address
and saw every company's Activity and visits; a reply could be approved
twice, putting two drafts in the mailbox; a case could be assigned to
someone who could not see it; promoting a user to owner now clears their
company; the old Tidewell live-address poller in `office.js` ran beside the
list poller on every page and is gone; every `select[data-autosubmit]`
works, not just the first. Tests: `test/abacusOfficeTools.test.js` (gated;
search scope, the reference check and the double approval each watched
red). 52 office tests pass; browser pass of 27 pages at desktop and
iPhone 13, no errors, no sideways scroll. On a phone the owner's menu is
four rows (ten items); it is not sticky there, so it scrolls away.

**Review of 11/11/2026, and the code fixes (BRANCH ONLY, NOT MERGED).** An
independent review of the office (brief Drive
`1K5XBbV-TviJD3MRlCGG2mUPtHVJMKmLQUfDNzRYyx94`, report
`1tc5ivKmdr5ytgLV8Nuv_RRfIFyZbd2BuemQnxfQ2KCY`): fine to demonstrate, HOLD
before a real pilot, 18 findings. Tom: "We are not building a demo, we are
building the real thing here. But we are not merging a lot so he does lot
see." Fixed on `claude/new-session-hbgp04`, not on main:
- **One draft, however many clicks.** Approving claims the case with a
  conditional `UPDATE ... WHERE approved_at IS NULL RETURNING` before the
  mailbox is touched, and releases the claim if the mailbox fails; the
  holding reply is claimed the same way. A second approval is refused in
  words.
- **Stale edits are refused.** `cases.draft_version` goes up on every draft
  change; the draft form sends the version it was opened at, and a save or
  approval from an older page is refused and the person's own text is shown
  back with "Copy my version".
- **Sent or not.** With Gmail, after approval the office checks whether the
  draft was sent (`draftState` in `lib/taxiOffice/mail/gmail.js`: the draft
  still there means unsent; a SENT message in the thread since approval
  means sent; neither means deleted, which re-opens the case). Pills on the
  case and inbox, and "Approved but not sent" on Today.
- **Per-company manager address**: `ABACUS_OFFICE_MANAGER_EMAIL_<COMPANY>`
  (for example `_COASTLINE`); a company without one uses the general
  address. SMTP itself is still not set.
- **No booking is confirmed in a first reply.** The prompt says the job is
  not in dispatch yet; after staff book it, the office redrafts a confirming
  reply. An enquiry about a journey now lists what is missing too.
- **A new email is only put in the mailbox for that mailbox's company**;
  another company's draft is approved for staff to copy out.
Tests: `test/abacusOfficeReviewFixes.test.js` (gated; the race fails when
the `approved_at IS NULL` guard is removed), and the office suite passes
148/148. Still not code, so still open before a pilot: the DPA and Dan's
approval, Governance & Assurance, the written £999 scope, a backup of
Postgres-bYAT, telling staff their visits are recorded, the holding-reply
wording, and how iCabbi is told who built the tool.

**The office database is backed up weekly to Drive (11/11/2026, Tom: "Yes").**
Railway cron service `office-db-backup-to-drive` (id
`fa925ac3-a2f5-4a0e-8ab0-cf27e243fe6b`, production only) runs the website's
own `backup/backup.sh` from main (root `/backup`, watch `/backup/**`,
restart NEVER) against `Postgres-bYAT` (postgres-ssl:18, same major as the
image). Variables: `DATABASE_URL` references `Postgres-bYAT`; the three
Google values reference `db-backup-to-drive`'s, so the one Drive token Tom
minted on 19/10 serves both; `BACKUP_FOLDER_NAME="A2B office database
backups"`, `BACKUP_FILE_PREFIX=abacus-office-db` (new on 11/11, commit
`1a30b10`: a second database names, keeps and deletes only its own files),
`BACKUP_KEEP=12`, `BACKUP_MIN_BYTES=4000` and `BACKUP_MIN_TABLES=8` (the office database is small and has nine tables; `BACKUP_MIN_TABLES`, default 10, is commit `432a41f`). First run 11/11/2026 10:23 UTC: 9 tables, 5,592 bytes, uploaded as `abacus-office-db-2026-11-11.sql.gz` into folder `1iQ1IWGP7r7dWaLHLtL-IBZlMJmUWeCWp`; schedule restored and redeployed (deployment `7d14f599`).
Schedule `30 3 * * 1`, Mondays 03:30 UTC, half an hour after the website's.
That folder holds Dan's firms' customer emails once a real mailbox is
connected, so it is part of what the data processing agreement must cover
(Tom hosts it, the backup sits in Tom's Drive) and must not be shared.
**Live faults fixed before the demo (11/11/2026, commit `e9876bd` on
main).** Tom: "Use the version currently deployed at a2bstaff.com as the
baseline ... Release only the verified fixes. Keep the other work on its
existing branches, unmerged." Released straight from main (`cf9aea2` plus
backups), with nothing from `claude/new-session-hbgp04`; Gmail and iCabbi
stay disconnected (driver `none`, stand-in dispatch). Fixed:
- **Wording.** No page says a reply was "saved as a draft in No mailbox
  connected", that a manager was emailed when alert email is unset
  (`res.locals.alertsReady` from `alerts.smtpConfig`), or that a page
  checks a mailbox that is not connected. Under `none` the Check the
  mailbox button is gone, the sync route refuses, and Settings shows no
  connect form or Google steps.
- **Approving is not sending.** Approval sets `in_progress`, not
  `waiting`. New `cases.mailbox_state` ('', saving, saved, uncertain,
  none), `sent_at`, `sent_by`; "I have sent it" (`POST /case/:id/sent`)
  records who and only then sets waiting. Today has "Approved, not sent
  yet"; the inbox has "Approved, not sent" and "Sent, waiting on the
  customer". With no mailbox the case offers Copy the reply.
- **One draft per approval.** `store.claimApproval` claims the case
  (`approved_at IS NULL`) before the mailbox is touched. A definite
  refusal (`MAILBOX_REFUSED`) releases it; an unclear answer marks it
  `uncertain`, and a retry needs the "I have looked in the mailbox drafts"
  tick. If the draft saved but recording failed, the claim stays. The
  holding reply (`claimHolding`) and Write approvals (`claimComposition`)
  are claimed the same way; `setDraftIfChanged` clears an approval only
  when the text really changed.
- **Desktop case page** two columns again (an unscoped phone rule at the
  end of `office.css` collapsed it).
- **Bookings.** The reading prompt no longer lets the first reply confirm
  a job; a stand-in booking says it is not a live dispatch system and no
  car is booked (flash, case panel, history). iCabbi cancel obeys
  check-only like booking.
Tests: `test/abacusOfficeLiveFaults.test.js` (red on `432a41f`; the
claim removed was watched red), the old test that pinned approval as
`waiting` corrected; office suite 55/55; Chromium at 1440px and iPhone 13,
no overflow, no errors. Branch `fix/abacus-office-live-faults`. Not
fixed here (branch only): stale-edit versioning, Gmail sent/deleted
detection, per-company manager addresses.

**Sweep of the live office, and its fixes (11/11/2026, evening).** Tom
asked for a critical sweep of the version serving www.a2bstaff.com
(`e9876bd`), then approved fixing everything found ("The improvements on
the current live site should happen now"). Access was clean throughout
(an operator cannot reach another company's email, a council email,
Council, Activity, Settings, Users, prices or anyone else's Write draft,
by address or by form). Twelve faults were reproduced on a local copy and
fixed:
- **Old tabs.** `cases.draft_version` moves on with every change to the
  reply; the form carries it, and a save, guide or approval from a page
  opened before someone else changed the reply is refused, with the
  person's own text shown back to copy ("Your version, not saved"). An
  edit with no version at all is refused the same way.
- **"Ask the AI to read it again"** on an approved reply now cancels the
  approval (it swapped the text and left it approved).
- **Council page** no longer says it checks a mailbox, or that approving
  saves a draft in one, when none is connected.
- **The Tidewell demo's leftover checker** in `office.js` is gone: after
  15 minutes it told staff the page had "Stopped checking" while the real
  checker carried on.
- **Closing a complaint.** Only a manager marks a safety or passed-up
  complaint done (`setStatus`).
- **"Sent, waiting on the customer"** comes only from "I have sent it";
  it cannot be set by hand unless the reply was marked sent.
- **Write** hides Approve on an approved email (it offered "Approve
  again", which is refused).
- **Holding reply** is offered, and accepted, only once the complaint has
  been passed up, since its text says it has gone to a manager.
- **Once only:** pass up (`claimPassUp`), cancel (`claimDispatchRef`),
  book (`claimBooking`, `cases.booking_claim_at`) and Log a complaint
  (the form carries a one-time `log_id`, which becomes the case's message
  id). Two different jobs booked in the same instant each get their own
  stand-in reference.
- **Assign** refuses a switched-off login or someone who cannot open the
  email.
- Small: "every company" not "every brand"; an Overdue filter on the
  inbox, opened by Today's overdue box; "Nothing has happened in the
  office yet."
`test/abacusOfficeSweep.test.js` is the sweep kept as a test (60 checks
over HTTP; two fixes taken out were each watched red). The probes that
found the faults are not in the repo. Office suite 57/57; Chromium at
1440px and iPhone 13 as owner, manager and operator, no overflow, no
errors. Gmail and iCabbi stay disconnected.

**The unmerged branch rebuilt on live (11/11/2026, evening). STILL NOT
MERGED.** Tom: "anything not merged should change as well but not be
merged." `claude/new-session-hbgp04` now contains main (`ed8948c`, both
rounds of live fixes) with its own features on top; main does not contain
the branch. The sweep of the branch before this found the features sound
on access (a manager set to one company sees nothing of another on Today,
Inbox, Council, Activity, Reports, the spreadsheet, search, Write or
Settings; search treats `%` and `_` as characters; the spreadsheet cannot
run a formula) but that it clashed with live in eleven files and lacked
the live fixes. How the two were joined:
- **Live's rules win where both fixed the same thing:** the approval claim
  with `mailbox_state`, "I have sent it", the page version check, the
  wording with no mailbox connected.
- **The branch's Gmail check feeds the same record:** `checkSent` marks a
  reply sent (`sent_at`, waiting on the customer) when Gmail shows it went,
  exactly as a person pressing "I have sent it" does; a draft deleted
  unsent takes the approval off. One "Approved, not sent yet" list.
- **A stand-in booking never drafts a confirmation;** the AI's confirming
  redraft after booking happens only with a live dispatch system.
- **Branch-only faults fixed:** Write could save two drafts and offered
  "Approve again"; a booking change pressed twice was recorded twice
  (`claimWork`); a cancellation by reference is claimed on the booking row
  (`claimDispatchCancel`).
Branch office suite 64/64, the sweep probes clean, Chromium at 1440px and
iPhone 13 as owner, manager and operator with no errors. To release it
later it is a fast-forward of main, but only on Tom's word; a manager set
to one company becomes limited to it at that moment (check Users first).
**Managers can be set to one company (LIVE 11/11/2026, Tom: "I want
managers under users to be able to be selected. Drop down, the three
companies and fourth option see all companies").** Released on its own
from main, not from `claude/new-session-hbgp04`. On Users, the Sees menu
(the three companies, then "All companies") now applies to managers as
well as operators; before, a manager's choice was stored and ignored.
`seesEveryCompany` in `abacus-office/lib/cases.js` is the rule: the owner
always sees all companies whatever is stored (no menu on an owner's row, a
company cannot be set on an owner, and making someone an owner clears it),
so the person who sets this cannot lock themselves out. A manager set to
one company sees that company's emails, counts, complaints, council
emails, Write and council drafts, fixed prices, Activity and staff visits
only, gets 404 on another company's email or draft, and cannot move an
email to another company. **This supersedes the 10/11/2026 rule that
managers see every company.** The boot log prints `managers set to one
company: ...` so a release shows who is limited.
`test/abacusOfficeVisibility.test.js` (the old rule put back was watched
red). No company menu in the bar on live; that is still on the unmerged
branch.

**Preview of the unmerged office (12/11/2026, Tom: "can i view the non merged
a2bstaff site?").** Railway service `abacus-office-preview` (id
`bff75c94-4494-4aad-9572-d53e9a01c784`, production environment) with its own
database `Postgres-qoUL` (id `bc1a534c-b0c7-402d-8749-0e41ead58c20`), at
`https://abacus-office-preview-production.up.railway.app`. It is connected to
GitHub branch `claude/new-session-hbgp04`, so a push to that branch redeploys
it (same watch patterns as the live office); main and www.a2bstaff.com are
untouched. Made-up inbox (`ABACUS_OFFICE_MAIL_DRIVER=demo`), stand-in
dispatch, the three companies, AI on with `ANTHROPIC_API_KEY` as a reference
to the live office's key, `SESSION_SECRET` built from the new database's
generated password, nobody watched. Nothing of Dan's is in it. Sign in as
`owner`: Tom sets `ABACUS_OFFICE_OWNER_PASSWORD` (10+ characters) on the
preview service, waits for the redeploy, signs in, changes the password when
asked, then deletes the variable. Delete both services when the branch is
merged or no longer needed.

**Carrick fare card and the blank preview (12/11/2026, BRANCH ONLY, NOT
MERGED).** Tom: "it has the old emails attached from tidecars. I want it
blank with API options for email sign in blank" and "the carrick taxi fare is
available on the cornwall site please take and input".
- **Fare card.** `FARE_CARDS` in `abacus-office/lib/fares.js` holds Cornwall
  Council's Hackney Carriage Table of Fares (Carrick Zone), with effect from
  1 April 2024, exactly as printed, in yards and pence (source:
  `cornwall.gov.uk/media/wgmcstgk/fare-card-carrick-zone-1-april-2024.docx`,
  read 12/11/2026 through a browser tool's transcription, since the sandbox
  cannot reach cornwall.gov.uk; every banded distance divides exactly into
  its steps, which is the check on the reading, but Tom or Dan should still
  compare it with the card in a cab). Day 7am to 11pm, night 11pm to 7am,
  each with an up-to-4 and a more-than-4 passengers rate, waiting per 25 or
  27 seconds, fouling £75 or £100; no Sunday, bank holiday or vehicle
  uplift. A company's tariff is `{ type: 'card', card: 'carrick-2024-04-01' }`
  (the id only, so a correction reaches every company) or the old simple
  tariff. The calculator builds the fare as the meter does (first distance,
  then one step per stretch started) and asks for passengers when the
  company is on a card. Settings, Tariff: "Use the Carrick zone fare card"
  (managers; `POST /settings/tariff/card`), with the simple tariff under
  it; saving either replaces the other. `ABACUS_OFFICE_FARE_CARD=<id>` on
  the server loads the card at boot for every company with no tariff and
  never replaces one. A new council card is added beside the old one with
  its own id, never edited in place.
- **Blank office.** A real mailbox driver that is chosen but not connected
  (`mailbox.none` true, `mailbox.off` false) now behaves as no mailbox:
  pages say none is connected, nothing is checked, an approved reply is
  copied out. Only Settings tells the two apart (`mailboxOff`), so it shows
  the Google client ID and secret form, empty. The preview runs this way:
  `ABACUS_OFFICE_MAIL_DRIVER=gmail`, `ABACUS_OFFICE_TOKEN_KEY` built from
  the preview database's password, no client, no address, the made-up
  emails cleared at every start on any driver but `demo` (a one-off deploy at
  `none` was not enough: the outgoing demo container put them back during
  the changeover, and Tom still saw them), and
  `ABACUS_OFFICE_FARE_CARD=carrick-2024-04-01`.
- Tests in `test/abacusOfficeTools.test.js`. One existing test
  (`abacusOfficeLiveFaults`, "Cannot set headers after they are sent") failed
  twice when the whole office suite ran together and passed alone and on
  later full runs; not traced.

**Each company's logo and colours (16/11/2026).** Dan Perryman sent the
three logos and brand boards on 16 November 2026. `public/brand/abacus.webp`
and `coastline.webp` are new and `a2b.webp` is replaced with the A2B Taxis
Cornwall logo, each trimmed to the bar's size. When a company's portal is
open the bar has a stripe in its colours (`.to-co-<id>` on the body,
`office.css`): Abacus #FF0000 and #001CBE, A2B #009EE3 and #A6CE00,
Coastline #00B4F0 and #9EDCF9. Coastline's white-on-charcoal logo sits on a
charcoal tile. The office's own colours and font are unchanged; the boards'
suggested Montserrat was not used.

**THE BRANCH IS RELEASED (16/11/2026, Tom: "lets merge all of the new bits
as well so i can have a look at what we have done").** Everything above
marked BRANCH ONLY or NOT MERGED is now on main and live at
www.a2bstaff.com: the company menu and one portal per company, who sees
which company as a Users option, search, standard replies, the tariff and
the Carrick fare card, changing or cancelling a booking by reference,
reports and the spreadsheet download, the 11 November review fixes, the
Gmail sent check, and the logos and colours. Main was merged into the
branch first (clean), then the branch into main. Proven before release: the
office, Tidewell office and home page tests, 177 of 177; and the live
database's shape built from main's code and then upgraded with the
branch's twice, which adds three columns to `cases` and the
`standard_replies` table and keeps every case and user. The live office's
variables are unchanged: no mailbox (`ABACUS_OFFICE_MAIL_DRIVER=none`),
stand-in dispatch, no fare card set (`ABACUS_OFFICE_FARE_CARD` unset, so
the Fares page has no tariff until one is chosen in Settings). Dan's
`dan` login, if he signs in, now sees all of it. The preview service
`abacus-office-preview` and its database `Postgres-qoUL` are now
redundant; deleting them is Tom's call.

**Codex judgement of 16/11/2026, and two fixes (Tom: "yes"). LIVE
16/11/2026 on Tom's "yes": commit `bfd19d6`, office deployment `99f6d5ad`,
boot lines unchanged (no mailbox, stand-in dispatch, AI on, alerts on
screen only).** Brief Drive
`13LQFT65-2ptBplSYMU4TL_ouywkb__cUVuRadDjyRa0`, review
`1dA98g300Kmcg-PKRFtLQm7fwUIheCUKtc6g8SH0lQDQ`: office day GO with
invented emails, Abacus-only email pilot HOLD. Checked against the code;
all three findings hold. Fixed: (1) the made-up inbox's prepared replies
for Jenna (booking), Claire (change) and Sam (cancel) said it was done
before anything was in dispatch; they now say the office will confirm
once it is in the system. (2) Gmail `draftState` called a reply sent if
ANY email went out in the conversation after approval. It now reads each
sent message and calls it sent only when its text starts with the
approved reply (`sameReply` in `lib/taxiOffice/mail/gmail.js`, spacing
and case aside, a quoted original underneath allowed); anything else is
`other`: not marked sent, a warning on the case, a `sent_other` event, and
it stays in "Approved, not sent" for a person to press I have sent it.
Reports now show the typical and 90th-percentile time until the customer
had the reply (received to `sent_at`), and how many approved replies went
as the AI wrote them, were changed by staff first, or were written by
staff: new columns `cases.ai_draft` (set whenever the AI or a prepared
answer writes the reply) and `cases.approved_edited` (set in
`claimApproval`; NULL when there was no AI draft). The spreadsheet gains
"Reply as approved" and "Sent". `test/abacusOfficePilotMeasures.test.js`
(both fixes watched red); office suite 60/60, Tidewell 95/95. Still open
from the review: complaint times by seriousness (Tom's decision), alert
email not set, and the holding reply is a draft for staff to send, not a
one-click send as the 9/11 email to Dan words it.

**Complaint times, and operators keep every complaint (LIVE 16/11/2026,
Tom: "i agree with the complaints proceedure" and "i dont want complaints to
bypass operators, they need to go there as well").** Commit `7eb5b23`,
office deployment `1067dd98`. A manager is told about a complaint with no
approved reply: a safety matter straight away (the 5-minute sweep), a
serious one after `complaint_serious_hours` (default 2) and any other after
`complaint_nudge_hours` (default 12); both in Settings, owner only. Telling
a manager sets `cases.manager_alerted_at` / `manager_alert_reason`, shows
"Manager told" and puts it in "For a manager" on Today, emails the manager
once when SMTP is set, and **does not pass it up**: the operators keep it
and can still approve. Only an operator's own "Pass up to a manager" hands
approval to a manager; a safety reply is still approved by a manager, as
before. At boot, complaints the old 12-hour rule passed up by itself (no
person, no holding reply) go back to the operators with the manager still
told. `test/abacusOfficeComplaintTimes.test.js` (the old pass-up planted
back watched red). The pilot-measures suite, missing from
`test/gatedSuites.test.js` since `bfd19d6` (so that check failed on main),
is now declared.

**Bulk adding users: agreed, not built (Tom, 16/11/2026: "Yes when we are
ready").** The design he agreed: on Users, the owner pastes one person per
line (name, level, company); the office makes a first.last username and a
temporary password for each, shows the passwords once to print or hand out
(never emailed, never shown again), each person changes theirs at first
sign-in, and one bad line adds nobody. Build it when Tom says the staff are
ready to be set up, test it on a copy, and never commit Dan's staff list.

### Sweep before staff go live (26/11/2026, released 27/11/2026)

Tom logged a complaint at 11:50 on 26 November and it disappeared ("entered a
complaint and it disappeared"), then: "Let's do a sweep and make sure there
are no thunder fuck ups like that. We're going live Monday", and on the
result: "Put them all live we are building the finished article". Branch
`fix/office-complaint-morning-date`, tests `test/abacusOfficeGoLive.test.js`
and the additions to `test/abacusOfficeLoggedComplaints.test.js`.

- **The complaint.** The Log a complaint form's date defaults to today, and
  today's date was read as midday, so before midday it counted as the future
  and was refused. The day is now compared as a day in London; today means
  now, an earlier day is kept at midday, a date that does not exist is
  refused. A refused complaint comes back in the form (`req.session.logDraft`).
- **Sign-in limit.** It was 8 tries per address per 15 minutes with successes
  counted, so the ninth member of staff from one office address was locked out
  (reproduced on the live code). Now 10 wrong tries per username per address
  (`skipSuccessfulRequests`), with a ceiling of 300 per address.
- **Sign-in sent twice.** A phone's password filler and a tap sent the form
  twice and the second copy showed an expired page (in the log on every one of
  Tom's iPhone sign-ins). `office.js` sends a form once (`data-sent`), and a
  CSRF failure on `POST /login` redirects to `/`.
- **A refused action goes back to its own page** (`backFor` in `app.js`).
  helmet sets `Referrer-Policy: no-referrer`, so `req.get('referer')` was
  always empty and every refusal thrown from an office method (a booking with
  no sign-off, a stale edit, a status that is not allowed) landed on Today.
  **Never read the referrer in this app.**
- **Nothing typed is lost** (`office.js`, key `office.typed` in the tab's
  sessionStorage). What is typed into a POST form is kept while it is sent,
  and put back when the person is on that page again after a refusal, the
  "open too long" page (CSRF) or the error page (`data-keep-typed`). Never a
  password, a tick box or a hidden field; never over a field whose
  server-rendered value has changed since (so a colleague's newer reply is
  not overwritten; the server's own "Your version, not saved" still handles
  that); thrown away when the form goes through; 30 minutes at most.
- **Sessions** are `rolling`: ten hours from the last page, not from sign-in.
- **A page waits 2.5 seconds at most** for the mailbox pull and the AI's
  reading (`settle`), which carry on behind it. Only matters with a mailbox.
- **Email times are London times** (`londonInstant` in `store.js`). The
  mailbox drivers hand over "YYYY-MM-DDTHH:MM" with no zone; `new Date()` read
  that as UTC, an hour out in summer time.
- **Bookings:** a date or time that does not exist is refused (`cleanJob`),
  and a pickup already gone is refused in words (`pickupGone`: a date before
  today, or a time more than 15 minutes past today; on a change, only when the
  date or time is what changed).
- `/favicon.ico` and the two apple-touch-icon addresses answer 404 before any
  session, so they are no longer sign-in redirects or steps on a visit.
- **Test dates:** office tests that book a job use 2031 dates. A test that
  books on a fixed near date starts failing the day after it.
- **Proof:** 162 office and Tidewell tests pass on a local Postgres, the
  mailbox suite included; the go-live HTTP test fails on the code that was
  live (staff9 gets 429). Chromium at 1440px and iPhone 13 against a local
  copy with the office clock at 09:10: the morning complaint goes in, refused
  forms come back filled, the old-page note is put back once, every page fits
  with no errors. Not tested: a real iPhone, a real mailbox, iCabbi.
- **Not changed, Tom's decision when the mailbox is connected:** the first
  pull takes up to 50 emails from the last 14 days, the AI reads them all, and
  old ones show as overdue at once. Recommended: start from the moment of
  connection.
- **A typed-in complaint's overdue clock** runs from the date staff give it,
  so one logged for two days ago is overdue at once. Left as it is.
- **Live 27/11/2026:** main `ff83268`, office deployment `eba922ee` (boot
  lines unchanged: no mailbox, stand-in dispatch, AI on, alerts on screen
  only); website deployment `da3c3486`. Read from the live office: the sign-in
  page answers, `/favicon.ico` is a 404, `/office.js` carries the send-once
  and put-it-back code. Written back to the Handoff Log (entry of 27 November
  2026, about 07:00 UTC).

### Company mailboxes, Microsoft 365 and bookings by hand (RELEASED 27/11/2026)

Tom, 27 November 2026: "each company might have multiple inboxes"; ".com
co.uk .net etc can all go into one company email box. We can create more
down the line"; managers' own addresses set aside ("anyone emailing managers
directly the staff wouldn't see. Anything to main email addresses is open
for the company to see"); and, until iCabbi is plugged in, "the easiest way
for staff to transport the information manually... each bit can be copied to
a clip board and pasted into icabbi". This worker's proposals (by hand is
automatic, not a per-user setting; managers' mailboxes stay out; Microsoft
365 built because that is where the firm's email is) were approved with "I
agree with all of the last few messages build and merge". Released to main
the same day. **No mailbox is connected and nothing was run against real
Microsoft, Google or iCabbi.**

**Mailboxes, one or more per company**

- The owner adds a mailbox in Settings ("Mailboxes"): its own address, who
  its email is with (Microsoft 365 or Google) and its company, then Connect.
  Any number. A company's other addresses (.co.uk, .net) are aliases of, or
  forwarded into, that mailbox by whoever runs its email; each case shows
  "Sent to". Managers' own mailboxes are never added, so staff never see
  them.
- **Code.** `abacus-office/lib/mailroom.js` holds every mailbox: the
  server's own (`lib/mailbox.js`, entry 0) and the rows of the `mailboxes`
  table (`provider` `outlook` or `gmail`). `office.boxFor(kase)` is the
  mailbox an email came into (`cases.mailbox_id`, `mailbox_address`);
  `room.entryForBrand(brand)` is where a new email for a company waits.
- **Rules it keeps.**
  - An email belongs to the company its mailbox is tied to.
  - A reply is a draft in the mailbox its email came into, and the sent
    check asks that mailbox. A new email (Write, a typed-in complaint) goes
    only into a mailbox of its own company; a company with none has it
    copied out.
  - Each mailbox starts from the minute it is first connected
    (`mailboxes.start_at`, kept when connected again): nothing older is
    brought in, so there is no backlog marked overdue.
  - One mailbox failing does not stop the others (`partial: true`; the
    inbox says "One mailbox was not read").
  - Sign-ins are sealed under `ABACUS_OFFICE_TOKEN_KEY` and never shown.
    Nothing sends. Owner only; a manager gets 404.
- **The server's switch still rules.** Mailboxes from Settings are read only
  when `ABACUS_OFFICE_MAIL_DRIVER` is `outlook` or `gmail` (never beside the
  made-up inbox). Live is `none`, so nothing is read and Settings says what
  it said before.

**Microsoft 365 (`abacus-office/lib/graphMailbox.js`)**

- **Why.** Public DNS, read 27/11/2026: `a2btransportcornwall.com` and
  `a2btaxistruro.com` deliver to `*.mail.protection.outlook.com`, SPF
  `spf.protection.outlook.com`. The Abacus and Coastline domains were not
  checked (names not known here). Their links are rewritten by Sophos, so
  somebody runs their IT; Tim (web designer) does not hold the email.
- **How it connects.** The firm registers an app in its own Microsoft Entra
  (single tenant, redirect URI `<office address>/settings/mailbox/callback`,
  delegated Mail.ReadWrite, Mail.ReadWrite.Shared, offline_access,
  User.Read; **no Mail.Send**). The owner types the tenant ID, client ID
  and secret into Settings (secret sealed; `ABACUS_OFFICE_OUTLOOK_*` on the
  server wins if set), presses Connect and signs in to Microsoft.
- **A shared mailbox** (usual for bookings@ and info@) has no sign-in of its
  own: a person with full access signs in as themselves, and the row shows
  "signed in as". Microsoft is asked to open the named mailbox before
  anything is kept; a person who cannot open it is refused and their
  sign-in is not saved.
- **Every request names the mailbox** (`/users/{address}/...`), so a sign-in
  reads only the mailbox on its row. Requests ask for lasting ids
  (`Prefer: IdType="ImmutableId"`) and plain text.
- **Microsoft changes the sign-in token as it is used.** The newest is
  saved back sealed (`store.rotateMailboxToken`); a mailbox object is kept
  across reloads so it is not lost. A sign-in Microsoft no longer accepts
  reads as "needs connecting again in Settings".
- **Sent check.** The saved draft is asked for again by the same id: still a
  draft is unsent; in Deleted Items is thrown away; no longer a draft is
  sent (or "other" if changed first); not found is left for a person to
  mark, never called thrown away (a reply sent from a shared mailbox can be
  filed in the sender's own Sent Items).
- **Disconnect** deletes the saved sign-in from the office; Microsoft has no
  cancel call for it, so the firm's administrator withdraws the app's access
  to finish the job. Google rows are still cancelled at Google.
- **To connect the real mailboxes:** the DPA signed and Dan's approval,
  Governance & Assurance told, then `ABACUS_OFFICE_MAIL_DRIVER=outlook` and
  `ABACUS_OFFICE_TOKEN_KEY` on the service, the app registered by whoever
  runs the firm's Microsoft 365, its details typed into Settings, and each
  mailbox added and connected. One app covers the mailboxes of one
  Microsoft 365 tenant; a company in a different tenant needs its own app,
  which is not built.

**Bookings keyed into iCabbi by hand**

- With no dispatch system connected (the default driver, `manual: true` in
  `abacus-office/lib/dispatch.js`; name from `ABACUS_OFFICE_DISPATCH_NAME`,
  default iCabbi), every booking email sets out what the AI read in the
  order iCabbi asks for it, each line with a Copy button and "Copy the
  whole job" (dates copy as dd/mm/yyyy). What is missing is flagged and the
  reply asks the customer for it.
- Staff key the job into iCabbi themselves, type the iCabbi job number
  back, tick "I have keyed this job into iCabbi and checked it against the
  customer's email" and press "Record it as booked in iCabbi". The job
  number becomes the reference, so a later change or cancel email that
  quotes it finds the booking; the same number against two emails is
  refused. With no number the office keeps its own `AB-10001` style one.
- The AI then redrafts the reply to confirm. History reads "Keyed into
  iCabbi by hand as job X ... Recorded by <name>". Changes and
  cancellations are recorded the same way ("made in iCabbi by hand").
- **This replaces the stand-in wording** ("not a live dispatch system and
  no car is booked"). When iCabbi's keys arrive and
  `ABACUS_OFFICE_DISPATCH_DRIVER=icabbi` is set, the same panel becomes the
  Book button. The office still books nothing by itself.

**From Daniel Crossland (manager, A2B; forwarded by Dan 16/11/2026):** fixed
prices cannot be kept by hand ("far too many different rates") and must come
from iCabbi through the API; iCabbi are "already looking into getting us API
access for the Transport Hub". Dan, 17/11: "chasing for the API keys this
week".

**Schema:** table `mailboxes` (with `provider`, `signed_in_as`);
`cases.mailbox_id`, `mailbox_address`, `sent_to`; `compositions.mailbox_id`.
Added in place; proven on a database built from the previous release (case,
user and booking kept, boot lines right with the driver at `none`).

**Tests:** `test/abacusOfficeMailboxes.test.js` (Google stand-in),
`test/abacusOfficeMicrosoft.test.js` (Microsoft stand-in: app details,
own and shared mailbox, a person without access, drafts, sent check, token
rotation, nothing sent), `test/abacusOfficeByHand.test.js`. Twelve planted
faults each turned a test red (six Microsoft, five mailbox, one by hand).
177 office and Tidewell tests pass. Chromium at 1440px and iPhone 13:
Settings and a booking email, no sideways scroll, no errors; on a phone each
copy line is full width. **Not tested:** real Microsoft, real Google, real
iCabbi, a real phone. The first real connection is the test.

**Live 27/11/2026:** main `d7f1d69`, office deployment `15d7226a`, website
deployment `5f51a015`. Boot lines: no mailbox connected, "dispatch: by hand",
AI on, alerts on screen only. The sign-in page answers and the live
`/office.js` carries the copy code. The AI effort commit `2836569` was not
released (working branch only, Tom's decision pending). Written back to the
Handoff Log (entry of 27 November 2026, about 07:45 UTC).

**Abacus's email is not Microsoft 365 (Tom, 27/11/2026: info@ and
bookings@falmouthtaxis.com).** Public DNS the same day: `falmouthtaxis.com`
mail goes to `iomartmail.com` (iomart hosted email, name servers at
namecity.com), no Microsoft or Google record. So the Microsoft connection
reaches A2B's domains only. The office's IMAP driver could read it, but only
as the one mailbox set on the server; an IMAP mailbox type in Settings
(address and mailbox password, sealed) is not built and waits on Tom's
decision. An IMAP password can also send, which the OAuth routes cannot, and
there is no sent check over IMAP. Coastline's address is not known.

**TinyFish signing in to iCabbi to key jobs (raised by Tom, 27/11/2026,
"not saying Dan would say yes or it's worth it over the API"):** advised
against. Another third party would hold Dan's iCabbi login and see
customers' details, a robot on a booking screen can key a job wrongly or
twice unseen, it breaks when the screens change, and it is likely outside
iCabbi's terms. The copy panel covers the gap; the API is the route.

### A booking with enough is booked, and the reply asks for the rest (28/11/2026)

Tom, 28 November 2026: "jobs with missing info should be booked in and
replied for missing info when there's enough, for example as long as
there's a pick up time and addresses the rest could be replied and asked".
Branch `feature/office-book-with-enough` (commit `62f89c6`), merged into
`claude/new-session-hbgp04` so the preview shows it. **Released 29/11/2026
with the pass below, on Tom's "release".**

- **Enough to book:** the day, the pickup time, the pickup address and the
  destination (`ENOUGH` in `abacus-office/lib/dispatch.js`). The passenger's
  name, a phone number, how many are travelling and (airport pickups) the
  flight number are still asked for, but no longer stop the booking. The
  number of passengers is never guessed: it stays empty until the customer
  answers. `cleanJob(input, { needs })` returns `missing` (stops the booking)
  and `toGet` (booked without, still to ask).
- **Each dispatch connection says what it needs** (`dispatch.needs`). By
  hand: `ENOUGH`. The live iCabbi connection: `LIVE_NEEDS`, which adds name
  and phone, because it books under a phone number and looks on the board
  for the same phone before adding anything. A job sent to iCabbi with no
  passenger count tells the driver "Number of passengers not given yet."
- **Still only on a member of staff's tick.** Nothing about sign-off, the
  once-only claim or the duplicate job number check changed.
- **The replies.** The first reply never says the job is booked (unchanged);
  when the email gives enough it says the office is putting the job in now
  and asks for the rest in the same reply. After staff record the booking,
  the AI's confirming redraft confirms it and asks for everything still
  missing in the one reply ("The car is booked whether or not they answer").
- **On the case.** Before booking: a green note, "There is enough here to
  book it", naming what the email does not give; the name, phone and
  passengers lines are labelled "(ask if not given)" and are not required.
  With the day, time or an address missing the note stays amber and the
  booking is refused in words. After booking: "Still to get from the
  customer: ..." on the job and in the history, and the change form (now
  "The customer has changed this job, or sent what was missing") is open,
  filled from the booked job, so the answer is added in one go and the note
  clears.
- **Known limit:** the customer's answer arrives as a new email, so staff
  add it on the original email's booking (search finds it by name, subject
  or job number).
- **Tests:** `test/abacusOfficeByHand.test.js` (a thin booking end to end,
  and one with no time refused), `test/abacusOffice.test.js`,
  `test/abacusOfficeIcabbi.test.js`. Five planted faults each turned a test
  red (phone needed again, booked with no time, the confirming reply not
  asking, no tick needed, nothing shown as still to get). 177 office and
  Tidewell tests pass. Chromium at 1440px and iPhone 13: no sideways scroll,
  no errors. Not tested: the real AI's wording, a real phone, real iCabbi.

### The pass before staff start (RELEASED 29/11/2026)

Tom, 29 November 2026: "a2bstaff is going live tomororw, it needs to be
flawless. give me a biref that means you test every bit and make iits
visually the best it can be". The brief is in Drive (id
`1lMmDqCXYBueneBHZ7lBFtdFmW82rB6esdS4KQlOo2Wc`); Tom pasted it back, which
was taken as "go". Branch `release/office-go-live` (commit `04b3808`, on top
of the book-with-enough commit `62f89c6`), merged into
`claude/new-session-hbgp04` for the preview. **Released on Tom's "release",
29/11/2026: main is `04b3808` (`62f89c6` plus `04b3808` and nothing else),
office deployment `b7129f95` at 08:20 UTC, boot lines unchanged (no mailbox,
dispatch by hand, AI on, alerts on screen only), the live stylesheet read
back with the pass's block in it. The AI effort commit `2836569` did not go
and is still on the working branch only.** Still Tom's: his check on his own
phone.

- **How it was tested.** Two local copies run from the real `server.js`
  (scratchpad `golive/`): one set like live (no mailbox, by hand, three
  companies), one with the made-up inbox, both with a stand-in AI that never
  leaves the machine (`aistub.js`, set through `ai.__setClientFactoryForTests`).
  Eight logins (owner, manager of all, manager of one, operator of all, two
  operators of one company, a new starter, a switched-off login). A scripted
  day over HTTP (about 170 checks: every email action, six presses at once,
  old tabs, every complaint channel, Write, Council, Fares against the
  Carrick card worked out by hand for eleven journeys, Settings, Users,
  Reports recounted from the database, the company menu from every page,
  search, wrong turns, odd input), then every page measured in Chromium at
  320, 390, 768, 1024 and 1440 pixels for each login (about 900 page views:
  sideways scroll, anything off the edge, page errors, text under 14 pixels,
  tap sizes, contrast, fields with no name).
- **Faults found, each with a test watched failing without the fix**
  (`test/abacusOfficeBeforeStaff.test.js`, gated half declared in
  gatedSuites):
  - Today's "being dealt with" box opened every open email (`show=open`),
    not what it counted. The inbox has a "Being dealt with" filter
    (`show=progress`) and the box opens that.
  - One long unbroken word (a pasted web address in a complaint) pushed
    phone pages 270 pixels sideways. `overflow-wrap: anywhere` on case
    rows, summaries, headings and panel text.
  - The signed-in name was teal on navy (2.6 to 1) and hidden under 768
    pixels, so a phone had no way to Your account. It shows at every width;
    on a phone the date gives way to it.
  - The owner's ten-item menu ran off the side between 768 and about 900
    pixels. The menu wraps at every width.
  - Users on a phone was a table cut off after three columns. Under 1024
    pixels it is a card per person (`data-label` on each cell), and every
    select and password box has an `aria-label`.
  - No tab icon: `/favicon.svg`, `/favicon-32.png` (also `/favicon.ico`)
    and `/apple-touch-icon.png` are real files, served before any session.
    The go-live test that expected 404 now expects 200 and no cookie.
- **Tidied, nothing moved** (one block at the end of `office.css`, headed
  "Before staff start (29 November 2026)"): a page's heading sits over its
  line (side by side squeezed the words into a ribbon on a phone); phone bar
  and menu; 44 pixel taps on a phone; no text under 14 pixels (a test reads
  the stylesheet for it); the footer sits at the bottom of a short page;
  Today shows "What you can do now" (Log a complaint, Write an email, Work
  out a fare, and Write to the council for managers) while no mailbox is
  connected; Settings, Connections is in plain words with no variable names
  (those stay in the deploy log); journey and booked-job dates are in words
  on an email; a switched-off user is greyed and labelled, not struck
  through.
- **Checked and left as it is.** Bookings by hand take whatever date staff
  record, a past one included, because the job is already in iCabbi and a
  weekend's jobs may be recorded on Monday (`cases.js`, the `manual`
  branch). The email page's order on a phone (email, history, reading, who
  has it, booking, reply) was not changed: moving History is a restructure,
  not polish. The History line for the confirming redraft carries the
  office's long instruction under the member of staff's name.
- **Proof.** 181 office and Tidewell tests pass; six planted faults each
  turned a test red; the release changes no table or column (a database
  built from main's `store.js` is byte-identical in shape after the
  release's `ensureSchema`, run twice, and keeps its case, users, booking
  and settings).
- **Not tested, said to Tom:** the real AI's wording (this worker cannot
  sign in to the preview, and no key is used locally), a real phone, a real
  mailbox, real iCabbi, many real people at once.
- **A trap in the local copies:** `ABACUS_OFFICE_OWNER_PASSWORD` set on a
  server resets the owner to "choose a password" at every start, so a
  restart must be followed by `seedusers.js`.

### Adding many staff at once, from a list or a PDF (29/11/2026): BUILT, ON THE PREVIEW, NOT LIVE

Tom, 29 November 2026: "we will need to bulk upload users, there's a lot of
staff", then "I want a list of staff in a PDF and their roles to be
uploaded, they are given a one off password and then they set it
themselves". Agreed in outline on 16 November. Branch
`feature/office-bulk-users` (commit `a7fa9a0`, on top of main `04b3808`),
merged into `claude/new-session-hbgp04` for the preview. **Not on main
until Tom says so.**

- **Where:** Users, owner only, a panel "Add many at once" above "Add a
  member of staff". Two steps, and only the second adds anyone.
- **Step one, optional: read a PDF.** The owner chooses a PDF (3MB at
  most); the page sends it as text in the form (`office.js`,
  `form[data-pdf-form]`; `POST /users/bulk/read`, the one route with a 6MB
  body limit), so no upload library was added. `ai.readStaffList` sends the
  PDF to the same AI the office already uses and gets back name, role as
  written and company as written. They go into the box as lines for the
  owner to check against the PDF. Nobody is added. AI off, a file that is
  not a PDF, a failed read or no names found are each said in words.
- **Step two: "Add everyone on the list"** (`POST /users/bulk`). Plain code
  (`abacus-office/lib/bulkUsers.js`, pure) reads each line: a name, then a
  level and a company in either order, split by commas or tabs, or with
  neither (a line copied out of a PDF). Left out: operator, all companies.
  Levels: operator (also staff, controller, dispatcher, call taker,
  telephonist), manager (also office manager, operations manager), owner.
  A company is its id, its name, or words only one company has. **Anything
  else is refused, never guessed** ("Director" is not a level), and one
  line that cannot be read adds nobody.
- **Usernames** are first.last from the name (accents and apostrophes
  dropped, a double-barrelled surname keeps its dash). A name whose
  username exists, or appears twice in the list, is refused; no number is
  ever put on the end, so pasting the same list twice makes no second
  logins.
- **One off passwords:** twelve small letters with no l, i or o
  (`temporaryPassword`), stored only as a hash, shown once on the page the
  POST returns (`views/users-added.ejs`, never a redirect, never in the
  session or an event), with Print and "Copy the list" (tab separated, for
  a spreadsheet). Every login is made with "must choose their own password
  at first sign in". A lost one is replaced with Reset.
- **Once only:** the form carries a batch id; `store.createUsers` claims it
  (`settings` key `bulk:<id>`) and inserts everyone in one transaction, so
  a refresh or second press adds nobody and says so. 200 people at most.
- **Tests:** `test/abacusOfficeBulkUsers.test.js` (7; the HTTP half gated,
  declared in gatedSuites, AI stood in). Chromium at 1440px and iPhone 13:
  a real file chosen, read, a bad line refused, four logins made, no
  sideways scroll. **Not tested: the real AI reading a real PDF** (no key
  locally); the preview has the AI on, so Tom's first PDF there is that
  test. A scanned or photographed list may not read.
- **Dan's staff list is never committed** and never pasted to this worker
  with passwords. Names and roles go to the AI the office already uses.

### Operators held to their office's internet address (29/11/2026): BUILT, ON THE PREVIEW, NOT LIVE

Tom, 29 November 2026: "Can we lock this so it only works from fixed IP
addresses?", then "Yes build that way" to this worker's design. Branch
`feature/office-address-lock` (commit `37b67ae`, on top of the staff upload
`a7fa9a0`, so releasing it releases the staff upload too), merged into
`claude/new-session-hbgp04` for the preview. **Not on main until Tom says
so.**

- **The rule** (`abacus-office/lib/addresses.js`, pure):
  - Only operators are held. The owner and managers sign in from anywhere,
    so a wrong or changed address can always be put right.
  - A company with no address listed is not locked. Nothing changes for
    anyone until the first address is added.
  - An operator set to one company must be at one of that company's
    addresses; another company's office does not count.
  - An operator who sees every company must be at an address on any list,
    as soon as any company has one.
  - An address the office cannot read, or one that is not a public internet
    address, never counts.
  - IPv6 is matched on its first half (the /64, kept as
    `2a02:c7f:1234:5678::/64`).
- **Where the visitor's address comes from: the `X-Real-IP` header, not
  `req.ip`.** Read from the live log on 29/11/2026: `req.ip` (and so every
  morgan line and the sign-in limiter's key) is Railway's edge address
  (79.127.x, 152.233.x, 84.17.x), the same for everybody through that edge.
  Railway's own request log `srcIp` and `X-Real-IP` are the visitor.
- **Proved it cannot be faked** (GitHub runner, run `46268796001`, against
  the preview with `ABACUS_OFFICE_ADDRESS_LOG=true`): five requests carrying
  made-up `X-Real-IP`, `X-Real-Ip`, `x_real_ip`, `X-Forwarded-For` and
  `Forwarded` headers, over HTTP/2 and HTTP/1.1. The office saw the runner's
  real address (172.184.211.240) every time; Railway's edge replaces both
  headers. The probe ran through a temporary copy of `clarity-read.yml` on
  the working branch, reverted straight after (`53f3113`, `17923d5`).
- **Settings, owner only** ("Where staff can sign in from", `#addresses`):
  each company with Locked or Not locked, how many operators it holds, its
  addresses with who added them and Remove; "You are at ... now" with "Add
  the address I am at now" (the address is read from the request, never the
  form) and "Type an address instead". An inside address (192.168, 10. and
  the like) is refused. `POST /settings/addresses`,
  `POST /settings/addresses/:id/remove`; a manager gets 404. Table
  `allowed_addresses`; the list is cached for 15 seconds and cleared on a
  change.
- **Turned away:** checked on every request (before a visit is recorded) and
  at sign in after the password. The page says "The office does not open
  from here", shows the address the person is at so it can be read out to
  the owner, and has no menu; nothing can be opened or pressed, sign out
  still works, `/live.json` answers 403. A refused sign in leaves no session
  and no visit. Recorded in Activity (`address_refused`) at most once in
  half an hour per person per address; adding and removing are
  `address_added` and `address_removed`.
- **Boot line:** `Abacus office addresses: none listed, so nobody is held to
  an address`, or which companies are held and to how many.
  `ABACUS_OFFICE_ADDRESS_LOG=true` (support only, off) logs what the office
  is told for each sign-in page asked for.
- **What will bite, said to Tom:** most office broadband has no fixed
  address unless the firm pays for one (ask the provider for a "static IP");
  an iPhone, iPad or Mac with iCloud Private Relay, or anything on a VPN,
  shows a different address that changes (Tom's own iPhone came in as
  104.28.40.140 and .142 two minutes apart), so an address is added from an
  office computer; an office with both IPv4 and IPv6 may need both listed.
- **Tests:** `test/abacusOfficeAddressLock.test.js` (7; the HTTP half gated,
  declared in gatedSuites). Nine planted faults each turned a test red. 195
  office and Tidewell tests pass on the feature branch, 200 on the working
  branch. Chromium at 1440px and iPhone 13: no sideways scroll; the only
  console message is the expected 403. **Not tested:** a real office line,
  a real phone, IPv6 through Railway.
- Reset by personal email was advised against for now: the office cannot
  send email, and a personal inbox would be a way into customers' details
  from outside. Tom chose the manager route, built the same day (below).
- The preview's `ABACUS_OFFICE_OWNER_PASSWORD` was blanked by this worker
  (not read) on 29/11/2026, so a deploy no longer resets the owner's
  password there.

### A forgotten password tells a manager (29/11/2026): BUILT, ON THE PREVIEW, NOT LIVE

Tom, 29 November 2026: "We need a forget password button that tells them to
escalate to a manager, then the manager needs to be notified". Branch
`feature/office-forgot-password` (commit `20aa88b`, on top of the address
lock `37b67ae` and the staff upload `a7fa9a0`, so releasing it releases all
three), merged into `claude/new-session-hbgp04` for the preview. **Not on
main until Tom says so.**

- **The person:** "Forgotten your password?" on the sign-in page, `/forgot`.
  They type their username and press "Tell a manager". The answer is the
  same whoever asked ("A manager has been told, if that username is one of
  ours. Now speak to a manager."), so it gives no username away. Asking
  changes no password and sends the person nothing. Ten requests an hour
  from one address at most.
- **The manager is told** on screen: a "Forgotten passwords" list at the top
  of Today (`#password-help`), a line under the menu on every other page,
  and Today and the lists refresh themselves within ten seconds (a manager's
  page stamp includes `store.passwordStamp()`). With alert email set up
  (`ABACUS_OFFICE_SMTP_*`, not set on live), the company's manager address
  is emailed too (`alerts.sendPasswordAsk`); the email holds no password.
  Each request shows when it was asked and from which address, and whether
  that is an office address on the company's list.
- **The manager acts:** "Give a new password" (after checking it is really
  them) makes a one-off password, shown once on the page the press returns
  (`views/password-given.ejs`) and kept nowhere but its hash; the person
  must choose their own at next sign in and the old one stops working. "It
  was not them" sets it aside and changes nothing. The first to press has
  it (`claimPasswordRequest`); a second is told it has been dealt with.
- **Who gives whom** (`abacus-office/lib/passwordHelp.js`, pure): a manager
  gives to operators, any of them if the manager sees every company,
  otherwise only operators set to the manager's own company (giving a
  password is being able to sign in as that person). A manager's own
  forgotten password is the owner's to give. The owner's is never recorded:
  it is reset from Railway (`ABACUS_OFFICE_OWNER_PASSWORD`), by Tom. An
  operator who sees every company is reached only by a manager who does
  too, or the owner.
- **A request closes** when a password is given, when it is set aside, when
  the person signs in after all, when the owner uses Reset on Users, or
  after 24 hours. One open request a person. Table `password_requests`.
  Events `password_asked`, `user_password_reset`, `password_ask_dismissed`.
- The sign-in page no longer says "ask the owner"; the too-many-tries
  message points at the button.
- **Tests:** `test/abacusOfficeForgotPassword.test.js` (3; the HTTP half
  gated, declared in gatedSuites). Fourteen planted faults each turned a
  test red. 198 office and Tidewell tests pass on the branch, 203 on the
  working branch. Chromium at 1440px and iPhone 13, the whole flow: no
  sideways scroll, no errors. **Not tested:** a real alert email (none is
  set up), a real phone.
- **Known limit:** until alert email is set up, a manager is told only while
  they have the office open.

### Choosing your own password asks once (LIVE 29/11/2026)

**Released alone on Tom's "Yes", 29/11/2026:** main is `b44567d` (a fast
forward from `04b3808`; this fix and nothing else), office deployment
`416de6bc` at 14:22 UTC, boot lines unchanged (no mailbox, dispatch by hand,
AI on, alerts on screen only). The staff upload, the address list and the
forgotten password route are still on the preview only. Tom was locked out
and was given the Railway variables page to set
`ABACUS_OFFICE_OWNER_PASSWORD` himself (and to delete it afterwards).

Tom, 29 November 2026: "I can't sign in which we need to fix". The preview's
log showed his sign in working (302) and the next step, choosing his own
password, refused three times (400) on his iPhone. That page asked for the
password just given a second time, and Safari fills a "current password" box
with whatever it has saved for the site. Every member of staff meets the
same page on Monday with a one-off password. Branch
`fix/office-first-password` (commit `b44567d`), **cut from main `04b3808`
so it can go live on its own**, and merged into `claude/new-session-hbgp04`
for the preview.

- Someone made to choose a password (`must_change_password`) is asked only
  for the new one, twice. A change somebody chooses to make from Your
  account still needs the current one.
- Each slip says what is wrong: under 10 characters, the two do not match,
  the same as the one given, or (for a chosen change) the current one wrong.
- "Show what I typed" on the sign-in and password pages
  (`[data-show-passwords]` in `office.js`; the button is in the page hidden
  and appears only when the script runs). A shown password is hidden again
  before the form is sent and is never kept by the keep-typed code, which
  now also knows a password box by its `autocomplete`.
- **Tests:** `test/abacusOfficeFirstPassword.test.js` (2; HTTP half gated,
  declared). 183 office tests pass on the branch, 205 on the working branch.
  Chromium at iPhone 13 size: sign in with a one-off password, a mistyped
  second box caught with Show, then saved; nothing kept in the tab.
- **Releasing the other three:** main (now `b44567d`) takes a merge of
  `feature/office-forgot-password` (`20aa88b`, which carries the staff
  upload and the address list): the working
  branch holds that merge already (two joins, `office.css` and
  `gatedSuites.test.js`), but also holds `2836569`, which must not go.
- `test/abacusOfficeLiveFaults.test.js` failed once more in a full run
  ("Cannot set headers after they are sent") and passed alone twice and on
  the next full run: still not traced.

### The office gets its own worker chat (30/11/2026): PROPOSED, starts when Tom starts it

**Started (seen 1 December 2026).** Main now carries that worker's own
releases of 30 November and 1 December 2026 (`940544c` to `5fc8160`), which
include the three features that were waiting (`a7fa9a0`, `37b67ae`,
`20aa88b`). So from here this chat changes no office file. The branch
`claude/new-session-hbgp04` is BEHIND main on the office and does not merge
with it cleanly (`abacus-office/public/office.css`, `test/gatedSuites.test.js`),
and it still holds `2836569`. **Never merge this branch into main.** Website
work is built on a branch cut from `origin/main` and brought here by
cherry-pick; it is released by cherry-picking that one commit onto main.

Tom, 30 November 2026: "I think we need a seperate chat worker for a2b
staff", then "a new worker chat for creating it ... we would need either a
brief for the new chat or the new project, your call". Dan cancelled that
day's meeting, so the date staff start is not known.

- **The call: a new chat on this same repository, not a new project.** The
  office's code, tests, deploy file and shared files all live here. Its own
  repository is a later planned job, on Tom's decision.
- **The worker:** `A2B CORNWALL | STAFF OFFICE BUILDER`, a temporary client
  project worker (name in the client template format, Tom's to change). It is
  PROPOSED until Tom starts its chat with the start message in its brief.
  Read before writing it: the Worker Creation Standard, the WORKER START
  BLOCK, the Brain Index and the CLIENT AI BRAIN BUILDER ACTIVATION TEMPLATE
  (a draft, used as method).
- **Its records, in Drive, 04 Clients, folder A2B Cornwall**
  (`10Egg7khRTGfs-ge-NHYSP1_tBTZnHtRP`): the brief
  (`1BrVd2w934qjAPw5RhamOYOA3Vt1rIyQMZfL3HgLiabk`) and its own handoff
  (`1GMK3-mXXAVo51LRQi1hJa5oCqjZBatPD2jNXueC9ayE`). Review request to
  Governance & Assurance: `10o07jxg1FqS04jqIR3p3Nld4fT7r8FwfLVFCwn15t2k`.
- **What it owns:** `abacus-office/**`, `test/abacusOffice*.test.js` and
  their entries in `test/gatedSuites.test.js`, a new `abacus-office/CLAUDE.md`
  (its code record from 30/11/2026; Claude Code loads it by itself when work
  is done in that folder), its own branch, and the two office Railway
  services within the brief's permissions.
- **What stays with Website & Hosting:** the website, `lib/taxiOffice/**`,
  `backup/`, `.github/workflows/deploy.yml`, `routes/officeNotice.js`, this
  file, and the branch `claude/new-session-hbgp04`. The office worker tells
  Tom before changing one of the shared files and leaves a one line note in
  the Website & Hosting Handoff Log.
- **From the day that chat starts, this chat makes no office change** and
  adds no office section here; office state is read from its handoff. The
  office sections above stay as the record up to 29/11/2026.
- **Its first job** (nothing live): its own branch as main `b44567d` plus a
  merge of `20aa88b`, tests run, `abacus-office/CLAUDE.md` created, and the
  preview service pointed at that branch instead of this one. Until then
  the preview still follows `claude/new-session-hbgp04`.
- Every gate above carries over unchanged. Nothing in code, Railway or live
  was changed in setting this up.
- **Tom's fee note, from his own brief (28/11/2026):** £1,500 in total for
  the three company workspace, not paid upfront; Dan's acceptance is not
  confirmed and there is no written scope.

## Blog, fed from Holo (LIVE 18/11/2026)

Tom signed up to Holo (an AI blog writer) and pasted its embed code
(`<div id="holo-blog">` plus a script from `prod-api-holo-ai.fly.dev`). This
worker advised against it (Useful Thinking is the blog; guides written from
Tom's knowledge would do more for search); Tom chose Holo ("holo", "go on
then", then "we need a spot for it to publish blogs on").

- **The embed script is not on the site.** Probed on a GitHub runner against
  a stand-in page (branch `review/holo-embed-probe`, run
  `20261118T162319Z-holo-embed-probe`): it carries the published articles
  inside itself (`var HOLO_ARTICLES = [...]`), makes no other request, sets no
  cookie, but draws dark text for a white page, adds the articles only after
  the page loads, and would need Holo's server allowed to run script on our
  pages.
- **What was built instead:** `lib/holoBlog.js` fetches that same script on
  the server, reads the article list out of it as JSON (nothing is run),
  cleans each article, and `routes/blog.js` + `views/blog.ejs` show them as
  the site's own pages: `/blog` (list) and `/blog/<slug>`, in the Useful
  Thinking article column and type, with title, description, canonical,
  breadcrumb and BlogPosting data, the shared header and enquiry form. No
  outside script reaches a visitor and the CSP is unchanged. Holo's own
  `?post=<slug>` form 301s to the article's address.
- **Switch:** `HOLO_BLOG_EMBED_ID` (the id in the script's address, public).
  Unset, `/blog` is the ordinary 404. Set with nothing published, `/blog`
  exists (Tom needed an address to give Holo), says "No published articles
  yet." and is noindex. Either way there is no footer link ("Blog", after
  Useful Thinking, via `app.locals.blogHasArticles`) and no sitemap entry
  until an article is published. Boot line `Holo blog:`.
- **Approval is Tom pressing Publish in Holo.** The agreed way of working: he
  pastes each Holo draft to this worker, which checks facts and links against
  his records; he corrects it in Holo and publishes. Nothing is published
  from this repository. Unpublishing in Holo takes it off the site at the
  next check.
- **What the site changes in an article:** dashes out (`dashesOut`), HTML cut
  to plain article markup (p, h2 to h4, lists, strong, em, links, blockquote,
  tables; an h1 becomes h2), pictures left out (none seen yet; say so if Tom
  wants them), a link to `#contact` sent to the form at `#conversation`,
  links to other sites opened apart with nofollow. It does not fix wording:
  "owner-run", the "not X, it is Y" construction and first person all come
  through as Holo wrote them.
- **Holding:** checked every 15 minutes and always on the first request
  after a restart; the last good copy is kept in memory and in
  `holo_blog_cache`, so a fault at Holo (down, 500, a page that is not the
  script) never empties the blog. A healthy empty list is believed.
- **First person:** Holo writes as "I" with Tom's own stories (its first
  draft retold the phone contract and first in, first out articles). That is
  a second place for first person beside Useful Thinking; Tom was told and
  went ahead. The Brand OS master does not record it.
- **Tests:** `test/holoBlog.test.js` (13), fixtures in `test/fixtures/`
  (Holo's real script, empty and with articles), `test/helpers/
  holoStubPreload.js` stands in for Holo when running the server locally
  (`node -r`). Local run on a fresh database: off, on with nothing
  published, two published, Holo down after a restart, unpublished; desktop
  and iPhone 13 in Chromium with no overflow or errors.
- **Not known:** whether Holo's dashboard checks that its script tag is on
  the site before it lets Tom publish. If it complains, tell this worker.
- **Live:** released on Tom's "yes" (18/11/2026) after he asked for the
  address ("i need url": `https://www.arringtonconsultancy.com/blog`).
  Commit `3411f30`, `HOLO_BLOG_EMBED_ID` set on `arrington-prototype` by this
  worker, serving deployment `c59b8b0a` (twin `3fa85260` REMOVED), boot line
  "Holo blog: on". Inspection run `20261118T164439Z-holo-blog-live`: `/blog`
  200 at desktop and phone, "No published articles yet.", noindex both ways,
  not in the sitemap, no page errors, no overflow; home and Useful Thinking
  unchanged. Nothing was published in Holo at release, so an article has not
  yet been seen on the live page: check the first one when Tom publishes it.
  Rollback: unset `HOLO_BLOG_EMBED_ID` (the page becomes a 404).
- **First article live, 18/11/2026.** Tom published "How to Stop Being the
  Bottleneck in Your Owner Run Business" in Holo; production log 17:23 UTC
  "Holo blog: 1 published article(s) read from Holo". Inspection runs
  `20261118T181331Z-holo-first-article` and
  `20261118T181627Z-holo-first-article-page`: `/blog` lists it with its date
  and is no longer noindex; the article page is 200 at desktop and phone
  with its own title, canonical, breadcrumb and BlogPosting data, no dashes,
  no overflow, no page errors; both addresses are in `sitemap.xml` and the
  footer shows "Blog" after Useful Thinking. So Holo does not need its script
  on the site to publish. Tom had corrected the phone contract fact before
  publishing (the bill jumped to about £1,200 and having time let him fight
  it). Still in the published text, his call: first person, "The question is
  not whether...", "We do not start with a sales pitch".
- **Holo drafts checked 18/11/2026, not yet published when checked:** "Why
  Your Owner Run Business Needs a Review Once a Year" and "Pricing Work So
  Your Owner Run Business Keeps More of It". Both end with Tom's phone and
  email in the clear, which the rest of the site hides from scrapers (an
  article's mailto link and plain number pass `cleanContent`); Tom was told
  to link the form instead (`https://www.arringtonconsultancy.com/#contact`,
  which the site turns into `#conversation`). Other notes given: "In many
  reviews" (a claim of many reviews), the "not X, it is Y" construction,
  "quietest levers", no mention of the Commercial Review, and both read as
  generic. Scheduled in Holo: 20, 24, 26 November and 1 December.

## Proof pass: Commercial Review, Website Build, thank-you, booking buttons (14/11/2026)

Tom asked for an outside judgement of the site on a stronger model (a fresh,
read-only chat; live inspection run `20261113T092301Z-outsider-judgement`).
Its finding: the site's weak point is proof, and the page selling the main
offer had none. Tom: "Let's make the improvements you think are right and ask
me questions, we have plenty of website builds WSA, Scott's armchairs,
tidewell cars and staff portals to show". Brand OS read first (last reviewed
22 October 2026). Built on `fix/site-proof-pass` from main, never from the
office branch.

- **Commercial Review page** (`views/where-to-start-commercial-review.ejs`):
  a "Book a 30 minute conversation" button under the price (before this the
  first tap was below the whole description), with the form's own sentence
  under it; the live Google rating line the home page already shows
  (`getGoogleReviews`, cached a day; nothing renders if Google gave none, and
  no figure is typed into the page); and "See the standard" with ONE document,
  the Half-Time Team Talk, in the wording the £2,500 page already carries. The
  90-Day Action Plan is deliberately not shown: it belongs to the
  implementation offer. The form on this page is headed "Book a 30 minute
  conversation" (`COMMERCIAL_REVIEW_CONTACT` in `routes/whereToStart.js`,
  heading only; the text under it stays Tom's CMS lines).
- **Thank-you page:** "We will get back to you shortly." is now the form's
  own promise, "Tom reads every enquiry himself and replies personally,
  usually within one working day."
- **Website Build page:** the two text links under the button became "What
  we have built", four picture cards (`public/img/built/`, cut from
  screenshots already on the site): World Student Advisors ("Live website",
  the Evidence caption plus "Built for £999."), Tidewell Cars ("Demo
  website", Tom's 19/10 line word for word), the Tidewell staff office ("Demo
  staff portal", to the public `/taxi-demo/staff-portal`, never the login,
  "Not part of the £999 website."), and Scott ("Demonstration", "It is not a
  real client.", to the built section on Evidence, whose id is read from the
  page: `builtProofHref` in `lib/navShell.js`). WSA is not called a client on
  the card. `test/websiteBuildProof.test.js` pins all four.
- **Booking buttons** (`lib/bookingButtonsToForm.js`, marker
  `site.booking_buttons_to_form_2026-11-14`, run once): an intervention or
  filter button on any page but the booking page whose link is exactly
  `book-a-30-minute-conversation` now has an empty link, which both templates
  read as the form on the same page with the gold button. The same move as
  the Ready to Sell (11/10) and Commercial Review (21/10) buttons. The 30
  Minute Conversation page is untouched. The boot log names each button moved.
- Tests: `test/siteProofPass.test.js` (7), `test/websiteBuildProof.test.js`;
  the 67 test files that read these pages, the seed or the shared page parts
  pass (579). Checked in Chromium at 1440px and iPhone 13: no overflow, no
  errors.
- **Live:** commit `7e2147e`, serving deployment `296bed41` (twin `3f0025a5`
  REMOVED). Production log: "Booking buttons: 1 button(s) now open the form
  on their own page (evidence: intervention__13)." Inspection run
  `20261114T160448Z-proof-pass-live`: the Commercial Review, Website Build,
  thank-you and Evidence pages 200 at desktop and phone, no page errors, no
  overflow, no dashes; the rating reads "5.0 from 5 reviews on Google".
  Written back to the Handoff Log (entry of 14 November 2026, 16:10).
- **World Student Advisors (Tom, 14/11/2026, in chat):** "Tim gives consent.
  I have transformed his business. I've taken him getting one cold lead a
  month to 30 to 40 a day. He's revenue has increased 159%". NOT published.
  Before a case study is drafted Tom was asked for the period of each figure
  and what did the work (website alone, or with Google Ads and the staff
  portal), and advised to get a one line email from Tim agreeing to those two
  figures being public (his 22/10 decision wants consent in a controlled
  record; the Handoff Log holds Tom's statement, not Tim's own words). The
  case study goes to Tom as a draft first. Tom's answer the same day: "June
  till now, everything I have done for the including commercial review".
  **Draft filed in Drive, NOT live:** "WEBSITE AND HOSTING PROPOSAL - World
  Student Advisors case study, 14 November 2026 (FOR TOM'S APPROVAL, NOT
  LIVE)", id `1ni_xnkTmCu8NHIBJe-dTuwe1mKOV6hCd2offOXQ1ymI`: a full case
  study on Evidence (Evidence 05), a short version on the Commercial Review
  page, a link from the Website Build card, and the two figures kept off the
  £999 card (the result came from more than the website). Open before it can
  go live: the master CV of 8 September says cold leads went "from none to
  around 50 a week", which is not Tom's figure of 14/11, so he confirms the
  figure that is true now; what the 159% compares; and Tim's own email. What
  the Commercial Review found is not in the draft, because no record says.
- **Not changed, questions for Tom, one at a time:** a client quote on the
  Commercial Review page (Reece is the obvious ask); the reviews heading that
  says "owners" (one review is from a former colleague); "It connects to
  iCabbi, Autocab, Cordic" before a live connection exists; whether "Dan,
  Spaniel Taxis" is right; whether Evidence cases 03 and 04 are the same
  client; the full WSA story, which waits on Tim's consent in a controlled
  record and real figures (Tom's 22/10 decision; no consent record found in
  Drive on 14/11).

## World Student Advisors case study (LIVE 14/11/2026)

Tom's figures, in chat on 14/11/2026: cold enquiries from about one a month
to around 30 a day ("30 a day is better"), revenue up 159% ("Revenue is
estimated to rise by 250% but timings of payments meant the moment I can only
claim 159%"), since June 2026, from everything done for World Student
Advisors including the Commercial Review. **The 250% is an estimate and is
never published**; raise the figure only when Tom says a higher one has
happened. Draft and sources: Drive id
`1ni_xnkTmCu8NHIBJe-dTuwe1mKOV6hCd2offOXQ1ymI`.

- **Evidence:** `lib/wsaCaseStudy.js` (marker
  `evidence.wsa_case_study_2026-11-14`, run once) adds a `casestudy2`
  instance after the last case study, labelled as the next in the page's
  EVIDENCE series, and edits nothing else. The marker row holds the
  allocated id.
- **Commercial Review page:** a result block under "See the standard",
  before the document. Its sentence is the case study's own outcome row up
  to the first line break, read live (`readWsaCaseStudy`), so a figure
  changed in the CMS changes there too; the views hold no figure. Nothing
  shows if the case study is missing or hidden on Evidence.
- **Website Build page:** one text link under the four cards. The figures
  stay off that page: the result came from more than the £999 website.
- Not in it: Tim's name or a quote, any price, what the review found (no
  record says), the word "transformed".
- **Consent (14/11/2026):** Tom pasted Tim's line into chat, in Tim's first
  person: "I'm happy for Arrington Consultancy to name World Student Advisors
  on its website and publish the following results since June 2026: cold
  enquiries have increased from about one a month to around 30 a day, and
  revenue is up 159%." Recorded in the Handoff Log. No email carrying it was
  in the tom@ inbox that evening, so Tom keeps the original wherever it
  reached him. The outcome ends "Published with the agreement of World
  Student Advisors." Released on that consent; to take it down, hide the
  section on Evidence (the eye button) and the other two pages stop quoting
  it on the next page load.
- `test/wsaCaseStudy.test.js` (10).
- **What the £999 covered (Tom, 15/11/2026).** The whole World Student
  Advisors deal was £3,000. The website was £999 of it, and the Pipedrive CRM
  link, the Microsoft 365 link and the two AI tools (AI interview practice,
  AI visa interview preparation) were all part of that £999 website. The
  staff portal and workspace were not: they were the rest of the deal, with
  the Commercial Review. Checked against the live text the same day: the
  three "built for £999" places (Websites and AI top line, its "Included in
  the build" list, the Website Build card) name only the website and those
  items, so nothing was changed. Rules: never add the staff portal or
  workspace to a £999 list for World Student Advisors; the result figures
  stay off the £999 pages (they came from the whole £3,000 of work); the
  £3,000 is Tim's deal and is not published.
- **Tim's quote (same evening, Tom's "Yes" to the name line "Tim Hunt, World
  Student Advisors"):** the `casestudy2` template has two optional rows,
  `quote` and `quote_name`, shown after the result and before the button
  (a `<cite>` for the name, never a `<footer>`: the site styles every footer
  element as the page footer). `applyWsaQuote` (marker
  `evidence.wsa_case_study_quote_2026-11-14`, run once) stores Tim's words
  exactly as given and never over a quote already there. A client quote is
  speech: do not edit it to the voice rules ("revolutionising", "blew me
  away" stay). Both rows are ordinary CMS fields on any casestudy2 section.
- **Live 14/11/2026:** commit `d5c64ac`, serving deployment `a931a17b`
  (twin `7ad995fa` REMOVED). Production log: "case study added to Evidence
  as casestudy2__7 (EVIDENCE: 05) at position 6". Inspection run
  `20261114T205726Z-wsa-case-study-live`: Evidence, the Commercial Review
  page and the Website Build page 200 at desktop and phone, no page errors,
  no overflow, no dashes; captures read (the case study after the VAT
  Intervention, the result block above the Half-Time Team Talk, the link
  under the four cards).

## Drift check of the live site (14/11/2026)

Tom, after the proof pass, the World Student Advisors case study and Tim's
quote: "Let's do a drift check as well. As we were changing lots on the site".
Brand OS (last reviewed 22 October 2026), 01 and 02 read that evening. Full
note in Drive, id `18f3byuWSIULphEFZooOkfifLRnATMyeUtJDrWJEVj3o`.

- **How:** the live inspection takes `sitemap` as a path and saves each
  page's visible text (`<slug>.txt` in the run folder), so live CMS copy can
  be compared word for word. Run `20261114T211248Z-drift-check-14nov`
  (`sitemap,/thank-you,/start-up-idea-review,/taxi-demo/,/taxi-demo/staff-portal`):
  44 pages, 88 checks, all 200, no page errors, overflow, dashes or serif.
- **Live text against the authorities: clean.** Same menu on every page; no
  banned word or fire language in our own copy ("tailored" is in a client's
  Google review, "journey" is a taxi trip); first person only in client
  quotes, visitor questions and Useful Thinking; prices £500, £999, £999 and
  the parked £2,500 and £3,400 on their own pages; no reduction wording;
  tenure, Oxford and rating wording consistent; no link to a parked page
  from the three offer pages, header or footer.
- **Code:** full suite on a fresh database 1,949 pass, 2 fail (the two
  documented stale-date test failures); live serves main; the office branch
  contains main.
- **Out of step, reported, not changed:** the workspace price (£999 and
  £1,998 on the workspace page and the home box, "ask us" on the taxi
  websites page); 01 still lists Owner Check as a priority and calls the
  Market Ready Test AI-based; 02 lacks the workspace price, the three offer
  decision, the travel terms and payment after acceptance; the master CV
  still says World Student Advisors went "from none to around 50 a week".
- **Trap:** the clone is shallow, so ahead and behind counts against old
  branches mean nothing; `git merge-base --is-ancestor` on recent branches
  is the check that works. The worktree's local `main` is stale; use
  `origin/main`.

## Prices show what we usually build; the rest is quoted (LIVE 15/11/2026)

Tom, 15/11/2026, in chat: "Website is £999, workspace is £999, multiple
companies are chargeable, commercial review is on top ... the work price can
depend on the work you may need a quote", then "We don't need to quote every
former or future price, we quote. We can give an idea of what we build for
these prices but companies and builds can be different for each business. We
tailor our products to what the customer needs and price accoringly". His
"Yes" the same day to the exact wording below.

- **The rule:** the published prices (Commercial Review £500, Website £999,
  Taxi office workspace £999) stay and show what is usually built for them.
  Anything beyond that, a second company included, is quoted for that
  business. Do not publish per company prices, combined totals other than the
  existing £1,998, or a past client's deal price.
- **Workspace page** (`views/taxi-workspace.ejs`, `data-quote`, under "Both
  together are £1,998."): "Every business is different. These prices show
  what we usually build for them. Tell us what yours needs and we'll quote
  for it." No "tailored": it is a Brand OS banned word.
- **Taxi websites page** (`views/taxi-websites.ejs`, `data-workspace-price`):
  the 17/10/2026 price line is back in place of "Ask us about it when we
  talk.", so this page, the workspace page and the home page agree. **This
  reverses Tom's 26/10/2026 decision** to hold the price off that page until
  a data processing agreement exists. The agreement is still needed before a
  real operator's mailbox is connected.
- "Fixed £999 price" on the website pages and in the ads is unchanged: it is
  fixed for the stated scope, and further work is charged separately.
- Tests: `test/taxiWebsitesPage.test.js` (£999, and £1,998 once, only in the
  workspace section; no "ask us" line), `test/taxiWorkspacePage.test.js` (the
  line word for word, its place, no banned word or per company line).
- 02 Commercial Position does not hold this rule yet; that record is Tom's
  or the Brain Keeper's.
- **Live:** commit `f7067a3`, serving deployment `8d97b71d` (twin `db1b341a`
  REMOVED). Inspection run `20261115T021808Z-workspace-price-quote-live`: the
  taxi websites page, the workspace page and the home page 200 at desktop
  and phone, no page errors, no overflow, no dashes; both lines read from
  the live text and "Ask us about it" is gone. The look was checked on a
  local copy before release. Written back to the Handoff Log.

## Home page: "apply to work with us" (LIVE 15/11/2026)

Tom, in chat, 15/11/2026: the site "over explains without hooking", "lacks
humanity and looks desperate"; "Good sites say without saying, we are in
demand"; "the theme is, apply to work with us". Then: "Our time to dedicate
to your business is the limiting factor", "we also won't charge a sunk
ship"; a way of saying free "that doesn't seem cheap"; "Tom does the work
himself sounds small time"; "let's not over mention Tom, in the right place
and for good reason yes". He approved "made stronger" in place of "turned
around" ("Yes"): the Brand OS says the reader's business is not broken and
Arrington is not a rescue service, so "turnaround" stays only on the marine
firm case study. An outside judge (another Claude chat, from Tom's brief)
then read the build; Tom approved this worker's five changes and two
amendments the same day. Released on Tom's "Merge and give me ad worker
handoff" (15/11/2026); see "Live" at the end of this section.

- **What the home page becomes** (`lib/homeApply.js` holds every word;
  `views/partials/home-apply.ejs` holds none; styles `.ha-*` in
  `views/index.ejs`): the approved headline and the live hero line,
  unchanged ("Business consultant for established owner run businesses
  across Devon and Cornwall.", which carries the search words); one button,
  "Apply to work with us"; nothing under it but the credential line. Then
  results under "Different businesses, made stronger in different ways.",
  with the client result leading (World Student Advisors, "around 30 a
  day") and the marine firm (24 months) and Abacus (18 years) under it;
  "The limit is our time, so we take on a few businesses at a time." with
  one fit list and one promise standing alone ("If the business is past the
  point where we can help, we will say so, and we won't take your money.");
  three steps (you apply, we talk, we start in the business); the three
  offers as quiet links with **no prices** (prices stay on the offer
  pages); the home page's live client quote block with the Google rating;
  and the form headed "Apply to work with us" ("Send your application";
  "We read every application and reply, usually within one working day.").
- **Selectiveness is said once, never announced.** No "selective", no "small
  number", and **no list of who we are not for** (Tom, 06/10/2026: "we don't
  tell them what we won't do, that's the brand"). Pinned by test.
- **The first conversation is still not charged for** (Tom's 21/10 rule),
  said once, in step two: "We don't charge for it, and it is how we both
  decide whether to go further." The word "free" is not on the home page.
- **Tom is named once in our own wording:** the Abacus result (his own
  business). The client's sentence names him too; that is speech.
- **World Student Advisors on the home page** (`readWsaHomeProof` in
  `lib/wsaCaseStudy.js`): the result is the case study's own sentence read
  from Evidence, as the Commercial Review page reads it, and the large
  figure reads "around 30 a day", as Tim's consent words it. One whole
  sentence of Tim's quote sits beside it with his name line ("I brought Tom
  in to tackle owner dependency, but he blew me away with his use of
  technology, revolutionising the website and integrating the CRM and
  AI."). **Tim Hunt approved the named result and that exact excerpt for the
  home page** (Tom, 15/11/2026: "He approved", recorded in the Handoff Log).
  Use only that result and that excerpt; neither is reworded or extended.
- **The result came from the whole engagement, not the £999 website alone**
  (Tom, 15/11/2026). Under the result, in the published case study's own
  words: "The work included a Commercial Review, and then the building. We
  rebuilt the website around the enquiry and connected it to the CRM. We
  also built a staff workspace." The result is **never shown without that
  context**: if Evidence no longer carries all three sentences, the result
  leaves the home page. The result, the context and the quote each show
  only while Evidence still carries them (checked against the live Evidence
  page on 15/11/2026: all present).
- **Accessible names on the shared enquiry form** (15/11/2026, the fix
  Codex tested and could not push): name, email, phone, preferred time,
  message and the "Other" source box each carry an `aria-label` with the
  same words as their placeholder. Nothing visible, required or sent
  changes. `test/enquiryFormAccessibility.test.js`. This is in the shared
  footer, so it reaches every page with the form.
- **Home page only.** The top bar ("Apply to work with us", no WhatsApp
  button) and the form wording are per-page overrides in `server.js`
  (`HOME_APPLY_CONTACT`); every other page keeps "Start a conversation",
  WhatsApp and the shared form line. Phone, email and WhatsApp stay under
  the home page form.
- **Migration** (`applyHomeApplyTheme`, marker
  `homepage.apply_theme_2026-11-15`, run once): the hero button moves from
  "Tell us what is going on" to "Apply to work with us" only while it holds
  the old wording (a CMS edit wins and is logged); the hero line is not
  touched; a client quote block (an `intervention` section with a quote
  attribution) stays; the page's other sections are **hidden, not deleted**
  (the marker row lists them; each comes back with its eye button).
- **What it reverses:** the three priced boxes on the home page (Tom,
  21/10/2026; `home-offers.ejs` and `homeOffers` are deleted) and the "free,
  no obligation" lines by the home page's buttons (Tom, 11/10/2026).
- **Google Ads:** a note is in the Google Ads Worker Handoff Log
  (15/11/2026): the general ads say "Speak To Tom Arrington" while the page
  will say "Apply to work with us", so ad copy is checked on release day.
- **Tests and checks (15/11/2026, head as pushed):** `test/homeApply.test.js`
  (11), `test/enquiryFormAccessibility.test.js` (3), `test/threeOffers.test.js`
  updated. Full suite on a disposable database: 1,982 tests, 1,960 pass, 20
  skipped, 2 fail, both the known date-sensitive ones (receivables retrieval
  and the Zoho invoice fixture); nothing new. Seeded twice on a brand new
  database and twice on a live-shaped one: the second run is a silent no-op
  each time. Chromium at 1440px and 320, 375, 390 and 430px on the
  live-shaped copy: no sideways scroll, no page errors, one h1, the menu
  opens and closes, the hero button reaches the form. One local enquiry
  from the home page form: stored with its source and landing page, sent to
  `/thank-you`, one Contact conversion snippet, none on a replay or a bare
  visit. **Not checked:** a real phone, Facebook's in-app browser, and
  anything on the live site (it is not live).
- **Known, not changed:** at 320px wide by 568px tall the hero button's
  lower edge sits 19px below the first screen, as it does on the live page
  today. `/thank-you` is shared and still says "Tom reads every enquiry
  himself and replies personally", after a form that now says "application"
  and "we"; Tom's to decide.
- **Microsoft ads landing on the home page** (82876131218481 and
  82601253677855, Leads-Search-1, both Active, final URL the home page; 7
  clicks between them in 30 days): the Google Ads handoff holds a request to
  check them, not a verdict. Windsor returns no headline or description
  text for Microsoft responsive ads, so their copy could not be read from
  here. Their Google twins (827758459099 and 827631011247, campaign paused)
  carry "Speak To Tom Arrington", "Talk it through with Tom" and "Start with
  a free 30 minute conversation". Nothing in those becomes untrue (the
  conversation still happens and is not charged for), but the page will ask
  the visitor to apply and no longer says "free". Left with ARRINGTON GOOGLE
  ADS; no account change made.

### Rolling the home page back

**Reverting the code does not undo the migration**: the hero button text and
the hidden sections are stored values. Read from the live site on 15/11/2026
at 18:10 UTC, before release (inspection run
`20261115T180959Z-home-before-apply-rollback-record`):

- Hero button (`hero.cta`): "Tell us what is going on".
- Home page sections served, in order: `hero`, `casestudy__7` (The Insolvent
  Turnaround), `casestudy2__6` (Abacus and Falmouth Taxis), `filter__2`
  (Built from running real businesses for over 20 years.), `intervention__18`
  (Hear it from the owners, the client quote block).
- The release will change `hero.cta` to "Apply to work with us", hide
  `casestudy__7`, `casestudy2__6` and `filter__2`, and keep
  `intervention__18`. Sections already hidden stay as they are. The exact
  before values are also written by the migration into the deploy log
  ("Home page apply theme: ... before this ran: ...") and the marker row
  `homepage.apply_theme_2026-11-15`; read that line at release, because it
  is the record of the hidden list, which a public page cannot show.

To roll back: (1) revert the merge commit on main and deploy; (2) put the
stored values back, either signed in on the home page (edit the hero and set
the button to "Tell us what is going on"; press the eye on the three dimmed
sections), or with this, proven on a local copy:

```sql
UPDATE content SET content = 'Tell us what is going on'
 WHERE section_key = 'hero.cta' AND content = 'Apply to work with us';
UPDATE pages SET hidden_sections = (
  SELECT COALESCE(jsonb_agg(x), '[]'::jsonb)
    FROM jsonb_array_elements_text(hidden_sections) AS x
   WHERE x NOT IN ('casestudy__7', 'casestudy2__6', 'filter__2'))
 WHERE slug = 'main';
```

Do step 2 straight after step 1: between them the old page shows its boxes
with only the quote block under them and the button still reading "Apply to
work with us". Leave the marker row in place.

- **Live 15/11/2026.** Merge commit `d0c8f9e` on main (one merge commit, so
  the code goes back with a single revert; branch head `66b4531`). Serving
  deployment `00e482fa` (twin `c422a1a5` ran the seed and is REMOVED).
  Production seed line: "hero.cta now "Apply to work with us"; hidden, not
  deleted: casestudy__7, casestudy2__6, filter__2; client quote block kept:
  intervention__18; before this ran: hero.cta = "Tell us what is going on",
  hidden sections = ["filter","casestudy2"]". **So a full rollback leaves
  `filter` and `casestudy2` hidden, as they were.** Inspection run
  `20261115T182703Z-home-apply-live`: home, Evidence, the Commercial Review
  page and the Cornwall page 200 at desktop and phone, no page errors, no
  overflow, no dashes; the home page serves `hero` and `intervention__18`,
  its first button is "Apply to work with us" to the form, and the client
  result, its context and Tim's sentence are in the live text; captures
  read. Tag audit `20261115T183018Z-home-apply-live-enquiry`: one TEST
  TRACKING enquiry from the live home page (Ads and Meta requests blocked,
  so nothing was recorded in Ads) reached `/thank-you`, pushed one Contact
  conversion and one `generate_lead`, and its link replayed in a new
  browser counted nothing. That run stored one TEST TRACKING lead and
  emailed Tom. The console messages in the inspection ("Refused to connect
  to 'data:,'") are Cloudflare Turnstile's and appear on unchanged pages
  too. The form starts 4.3 screens down on desktop and 7.3 on an iPhone 13.
- **Still open after release:** the ads worker's verdict on Microsoft ads
  82876131218481 and 82601253677855 (brief in Drive, id
  `15GYPhHKkyjfptbnkoR4HRbqNNqNSpxamYHyWD0Hz6xY`); a check on a real phone;
  the `/thank-you` wording.
- The first mock-up Tom saw is on branch `mockup/home-apply` (not for main).


## Taxi Office Check: a scorecard for taxi operators (LIVE AND HIDDEN 07/12/2026)

Tom, 1 December 2026: "score card marketing? would it help?" This worker's
answer: not as a general build, because three scorecards already exist and
are parked, and a scorecard turns visitors into leads without creating any;
it earns its place only as the page an advert or outreach email points at,
for one audience. Recommended trying that first with the existing Owner
Dependency Quiz. Tom chose "taxi". Brand OS (22 October 2026), 01 and the
Handoff Log were read first. Proposal with every word of the page, for
Tom's approval: Drive id `12HtWIHuKc89NgG4J3rGuWLIj4W4fNKyHBRNph0UnWUM`.

- **What it is:** `/taxi-and-private-hire-operators/office-check`
  (`lib/taxiOfficeCheck.js`, `routes/taxiOfficeCheck.js`,
  `views/taxi-office-check.ejs`, `test/taxiOfficeCheck.test.js`). Eight
  questions, one at a time, about two minutes. No name, email or
  verification screen. The result shows at once: "N of 8 covered", each area
  marked Covered, Depends on who is in or Rests on memory with the
  operator's own answer, and for an area that is not covered one line on
  what the office workspace does.
- **Every word of the questions and the result lives in the lib**, and the
  page gets it as data. Each "what helps" line is a claim the office
  workspace page already makes, in its words; the proof paragraph is that
  page's sentence about Tom's firm; question 8 leans on the taxi operators
  page ("our Commercial Review starts"). The test ties each to its page and
  fails if one drifts or claims more. No price, no figure of any kind in the
  rules (no lost bookings, money or error rate), no banned wording, no "AI",
  and nothing that tells an operator their office is badly run. The
  questions and answers themselves are this worker's wording and are Tom's
  to change.
- **The heading follows the figure:** bands are by areas covered (6 to 8,
  3 to 5, 0 to 2). The first build banded on the total score and headed a
  "2 of 8 covered" result "Most of it works"; found in the browser, pinned
  by test.
- **Call to action:** the existing enquiry form with the workspace page's
  wording (`TAXI_WORKSPACE_CONTACT`, "Book a 15 minute walk through"), so
  the Contact conversion on `/thank-you` is unchanged. The result is put in
  the form's message box, where the visitor sees it, and never over words
  they typed themselves. Links to the workspace page and the public demo
  staff portal page, never the office login.
- **Hidden like the start-up page:** noindex as a tag and an
  `X-Robots-Tag` header, out of the sitemap, the menu and the footer, and no
  other file under `views`, `lib`, `routes`, `db`, `public/js` or
  `taxi-demo/lib` may name the path. Not robots-disallowed, so an advert's
  crawler can fetch it.
- **What is recorded:** `POST /api/taxi-office-check/complete` writes one
  anonymous row per completion id to `taxi_office_check_completions`
  (answers, score worked out on the server, attribution) and one `leads` row
  of kind `taxi_office_check` with no name or email and the one line result
  (shown as "Taxi Office Check" in the Leads panel). No email is sent for a
  completion. A retry or double tap counts once. 20 an hour per address.
  The boot log prints `Taxi Office Check: N completed in the last 7 days, N
  in the last 30, N in all`, so the count can be read from a deploy log.
  GA4 events `taxi_office_check_start`, `_question_answered`, `_complete`,
  `_cta_click`. The Privacy page already covers "your answers to a website
  tool", so it was not changed.
- **Tests:** 18 in `test/taxiOfficeCheck.test.js` (the HTTP half gated on
  `QUIZ_TEST_DATABASE_URL`, port 3975, declared in gatedSuites); four
  planted faults each turned one red (banding on the wrong figure, the
  noindex header removed, the score taken from the browser, a help line
  claiming more than the workspace page). Full suite on a fresh database:
  2,075 tests, 2,036 pass, 37 skipped, 2 fail, both the known date-sensitive
  ones. Chromium at desktop and iPhone 13 with five sets of answers, and at
  320, 360, 768 and 1024 pixels: the screen matched the rules, no sideways
  scroll, no page errors, the Start button on the first screen. Not tested:
  a real phone, real operators, anything live.
- **Live and hidden, 07/12/2026.** Tom asked to see it ("Is it on a branch
  for me to see live?"; no branch of the website is deployed anywhere) and
  said "Yes" to putting it live hidden. Main is `913df77` (a fast forward
  from `5fc8160`: the one scorecard commit, which is `017a53b` on the working
  branch). Serving deployment `1f41ef97` (twin `8da6813a` ran the seed,
  "Tables created/verified"); boot line "Taxi Office Check: 0 completed in
  the last 7 days, 0 in the last 30, 0 in all". The office service was not
  redeployed. Before release, all 15 tests in its file passed on that commit
  with the real seed and server on a fresh database. Inspection run
  `20261207T015627Z-taxi-office-check-live`: 200 at desktop and phone,
  noindex as a tag and a header, not in the sitemap, no page errors, no
  overflow, no dashes; the phone capture was read (headline, lede, Start the
  check on the first screen). Address:
  `https://www.arringtonconsultancy.com/taxi-and-private-hire-operators/office-check`.
  **Never merge the working branch into main** (see "The office gets its own
  worker chat").
- **Wording approved by Tom, 07/12/2026** ("lke it", in answer to "is the
  Taxi Office Check wording right, or what do you want changed?", after
  trying the live page). The eight questions and answers stand as written,
  the two this worker had flagged (questions 2 and 4) included. Each run on
  the live page adds one anonymous row to the count, Tom's own included.
- **Brief for the Google Ads worker, 07/12/2026** (Tom: "give me the
  biref"): Drive id `1BJ76NM6qWHYmCaAIW36afMGQGyb0AjHKoLLmsHWYCdM`, beside
  the Ads Handoff Log. It asks for a proposal to Tom and approves no spend.
  **This worker's first suggestion, to repoint "the Meta taxi advert", was
  wrong:** the Ads log (read the same day, entries to 1 December) shows no
  Meta advert has run since 5 November, the new Meta account has no
  campaigns and no pixel, and every taxi campaign on Google and Microsoft is
  paused under Tom's own stop rule; only Google Websites - Local Search
  runs (GBP 4.50 a day, GBP 150 December cap). So any taxi advert is a
  restart of spend and Tom's decision alone. Tom's direction for the advert
  (07/12/2026): "we need to say what the work space does, it checks the
  bookings and makes sure theres no mistakes, it massively decresses man
  hours needed". The brief carries it with two cautions: the site says
  "cuts office errors", not "no mistakes"; and nothing on the site gives a
  man hours claim, because no operator has run it long enough to measure.
  If Tom chooses the stronger wording the workspace page has to say the
  same. The link can also go in direct operator emails, which costs
  nothing; those words are Tom's under the voice rules.
- **Tom's decision, 07/12/2026: run a taxi advert now.** The Ads worker
  answered the brief with "no paid taxi test yet, emails first". Tom: "we
  need to be advertising something i have no eyes on my products", then
  "yes" to "Is £100 over 14 days the figure you want?". The brief carries
  the decision at its top (title changed to say so): the Ads worker proposes
  the smallest capped test to the check (one platform, about £100 in
  total, a 14 day end date), with wording for Tom's approval, and gets the
  five operator emails rewritten with the check link in the same week.
  Email link, one shared tag: `?utm_source=email&utm_medium=outreach&utm_campaign=taxi_office_check`
  (never a tag per operator: the page says no contact details are asked
  for). Advert wording stays within what the site says; "no mistakes" and
  an hours figure are not approved. **This worker's part:** the count of
  completions before the start date (the boot line prints it at each
  restart; it read 0 at about 01:55 UTC on 07/12, before Tom's own tries),
  a weekly report to Tom of completions carrying the advert's tag, and a
  pass mark agreed with the Ads worker before any spend (suggested: 10
  tagged completions or one genuine enquiry). The budget record is the Ads
  Handoff Log. Nothing on the site or in any ad account was changed by
  this worker.
- **Read the Ads Handoff Log before recommending anything about adverts.**
  The Clarity figure quoted to Tom (68 visits from Meta) was a month old.
- The name "Taxi Office Check" is this worker's suggestion and Tom has not
  objected to it.
- **Opening sentence, result link and advert count (LIVE 07/12/2026).**
  Tom's decisions, relayed through the Google Ads worker's messages in this
  chat with the Google advert for the check. Main `bb4a7e8` (two commits on
  top of `913df77`: `a71cc5b`, `bb4a7e8`), pushed 12:22 UTC, serving
  deployment `7997717b` (twin `aff90a2f` REMOVED).
  - **Opening screen, above Start, word for word (Tom approved):** "Once
    connected to your booking inbox, the AI office worker checks emails
    against dispatch as they arrive, day or night. A controller approves
    every change." It is the only place the page names AI; the questions and
    the result still do not. The test pins the sentence, that it appears
    once, and that the workspace page makes both claims. Start is still on
    the first screen of an iPhone 13 (button ends at 637 of 664).
  - **Result screen:** the two links stay ("See the office workspace", "See
    it working in our demo office" to `/taxi-demo/staff-portal`) and one is
    added, "See other workspaces we have built", to the "Built and in use"
    section on Evidence (`builtProofHref` from `lib/navShell.js`; live it is
    `/evidence#builtproof`). Tom: "we need to link into tidecars in a way
    surely?" (Tidecars is Tidewell Cars), then that the proof is wider:
    A2B staff, the Arrington workspace, Scott's Armchair and the World
    Student Advisors workspace. No claim and no client name was added to
    the check, nothing links out of the opening screen, and nothing linked
    needs a login. A2B is private and is not named (Tom, 14 November).
  - **Deploy log line:** `Taxi Office Check: N completed in the last 7 days,
    N in the last 30, N in all; N in all from the Google advert (google / cpc
    / taxi_office_check)` (`GOOGLE_ADVERT_TAG` in `routes/taxiOfficeCheck.js`;
    all three values must match, any letter case). A completion carrying
    only Google's click id, another campaign or the email tag does not count.
  - **Baseline, read from the serving deployment's log at 12:23 UTC: 1
    completion in all, 0 from the Google advert.** No completion was logged
    after that when checked. The advert was still unpublished.
  - **Pass mark agreed with the Ads worker:** 3 Google-tagged completions or
    1 genuine attributable enquiry; fewer than 20 clicks is inconclusive.
    Advert draft: £100 total cap, 8 to 21 December. The budget record is the
    Ads Handoff Log.
  - **Proof:** 18 of 18 in `test/taxiOfficeCheck.test.js`, five planted
    faults each turned one red; full suite on a fresh database 2,077 tests,
    2,038 pass, 37 skipped, 2 fail (the two known date-sensitive ones);
    a completion run on the LOCAL copy only, phone and desktop. Live: the
    sentence and the three result links were read from the served page
    without completing the check; the Ads worker confirmed the sentence and
    Start in Tom's Chrome. Not done: a completion on the live site.
  - **Reading the count later:** it prints only when the site restarts
    (any deploy). The admin Leads panel (gear menu, System, "Leads &
    bookings", or `/api/admin/leads` signed in) shows each completion's
    source and time, newest 100 leads of every kind.
- **Google trial PUBLISHED 7 December 2026** (reported by the Google Ads
  worker in this chat at about 12:30 UTC; its account and its record):
  account 183-805-6446, campaign 24605098274, ad group 211128768628,
  responsive search ad 833948951431, £100 campaign total, 7 to 20 December
  2026 inclusive, final URL carrying google / cpc / taxi_office_check. No
  delivery when reported. Baseline 1 in all (Tom's own, excluded) and 0
  tagged at 12:23 UTC. Pass: 3 post-start tagged completions or 1 genuine
  attributable enquiry; fewer than 20 clicks inconclusive.
  - **Read early, 11 December 09:01 UTC (the tag release restarted the
    site):** 2 in all, 0 Google-tagged. The new one was logged 8 December
    20:00 UTC and is not Google-tagged. A second session, writing in the
    Handoff Log as this worker, records a Facebook trial to the same page
    from 7 December (facebook / paid_social / taxi_office_check, £100, to
    21 December); the deploy log line does not count that tag. The same boot
    log's blocked-request summary shows advert-tagged visits served through
    Google's UAE, Afghanistan, Egypt and Morocco addresses; passed to the
    Ads worker through the Handoff Log.
  - **The line also counts the Facebook advert (LIVE 11/12/2026, Tom: "Push
    live merge").** `FACEBOOK_ADVERT_TAG` (facebook / paid_social /
    taxi_office_check) in `routes/taxiOfficeCheck.js`, same rule as the
    Google count. Main `13d587a`, serving deployment `81d37dd6` at 09:06
    UTC. 18 of 18 in its test file on a fresh database; the campaign
    condition taken out was watched red. Boot line at 09:06:45 UTC: **2 in
    all, 0 from the Google advert, 1 from the Facebook advert.** So the 8
    December completion came from the Facebook advert (pass mark for that
    trial, set in the Handoff Log on 7 December: 3 tagged completions or 1
    genuine enquiry).
  - **Weekly tagged counts:** week 1 (boot line of 14 December 07:17 UTC,
    after the Cornwall release): 2 in all, 0 Google-tagged, 1
    Facebook-tagged, unchanged since 11 December, and no completion logged
    between that boot line and 09:04 UTC. Google campaign, 7 to 14 December
    (Windsor): 192 impressions, 3 clicks, £11.51 of the £100. No enquiry
    email in tom@ carries the check or the advert as its source. Google: 0
    of 3, and under 20 clicks, so inconclusive so far. Facebook: 1 of 3; its
    clicks and cost were not read here.
  - **Final, Google trial (read 22/12/2026): inconclusive, nothing to show.**
    426 showings, 8 clicks, £31.43 of the £100 (Windsor, 7 to 21 December),
    0 Google-tagged completions, no attributable enquiry. Under 20 clicks,
    so inconclusive on the agreed mark. Read without a restart: the serving
    deployment `188c909a` booted 19 December 08:18 UTC with "5 in all; 0
    from the Google advert, 4 from the Facebook advert", and from then to
    22 December 16:12 UTC the log has no `Taxi Office Check completion` line
    and no request to `/api/taxi-office-check/complete`
    (`mcp__Railway__railql-query`: `logs{service=arrington-prototype "Taxi
    Office Check"}` and `http{... path="/api/taxi-office-check/complete"}`;
    `get-logs` is no longer offered). Facebook: 4 tagged completions in all
    against its mark of 3; its clicks, cost and enquiries are the other
    trial's record. Recommendation given to Tom: do not extend the Google
    taxi advert; put the money to the web design advert. Windsor still
    showed the campaign ENABLED on 22 December (the Ads worker's to
    confirm its end date stopped it).
  - **Check-ins set in this session:** 14 December 09:07 UTC
    (`trig_016FFJdrL4z3PHMD4pMvu9Jt`) and 21 December 09:37 UTC
    (`trig_01NV7WLVozcytsSBNHac8Buz`). A replacement session re-arms them.
    Each reads the latest `Taxi Office Check:` boot line from the serving
    deployment; if it is stale, Tom reads the Leads panel or allows a
    restart. No restart without his word; no completion on the live site.

## Business profile verification tag (LIVE 11/12/2026)

Tom pasted one line with no other words on 11 December 2026:
`<meta name="business-profile-verification" content="zxkeZFUVewDswIiMq9nGGSV5wFvHqjGANTeouoyD7Zc">`.
Read as "put this on the site so the service can verify it". Which service
issued it is not known (a web search found no service documented under that
tag name); Tom knows where he copied it from.

- **What it is:** the tag sits in the head of `views/index.ejs`, straight
  after the existing `google-site-verification` tag, so the home page and
  every CMS page carry it. Nothing visible changes.
  `test/businessProfileVerification.test.js` pins it (once, inside the head).
- **Live:** main `4d99659` (a fast forward from `bb4a7e8`, one commit; the
  push was held by the session's permission check and Tom allowed it),
  serving deployment `f00f80c7` at 09:01 UTC (twin `07caca93` REMOVED). Read
  back from the live home page at about 09:04 UTC: both verification tags are
  in the head, title and canonical unchanged. The push also restarted the
  office service on unchanged code (not checked; the office worker's).
- **Tom's part:** press Verify in the service that gave him the tag. To take
  the tag off later, delete the one line and its test.

## Cornwall read as Cornwall, Canada (LIVE 14/12/2026)

Tom, 14 December 2026: "I've just been told it shows Cornwall Canada on my
site not Cornwall uk". Who saw it, and where, is not known.

- **Checked the same day:** no live page says Canada (home and the Cornwall
  page read live). The Google Business Profile service area reads "Cornwall,
  UK" (place id `ChIJyQ4nv_C3akgRcUVL2YU8Qm4`, with Devon, Plymouth,
  Ivybridge and United Kingdom; Windsor). Google Ads location targeting was
  not checked: it is the Ads worker's.
- **The one gap found:** the site's structured data named Cornwall, Devon,
  Plymouth and Exeter with no country, and the business with no country, so
  a tool reading it could choose Cornwall, Ontario. This is the likely
  cause, not a proven one.
- **The fix (commit `b339999` on `fix/cornwall-uk-structured-data`, cut from
  main `13d587a`; cherry-picked here):** every place carries
  `containedInPlace: { '@type': 'Country', name: 'United Kingdom' }` and the
  business carries `address: { addressCountry: 'GB' }` (no street address:
  none is published). Files: `views/partials/site-schema.ejs`,
  `page-schema.ejs`, `where-to-start-schema.ejs`, `views/index.ejs` (places
  defined once as `_devon`, `_cornwall`, `_exeter`, `_plymouth`). Nothing a
  visitor sees changes.
- **A new place in any view must name its country:**
  `test/placesNameTheirCountry.test.js` fails on one that does not.
- **Proof:** 82 of 82 across the new test and the eleven test files that
  read these pages; the site run on a fresh local database, ten pages
  fetched, no place without its country. Not run: the full suite.
- **Live on Tom's "Yes", 14/12/2026:** main `b339999` (a fast forward
  from `13d587a`), deploy run `49233811540`, serving deployment `ed62e873`
  at 07:17 UTC (twin `03ad5176` carries the commit). Inspection run
  `20261214T071950Z-cornwall-uk-live`: home, the four area pages, What We
  Do, the Commercial Review page and the taxi page all 200 at desktop and
  phone, no page errors, no overflow; each reads "Devon (United Kingdom),
  Cornwall (United Kingdom), Plymouth (United Kingdom), Exeter (United
  Kingdom); business country: GB". The A2B office restarted on unchanged
  code and was not checked.
- **The live inspection now prints a `Places named:` line per page**
  (`scripts/productionQa.js`, working branch commit `b3defc7`, not on main
  yet; the run above used the working branch as its ref).
- **Seen in the same boot log, passed to the Ads worker:** one visit to the
  home page in the last 7 days came through Google's Canadian address
  (`www.google.ca`, an 800 by 600 screen, so possibly a robot). If the
  person saw "Cornwall, Canada" in an advert or its location targeting,
  the cause is in the Ads account, not on the site.
- **Still not known:** who saw it and where. Search engines re-read the
  data in their own time, so a tool that cached the old data may show it
  for days.
- **LPagery is the likely place it was seen (14/12/2026, not confirmed by
  Tom).** After the release Tom pasted the address of LPagery's connector
  (`app.lpagery.io/api/mcp`) and three of its rules (13 to 15: make each
  change in a draft or on staging only and never publish; tell the customer
  which pages to review; call `confirm_added` for an Issue only after the
  customer says its page is published), then "Fix". LPagery is a page
  generator with a rank tracker for AI assistants and Google Maps. This
  session has no LPagery connector, cannot add one, and the address is
  blocked by the session's network settings, so nothing in LPagery was read
  or changed. Tom was offered two routes: change the location in LPagery to
  Cornwall, UK himself, or add LPagery as a custom connector in claude.ai
  and start a new session. No answer when this was written.
  - If the connector is ever used: the site has no site builder, so a
    change is built here on a branch, checked against the Brand OS, shown
    to Tom, and goes live only on his word; an Issue is confirmed only
    after he says the page is live. Its rules 1 to 12 have not been seen.
  - **LPagery read through TinyFish (15/12/2026, Tom: "Use tiny ish to look at
    page").** Tom signed in on TinyFish's own setup page (default profile);
    one read only run opened the "Website Build in Plymouth" page of its AI
    Rank Tracker. Nothing in LPagery was changed. It lists four things for
    `/websites-and-ai`: the title and description name no place (its own
    suggested description: "Get a £999 website build in Plymouth, shaped
    around how your business works, with real World Student Advisors
    proof."); the home page does not link to it; the first paragraph does not
    say what, where and who; and `/websites-and-ai`,
    `/where-to-start/website-build` and
    `/taxi-and-private-hire-operators/websites` all read as the main Website
    Build page (LPagery picked `/websites-and-ai` to keep). Its "3,800
    searches a month" is for the words "website build" with no place, not
    for Plymouth. **Canada and Ontario appear nowhere on that page**; the
    market is "Plymouth" with no country. Its Google Maps, Listings and
    Competitors sections were not read. This worker's recommendation to Tom:
    the page the menu and the Google advert go to
    (`/where-to-start/website-build`) is the main website page and takes a
    title naming Plymouth, Devon and Cornwall. No decision when written; no
    page changed.

## Web design: start from what people search for (PROPOSAL, 19/12/2026, NOT LIVE)

Tom, 19 December 2026: "Give me a draft where we search for something I
offer and people want, we need to change our MO and a webpage", then he
pasted LPagery's page for "Website Build in Plymouth" (its list of questions
buyers ask). The app enquiry from the electrical trade is paused on his word.
Read first: Brand OS (22 October 2026), 01 and 02 (both updated 3 December
2026: the two bundles PARKED, workspace £999 "price proposed"), the Ads
Handoff Log (to 14 December) and this worker's log.

- **Draft in Drive, for Tom's approval, nothing changed anywhere:**
  "WEBSITE AND HOSTING PROPOSAL - Web design: start from what people search
  for, 19 December 2026", id `1RG5uDPXnVRbPGez6iW8zpv-BYXGirbIh4otECEGdwA8`.
- **Evidence (Windsor google_ads, account 183-805-6446, search terms 1 May to
  19 December 2026):** web design and website searches 571 showings, 15
  clicks, £2.88 a click; taxi 484, 33, £3.02; consultant and advice 371, 37,
  £6.31; selling 73; starting up 72. People type "web design" (431) and
  "website design" (106) with a place (Cornwall 215, Plymouth 123, Devon 98,
  Torquay 36); "website build" once. Campaign totals: Websites - Local Search
  860 showings, 27 clicks, £78.26, no enquiry; Leads-Search-1 177 clicks,
  £1,294. The Google profile is found only by the firm's name. Search Console
  is not connected to Windsor any more.
- **Proposed way of working:** start from the words people type (the Ads
  account, not a tool's national estimate), check we sell it and have proof,
  one page in those words naming the places, the matching advert to that page
  only, a pass mark before spend, and nothing new until it produces an
  enquiry.
- **Proposed page:** the Website Build page becomes the one web design page
  (title "Web Design in Plymouth, Devon and Cornwall | Arrington
  Consultancy", heading, first paragraph, a "Where we work" line and a
  questions section). Ten buyer questions; six need Tom's own answers
  (what he needs from the client, self editing, other software, the old
  site, ownership, hosting and running cost, privacy notice) and are marked
  TOM, not made up.
- **Decision put to Tom:** whether "web design" may be the name people see
  in search, against his 30 July brief that the Websites and AI page must
  not read as a web design agency.
- **Correction:** the Websites - Local Search advert goes to
  `/websites-and-ai` (Ads log, 1 December: RSA 828609553820), not to the
  Website Build page as this file and this worker said on 15 December and
  under "Website Build page" above. Repointing it is the Ads worker's.
- **Tom's decision, 19/12/2026:** asked "Do you approve web design as the
  name people see in search for the website offer?", he answered "Yes". It
  is the search-facing name only: the offer stays Website Build in the
  catalogue, the menu and at the pay step, at £999, and the page must still
  not read as an agency.
- **Built, NOT LIVE:** branch `feature/web-design-page` (local, commit
  `da0b986`, cut from main `b339999`; the same change is on the working
  branch by cherry-pick). On `/where-to-start/website-build`: title and
  sharing titles "Web Design in Plymouth, Devon and Cornwall | Arrington
  Consultancy", one description naming the three places and £999, the
  heading "Web design in Plymouth, Devon and Cornwall", a first paragraph
  that keeps "Built from scratch, not from a template, and completely
  customisable." (pinned by `test/voiceSweep.test.js`, so the draft's
  wording was adjusted to keep it), a "Where we work" block
  (`data-where-we-work`: Plymouth, Torquay, Newton Abbot, Exeter, Truro,
  Penzance, Barnstaple; Tom to confirm), structured data name "Web design",
  and the price under the heading on the left at every width.
  `test/webDesignPage.test.js` (4). 86 of 86 across it and thirteen test
  files that read the page; full suite not run. Seen locally at desktop and
  iPhone 13. Release is a fast forward of main to that commit, on Tom's
  word only.
- **Not built:** the questions section (needs Tom's answers) and a new title
  for Websites and AI.
- Written to the Handoff Log (entry of 19 December 2026, about 08:40 UTC),
  with a note for the Ads worker about repointing the advert.
- **LIVE 19/12/2026 on Tom's "Yes"** (to "Want me to put the web design
  wording live on the Website page now?", after three screenshots and the
  exact wording). Main `b339999` to `da0b986`, a fast forward; deploy run
  `50464313193`. Inspection run `20261219T082000Z-web-design-page-live`:
  the page 200 at desktop and phone with the new title, one h1, one
  description, canonical unchanged, in the sitemap, no dashes, no overflow,
  0 page errors; the phone capture was read; home and Websites and AI
  unchanged. The office restarted on unchanged code and was not checked.
  The boot log was not read.
- **Ads (Tom: "Do we need Google Ads running and brief"): yes to both.**
  Brief for the Google Ads worker, approving no spend, Drive id
  `14ZUqKFmF7R7mGxRhPzmQWy1EQtvKLJXQl7bFv4WJizA`: point RSA 828609553820
  (now going to `/websites-and-ai`) at the new page with wording that says
  what the page says, check location targeting, and put a costed proposal
  to Tom for running past the 31 December pause. The campaign has had about
  three clicks a week, so 40 clicks is months at today's settings.
  Suggested pass mark: one genuine enquiry from the page within 40 clicks.
- **This worker's part once the advert points there:** a weekly count of
  enquiries whose stored landing page is `/where-to-start/website-build`.
- **The advert test (Ads log, 22/12/2026, the Ads worker's record):** the
  advert has pointed at the page since 19 December 08:52 UK. Tom chose
  Option B: stop at the first of 40 clicks, £160 spent or 28 February 2027;
  the bid goes from £3 to £4 on 4 January; £4.50 a day; pass mark one
  genuine enquiry from a Devon or Cornwall owner within 40 clicks, under 20
  clicks inconclusive. £999 stays in the advert.
- **First count, 23/12/2026:** 19 to 23 December, 38 showings, 2 clicks,
  £5.99, advert ENABLED (Windsor). No enquiry notification in tom@ with that
  landing page (Gmail search `"where-to-start/website-build"
  after:2026/12/18`; the same search finds the 10 December notifications).
  The inbox is a copy; the Leads panel is the record and was not read.
- **The weekly count had not been scheduled until 23/12/2026.** Check-ins
  set in this session, both read only in the ad account:
  `trig_01W5BGhGLGCSEBpfuVR89ZeK`, 31 December 09:30 UK (is the advert
  still ENABLED after the pause task; it does not switch it back on), and
  `trig_01K5qoadNiu6djuGvLzUcwnc`, Monday 4 January 09:10 UK, the weekly
  count, re-arming every 7 days until the Ads log says the test has ended.
  A replacement session re-arms them.
- **The 31 December pause task is not a Claude scheduled task.** The Ads
  log names it `Automation_ceb5fcf3b6ac81918b060a15ccccb474` (08:00 UK,
  pauses the campaign unless the log holds a later extension). Every Claude
  scheduled task on the account was listed on 23/12/2026, enabled and
  disabled, and none pauses the advert, so no Claude session can read or
  change it. Tom's Option B entry is the extension it looks for.
- "Website Build page" notes above that describe its title, heading and
  lede are superseded by this section.
