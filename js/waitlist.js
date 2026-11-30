function joinWaitlist(list, email) {
  if (typeof email !== 'string') return null;

  const clean = email.trim().toLowerCase();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  if (!isValid) return null;

  if (list.includes(clean)) return list;

  return [...list, clean];
}

if (typeof module !== 'undefined') module.exports = { joinWaitlist };