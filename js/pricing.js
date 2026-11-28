// מחירון TicketRush
const TICKET_PRICE = 350;       // ₪ לכרטיס
const SERVICE_FEE = 12;         // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;          // מקסימום כרטיסים להזמנה (לקוחה רגילה)
const MEMBER_DISCOUNT = 0.2;    // 20% הנחה לחברות מועדון (על מחיר הכרטיס בלבד)
const MEMBER_MAX_TICKETS = 6;   // מכסה לחברות מועדון
const STUDENT_DISCOUNT = 0.15;  // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  // ההנחות לא מצטברות: לוקחים רק את הגדולה
  const discount = Math.max(
    isMember ? MEMBER_DISCOUNT : 0,
    isStudent ? STUDENT_DISCOUNT : 0
  );
  const ticketPrice = TICKET_PRICE * (1 - discount);
  // עמלת השירות אף פעם לא מוזלת
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_DISCOUNT, MEMBER_MAX_TICKETS,
    STUDENT_DISCOUNT, maxTickets, calcTotal
  };
}