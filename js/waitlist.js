// רשימת המתנה לכרטיסים

function isValidEmail(email) {
  const at = email.indexOf('@');
  return at !== -1 && email.indexOf('.', at) !== -1;
}

function joinWaitlist(list, email) {
  const clean = String(email ?? '').trim().toLowerCase();

  if (!isValidEmail(clean) || list.includes(clean)) {
    return [...list];
  }

  return [...list, clean];
}

module.exports = { joinWaitlist };