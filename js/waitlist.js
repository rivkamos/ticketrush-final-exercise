function joinWaitlist(list, email) {
  email = email.trim().toLowerCase();

  const at = email.indexOf('@');

  if (at === -1 || email.indexOf('.', at + 1) === -1) {
    return [...list];
  }

  if (list.includes(email)) {
    return [...list];
  }

  return [...list, email];
}

module.exports = { joinWaitlist };