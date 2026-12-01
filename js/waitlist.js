function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const at = clean.indexOf('@');
  const valid = at > 0 && clean.indexOf('.', at + 2) !== -1 && clean.indexOf('@', at + 1) === -1 && !clean.endsWith('.');
  if (!valid) return list.slice();
  if (list.indexOf(clean) !== -1) return list.slice();
  return list.concat([clean]);
}

module.exports = { joinWaitlist };