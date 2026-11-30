
function joinWaitlist(list, email) {
  const normalized = email.trim().toLowerCase();
  const atIndex = normalized.indexOf('@');

  if (atIndex <= 0 || !normalized.slice(atIndex + 1).includes('.')) {
    return [...list];
  }

  if (list.includes(normalized)) {
    return [...list];
  }

  return [...list, normalized];
}

module.exports = { joinWaitlist };
