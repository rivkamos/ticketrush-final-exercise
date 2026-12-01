// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBERS_MAX_TICKET = 4;
const MEMBERS_TICKET_PRICE = 280;

function maxTickets(isMember) {
  if (isMember)
    return MEMBERS_MAX_TICKET;
  return MAX_TICKETS;
}

function calcTotal(qty, isMember) {
  if(qty<1 || isMember&&qty>MEMBERS_MAX_TICKET || qty>MAX_TICKETS)
    return null

  if (isMember)
    return qty * (MEMBERS_TICKET_PRICE + SERVICE_FEE);
  return qty * (TICKET_PRICE + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
