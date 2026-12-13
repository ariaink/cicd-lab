// Two class sessions clash when they use the same room, on the same day,
// and their times overlap. Times are minutes since midnight (09:00 = 540).
// A class ending at 10:00 and another starting at 10:00 do NOT clash.
function hasClash(a, b) {
  return a.room === b.room &&
    a.day === b.day &&
    a.start < b.end &&
    b.start < a.end;
}

module.exports = { hasClash };
