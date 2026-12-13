'use strict';

const { hasClash } = require('./clash');

/**
 * Return every pair of sessions that clash.
 * Each unordered pair is checked once (i < j), so [A, B] never also appears as [B, A].
 *
 * @param {Array<object>} sessions
 * @returns {Array<[object, object]>}
 */
function findClashes(sessions) {
  const clashes = [];
  if (!Array.isArray(sessions)) return clashes;

  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      if (hasClash(sessions[i], sessions[j])) {
        clashes.push([sessions[i], sessions[j]]);
      }
    }
  }
  return clashes;
}

module.exports = { findClashes };
