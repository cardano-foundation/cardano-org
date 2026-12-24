import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";
import Link from "@docusaurus/Link";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import { getHeading } from "@site/src/utils/heading";

//
// This component:
// shows the Figma "Block / Intro" (594:2749): a large title on the left and,
// on the right, an optional lead, the body text, an optional highlighted
// line (quote) and a call to action button. Below 996px everything stacks
// and the button spans the full width (Mobile / Block / Intro, 773:8449).
// titleSize "h1" sets the title in Headline 1 (56px), as in the Figma
// "Block / Worked Example" (1080:25825).

/**
 * Large title on the left; lead, text, highlighted line, and button on the right.
 *
 * @param {object} props
 * @param {string} props.title Heading text.
 * @param {string|string[]} props.description Text, one string per paragraph.
 * @param {string} [props.lead] Larger lead paragraph above the text.
 * @param {string|Array} [props.quote] Highlighted line below the text, in the lead style.
 * @param {string} [props.buttonLabel] Label of the optional button.
 * @param {string} [props.buttonLink] Target of the optional button.
 * @param {string} [props.titleSize="intro"] "intro" for the 72px Block / Intro title, "h1" for the 56px Headline 1 title (as in Block / Worked Example).
 * @param {boolean} [props.headingDot] Shows the red dot above the title.
 * @param {number} [props.headingLevel=1] Heading level of the title. The look stays the same.
 * @param {string} [props.className] Extra class on the wrapper.
 */
export default function FeaturedTitleWithText({
  title,
  description,
  lead,
  quote,
  buttonLabel,
  buttonLink,
  titleSize = "intro",
  headingDot,
  headingLevel,
  className,
}) {
  const { Tag } = getHeading(headingLevel, 1);
  const paragraphs = Array.isArray(description) ? description : description ? [description] : [];

  return (
    <div className={clsx(styles.block, className)}>
      <Tag className={clsx({ headingDot: headingDot }, styles.title, titleSize === "h1" && styles.titleH1)}>{title}</Tag>
      <div className={styles.content}>
        <div className={styles.copy}>
          {lead && <p className={styles.lead}>{parseMarkdownLikeText(lead)}</p>}
          {paragraphs.length > 0 && (
            <div className={styles.body}>
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{parseMarkdownLikeText(paragraph)}</p>
              ))}
            </div>
          )}
          {quote && <p className={clsx(styles.lead, styles.quote)}>{quote}</p>}
        </div>
        {buttonLabel && buttonLink && (
          <Link className={clsx("button button--primary button--lg", styles.button)} to={buttonLink}>
            {buttonLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
