// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה

function maxTickets(isMember = false) {
   return isMember ? 4 : 8;
}

function calcTotal(qty, isMember = false) {
    if (qty < 1 || qty > maxTickets(isMember)) {
        return null;
    }

    const ticketPrice = isMember ? 280 : 350;
    const serviceFee = 12;

    return qty * (ticketPrice + serviceFee);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
