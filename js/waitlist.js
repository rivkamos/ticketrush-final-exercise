function joinWaitlist(list, email) {
  const current = Array.isArray(list) ? [...list] : [];
  if (typeof email !== 'string') return current;

  const clean = email.trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at < 1) return current;

  const domain = clean.slice(at + 1);
  if (domain.includes('@') || !domain.includes('.') ||
      domain.startsWith('.') || domain.endsWith('.')) {
    return current;
  }

  const exists = current.some(
    (e) => typeof e === 'string' && e.trim().toLowerCase() === clean
  );
  if (exists) return current;

  return [...current, clean];
}

module.exports = { joinWaitlist };