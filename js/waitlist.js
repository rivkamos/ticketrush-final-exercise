// רשימת המתנה: מחזירה מערך חדש, לא משנה את המערך שהתקבל
function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean);
  if (!valid || list.includes(clean)) {
    return list;
  }
  return [...list, clean];
}

module.exports = { joinWaitlist };
