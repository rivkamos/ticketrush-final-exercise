// מחירון TicketRush
const MEMBER_MAX_TICKETS = 6;      // מכסה לחברות מועדון
const MEMBER_DISCOUNT_PERCENT = 20; // הנחה על מחיר הכרטיס בלבד
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס
const STUDENT_DISCOUNT_PERCENT = 15;

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;
  // ההנחות לא מצטברות: לוקחים רק את הגדולה
  const discount = Math.max(
    isMember ? MEMBER_DISCOUNT_PERCENT : 0,
    isStudent ? STUDENT_DISCOUNT_PERCENT : 0
  );
  const ticketPrice = (TICKET_PRICE * (100 - discount)) / 100;
  return qty * (ticketPrice + SERVICE_FEE); // העמלה לא מקבלת הנחה
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS,
    MEMBER_MAX_TICKETS, MEMBER_DISCOUNT_PERCENT,
    STUDENT_DISCOUNT, STUDENT_DISCOUNT_PERCENT,
    maxTickets, calcTotal,
  };
}
