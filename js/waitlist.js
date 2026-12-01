function joinWaitlist(list, email) {
  
  const clean = email.trim().toLowerCase();

 
  const at = clean.indexOf('@');
  if (at === -1 || !clean.slice(at).includes('.')) {
    return list;
  }

  
  if (list.includes(clean)) {
    return list;
  }

 
  return [...list, clean];
}

module.exports = { joinWaitlist };