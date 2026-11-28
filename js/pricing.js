// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה

function maxTickets(isMember) {
  if (isMember) {
    return 4;
  }
  return MAX_TICKETS;
}
function calcTotal(qty, isMember) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  var price = isMember ? TICKET_PRICE * 80 / 100 : TICKET_PRICE;
  return qty * (price + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
