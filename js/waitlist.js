function joinWaitlist(list, email) {
  const result = [...list];

  if (typeof email !== 'string') {
    return result;
  }

  const clean = email.trim().toLowerCase();

  const at = clean.indexOf('@');
  if (at === -1 || !clean.slice(at + 1).includes('.')) {
    return result;
  }

  if (result.includes(clean)) {
    return result;
  }

  result.push(clean);
  return result;
}

module.exports = { joinWaitlist };