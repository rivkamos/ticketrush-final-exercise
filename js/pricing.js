// מחירון TicketRush
const TICKET_PRICE = 350;      // ₪ לכרטיס
const SERVICE_FEE = 12;        // ₪ עמלת שירות לכל כרטיס (תמיד ללא הנחה)
const MEMBER_DISCOUNT = 0.2;   // 20% הנחה לחברות מועדון (על הכרטיס בלבד)
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס
const MAX_TICKETS = 8;         // מקסימום כרטיסים להזמנה (לקוחה רגילה)
const MEMBER_MAX_TICKETS = 4;  // מקסימום כרטיסים לחברת מועדון

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  // ההנחות לא מצטברות: לוקחים רק את הגדולה מביניהן
  const discount = Math.max(
    isMember ? MEMBER_DISCOUNT : 0,
    isStudent ? STUDENT_DISCOUNT : 0
  );
  const ticketPrice = Math.round(TICKET_PRICE * (1 - discount) * 100) / 100;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MEMBER_DISCOUNT, STUDENT_DISCOUNT,
    MAX_TICKETS, MEMBER_MAX_TICKETS, maxTickets, calcTotal
  };
}