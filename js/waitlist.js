function joinWaitlist(list, email) {
  if (typeof email !== "string") return [...list];

  const clean = email.trim().toLowerCase();
  const at = clean.indexOf("@");

  if (at === -1 || clean.indexOf(".", at) === -1) return [...list];

  if (list.includes(clean)) return [...list];

  return [...list, clean];
}

module.exports = { joinWaitlist };