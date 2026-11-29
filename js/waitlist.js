// רשימת המתנה לכרטיסים שאזלו
function isValidEmail(email) {
  const at = email.indexOf('@');
  return at !== -1 && email.indexOf('.', at) !== -1;
}

// מחזירה מערך חדש, בלי לשנות את המערך המקורי
function joinWaitlist(list, email) {
  const normalized = String(email || '').trim().toLowerCase();
  if (!isValidEmail(normalized) || list.includes(normalized)) {
    return list.slice();
  }
  return list.concat(normalized);
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}