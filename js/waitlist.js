// רשימת המתנה למכירה
function joinWaitlist(list, email) {
  const result = list.slice(); // מערך חדש – לא משנים את המקורי
  const clean = String(email).trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at === -1 || clean.indexOf('.', at) === -1) return result; // מייל לא תקין
  if (result.indexOf(clean) !== -1) return result;               // כבר ברשימה
  result.push(clean);
  return result;
}

module.exports = { joinWaitlist };