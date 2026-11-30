'use strict';

// Cars coming up for MOT and plate renewal, on the Council page (Tom, 30
// November 2026: "a list of cars coming up for test and mot ... car 232,
// MOT due in 32 days and Plates due in 34").
//
// The real dates are to come from iCabbi once it is connected. Until then
// the office holds no fleet at all, and this file can show EXAMPLE cars so
// the layout can be seen. They are made up, are labelled as examples on the
// page, are never given to the AI, and are shown only where the server
// says so (ABACUS_OFFICE_FLEET=example). With nothing set there is no list.
//
// Pure: no database, no clock of its own. Days are counted in whole
// calendar days from the date it is given.

const DAY = 24 * 60 * 60 * 1000;
const at = (ymd) => new Date(`${ymd}T12:00:00Z`);
const plus = (ymd, days) => new Date(at(ymd).getTime() + days * DAY).toISOString().slice(0, 10);
const daysTo = (today, ymd) => Math.round((at(ymd).getTime() - at(today).getTime()) / DAY);

// Where the fleet comes from on this server: 'example' or '' (none).
function sourceOf(env = process.env) {
  return String(env.ABACUS_OFFICE_FLEET || '').trim().toLowerCase() === 'example' ? 'example' : '';
}

// Made-up cars. motIn: days from today to the MOT. gap: days from the MOT
// to the plate renewal. The numbers are fixed so the list reads the same
// every day; the dates move with today.
// Ten cars, numbered inside the firm's own range (its cars run up to 350).
// A car comes onto the list 28 days before its MOT, so none is further off
// than that, and every MOT falls before its plate date.
const EXAMPLE = [
  [118, -2, 3, 'Saloon'], [61, 2, 1, 'Estate'], [215, 5, 2, 'Saloon'], [330, 8, 4, 'Wheelchair accessible'], [144, 11, 1, 'Saloon'],
  [27, 13, 2, '8 seater'], [289, 17, 3, 'Saloon'], [232, 21, 2, 'Saloon'], [77, 24, 3, 'Estate'], [304, 27, 5, '6 seater']
];
function exampleFleet(today, brands = []) {
  const ids = brands.map((b) => b.id);
  return EXAMPLE.map(([number, motIn, gap, type], i) => ({
    number: String(number), type, brand: ids.length ? ids[i % ids.length] : '',
    mot_due: plus(today, motIn), plate_due: plus(today, motIn + gap), example: true
  }));
}

// How soon, for the colour (Tom, 30 November 2026): red when it is under 7
// days or overdue, yellow when it is under 14, plain otherwise.
function urgency(days) {
  if (days < 0) return { key: 'bad', label: 'Overdue' };
  if (days < 7) return { key: 'bad', label: 'Under 7 days' };
  if (days < 14) return { key: 'warn', label: 'Under 14 days' };
  return { key: 'soon', label: 'Coming up' };
}
function inWords(days) {
  if (days < 0) return days === -1 ? 'was due yesterday' : `was due ${-days} days ago`;
  if (days === 0) return 'due today';
  return days === 1 ? 'due tomorrow' : `due in ${days} days`;
}

// The cars whose MOT is due inside the window (28 days) or overdue, the
// nearest MOT at the top. Each car is coloured by its MOT, and each line
// by its own date. brand: one company's, or '' for every company.
const WINDOW_DAYS = 28;
function comingUp(vehicles, today, { days = WINDOW_DAYS, brand = '' } = {}) {
  return (vehicles || [])
    .filter((v) => !brand || v.brand === brand)
    .map((v) => {
      const mot = daysTo(today, v.mot_due);
      const plate = daysTo(today, v.plate_due);
      const soonest = Math.min(mot, plate);
      return { ...v, motDays: mot, plateDays: plate, soonest, motWords: inWords(mot), plateWords: inWords(plate), urgency: urgency(mot), motUrgency: urgency(mot).key, plateUrgency: urgency(plate).key };
    })
    .filter((v) => v.motDays <= days)
    .sort((a, b) => a.motDays - b.motDays || Number(a.number) - Number(b.number));
}

module.exports = { sourceOf, exampleFleet, comingUp, urgency, inWords, daysTo, WINDOW_DAYS };
