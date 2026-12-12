import React, { useEffect, useRef, useState } from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import useHashTarget from '@site/src/utils/useHashTarget';
import {
  COOKIE_SETTINGS_HASH,
  readConsent,
  saveConsent,
} from '@site/src/utils/cookieConsent';
import styles from './styles.module.css';

// The copy matches the cookie banner on cardanofoundation.org.

const PRIVACY_POLICY_URL = 'https://cardanofoundation.org/en/privacy';

/**
 * Site-wide cookie banner that asks before Google Analytics loads. Shown at
 * the bottom of the viewport until the visitor accepts or rejects analytics
 * cookies, and again whenever the URL hash is `#cookie-settings` (the footer
 * link). Mounted once in `src/theme/Root.js`; pages do not use it.
 *
 * Takes no props.
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const regionRef = useRef(null);
  const reopened = useRef(false);

  // Called after mount and on every hash change, so the server render and
  // the first client render both have no banner and hydration matches.
  useHashTarget((id, initial) => {
    if (id !== COOKIE_SETTINGS_HASH) {
      // First visit: no choice stored yet.
      if (initial && readConsent() === null) setOpen(true);
      return;
    }
    reopened.current = !initial;
    setOpen(true);
    // Drop the hash, so a second click on the footer link opens it again.
    window.history.replaceState(
      window.history.state,
      '',
      window.location.pathname + window.location.search,
    );
  });

  // When opened from the footer link, move focus to the banner so keyboard
  // and screen reader users land on it. On first visit focus is left alone.
  useEffect(() => {
    if (open && reopened.current) regionRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const choose = (value) => {
    saveConsent(value);
    setOpen(false);
  };

  return (
    <section
      ref={regionRef}
      className={styles.banner}
      aria-label={translate({
        id: 'cookieConsent.label',
        message: 'Cookie consent',
        description: 'Accessible name of the cookie banner, read by screen readers',
      })}
      tabIndex={-1}
    >
      <div className={styles.text}>
        <p>
          <Translate
            id="cookieConsent.body"
            description="First paragraph of the cookie banner. {privacyLink} is a link to the privacy policy"
            values={{
              privacyLink: (
                <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">
                  <Translate id="cookieConsent.privacyLink" description="Link text to the privacy policy in the cookie banner">
                    Privacy Policy
                  </Translate>
                </a>
              ),
            }}
          >
            {'This website stores cookies on your computer. These cookies are used to collect information about how you interact with our website and to improve your experience. Functional cookies are necessary for the site to work and cannot be switched off. We also use optional cookies to understand how you use our website and to improve our services. To find out more about the cookies we use, see our {privacyLink}'}
          </Translate>
        </p>
        <p>
          <Translate id="cookieConsent.decline" description="Second paragraph of the cookie banner">
            If you decline, non-essential cookies will not be collected from you.
          </Translate>
        </p>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className="button button--primary"
          onClick={() => choose('granted')}
        >
          {translate({
            id: 'cookieConsent.accept',
            message: 'Accept all cookies',
            description: 'Cookie banner button that allows analytics cookies',
          })}
        </button>
        <button
          type="button"
          className="button button--primary"
          onClick={() => choose('denied')}
        >
          {translate({
            id: 'cookieConsent.reject',
            message: 'Reject non-essential cookies',
            description: 'Cookie banner button that declines analytics cookies',
          })}
        </button>
      </div>
    </section>
  );
}
