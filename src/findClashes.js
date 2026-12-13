const { hasClash } = require('./clash');

/**
 * Returns every pair of sessions that clash, with each clashing pair listed once.
 * @param {Array<{room: string, day: string, start: number, end: number}>} sessions
 * @returns {Array<Array<Object>>}
 */
function findClashes(sessions) {
  const clashes = [];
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
