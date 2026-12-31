// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12; // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8; // מקסימום כרטיסים להזמנה (לקופה רגיל)
const MEMBER_MAX_TICKETS = 4; // מקסימום כרטיסים לחבר מועדון
const MEMBER_DISCOUNT_PERCENT = 20; // אחוז הנחה על מחיר הכרטיס
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (!Number.isInteger(qty) || qty <= 0) return null;
  if (qty > maxTickets(isMember)) return null;

  // ההנחות לא מצטברות: רק ההנחה הגדולה מביניהן
  let discount = 0;
  if (isMember) discount = Math.max(discount, MEMBER_DISCOUNT_PERCENT / 100);
  if (isStudent) discount = Math.max(discount, STUDENT_DISCOUNT);

  const ticketTotal = qty * TICKET_PRICE * (1 - discount);
  const feeTotal = qty * SERVICE_FEE; // עמלת השירות לא מקבלת הנחה

  return ticketTotal + feeTotal;
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE,
    SERVICE_FEE,
    MAX_TICKETS,
    MEMBER_MAX_TICKETS,
    MEMBER_DISCOUNT_PERCENT,
    STUDENT_DISCOUNT,
    maxTickets,
    calcTotal,
  };
}