// רשימת המתנה
function joinWaitlist(list, email) {
  const result = [...list];
  const normalized = email.trim().toLowerCase();
  const at = normalized.indexOf('@');
  const isValid = at !== -1 && normalized.indexOf('.', at + 1) !== -1;

  if (isValid && !result.includes(normalized)) {
    result.push(normalized);
  }
  return result;
}

module.exports = { joinWaitlist };