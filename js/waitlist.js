function joinWaitlist(list, email) {
  const clean = email.trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at === -1 || clean.indexOf('.', at) === -1) return list;  // מייל לא תקין
  if (list.includes(clean)) return list;                         // כבר ברשימה
  return [...list, clean];                                       // מערך חדש
}

module.exports = { joinWaitlist };