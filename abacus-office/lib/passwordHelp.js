'use strict';

// A forgotten password (Tom, 29 November 2026: "We need a forget password
// button that tells them to escalate to a manager, then the manager needs to
// be notified"). The sign-in page takes a username and tells a manager. A
// manager gives a new one-off password in person or by phone, and the
// person chooses their own at next sign in. Nothing is emailed to the
// person, and the button changes no password on its own.
//
// Who may give whom a new password. Pure, so it is tested without a server.
//   - The owner gives one to anybody but themselves.
//   - A manager gives one to operators: any operator if the manager sees
//     every company, otherwise only operators set to the manager's company.
//     Giving a password is the same as being able to sign in as that
//     person, so a manager of one company must not reach an operator who
//     sees another's.
//   - A manager's own forgotten password is the owner's to give.
//   - The owner's is reset from the server, by Arrington, never on screen.

const OPEN_HOURS = 24;

function canGive(helper, target) {
  if (!helper || !target || helper.active === false || target.active === false) return false;
  if (helper.id === target.id || target.role === 'owner') return false;
  if (helper.role === 'owner') return true;
  if (helper.role !== 'manager' || target.role !== 'operator') return false;
  return !helper.brand || helper.brand === (target.brand || '');
}

// The requests a person can deal with, from every open one.
function forHelper(helper, requests) {
  return (requests || []).filter((r) => canGive(helper, { id: r.user_id, role: r.role, brand: r.brand, active: r.active }));
}

module.exports = { canGive, forHelper, OPEN_HOURS };
