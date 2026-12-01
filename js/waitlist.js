// רשימת המתנה לכרטיסים שאזלו
function joinWaitlist(list, email) {
  const result = [...list]; // עותק, כדי לא לשנות את המערך המקורי
  const cleanEmail = email.trim().toLowerCase();

  const atIndex = cleanEmail.indexOf('@');
  const isValid = atIndex !== -1 && cleanEmail.indexOf('.', atIndex + 1) !== -1;

  if (isValid && !result.includes(cleanEmail)) {
    result.push(cleanEmail);
  }

  return result;
}

module.exports = { joinWaitlist };