export function buildSuperQiCheckoutPayload({ courseId, amount, studentPhone, studentName }) {
  const merchantReference = `MANASA-${courseId}-${Date.now()}`;

  return {
    provider: 'SuperQi / QiCard Gateway',
    mode: 'sandbox-demo',
    merchantId: 'MANASA_IQ_DEMO',
    merchantReference,
    amount,
    currency: 'IQD',
    customer: {
      name: studentName,
      phone: studentPhone,
      country: 'IQ',
    },
    redirectUrl: `${window.location.origin}/?payment=success&ref=${merchantReference}`,
    webhookUrl: 'https://api.manasa.iq/payments/superqi/webhook',
    description: 'اشتراك تعليمي عراقي عبر منصة مناسة',
  };
}
