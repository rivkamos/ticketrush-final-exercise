// TicketRush pricing
const TICKET_PRICE = 350;     // per ticket
const SERVICE_FEE = 12;       // per ticket, never discounted
const MAX_TICKETS = 8;        // regular customer
const MEMBER_MAX_TICKETS = 4; // club member (early access)
const MEMBER_DISCOUNT = 0.2;  // 20% off ticket price

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const ticket = isMember ? TICKET_PRICE * (1 - MEMBER_DISCOUNT) : TICKET_PRICE;
  return qty * (ticket + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, MEMBER_DISCOUNT,
    maxTickets, calcTotal
  };
}