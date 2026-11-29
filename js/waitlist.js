// רשימת המתנה TicketRush
function joinWaitlist(list, email) {
  const clean = String(email || '').trim().toLowerCase();
  const at = clean.indexOf('@');

  // מייל לא תקין: בלי @ או בלי נקודה אחרי ה-@
  if (at === -1 || clean.indexOf('.', at + 1) === -1) {
    return [...list];
  }

  // מייל שכבר ברשימה: לא מוסיפים שוב
  if (list.includes(clean)) {
    return [...list];
  }

  // מערך חדש, בלי לשנות את המקורי
  return [...list, clean];
}

module.exports = { joinWaitlist };