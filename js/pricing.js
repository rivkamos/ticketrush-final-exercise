// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
<<<<<<< HEAD
const MEMBER_PRICE = Math.round(TICKET_PRICE * 0.8); // ₪ לכרטיס לחברת מועדון (20% הנחה)
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס (בלי הנחה)
const MAX_TICKETS = 8;    // מקסימום כרטיסים ללקוחה רגילה
const MEMBER_MAX_TICKETS = 4; // מקסימום כרטיסים לחברת מועדון
=======
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס
>>>>>>> origin/dana/promo

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

<<<<<<< HEAD
function calcTotal(qty, isMember) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const price = isMember ? MEMBER_PRICE : TICKET_PRICE;
  return qty * (price + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, MEMBER_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, maxTickets, calcTotal };
}
=======
function calcTotal(qty, isStudent) {
  const ticket = isStudent ? TICKET_PRICE * (1 - STUDENT_DISCOUNT) : TICKET_PRICE;
  return qty * (ticket + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}
>>>>>>> origin/dana/promo
