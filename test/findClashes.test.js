const test = require('node:test');
const assert = require('node:assert');
const { findClashes } = require('../src/findClashes');

const at = (room, day, startHour, endHour) =>
  ({ room, day, start: startHour * 60, end: endHour * 60 });

test('no sessions returns an empty list', () => {
  assert.deepStrictEqual(findClashes([]), []);
});

test('two overlapping sessions in the same room return exactly one pair', () => {
  const a = at('301', 'Mon', 9, 11);
  const b = at('301', 'Mon', 10, 12);
  assert.deepStrictEqual(findClashes([a, b]), [[a, b]]);
});

test('back-to-back sessions (09:00-10:00 and 10:00-11:00) return no pair', () => {
  const a = at('301', 'Mon', 9, 10);
  const b = at('301', 'Mon', 10, 11);
  assert.deepStrictEqual(findClashes([a, b]), []);
});

test('each clashing pair appears only once (A-B, not also B-A)', () => {
  const a = at('301', 'Mon', 9, 11);
  const b = at('301', 'Mon', 10, 12);
  const c = at('301', 'Mon', 10, 13);
  assert.deepStrictEqual(findClashes([a, b, c]), [
    [a, b],
    [a, c],
    [b, c],
  ]);
});
