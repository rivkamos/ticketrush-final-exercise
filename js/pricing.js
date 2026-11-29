// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_MAX_TICKETS = 4;  // מכסה לחברות מועדון
const MEMBER_DISCOUNT = 0.2;   // 20% לחברות מועדון
const STUDENT_DISCOUNT = 0.15; // 15% לסטודנטיות

function maxTickets(isMember) {                       // מחזירה את המכסה לפי סוג הלקוחה
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS; // חברה: 4, רגילה: 8
}

function calcTotal(qty, isMember, isStudent) {                      // החתימה הסופית לפי החלטת המוצר
  if (qty < 1 || qty > maxTickets(isMember)) return null;           // כמות לא חוקית: null
  let discount = 0;                                                 // ברירת מחדל: בלי הנחה
  if (isMember) discount = Math.max(discount, MEMBER_DISCOUNT);     // חברה: 20%
  if (isStudent) discount = Math.max(discount, STUDENT_DISCOUNT);   // סטודנטית: 15%, רק אם גדולה יותר
  const ticket = TICKET_PRICE * (1 - discount);                     // הנחה אחת בלבד, לא מצטברת
  return qty * (ticket + SERVICE_FEE);                              // העמלה תמיד בלי הנחה
}

if (typeof module !== 'undefined') { // רק בהרצה ב-Node
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, MEMBER_DISCOUNT, STUDENT_DISCOUNT, maxTickets, calcTotal }; // ייצוא כל הקבועים והפונקציות
}