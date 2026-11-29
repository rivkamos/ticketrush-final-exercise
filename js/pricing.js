// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_MAX_TICKETS = 4; // מכסה לחברות מועדון
const MEMBER_DISCOUNT = 0.2;  // 20% הנחה על מחיר הכרטיס בלבד

function maxTickets(isMember) {                       // מחזירה את המכסה לפי סוג הלקוחה
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS; // חברה: 4, רגילה: 8
}

function calcTotal(qty, isMember) {                                 // מחשבת סכום הזמנה
  if (qty < 1 || qty > maxTickets(isMember)) return null;           // כמות לא חוקית: null
  const ticket = isMember ? TICKET_PRICE * (1 - MEMBER_DISCOUNT) : TICKET_PRICE; // מחיר כרטיס אחרי הנחה
  return qty * (ticket + SERVICE_FEE);                              // העמלה מתווספת בלי הנחה
}

if (typeof module !== 'undefined') { // רק בהרצה ב-Node (בבדיקות), לא בדפדפן
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, MEMBER_DISCOUNT, maxTickets, calcTotal }; // ייצוא לבדיקות
}