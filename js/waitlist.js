// רשימת המתנה TicketRush
function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at === -1 || clean.indexOf('.', at + 1) === -1) {
    return list.slice();
  }
  if (list.includes(clean)) {
    return list.slice();
  }
  return list.concat(clean);
}

module.exports = { joinWaitlist };
