// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_MAX_TICKETS = 4;
const MEMBER_DISCOUNT = 0.2
const STUDENT_DISCOUNT=0.15;
function maxTickets(isMember) {
  if (isMember)
    return MEMBER_MAX_TICKETS;

  return MAX_TICKETS;
}

function calcTotal(qty, isMember,isStudent) {

  if (qty < 1 || qty > maxTickets(isMember))
    return null;
  let price;
  if (isMember)
    price = TICKET_PRICE * (1 - MEMBER_DISCOUNT);
  else if(isStudent)
      price=TICKET_PRICE * (1 - STUDENT_DISCOUNT);
  else
    price = TICKET_PRICE;
  return qty*(price+SERVICE_FEE)
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}
