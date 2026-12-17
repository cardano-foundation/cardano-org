import React, {useId, useRef} from "react";
import clsx from "clsx";
import {useHistory} from "@docusaurus/router";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Translate, {translate} from "@docusaurus/Translate";
import {getHeading} from "@site/src/utils/heading";
import styles from "./styles.module.css";

// The sign-up itself is the Community Digest Mautic form on /newsletter. That
// form needs a consent checkbox and reCAPTCHA, which do not fit this band, so
// the band opens /newsletter and the form there is prefilled with the address.
// The address travels in the router state, never in the URL: analytics records
// the page URL, and an email address must not end up there.
const NEWSLETTER_PATH = "/newsletter";
const FORM_ANCHOR = "mautic-form-container-11";
const PRIVACY_POLICY_URL = "https://cardanofoundation.org/en/privacy";

/**
 * Newsletter sign-up band: title and text on the left, email field and
 * Subscribe button on the right. Submitting opens /newsletter, where the
 * Community Digest form is prefilled with the email address (passed in the
 * router state as `subscribeEmail`, not in the URL). Place it directly above
 * the footer.
 *
 * @param {object} props
 * @param {string} [props.title] Heading text. Defaults to "Sign up for Cardano updates".
 * @param {string} [props.description] Text below the title.
 * @param {React.ReactNode} [props.note] Small print below the form. Defaults to a line with a link to the privacy policy.
 * @param {number} [props.headingLevel=2] Heading level of the title, 1 to 6. The look stays the same.
 * @param {string} [props.className] Extra class on the outer section.
 */
export default function Subscribe({
  title,
  description,
  note,
  headingLevel = 2,
  className,
}) {
  const history = useHistory();
  const action = useBaseUrl(NEWSLETTER_PATH);
  const inputId = useId();
  const inputRef = useRef(null);
  const {Tag} = getHeading(headingLevel, 2);

  const handleSubmit = (event) => {
    event.preventDefault();
    history.push(
      {pathname: action, hash: `#${FORM_ANCHOR}`},
      {subscribeEmail: inputRef.current?.value.trim() ?? ""},
    );
  };

  return (
    <section className={clsx(styles.subscribe, className)}>
      <div className={styles.content}>
        <div className={styles.intro}>
          <Tag className={styles.title}>
            {title ??
              translate({id: "subscribe.title", message: "Sign up for Cardano updates"})}
          </Tag>
          <p className={styles.description}>
            {description ??
              translate({
                id: "subscribe.description",
                message:
                  "News, events, and opportunities delivered twice a month to your inbox.",
              })}
          </p>
        </div>
        <form
          className={styles.form}
          action={action}
          onSubmit={handleSubmit}>
          <label className={styles.label} htmlFor={inputId}>
            {translate({id: "subscribe.label", message: "Email address"})}
          </label>
          <div className={styles.row}>
            {/* No name attribute: without JavaScript the form still opens
                /newsletter, but the address stays out of the URL. */}
            <input
              ref={inputRef}
              id={inputId}
              className={styles.input}
              type="email"
              required
              autoComplete="email"
              spellCheck={false}
              placeholder={translate({
                id: "subscribe.placeholder",
                message: "name@website.com",
              })}
            />
            <button type="submit" className={clsx("button button--accent", styles.button)}>
              {translate({id: "subscribe.button", message: "Subscribe"})}
            </button>
          </div>
          <p className={styles.note}>
            {note ?? (
              <Translate
                id="subscribe.note"
                description="Small print below the newsletter sign-up band. {privacyLink} is a link to the privacy policy"
                values={{
                  privacyLink: (
                    <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">
                      <Translate id="subscribe.privacyLink" description="Link text to the privacy policy in the newsletter sign-up band">
                        privacy policy
                      </Translate>
                    </a>
                  ),
                }}>
                {"Unsubscribe any time. Read the {privacyLink}."}
              </Translate>
            )}
          </p>
        </form>
      </div>
      <hr className={styles.divider} />
    </section>
  );
}
