// מחירון TicketRush
const TICKET_PRICE = 350;       // ₪ לכרטיס
const SERVICE_FEE = 12;         // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;          // מקסימום כרטיסים להזמנה (לקוחה רגילה)
const MEMBER_MAX_TICKETS = 4;   // מקסימום כרטיסים לחברת מועדון
const MEMBER_DISCOUNT_PCT = 20; // אחוז הנחה לחברת מועדון (על הכרטיס בלבד)
const STUDENT_DISCOUNT = 0.15;  // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const memberPct = isMember ? MEMBER_DISCOUNT_PCT : 0;
  const studentPct = isStudent ? Math.round(STUDENT_DISCOUNT * 100) : 0;
  const discountPct = Math.max(memberPct, studentPct); // רק ההנחה הגדולה, לא מצטברות
  const ticketPrice = TICKET_PRICE * (100 - discountPct) / 100;
  return qty * (ticketPrice + SERVICE_FEE); // עמלת השירות תמיד בלי הנחה
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS,
    MEMBER_MAX_TICKETS, MEMBER_DISCOUNT_PCT, STUDENT_DISCOUNT,
    maxTickets, calcTotal,
  };
}