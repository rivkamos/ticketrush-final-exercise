// TicketRush pricing
const TICKET_PRICE = 350;
const SERVICE_FEE = 12;
const MAX_TICKETS = 8;
const MEMBER_DISCOUNT_PERCENT = 20;
const MEMBER_MAX_TICKETS = 4;

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const price = isMember
    ? TICKET_PRICE * (100 - MEMBER_DISCOUNT_PERCENT) / 100
    : TICKET_PRICE;
  return qty * (price + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}