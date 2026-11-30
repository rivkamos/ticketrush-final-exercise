// מחירון TicketRush
const TICKET_PRICE = 350;            // ₪ לכרטיס
const SERVICE_FEE = 12;              // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;               // מקסימום כרטיסים להזמנה
const MEMBER_MAX_TICKETS = 4;        // מקסימום לחברת מועדון
const MEMBER_DISCOUNT_PERCENT = 20;  // % הנחה לחברת מועדון
const STUDENT_DISCOUNT_PERCENT = 15; // % הנחה לסטודנטית
const STUDENT_DISCOUNT = STUDENT_DISCOUNT_PERCENT / 100; // נשמר בשביל הקוד של דנה

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;

  // ההנחות לא מצטברות: לוקחים את הגדולה מביניהן
  let discountPercent = 0;
  if (isMember) discountPercent = Math.max(discountPercent, MEMBER_DISCOUNT_PERCENT);
  if (isStudent) discountPercent = Math.max(discountPercent, STUDENT_DISCOUNT_PERCENT);

  const ticketPrice = TICKET_PRICE * (100 - discountPercent) / 100;
  return qty * (ticketPrice + SERVICE_FEE); // עמלה בלי הנחה
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS,
    MEMBER_DISCOUNT_PERCENT, STUDENT_DISCOUNT_PERCENT, STUDENT_DISCOUNT,
    maxTickets, calcTotal
  };
}