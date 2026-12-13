'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { findClashes } = require('../src/findClashes');

// Assumed session shape: { id, room, start, end } with "HH:MM" times.
// Adjust the helper below if your ./clash module expects a different shape.
const session = (id, room, start, end) => ({ id, room, start, end });

test('AC1: no sessions -> empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('AC2: two overlapping sessions in the same room -> exactly one pair', () => {
  const a = session('A', 'Room 1', '09:00', '10:00');
  const b = session('B', 'Room 1', '09:30', '10:30');

  const result = findClashes([a, b]);

  assert.equal(result.length, 1);
  assert.deepEqual(result[0], [a, b]);
});

test('AC3: back-to-back sessions (09:00-10:00 and 10:00-11:00) -> no pair', () => {
  const a = session('A', 'Room 1', '09:00', '10:00');
  const b = session('B', 'Room 1', '10:00', '11:00');

  assert.deepEqual(findClashes([a, b]), []);
});

test('AC4: each clashing pair appears only once (A-B, not also B-A)', () => {
  const a = session('A', 'Room 1', '09:00', '10:00');
  const b = session('B', 'Room 1', '09:30', '10:30');
  const c = session('C', 'Room 1', '09:45', '10:15');

  const result = findClashes([a, b, c]);

  // A-B, A-C, B-C: three unique pairs, no reversed duplicates
  assert.equal(result.length, 3);

  const keys = result.map(([x, y]) => [x.id, y.id].sort().join('-'));
  assert.equal(new Set(keys).size, keys.length);

  // Original input order is preserved inside each pair
  assert.deepEqual(result.map(([x, y]) => `${x.id}-${y.id}`), ['A-B', 'A-C', 'B-C']);
});
