// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה (לקוחה רגילה)
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס

const MEMBER_DISCOUNT = 0.2;  // 20% הנחה על מחיר הכרטיס לחברות מועדון
const MEMBER_MAX_TICKETS = 4; // מקסימום כרטיסים להזמנה (חברת מועדון)

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  // אם היא גם וגם: רק ההנחה הגדולה. ההנחות לא מצטברות.
  // עמלת השירות אף פעם לא מקבלת הנחה.
  let discount = 0;
  if (isMember) discount = MEMBER_DISCOUNT;
  if (isStudent) discount = Math.max(discount, STUDENT_DISCOUNT);
  return qty * (TICKET_PRICE * (1 - discount) + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS,
    MEMBER_DISCOUNT, MEMBER_MAX_TICKETS, STUDENT_DISCOUNT,
    maxTickets, calcTotal
  };
}