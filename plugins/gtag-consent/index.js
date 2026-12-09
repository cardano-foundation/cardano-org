//
// Custom Docusaurus plugin: Google Analytics (gtag.js) that loads only after
// the visitor accepts analytics cookies in the cookie banner.
//
// It replaces the `gtag` option of preset-classic. That plugin writes
// gtag('config') into the head unconditionally, and preset plugins inject
// their tags before every other plugin and before siteConfig.headTags, so a
// consent default cannot be placed in front of it from the outside.
//
// The inline head script below:
// - sets a Consent Mode default of "denied" for every storage type,
// - defines window.cardanoAnalytics.load(), which grants analytics storage and
//   adds gtag.js with the config call (the script at most once per page),
// - calls load() right away when a stored choice says "granted", so returning
//   visitors are counted from the first page view.
// Until load() runs, no request goes to Google and no cookie is set.
//
// The storage key must match CONSENT_STORAGE_KEY in src/utils/cookieConsent.js.
//

const CONSENT_STORAGE_KEY = 'cardano-org-cookie-consent';

function headScript({ trackingID, anonymizeIP, enabled }) {
  const config = JSON.stringify(anonymizeIP ? { anonymize_ip: true } : {});
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
window.cardanoAnalytics = {
  trackingID: ${JSON.stringify(trackingID)},
  enabled: ${enabled ? 'true' : 'false'},
  loaded: false,
  load: function () {
    var a = window.cardanoAnalytics;
    if (!a.enabled) return;
    window['ga-disable-' + a.trackingID] = false;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (a.loaded) return;
    a.loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + a.trackingID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', a.trackingID, ${config});
  }
};
try {
  if (localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)}) === 'granted') {
    window.cardanoAnalytics.load();
  }
} catch (e) {}
`.trim();
}

module.exports = function gtagConsentPlugin(context, options) {
  const { trackingID, anonymizeIP = false } = options;
  if (!trackingID) {
    throw new Error('gtag-consent: the trackingID option is required');
  }
  // Same rule as the upstream gtag plugin: analytics only in production
  // builds. The head script still runs in development, so the banner works
  // there, but load() does nothing.
  const enabled = process.env.NODE_ENV === 'production';

  return {
    name: 'gtag-consent',
    getClientModules() {
      return [require.resolve('./client')];
    },
    injectHtmlTags() {
      return {
        headTags: [
          {
            tagName: 'script',
            innerHTML: headScript({ trackingID, anonymizeIP, enabled }),
          },
        ],
      };
    },
  };
};
