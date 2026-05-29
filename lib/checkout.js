export const generateWhatsAppOrder = (items, customer) => {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  let msg = 'Hello, I would like to place an order:\n\n';
  let total = 0;

  items.forEach((item) => {
    const itemTotal = Number(item.price || 0) * Number(item.quantity || 1);
    total += itemTotal;
    msg += `${item.quantity}x ${item.name} — ₦${itemTotal.toLocaleString()}\n`;
  });

  msg += `\nTotal: ₦${total.toLocaleString()}`;
  msg += `\n\nName: ${customer.name}`;
  msg += `\nDelivery/Pickup: ${customer.deliveryMethod}`;

  if (customer.deliveryMethod === 'Delivery') {
    msg += `\nAddress: ${customer.address}`;
  }

  if (customer.specialInstructions) {
    msg += `\n\nSpecial Instructions: ${customer.specialInstructions}`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
};