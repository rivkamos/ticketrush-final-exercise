
// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;
const MEMBER_MAX_TICKETS = 6;
const MEMBER_DISCOUNT = 0.20;
const STUDENT_DISCOUNT = 0.15;

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }

  let discount = 0;

  if (isMember) {
    discount = MEMBER_DISCOUNT;
  } else if (isStudent) {
    discount = STUDENT_DISCOUNT;
  }

  const ticketPrice = TICKET_PRICE * (1 - discount);

  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE,
    SERVICE_FEE,
    MAX_TICKETS,
    MEMBER_MAX_TICKETS,
    MEMBER_DISCOUNT,
    STUDENT_DISCOUNT,
    maxTickets,
    calcTotal
  };
}
