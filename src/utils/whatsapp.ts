import { Order } from '../types';

export function buildWhatsAppOrderUrl(whatsappNumber: string, order: Order): string {
  const modeLabel =
    order.orderMode === 'dine-in'
      ? `Dine-In (${order.tableNumber || 'Table TBD'}, ${order.guestCount || 1} guests)`
      : `Takeaway (Pickup: ${order.pickupTime || 'ASAP'})`;

  const itemsText = order.items
    .map((item) => `• ${item.quantity}x ${item.name} — ₹${item.price * item.quantity}`)
    .join('\n');

  const paymentLabel =
    order.paymentMethod === 'upi'
      ? `Paid via UPI (${order.paymentRef || 'Verified'})`
      : order.paymentMethod === 'card'
      ? `Paid via Card (${order.paymentRef || 'Verified'})`
      : 'Pay at Counter';

  const lines = [
    `*PRINCE PAVILION CAFE — NEW ORDER*`,
    `Order ID: *${order.id}*`,
    `Type: *${modeLabel}*`,
    `Customer: ${order.customerName} (${order.customerPhone})`,
    ``,
    `*Items Ordered:*`,
    itemsText,
    ``,
    `*Total: ₹${order.total}*`,
    `Payment: ${paymentLabel}`,
  ];

  if (order.notes && order.notes.trim()) {
    lines.push(`Notes: ${order.notes.trim()}`);
  }

  lines.push('', 'Sent from Prince Pavilion Cafe Web Ordering');

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${text}`;
}

export function buildWhatsAppChatUrl(whatsappNumber: string, message?: string): string {
  const text = encodeURIComponent(
    message || 'Hi Prince Pavilion Cafe! I would like to enquire about Dine-In / Takeaway.'
  );
  return `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${text}`;
}

export function buildUpiIntentUrl(upiId: string, merchantName: string, amount: number, orderId?: string): string {
  const params = new URLSearchParams({
    pa: upiId,
    pn: merchantName,
    am: amount.toFixed(2),
    cu: 'INR',
    tn: orderId ? `Order ${orderId} - Prince Pavilion Cafe` : 'Prince Pavilion Cafe Order',
  });
  return `upi://pay?${params.toString()}`;
}
