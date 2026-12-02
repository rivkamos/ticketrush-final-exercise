function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const at = clean.indexOf('@');
  const valid = at > 0 && clean.indexOf('.', at) > at + 1 && !clean.endsWith('.');
  if (!valid) return [...list];
  if (list.includes(clean)) return [...list];
  return [...list, clean];
}

module.exports = { joinWaitlist };