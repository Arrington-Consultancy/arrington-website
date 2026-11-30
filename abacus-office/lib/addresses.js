'use strict';

// Where staff can use the office from (Tom, 29 November 2026: "Can we lock
// this so it only works from fixed IP addresses?"). The owner lists each
// office's internet address against its company. This file decides who is
// held to a list and whether an address is on it. It is pure: no database,
// no request, so every rule is tested without either.
//
// The rules, each one deliberate:
//   - Only operators are held to a list. The owner and managers work from
//     anywhere, so a wrong or changed address can always be put right by
//     someone who can still get in.
//   - A company with no address listed is not locked. Nothing changes for
//     its staff until its first address is added.
//   - An operator set to one company must be at one of that company's
//     addresses. An operator who sees every company must be at an address
//     on any company's list, as soon as any company has one; otherwise a
//     locked company's emails could be read from anywhere by them.
//   - An address the office cannot read, or one that is not a public
//     internet address, is never on a list. Being unsure counts as away.
//   - An IPv6 address is matched on its first half (the /64). Every device
//     on one office line shares that half and changes the rest by the hour.

const net = require('net');

function tidy(raw) {
  let s = String(raw || '').trim().toLowerCase();
  if (s.startsWith('[')) s = s.replace(/^\[([^\]]+)\](:\d+)?$/, '$1');
  s = s.replace(/%.*$/, '').replace(/\/(64|32)$/, '');
  if (/^\d+\.\d+\.\d+\.\d+:\d+$/.test(s)) s = s.replace(/:\d+$/, '');
  return s;
}

// The eight groups of an IPv6 address, written out, or null.
function groups6(ip) {
  if (net.isIP(ip) !== 6) return null;
  let s = ip;
  const tail4 = /^(.*:)(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(s);
  if (tail4) s = `${tail4[1]}${((Number(tail4[2]) << 8) | Number(tail4[3])).toString(16)}:${((Number(tail4[4]) << 8) | Number(tail4[5])).toString(16)}`;
  const halves = s.split('::');
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(':') : [];
  const tail = halves.length === 2 ? (halves[1] ? halves[1].split(':') : []) : null;
  const parts = tail === null ? head : [...head, ...Array(Math.max(0, 8 - head.length - tail.length)).fill('0'), ...tail];
  if (parts.length !== 8) return null;
  return parts.map((x) => parseInt(x, 16).toString(16));
}

// The form an address is kept and compared in. '' when it is not one.
function keyOf(raw) {
  const s = tidy(raw);
  if (net.isIP(s) === 4) return s.split('.').map((x) => String(Number(x))).join('.');
  const g = groups6(s);
  if (!g) return '';
  // An IPv4 address written the IPv6 way (::ffff:81.2.69.160).
  if (g.slice(0, 5).every((x) => x === '0') && g[5] === 'ffff') {
    const a = parseInt(g[6], 16); const b = parseInt(g[7], 16);
    return `${a >> 8}.${a & 255}.${b >> 8}.${b & 255}`;
  }
  return `${g.slice(0, 4).join(':')}::/64`;
}

// A public internet address: not one from inside a building or a data
// centre. If the office ever saw an inside address for everyone, listing it
// would let everyone in, so those are refused.
function isPublic(key) {
  if (!key) return false;
  if (!key.includes(':')) {
    const [a, b] = key.split('.').map(Number);
    if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
    if (a === 100 && b >= 64 && b <= 127) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && b === 168) return false;
    return true;
  }
  const first = parseInt(key.split(':')[0] || '0', 16);
  if (first === 0) return false; // ::, ::1 and the like
  if ((first & 0xfe00) === 0xfc00) return false; // fc00::/7, inside addresses
  if ((first & 0xffc0) === 0xfe80) return false; // fe80::/10, one cable only
  return true;
}

// What the owner typed, as a key to keep, or why not.
function parseEntry(input) {
  const key = keyOf(input);
  if (!key) return { error: 'That is not an internet address. It looks like 81.2.69.160.' };
  if (!isPublic(key)) return { error: `${key} is an address from inside a building, not the office's address on the internet. Open Settings on a computer in that office and use the address shown there.` };
  return { key };
}

// Who is held to the firm's own offices. The owner never is, so there is
// always somebody who can put a wrong list right. Anyone else is held or
// free as the owner set it for that one person (Tom, 30 November 2026: "an
// individual choice"); where nothing is set, operators are held and
// managers are not.
function isHeld(user) {
  if (!user || user.role === 'owner') return false;
  if (user.held === true) return true;
  if (user.held === false) return false;
  return user.role === 'operator';
}

// user: the signed-in person. address: where the request came from. list:
// every listed address ({ brand, address }). brands: the firm's companies.
// devices: every approved device ({ id, kind, brand, user_id, token_hash });
// an office device is a shared computer any held person of that company may
// use, a person's device is theirs alone. deviceHash: the hash of the token
// this browser carries, '' when it carries none.
//
// A company is locked once it has a listed address or an approved office
// computer. A held person of a locked company gets in from a listed
// address, from one of the company's office computers, or from a device
// approved for them. A person's own device never locks anybody: it only
// counts once the company is locked.
function check({ user, address, list = [], brands = [], devices = [], deviceHash = '' }) {
  const key = keyOf(address);
  if (!isHeld(user)) return { locked: false, allowed: true, key };
  const known = new Set(brands.map((b) => b.id));
  const many = known.size > 1;
  const live = many ? list.filter((a) => known.has(a.brand)) : list;
  const offices = devices.filter((d) => d.kind === 'office' && (!many || known.has(d.brand)));
  const oneCompany = many && user.brand && known.has(user.brand) ? user.brand : '';
  const mine = oneCompany ? live.filter((a) => a.brand === oneCompany) : live;
  const myOffices = oneCompany ? offices.filter((d) => d.brand === oneCompany) : offices;
  if (!mine.length && !myOffices.length) return { locked: false, allowed: true, key };
  const out = { locked: true, allowed: false, key, company: oneCompany, byAddress: mine.length > 0, byDevice: myOffices.length > 0 };
  if (isPublic(key) && mine.some((a) => a.address === key)) return { ...out, allowed: true, via: 'address' };
  const token = /^[0-9a-f]{64}$/.test(String(deviceHash || '')) ? deviceHash : '';
  if (token) {
    const office = myOffices.find((d) => d.token_hash === token);
    if (office) return { ...out, allowed: true, via: 'office', deviceId: office.id };
    const own = devices.find((d) => d.kind === 'person' && user.id != null && d.user_id === user.id && d.token_hash === token);
    if (own) return { ...out, allowed: true, via: 'person', deviceId: own.id };
  }
  return out;
}

// How many active held people each company's list holds, for the owner to
// see before adding the first address or computer. every: held people who
// see every company.
function heldCounts(users, brands = []) {
  const known = new Set(brands.map((b) => b.id));
  const many = known.size > 1;
  const out = { every: 0, byBrand: {} };
  for (const u of users || []) {
    if (!isHeld(u) || u.active === false) continue;
    if (many && u.brand && known.has(u.brand)) out.byBrand[u.brand] = (out.byBrand[u.brand] || 0) + 1;
    else out.every += 1;
  }
  return out;
}

module.exports = { keyOf, isPublic, parseEntry, check, heldCounts, isHeld };
