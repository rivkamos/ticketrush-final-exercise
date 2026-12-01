function joinWaitlist(list, email) {
  const e = email.trim().toLowerCase();
  const at = e.indexOf('@');
  if (at === -1 || e.indexOf('.', at) === -1) return list;
  if (list.includes(e)) return list;
  return [...list, e];
}

module.exports = { joinWaitlist };