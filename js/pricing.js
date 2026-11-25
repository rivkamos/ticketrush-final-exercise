// מחירי כרטיסים
const TICKET_PRICE = 350;
const MEMBER_PRICE = Math.round(TICKET_PRICE * 0.8);
const SERVICE_FEE = 12;
const MAX_TICKETS = 8;
const MEMBER_MAX_TICKETS = 6;
const STUDENT_DISCOUNT = 0.15;

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }

  const discount = isMember ? 0.20 : (isStudent ? STUDENT_DISCOUNT : 0);
  const ticketPrice = TICKET_PRICE * (1 - discount);

  return qty * ticketPrice + qty * SERVICE_FEE;
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE,
    MEMBER_PRICE,
    SERVICE_FEE,
    MAX_TICKETS,
    MEMBER_MAX_TICKETS,
    STUDENT_DISCOUNT,
    maxTickets,
    calcTotal
  };
}
