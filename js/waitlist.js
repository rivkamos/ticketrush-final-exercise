function joinWaitlist(list, email) {
  const normalized = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const result = list.slice();
  if (/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(normalized) &&
      !list.some(entry => typeof entry === 'string' && entry.trim().toLowerCase() === normalized)) {
    result.push(normalized);
  }
  return result;
}

module.exports = { joinWaitlist };
