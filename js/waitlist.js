// js/waitlist.js – רשימת המתנה לכרטיסים שאזלו
function isValidEmail(email) {
  const at = email.indexOf('@');
  return at > 0 && email.indexOf('.', at + 1) > at + 1;
}

function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  if (!isValidEmail(clean)) return list;
  if (list.includes(clean)) return list;
  return [...list, clean];
}

module.exports = { joinWaitlist };
