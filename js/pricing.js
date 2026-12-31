// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה (לקוח רגיל)
const MEMBER_MAX_TICKETS = 4; // מקסימום כרטיסים לחבר מועדון
const MEMBER_DISCOUNT_PERCENT = 20; // אחוז הנחה על מחיר הכרטיס

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember) {
  // כמות לא חוקית: לא מספר שלם, פחות מ-1, או מעל התקרה של סוג הלקוח
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  // ההנחה חלה על מחיר הכרטיס בלבד; דמי השירות תמיד במלואם
  const ticketPrice = isMember
    ? (TICKET_PRICE * (100 - MEMBER_DISCOUNT_PERCENT)) / 100
    : TICKET_PRICE;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
