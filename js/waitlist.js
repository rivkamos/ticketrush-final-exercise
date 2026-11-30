function joinWaitlist(list, email) {
  const normalizedEmail = email.trim().toLowerCase();
  const atIndex = normalizedEmail.indexOf("@");
  const hasDotAfterAt = normalizedEmail.indexOf(".", atIndex + 1) !== -1;

  if (atIndex === -1 || !hasDotAfterAt || list.includes(normalizedEmail)) {
    return [...list];
  }

  return [...list, normalizedEmail];
}

module.exports = { joinWaitlist };