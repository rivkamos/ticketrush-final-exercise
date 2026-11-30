// מחירון TicketRush
const TICKET_PRICE = 350;
const SERVICE_FEE = 12;
const MAX_TICKETS = 8;
const MAX_MEMBER_TICKETS = 6;
const MEMBER_DISCOUNT = 0.20;
const STUDENT_DISCOUNT = 0.15;

function maxTickets(isMember = false) {
  return isMember ? MAX_MEMBER_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (!(qty >= 1 && qty <= maxTickets(isMember))) {
    return null;
  }

  const discount = Math.max(
    isMember ? MEMBER_DISCOUNT : 0,
    isStudent ? STUDENT_DISCOUNT : 0
  );
  const ticketPrice = TICKET_PRICE * (1 - discount);

  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE,
    SERVICE_FEE,
    MAX_TICKETS,
    STUDENT_DISCOUNT,
    maxTickets,
    calcTotal,
  };
}