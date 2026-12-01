// מחירון TicketRush
const TICKET_PRICE = 350;
const SERVICE_FEE = 12;
const MAX_TICKETS = 8;
const MEMBER_MAX_TICKETS = 4;
const MEMBER_DISCOUNT = 0.2;
const STUDENT_DISCOUNT = 0.15;

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }

  const memberDiscount = isMember ? MEMBER_DISCOUNT : 0;
  const studentDiscount = isStudent ? STUDENT_DISCOUNT : 0;
  const discount = Math.max(memberDiscount, studentDiscount);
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