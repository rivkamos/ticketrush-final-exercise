// js/waitlist.js – רשימת המתנה כשהכרטיסים אזלו
function joinWaitlist(list, email) {                         // מקבלת רשימה ומייל, מחזירה רשימה
  const clean = String(email).trim().toLowerCase();          // מסיר רווחים מהקצוות ומקטין אותיות
  const at = clean.indexOf('@');                             // מיקום ה-@ במייל
  if (at === -1 || clean.indexOf('.', at + 1) === -1) {      // בלי @, או בלי נקודה אחרי ה-@
    return list;                                             // מייל לא תקין: הרשימה חוזרת כמו שהיא
  }
  if (list.includes(clean)) {                                // המייל כבר ברשימה
    return list;                                             // לא מוסיפים שוב
  }
  return [...list, clean];                                   // מערך חדש, המקורי לא משתנה
}

module.exports = { joinWaitlist };                           // ייצוא בסוף הקובץ, כנדרש