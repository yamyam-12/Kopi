export let cart = [];
export let notificationMessage = { text: "" };

export const showNotification = (msg) => {
  notificationMessage.text = msg;
};

export const renderCart = () =>
  cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const addToCart = (item, quantity = 1) => {
  const existing = cart.find((p) => p.name === item.name);
  if (existing) existing.quantity += quantity;
  else cart.push({ ...item, quantity });
  showNotification(`${item.name} added to cart!`);
};

export const checkout = (updateFn) => {
  const total = renderCart();
  if (total === 0) return showNotification("Your cart is empty.");
  alert(`Thank you for your order! Total: ₱${total}`);
  cart = [];
  updateFn();
};
