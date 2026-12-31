// js/refund.js – החזר כספי בביטול הזמנה.
// הלקוחה מקבלת בחזרה 90% ממחיר הכרטיס. עמלת השירות אינה מוחזרת.
const { TICKET_PRICE } = require('./pricing');

const REFUND_RATE = 0.9;

function calcRefund(qty) {
  if (!Number.isInteger(qty) || qty <= 0) return null;
  return qty * TICKET_PRICE * REFUND_RATE;
}

module.exports = { calcRefund, REFUND_RATE };
