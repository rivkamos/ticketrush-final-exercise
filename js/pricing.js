// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBERS_MAX_TICKET = 4;
const MEMBERS_TICKET_PRICE = 280;
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember) {
  if (isMember) return MEMBERS_MAX_TICKET;
  return MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;
  let ticket = TICKET_PRICE;
  if (isMember) ticket = MEMBERS_TICKET_PRICE;
  else if (isStudent) ticket = TICKET_PRICE * (1 - STUDENT_DISCOUNT);
  return qty * (ticket + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}