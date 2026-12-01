// רשימת המתנה
function joinWaitlist(list, email) {
  const copy = list.slice();
  if (typeof email !== 'string') return copy;

  const normalized = email.trim().toLowerCase();
  const at = normalized.indexOf('@');
  // מייל לא תקין: בלי @, או בלי נקודה אחרי ה-@
  if (at === -1 || normalized.indexOf('.', at + 1) === -1) return copy;
  // מייל שכבר ברשימה: לא מוסיפים שוב
  if (copy.includes(normalized)) return copy;

  copy.push(normalized);
  return copy;
}

module.exports = { joinWaitlist };