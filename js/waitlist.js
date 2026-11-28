function joinWaitlist(list, email) {
  const current = Array.isArray(list) ? list : [];
  if (typeof email !== 'string') return [...current];

  const clean = email.trim().toLowerCase();

  // מייל תקין: יש @, ואחריו דומיין עם נקודה
  const at = clean.indexOf('@');
  const domain = at > 0 ? clean.slice(at + 1) : '';
  if (at < 1 || !domain.includes('.')) return [...current];

  // כבר ברשימה: לא מוסיפים שוב
  if (current.includes(clean)) return [...current];

  // מערך חדש, בלי לשנות את המקורי
  return [...current, clean];
}

module.exports = { joinWaitlist };