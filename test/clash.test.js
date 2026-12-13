const test = require('node:test');
const assert = require('node:assert');
const { hasClash } = require('../src/clash');

const at = (room, day, startHour, endHour) =>
  ({ room, day, start: startHour * 60, end: endHour * 60 });

test('overlapping classes in the same room clash', () => {
  assert.strictEqual(hasClash(at('301', 'Mon', 9, 11), at('301', 'Mon', 10, 12)), true);
});

test('classes in different rooms do not clash', () => {
  assert.strictEqual(hasClash(at('301', 'Mon', 9, 11), at('302', 'Mon', 9, 11)), false);
});

test('back-to-back classes do not clash', () => {
  assert.strictEqual(hasClash(at('301', 'Mon', 9, 10), at('301', 'Mon', 10, 11)), false);
});
