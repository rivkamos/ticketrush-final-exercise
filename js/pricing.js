// מחירון TicketRush
const TICKET_PRICE = 350;     // ₪ לכרטיס
const SERVICE_FEE = 12;       // ₪ עמלת שירות לכל כרטיס
const MEMBER_DISCOUNT = 0.2;  // 20% הנחה לחברות מועדון (על הכרטיס בלבד)
const MAX_TICKETS = 8;        // מקסימום כרטיסים להזמנה (לקוחה רגילה)
const MEMBER_MAX_TICKETS = 4; // מקסימום כרטיסים לחברת מועדון

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const ticketPrice = isMember
    ? Math.round(TICKET_PRICE * (1 - MEMBER_DISCOUNT))
    : TICKET_PRICE;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MEMBER_DISCOUNT, MAX_TICKETS, MEMBER_MAX_TICKETS, maxTickets, calcTotal };}
