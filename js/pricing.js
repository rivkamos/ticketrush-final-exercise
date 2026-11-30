// חישובי מחיר לכרטיס
const TICKET_PRICE = 350;        // ₪ מחיר כרטיס
const SERVICE_FEE = 12;          // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;           // מקסימום ללקוח רגיל
const MEMBER_MAX_TICKETS = 4;    // מקסימום לחברת ועד
const MEMBER_DISCOUNT = 0.2;     // 20% הנחה על מחיר הכרטיס בלבד

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const ticketPrice = isMember
    ? Math.round(TICKET_PRICE * (1 - MEMBER_DISCOUNT))
    : TICKET_PRICE;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, maxTickets, calcTotal };
}