// Stores the visitor's cookie choice and applies it to Google Analytics.
// The analytics loader itself is the head script of plugins/gtag-consent,
// which reads the same storage key before the page renders.

/** localStorage key. Must match CONSENT_STORAGE_KEY in plugins/gtag-consent. */
export const CONSENT_STORAGE_KEY = 'cardano-org-cookie-consent';

/** URL hash that opens the cookie settings, used by the footer link. */
export const COOKIE_SETTINGS_HASH = 'cookie-settings';

/**
 * The stored choice: 'granted', 'denied', or null when the visitor has not
 * chosen yet or storage is unavailable.
 *
 * @returns {'granted'|'denied'|null}
 */
export function readConsent() {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

// Removes the Google Analytics cookies (_ga, _ga_<id>) for this host and its
// parent domains, since gtag.js sets them on the widest domain it can.
function deleteAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => /^_ga(_|$)/.test(name));
  const parts = window.location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < parts.length - 1; i += 1) {
    domains.push(`; domain=.${parts.slice(i).join('.')}`);
  }
  names.forEach((name) => {
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    });
  });
}

/**
 * Saves the choice and applies it right away. Granting loads analytics.
 * Denying after an earlier grant stops collection and deletes the cookies.
 *
 * @param {'granted'|'denied'} value
 */
export function saveConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  const analytics = window.cardanoAnalytics;
  if (value === 'granted') {
    analytics?.load();
    return;
  }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }
  if (analytics?.trackingID) {
    window[`ga-disable-${analytics.trackingID}`] = true;
  }
  deleteAnalyticsCookies();
}
