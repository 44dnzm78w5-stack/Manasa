import test from 'node:test';
import assert from 'node:assert/strict';

global.window = { location: { origin: 'https://manasa.iq' } };
const { buildSuperQiCheckoutPayload } = await import('../src/payments.js');

test('builds a SuperQi/QiCard sandbox checkout payload in IQD', () => {
  const payload = buildSuperQiCheckoutPayload({
    courseId: 'math-weak-net',
    amount: 39000,
    studentPhone: '07701234567',
    studentName: 'سارة من الموصل',
  });

  assert.equal(payload.provider, 'SuperQi / QiCard Gateway');
  assert.equal(payload.currency, 'IQD');
  assert.equal(payload.amount, 39000);
  assert.equal(payload.customer.country, 'IQ');
  assert.match(payload.redirectUrl, /payment=success/);
  assert.match(payload.webhookUrl, /superqi\/webhook/);
});
