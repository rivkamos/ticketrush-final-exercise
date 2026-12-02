// Waitlist: customers leave an email when tickets are sold out

function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const at = clean.indexOf('@');
  const isValid = at !== -1 && clean.indexOf('.', at + 1) !== -1;

  if (!isValid || list.includes(clean)) {
    return [...list];
  }
  return [...list, clean];
}

module.exports = { joinWaitlist };
