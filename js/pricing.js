// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_MAX_TICKETS = 6;   // מכסה לחברת מועדון
const MEMBER_DISCOUNT = 0.2;    // חברת מועדון: 20% על מחיר הכרטיס
const STUDENT_DISCOUNT = 0.15;  // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (!(qty >= 1) || qty > maxTickets(isMember)) {
    return null;
  }
  // ההנחות לא מצטברות: מקבלים רק את הגדולה מביניהן
  const discount = Math.max(
    isMember ? MEMBER_DISCOUNT : 0,
    isStudent ? STUDENT_DISCOUNT : 0
  );
  const ticketPrice = Math.round(TICKET_PRICE * (1 - discount) * 100) / 100;
  return qty * (ticketPrice + SERVICE_FEE); // העמלה בלי הנחה
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, MEMBER_DISCOUNT, STUDENT_DISCOUNT, maxTickets, calcTotal };
}