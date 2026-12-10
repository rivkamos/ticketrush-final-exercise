// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;          // מקסימום כרטיסים להזמנה ללקוחה רגילה
const MEMBER_MAX_TICKETS = 6;   // מקסימום כרטיסים להזמנה לחברת מועדון
const MEMBER_DISCOUNT = 0.20;   // חברת מועדון: 20% על מחיר הכרטיס
const STUDENT_DISCOUNT = 0.15;  // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

// ההנחות לא מצטברות: מקבלים רק את הגדולה. עמלת השירות אף פעם לא מקבלת הנחה.
function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const discount = Math.max(isMember ? MEMBER_DISCOUNT : 0, isStudent ? STUDENT_DISCOUNT : 0);
  const ticketPrice = TICKET_PRICE * (1 - discount);
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, maxTickets, calcTotal };
}
