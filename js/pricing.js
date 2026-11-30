// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8; 
const MEMBER_MAX_TICKETS = 6;   // מקסימום כרטיסים להזמנה

function maxTickets(isMember= false) {
  return isMember?MEMBER_MAX_TICKETS:MAX_TICKETS;
}

function calcTotal(qty) {
if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const ticketPrice = isMember
    ? (TICKET_PRICE * (100 - MEMBER_DISCOUNT)) / 100
    : TICKET_PRICE;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
