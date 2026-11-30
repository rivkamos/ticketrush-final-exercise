// רשימת המתנה לכרטיסים שאזלו
function joinWaitlist(list, email) {
  const normalized = String(email == null ? '' : email).trim().toLowerCase();
  const at = normalized.indexOf('@');
  const valid = at > 0 && normalized.indexOf('.', at + 2) > at + 1 && !normalized.endsWith('.');
  if (!valid || list.includes(normalized)) {
    return list.slice();
  }
  return list.concat(normalized);
}

module.exports = { joinWaitlist };
