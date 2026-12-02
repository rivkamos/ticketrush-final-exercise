// רשימת המתנה כשהכרטיסים אזלו
function joinWaitlist(list, email) {
  const clean = email.trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at === -1 || clean.indexOf('.', at) === -1) {
    return list;
  }
  if (list.includes(clean)) {
    return list;
  }
  return [...list, clean];
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}
