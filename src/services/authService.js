const SIMULATED_DELAY_MS = 180;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function loginRequest({ email, password }) {
  await delay(SIMULATED_DELAY_MS);
  if (!email || !password) {
    throw new Error('Email and password are required.');
  }
  return {
    id: 'usr-01',
    name: email.split('@')[0].toUpperCase(),
    email,
  };
}

export async function registerRequest({ name, email, password }) {
  await delay(SIMULATED_DELAY_MS);
  if (!name || !email || !password) {
    throw new Error('All fields are required.');
  }
  return {
    id: 'usr-02',
    name: name.toUpperCase(),
    email,
  };
}

export async function submitCheckoutOrder({ shipping, items, total }) {
  await delay(SIMULATED_DELAY_MS);
  if (!items || items.length === 0) {
    throw new Error('Cart is empty.');
  }
  return {
    orderNumber: `PW-${String(Date.now()).slice(-6)}`,
    shipping,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    total,
    createdAt: new Date().toISOString(),
  };
}
