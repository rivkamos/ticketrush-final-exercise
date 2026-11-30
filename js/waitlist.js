function joinWaitlist(list, email) {
  const cleanEmail = email.trim().toLowerCase();

  const atIndex = cleanEmail.indexOf('@');

  if (atIndex === -1 || cleanEmail.indexOf('.', atIndex + 1) === -1) {
    return [...list];
  }

  if (list.includes(cleanEmail)) {
    return [...list];
  }

  return [...list, cleanEmail];
}
module.exports = { joinWaitlist };