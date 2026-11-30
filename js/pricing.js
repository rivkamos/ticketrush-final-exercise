// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_MAX_TICKETS = 6; 
const MEMBER_DISCOUNT_PCT = 20;
const STUDENT_DISCOUNT = 15; // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}


function calcTotal(qty, isMember = false, isStudent = false) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  // זכאית לשתי הנחות? מקבלת רק את הגדולה
  const discountPct = Math.max(
    isMember ? MEMBER_DISCOUNT_PCT : 0,
    isStudent ? STUDENT_DISCOUNT : 0
  );
  const ticketPrice = TICKET_PRICE * (100 - discountPct) / 100;
  return qty * (ticketPrice + SERVICE_FEE); // העמלה בלי הנחה
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, MEMBER_DISCOUNT_PCT, STUDENT_DISCOUNT, maxTickets, calcTotal };}
