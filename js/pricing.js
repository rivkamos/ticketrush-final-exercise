// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember = false) {
  return isMember ? 4 : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }

  const discount = isMember ? 0.20 : isStudent ? STUDENT_DISCOUNT : 0;

  const price = TICKET_PRICE * (1 - discount);

  return qty * (price + SERVICE_FEE);
}


if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}
