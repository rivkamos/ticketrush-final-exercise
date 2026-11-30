// רשימת המתנה לכרטיסים
function joinWaitlist(list, email) {
  const copy = list.slice(); // תמיד מערך חדש – לא משנים את המקורי

  if (typeof email !== 'string') return copy;

  const clean = email.trim().toLowerCase();

  // מייל תקין: יש @, ויש נקודה אחרי ה-@
  const at = clean.indexOf('@');
  if (at < 1 || clean.indexOf('.', at + 1) === -1) {
    return copy;
  }

  // כבר ברשימה? לא מוסיפים שוב
  const exists = copy.some(function (e) {
    return String(e).trim().toLowerCase() === clean;
  });
  if (exists) return copy;

  copy.push(clean);
  return copy;
}

module.exports = { joinWaitlist };