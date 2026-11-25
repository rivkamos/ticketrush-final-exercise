// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס

const MAX_TICKETS_MEMBER = 6;
const MEMBER_DISCOUNT = 0.2;

function maxTickets(isMember) {
  return isMember ? MAX_TICKETS_MEMBER : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const ticketPrice = isMember ? TICKET_PRICE * (1 - MEMBER_DISCOUNT) : isStudent ? TICKET_PRICE * (1 - STUDENT_DISCOUNT) : TICKET_PRICE;
  return qty * (ticketPrice + SERVICE_FEE);
}
if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}
