'use strict';

// Adding many members of staff at once (Tom, 16 November 2026, built 29
// November 2026: "we will need to bulk upload users, there's a lot of
// staff"). The owner pastes one person per line: name, level, company. This
// file reads that list and decides nothing else. It is pure: no database, no
// clock, so every rule here is tested without either.
//
// The rules, each one deliberate:
//   - One line that cannot be read adds nobody. The owner fixes the list and
//     sends it again, so a list is never half in.
//   - A username is first.last from the name. A name that would give a
//     username already in use is refused, never given a number on the end:
//     pasting the same list twice must not make a second login for everyone.
//   - A level or a company that is not recognised is refused in words. It is
//     never guessed, because a wrong guess is a manager who should have been
//     an operator, or someone seeing a company they should not.
//   - The temporary password is made here, shown to the owner once, and each
//     person chooses their own at first sign in. Letters only, with none that
//     look alike, so it can be read off a sheet and typed on a phone.

const crypto = require('crypto');

const MAX_PEOPLE = 200;
const LEVELS = new Map([
  ['operator', 'operator'], ['operators', 'operator'], ['op', 'operator'], ['staff', 'operator'], ['controller', 'operator'],
  ['dispatcher', 'operator'], ['call taker', 'operator'], ['telephonist', 'operator'], ['office staff', 'operator'],
  ['manager', 'manager'], ['managers', 'manager'], ['mgr', 'manager'], ['office manager', 'manager'], ['operations manager', 'manager'],
  ['owner', 'owner'], ['owners', 'owner']
]);
const EVERY = new Set(['all', 'all companies', 'every', 'every company', 'everything', 'any', 'both']);
// No l, i or o: on a printed sheet they are read as 1 and 0.
const LETTERS = 'abcdefghjkmnpqrstuvwxyz';

const plain = (s) => String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const squash = (s) => plain(s).replace(/[^a-z0-9]+/g, ' ').trim();

function usernameFor(name) {
  // A double-barrelled surname keeps its dash: "zoe.smith-jones".
  const parts = plain(name).replace(/['’.]/g, '').split(/\s+/).map((x) => x.replace(/[^a-z0-9-]+/g, '').replace(/^-+|-+$/g, '')).filter(Boolean);
  if (!parts.length) return '';
  const made = parts.length === 1 ? parts[0] : `${parts[0]}.${parts[parts.length - 1]}`;
  return made.slice(0, 40);
}

function temporaryPassword(random = crypto.randomInt) {
  let out = '';
  for (let i = 0; i < 12; i += 1) out += LETTERS[random(LETTERS.length)];
  return out;
}

// Which company a word names. The id ("abacus"), the whole name, or a word
// of the name that only one company has ("Coastline").
function companyFor(word, brands) {
  const w = squash(word);
  if (!w) return { none: true };
  if (EVERY.has(w)) return { brand: '' };
  const hits = brands.filter((b) => {
    const id = squash(b.id);
    const name = squash(b.name);
    const words = name.split(' ');
    return w === id || w === name || w.split(' ').every((x) => words.includes(x)) || (w.length >= 3 && name.includes(w));
  });
  if (hits.length === 1) return { brand: hits[0].id };
  if (hits.length > 1) return { many: hits.map((b) => b.name) };
  return { none: true };
}

// A line's cells. Commas or tabs when it has them. A line copied out of a
// PDF often has neither ("Jo Bloggs Manager Coastline"), so a level or a
// company is taken off the end while at least two words of name are left.
function cellsOf(raw, brands) {
  if (raw.includes('\t')) return raw.split('\t').map((c) => c.trim());
  if (raw.includes(',')) return raw.split(',').map((c) => c.trim());
  const words = raw.trim().split(/\s+/);
  const tail = [];
  for (let round = 0; round < 2; round += 1) {
    let took = false;
    for (let n = Math.min(5, words.length - 2); n >= 1 && !took; n -= 1) {
      const end = words.slice(-n).join(' ');
      const c = companyFor(end, brands);
      if (LEVELS.has(squash(end)) || EVERY.has(squash(end)) || c.brand) {
        tail.unshift(end);
        words.splice(-n, n);
        took = true;
      }
    }
    if (!took) break;
  }
  return [words.join(' '), ...tail];
}

// text: what the owner pasted. brands: the firm's companies. existing: the
// users already in the office ({ username, display_name }).
function readList(text, { brands = [], existing = [] } = {}) {
  const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
  const people = [];
  const problems = [];
  const taken = new Map(existing.map((u) => [String(u.username || '').toLowerCase(), u]));
  const inList = new Map();
  let first = true;

  lines.forEach((raw, i) => {
    const n = i + 1;
    if (!raw.trim()) return;
    const cells = cellsOf(raw, brands);
    // A heading row copied from a spreadsheet is not a person.
    if (first && /^(full )?name$/i.test(cells[0])) { first = false; return; }
    first = false;
    const name = cells[0].replace(/\s+/g, ' ');
    const say = (what) => problems.push({ line: n, text: raw.trim().slice(0, 120), what });
    if (!name) return say('There is no name at the start of this line.');
    if (name.length > 120) return say('The name is too long.');
    const username = usernameFor(name);
    if (!/^[a-z0-9][a-z0-9._-]{1,39}$/.test(username)) return say(`A username cannot be made from "${name}". Give a first name and a surname.`);

    let role = '';
    let brand = null;
    for (const cell of cells.slice(1)) {
      if (!cell) continue;
      const level = LEVELS.get(squash(cell));
      if (level) {
        if (role && role !== level) return say(`This line gives two levels, "${role}" and "${level}".`);
        role = level;
        continue;
      }
      const c = companyFor(cell, brands);
      if (c.many) return say(`"${cell}" could be ${c.many.join(' or ')}. Write the company out.`);
      if (c.none) {
        const companies = brands.length > 1 ? `, or a company (${brands.map((b) => b.name).join(', ')}, or all)` : '';
        return say(`"${cell}" is not a level (operator, manager, owner)${companies}.`);
      }
      if (brand !== null && brand !== c.brand) return say('This line gives two companies.');
      brand = c.brand;
    }
    role = role || 'operator';
    // The owner sees every company whatever is written beside the name.
    const sees = role === 'owner' || brands.length < 2 ? '' : (brand || '');

    const has = taken.get(username);
    if (has) return say(`${name} would be "${username}", and ${has.display_name || 'someone'} already has that login. If this is the same person, take the line out. If not, add a middle initial.`);
    const twin = inList.get(username);
    if (twin) return say(`${name} would be "${username}", the same as line ${twin}. Add a middle initial to one of them.`);
    inList.set(username, n);
    people.push({ line: n, name, username, role, brand: sees });
  });

  if (!people.length && !problems.length) problems.push({ line: 0, text: '', what: 'The list is empty. Put one person on each line.' });
  if (people.length > MAX_PEOPLE) problems.push({ line: 0, text: '', what: `That is ${people.length} people. Add ${MAX_PEOPLE} at most in one go.` });
  return { people, problems };
}

// The list as lines the owner can read and correct, one person on each.
function asLines(rows) {
  return rows.map((r) => [r.name, r.level, r.company].map((x) => String(x || '').replace(/[,\t\r\n]+/g, ' ').trim()).filter(Boolean).join(', ')).filter(Boolean).join('\n');
}

module.exports = { readList, asLines, usernameFor, temporaryPassword, companyFor, MAX_PEOPLE, LETTERS };
