function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const at = clean.indexOf('@');
  const valid = at > 0 && clean.indexOf('.', at + 1) > at + 1 && clean.indexOf('.', at + 1) < clean.length - 1;
  if (!valid || list.includes(clean)) return [...list];
  return [...list, clean];
}

module.exports = { joinWaitlist };