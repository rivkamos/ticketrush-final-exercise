function joinWaitlist(list, email) {
  const normalized = email.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    return [...list];
  }

  if (list.includes(normalized)) {
    return [...list];
  }

  return [...list, normalized];
}


module.exports = { joinWaitlist };