// TicketRush pricing
const TICKET_PRICE = 350;      // per ticket
const SERVICE_FEE = 12;        // per ticket, never discounted
const MAX_TICKETS = 8;         // regular customer
const MEMBER_MAX_TICKETS = 4;  // club member (early access)
const MEMBER_DISCOUNT = 0.2;   // 20% off ticket price
const STUDENT_DISCOUNT = 0.15; // 15% off ticket price

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }

  // discounts don't stack: take the biggest one
  let discount = 0;
  if (isMember) discount = Math.max(discount, MEMBER_DISCOUNT);
  if (isStudent) discount = Math.max(discount, STUDENT_DISCOUNT);

  const ticket = TICKET_PRICE * (1 - discount);
  return qty * (ticket + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS,
    MEMBER_DISCOUNT, STUDENT_DISCOUNT, maxTickets, calcTotal
  };
}