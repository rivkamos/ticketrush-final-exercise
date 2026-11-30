// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה

function maxTickets() {
  return MAX_TICKETS;
}

function calcTotal(qty) {
  return qty * (TICKET_PRICE + SERVICE_FEE);
}

function calcTotal(qty,ismember) {
  return qty * (TICKET_PRICE*0.80 + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
