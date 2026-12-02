// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה

function maxTickets(isMember) {
  if (isMember) {
    return 4; // חברים יכולים להזמין פי 2 כרטיסים
  }
  return MAX_TICKETS;
}

function calcTotal(qty, isMember=false) {
  if(qty<1 || qty>maxTickets(isMember))
  {
    return null;
  }
  if(isMember)
  {
    return qty*((TICKET_PRICE*0.8) + SERVICE_FEE);
  }
  return qty * (TICKET_PRICE + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
