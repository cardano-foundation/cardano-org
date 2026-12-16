import React, {useId} from "react";
import clsx from "clsx";
import {useHistory} from "@docusaurus/router";
import useBaseUrl from "@docusaurus/useBaseUrl";
import {translate} from "@docusaurus/Translate";
import {getHeading} from "@site/src/utils/heading";
import styles from "./styles.module.css";

// The sign-up itself is the HubSpot Community Digest form on /newsletter. That
// form needs a consent checkbox and reCAPTCHA, which do not fit this band, so
// the band sends the address there and HubSpot prefills it from ?email=.
const NEWSLETTER_PATH = "/newsletter";
const FORM_ANCHOR = "digestForm";

/**
 * Newsletter sign-up band: title and text on the left, email field and
 * Subscribe button on the right. Submitting opens /newsletter with the email
 * prefilled in the HubSpot Community Digest form. Place it directly above the
 * footer.
 *
 * @param {object} props
 * @param {string} [props.title] Heading text. Defaults to "Sign up for Cardano updates".
 * @param {string} [props.description] Text below the title.
 * @param {React.ReactNode} [props.note] Small print below the form.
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
  const {Tag} = getHeading(headingLevel, 2);

  const handleSubmit = (event) => {
    // Without JavaScript the form submits natively as GET to the same URL.
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email") ?? "";
    const query = new URLSearchParams({email: String(email).trim()});
    history.push(`${action}?${query.toString()}#${FORM_ANCHOR}`);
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
          method="get"
          onSubmit={handleSubmit}>
          <label className={styles.label} htmlFor={inputId}>
            {translate({id: "subscribe.label", message: "Email address"})}
          </label>
          <div className={styles.row}>
            <input
              id={inputId}
              className={styles.input}
              type="email"
              name="email"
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
            {note ??
              translate({
                id: "subscribe.note",
                message: "Unsubscribe any time. [Privacy note]",
              })}
          </p>
        </form>
      </div>
      <hr className={styles.divider} />
    </section>
  );
}
