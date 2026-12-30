/* Clip webhook — recibe notificaciones de estado (COMPLETED/PENDING/CANCELED/refunds).
   Stub: responde 200 para que Clip no reintente, y registra el evento en logs.
   (La confirmación del cobro con tarjeta ya es síncrona vía clip-pay; esto es para reconciliación futura.) */
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }
  try {
    var payload = JSON.parse(event.body || '{}');
    console.log('[Clip webhook]', JSON.stringify({
      id: payload.id,
      status: payload.resource_status || payload.status,
      transaction_id: payload.transaction_id,
      payment_type: payload.payment_type,
      customer_email: payload.customer_email,
      me_reference_id: payload.me_reference_id
    }));
  } catch (e) {
    console.log('[Clip webhook] parse error', e.message);
  }
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ received: true }) };
};
