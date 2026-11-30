// רשימת המתנה: מחזירה תמיד מערך חדש, בלי לשנות את המקורי
function joinWaitlist(list, email) {
  const normalized = email.trim().toLowerCase();
  const atIndex = normalized.indexOf('@');
  const isValid = atIndex !== -1 && normalized.indexOf('.', atIndex + 1) !== -1;

  if (!isValid || list.includes(normalized)) return [...list];
  return [...list, normalized];
}

module.exports = { joinWaitlist };
