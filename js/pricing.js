// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_DISCOUNT_PERCENT = 20; // הנחת חברת מועדון על מחיר הכרטיס
const MEMBER_MAX_TICKETS = 6;       // מכסת חברת מועדון בהזמנה
const STUDENT_DISCOUNT_PERCENT = 15; // מבצע סטודנטיות: 15% על מחיר הכרטיס
const STUDENT_DISCOUNT = STUDENT_DISCOUNT_PERCENT / 100; // נשמר בשביל הבדיקות של דנה

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  // ההנחות לא מצטברות: מקבלים רק את הגדולה. העמלה אף פעם לא מקבלת הנחה
  const discountPercent = Math.max(
    isMember ? MEMBER_DISCOUNT_PERCENT : 0,
    isStudent ? STUDENT_DISCOUNT_PERCENT : 0
  );
  const ticketPrice = TICKET_PRICE * (100 - discountPercent) / 100;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}