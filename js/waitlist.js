function joinWaitlist(list, email) {
  const updatedList = [...list];

  if (typeof email !== 'string') {
    return updatedList;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(normalizedEmail)) {
    return updatedList;
  }

  const alreadyJoined = list.some(
    (existingEmail) => existingEmail.trim().toLowerCase() === normalizedEmail
  );

  if (!alreadyJoined) {
    updatedList.push(normalizedEmail);
  }

  return updatedList;
}

module.exports = { joinWaitlist };