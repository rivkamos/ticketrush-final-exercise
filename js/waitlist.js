// רשימת המתנה לכרטיסים שאזלו
function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();

  const at = clean.indexOf('@');
  const isValid = at !== -1 && clean.slice(at + 1).includes('.');
  if (!isValid) return [...list];

  if (list.includes(clean)) return [...list];

  return [...list, clean];
}

module.exports = { joinWaitlist };