export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures gracefully
  }
}

export function removeStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

export const STORAGE_KEYS = {
  CART: 'velora_cart_v1',
  WISHLIST: 'velora_wishlist_v1',
  NEWSLETTER: 'velora_newsletter_v1',
  DEMO_ORDERS: 'velora_demo_orders_v1',
  SESSION: 'velora_demo_session_v1',
  ACCOUNTS: 'velora_demo_accounts_v1',
} as const;
