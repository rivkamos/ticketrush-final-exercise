// Waitlist for customers when tickets are sold out
function isValidEmail(email) {
  const at = email.indexOf('@');
  return at !== -1 && email.indexOf('.', at + 1) !== -1;
}

function joinWaitlist(list, email) {
  if (typeof email !== 'string') return list;
  const clean = email.trim().toLowerCase();
  if (!isValidEmail(clean)) return list;      // invalid email: list returned as is
  if (list.includes(clean)) return [...list]; // already on the list: don't add again
  return [...list, clean];                    // new array, original unchanged
}

module.exports = { joinWaitlist };
