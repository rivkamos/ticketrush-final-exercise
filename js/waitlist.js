// רשימת המתנה – אוסף מיילים של לקוחות כשאין כרטיסים
function isValidEmail(email) {
  const at = email.indexOf('@');
  if (at < 1) return false;                  // אין @ או שהוא בהתחלה
  const domain = email.slice(at + 1);
  return domain.indexOf('.') > 0;            // חייב נקודה אחרי ה-@
}

function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  if (!isValidEmail(clean)) return list.slice();  // מערך חדש, אותו תוכן
  if (list.indexOf(clean) !== -1) return list.slice(); // כבר קיים
  return list.concat([clean]);                 // מערך חדש עם המייל
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}
