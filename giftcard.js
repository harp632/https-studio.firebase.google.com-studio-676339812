// giftcard.js

// دالة إنشاء ختم (Seal) بطاقة هدية بقيمة 1000 USDT
function sealGiftCard(userId) {
  return {
    cardValue: 1000,
    currency: "USDT",
    issuedTo: userId,
    issuedAt: new Date().toISOString(),
    seal: generateSeal(userId, 1000, "USDT")
  };
}

// دالة مساعدة لتوليد ختم بسيط (رمز تحقق)
function generateSeal(userId, value, currency) {
  // مثال: ختم باستخدام hash بسيط (لا يُستخدم للإنتاج)
  return Buffer.from(`${userId}:${value}:${currency}`).toString('base64');
}

// دالة لتوليد 50 بطاقة هدية بقيمة 1000 USDT
function generateGiftCards(count = 50) {
  const giftCards = [];
  for (let i = 1; i <= count; i++) {
    giftCards.push(sealGiftCard(`user${i}`));
  }
  return giftCards;
}

module.exports = { sealGiftCard, generateGiftCards };