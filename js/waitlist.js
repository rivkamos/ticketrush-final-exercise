function joinWaitlist(list, email) {
  if (typeof email !== 'string') return list.slice();
  const clean = email.trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at < 1 || !clean.slice(at + 1).includes('.')) return list.slice();
  if (list.includes(clean)) return list.slice();
  return [...list, clean];
}

module.exports = { joinWaitlist };