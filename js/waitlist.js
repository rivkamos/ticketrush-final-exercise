// רשימת המתנה לכשהכרטיסים אוזלים
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function normalizeEmail(email) {
  return String(email).trim().toLowerCase();
}

// מחזירה מערך חדש; מייל לא תקין או כפול לא נוסף
function joinWaitlist(list, email) {
  const normalized = normalizeEmail(email);
  if (!EMAIL_PATTERN.test(normalized) || list.includes(normalized)) return list.slice();
  return list.concat(normalized);
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}
