import React, { useEffect, useRef, useState } from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import useHashTarget from '@site/src/utils/useHashTarget';
import {
  COOKIE_SETTINGS_HASH,
  readConsent,
  saveConsent,
} from '@site/src/utils/cookieConsent';
import styles from './styles.module.css';

// PLACEHOLDER COPY: the banner text and button labels below are placeholders
// until the final copy arrives. Their translation keys are not in
// i18n/en/code.json yet; add them with the final copy.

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
      aria-labelledby="cookie-consent-title"
      tabIndex={-1}
    >
      <div className={styles.text}>
        <h2 id="cookie-consent-title" className={styles.title}>
          <Translate id="cookieConsent.title" description="Heading of the cookie banner">
            Cookies on cardano.org
          </Translate>
        </h2>
        <p className={styles.body}>
          <Translate
            id="cookieConsent.body"
            description="Text of the cookie banner. {privacyLink} is a link to the privacy policy"
            values={{
              privacyLink: (
                <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">
                  <Translate id="cookieConsent.privacyLink" description="Link text to the privacy policy in the cookie banner">
                    privacy policy
                  </Translate>
                </a>
              ),
            }}
          >
            {'Placeholder text: we would like to use analytics cookies to understand how the site is used. They are only set if you accept. Read more in the {privacyLink}.'}
          </Translate>
        </p>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className="button button--primary"
          onClick={() => choose('denied')}
        >
          {translate({
            id: 'cookieConsent.reject',
            message: 'Reject',
            description: 'Cookie banner button that declines analytics cookies',
          })}
        </button>
        <button
          type="button"
          className="button button--primary"
          onClick={() => choose('granted')}
        >
          {translate({
            id: 'cookieConsent.accept',
            message: 'Accept',
            description: 'Cookie banner button that allows analytics cookies',
          })}
        </button>
      </div>
    </section>
  );
}
