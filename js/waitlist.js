// Waitlist for sold-out events
function isValidEmail(email) {
  const at = email.indexOf('@');
  return at > 0 && email.indexOf('.', at + 2) !== -1 && !email.endsWith('.');
}

function joinWaitlist(list, email) {
  const clean = String(email || '').trim().toLowerCase();
  if (!isValidEmail(clean) || list.indexOf(clean) !== -1) return list.slice();
  return list.concat([clean]);
}

module.exports = { joinWaitlist };
