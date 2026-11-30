function joinWaitlist(list, email) {
  if (typeof email !== 'string') {
    return list;
  }

  const clean = email.trim().toLowerCase();

  // מייל לא תקין: בלי @ או בלי נקודה אחרי ה-@
  const at = clean.indexOf('@');
  if (at === -1 || clean.indexOf('.', at) === -1) {
    return list;
  }

  // מייל שכבר ברשימה: לא מוסיפים שוב
  if (list.includes(clean)) {
    return list;
  }

  // מערך חדש, בלי לשנות את המקורי
  return [...list, clean];
}

module.exports = { joinWaitlist };