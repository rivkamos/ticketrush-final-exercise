// רשימת המתנה ללקוחות כשהכרטיסים אוזלים
function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const at = clean.indexOf('@');
  const isValid = at !== -1 && clean.slice(at + 1).includes('.');

  if (!isValid || list.includes(clean)) {
    return list.slice(); // עותק של הרשימה בלי שינוי
  }
  return [...list, clean]; // מערך חדש עם המייל הנוסף
}

module.exports = { joinWaitlist };