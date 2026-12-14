import type { LanguageCode } from '../types/chat';

/**
 * ZERO-COST MONETIZATION CONFIG
 * ------------------------------
 * 1. Create a free product on LemonSqueezy, Gumroad, Paddle, or Shopier (0 monthly fee).
 * 2. Paste your checkout link below in `checkoutUrls`.
 * 3. Configure the checkout "Redirect URL after purchase" to:
 *      https://YOUR-DOMAIN.com/?unlock=CW2026PRO
 *    (or give buyers an unlock code like `CW2026PRO` on the receipt page!).
 * 4. Users are unlocked permanently in localStorage with zero backend costs.
 */

export interface RegionalPrice {
  display: string;
  originalDisplay: string;
  currency: string;
  checkoutUrl: string;
}

export const BRAND_CONFIG = {
  name: 'ChatWrapped',
  domain: 'chatwrapped.app',
  year: 2026,
  // Add any valid unlock codes you issue on Gumroad / LemonSqueezy / Shopier receipts
  validUnlockCodes: ['CW2026PRO', 'WRAPPED2026', 'VIP2026', 'LAUNCH2026'],
  // Set to false in production once you connect your live payment link
  enableOwnerPreviewUnlock: true,
};

export const REGIONAL_PRICING: Record<LanguageCode, RegionalPrice> = {
  en: {
    display: '$3.99',
    originalDisplay: '$9.99',
    currency: 'USD',
    checkoutUrl: 'https://your-store.lemonsqueezy.com/buy/chatwrapped-2026',
  },
  tr: {
    display: '₺99',
    originalDisplay: '₺249',
    currency: 'TRY',
    checkoutUrl: 'https://www.shopier.com/chatwrapped2026',
  },
  es: {
    display: '$3.99',
    originalDisplay: '$9.99',
    currency: 'USD',
    checkoutUrl: 'https://your-store.lemonsqueezy.com/buy/chatwrapped-2026',
  },
  pt: {
    display: 'R$ 19,90',
    originalDisplay: 'R$ 49,90',
    currency: 'BRL',
    checkoutUrl: 'https://your-store.lemonsqueezy.com/buy/chatwrapped-2026',
  },
  de: {
    display: '€3.99',
    originalDisplay: '€9.99',
    currency: 'EUR',
    checkoutUrl: 'https://your-store.lemonsqueezy.com/buy/chatwrapped-2026',
  },
  fr: {
    display: '€3.99',
    originalDisplay: '€9.99',
    currency: 'EUR',
    checkoutUrl: 'https://your-store.lemonsqueezy.com/buy/chatwrapped-2026',
  },
  ar: {
    display: '$3.99',
    originalDisplay: '$9.99',
    currency: 'USD',
    checkoutUrl: 'https://your-store.lemonsqueezy.com/buy/chatwrapped-2026',
  },
};

const STORAGE_KEY = 'chatwrapped_pro_unlocked_v1';

export function isProUnlocked(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setProUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) {
      localStorage.setItem(STORAGE_KEY, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // ignore storage errors in private mode
  }
}

export function verifyUnlockCode(input: string): boolean {
  const normalized = input.trim().toUpperCase();
  if (BRAND_CONFIG.validUnlockCodes.includes(normalized)) {
    setProUnlocked(true);
    return true;
  }
  return false;
}
