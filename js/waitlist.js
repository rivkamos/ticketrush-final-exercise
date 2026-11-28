// רשימת המתנה לכרטיסים שאזלו
function joinWaitlist(list, email) {
  var clean = email.trim().toLowerCase();
  var at = clean.indexOf('@');
  if (at === -1 || clean.indexOf('.', at) === -1) {
    return list.slice();
  }
  if (list.includes(clean)) {
    return list.slice();
  }
  return list.concat(clean);
}

module.exports = { joinWaitlist };