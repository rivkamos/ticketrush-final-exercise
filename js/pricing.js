// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס
const MAX_TICKETS_CLUB = 4; // מקסימום כרטיסים לחברת מועדון
const DISCOUNT_RATE = 0.2; // 20% הנחה לחברות מועדון

function maxTickets(isMember = false) {
  return isMember ? MAX_TICKETS_CLUB : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  // מקבלים רק את ההנחה הגדולה, ההנחות לא מצטברות
  const discount = Math.max(isMember ? DISCOUNT_RATE : 0, isStudent ? STUDENT_DISCOUNT : 0);
  return qty * TICKET_PRICE * (1 - discount) + SERVICE_FEE * qty;
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}