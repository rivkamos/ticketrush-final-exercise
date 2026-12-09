// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס

const MEMBER_MAX_TICKETS = 4;   // club members: up to 4 tickets per order
const MEMBER_DISCOUNT_PCT = 20; // club members: 20% off the ticket price only

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;
  const memberDiscount = isMember ? MEMBER_DISCOUNT_PCT / 100 : 0;
  const studentDiscount = isStudent ? STUDENT_DISCOUNT : 0;
  const discount = Math.max(memberDiscount, studentDiscount); // discounts do not stack
  const ticketPrice = TICKET_PRICE * (1 - discount);
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}
