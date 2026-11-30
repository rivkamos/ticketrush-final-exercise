// מחירון TicketRush
const TICKET_PRICE = 350;
const SERVICE_FEE = 12;
const MAX_TICKETS = 8;
const MAX_MEMBER_TICKETS = 4;
const MEMBER_TICKET_PRICE = TICKET_PRICE * 0.8;

function maxTickets(isMember = false) {
  return isMember ? MAX_MEMBER_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false) {
  if (!(qty >= 1 && qty <= maxTickets(isMember))) {
    return null;
  }

  const ticketPrice = isMember ? MEMBER_TICKET_PRICE : TICKET_PRICE;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
