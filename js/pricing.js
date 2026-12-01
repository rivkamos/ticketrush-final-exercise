// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה

const MEMBER_MAX_TICKETS = 4;          // מכסה לחברת מועדון
const MEMBER_DISCOUNT_PERCENT = 20;    // הנחה לחברת מועדון (על הכרטיס בלבד)
const STUDENT_DISCOUNT_PERCENT = 15;   // מבצע סטודנטיות (על הכרטיס בלבד)
const STUDENT_DISCOUNT = STUDENT_DISCOUNT_PERCENT / 100; // נשאר כי הקוד של דנה מייצא אותו

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;   // כמות לא חוקית

  // ההנחות לא מצטברות: לוקחים רק את הגדולה
  let discountPercent = 0;
  if (isMember) discountPercent = Math.max(discountPercent, MEMBER_DISCOUNT_PERCENT);
  if (isStudent) discountPercent = Math.max(discountPercent, STUDENT_DISCOUNT_PERCENT);

  const ticketPrice = TICKET_PRICE * (100 - discountPercent) / 100;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}