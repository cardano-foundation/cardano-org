import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import Link from "@docusaurus/Link"; // Import the Link component
import { getHeading } from "@site/src/utils/heading";

// This component shows a simple header with some text below.
// title, text, slight text, and an optional button.
// variant="block" gives the Figma "Block / Two Column" look (594:2752): an
// eyebrow, a Headline 3 title in the accent color, Body Base text capped at
// 628px, and the button 30px below. tone "primary" sets the title in the
// primary text color; tone "neutral" also sets the text in the secondary
// color; tone "inverse"
// is for the Cardano Blue band (Photon eyebrow, light title and text).

/**
 * Section title with body text, an optional list, and an optional call to action.
 *
 * @param {object} props
 * @param {string} [props.title] Heading text.
 * @param {string} [props.eyebrow] Small all-caps line above the title, in the accent color.
 * @param {string} [props.variant="default"] "block" for the compact Block / Two Column look: Headline 3 title in the accent color and text capped at 628px.
 * @param {string} [props.tone="accent"] Colors of the block variant: "accent" (accent title, primary text), "primary" (primary title and text), "neutral" (primary title, secondary text), or "inverse" (Photon eyebrow, light title and text, for the Cardano Blue band).
 * @param {string|Array|object} [props.description] Body text as a string, an array of paragraphs, or `{ list: [...] }`.
 * @param {string} [props.titleType] Title color: "red", "green", or default.
 * @param {boolean} [props.headingDot] Shows the red dot above the title.
 * @param {string[]} [props.slightText] Smaller paragraphs below the description.
 * @param {string} [props.buttonLabel] Label of the optional button.
 * @param {string} [props.buttonLink] Target of the optional button.
 * @param {number} [props.headingLevel=1] Heading level of the title. The look stays the same.
 * @param {string} [props.className] Extra class on the wrapper.
 */
export default function TitleWithText({
  title,
  eyebrow,
  variant = "default",
  tone = "accent",
  description,
  titleType,
  headingDot,
  slightText,
  buttonLabel,
  buttonLink,
  headingLevel,
  className,
}) {
  const isBlock = variant === "block";
  // The block variant sets its own text colors, so it leaves out the global
  // black-text class.
  const textClassName = isBlock ? undefined : "black-text";
  const { Tag, lookClassName } = getHeading(headingLevel, 1);
  // Function to render description content
  const renderDescriptionContent = (content) => {
    // If it's a string, render it as a paragraph
    if (typeof content === 'string') {
      return <p className={textClassName}>{parseMarkdownLikeText(content)}</p>;
    }

    // If it's an object and has a 'list' key, render it as a list
    if (content && typeof content === 'object' && content.list) {
      return (
        <div className={styles.titleWithTextWrap}>
          <ul className={textClassName}>
            {content.list.map((item, index) => (
              <li key={index}>{parseMarkdownLikeText(item)}</li>
            ))}
          </ul>
        </div>
      );
    }

    // If it's an array, render each element according to its type
    if (Array.isArray(content)) {
      return (
        <div>
          {content.map((item, index) => (
            <React.Fragment key={index}>
              {renderDescriptionContent(item)}
            </React.Fragment>
          ))}
        </div>
      );
    }
  };

  // Use titleType to dynamically change the class for the title
  let titleClassName;
  switch (titleType) {
    case "red":
      titleClassName = styles.titleTypeRed;
      break;
    case "green":
      titleClassName = styles.titleTypeGreen;
      break;
    default:
      titleClassName = styles.titleTypeBlack;
  }

  // clsx allows for conditional className inclusion based on the headingDot flag
  return (
    <div
      className={clsx(
        isBlock && styles.block,
        isBlock && tone === "primary" && styles.primary,
        isBlock && tone === "neutral" && styles.neutral,
        isBlock && tone === "inverse" && styles.inverse,
        className
      )}
    >
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      {title && (
        <Tag
          className={clsx(
            styles.title,
            { headingDot: headingDot },
            titleClassName,
            isBlock ? styles.blockTitle : lookClassName,
            eyebrow && styles.titleAfterEyebrow
          )}
        >
          {title}
        </Tag>
      )}
      {description && (
        <React.Fragment>
          {renderDescriptionContent(description)}
        </React.Fragment>
      )}
      {slightText && Array.isArray(slightText) && (
        <div>
          {slightText.map((text, index) => (
            <p key={index} className="slight-text">
              {parseMarkdownLikeText(text)}
            </p>
          ))}
        </div>
      )}
      {/* Render the button if both buttonLabel and buttonLink are provided */}
      {buttonLabel && buttonLink && (
        <Link className={clsx("button button--primary button--lg", isBlock && styles.blockButton)} to={buttonLink}>
          {buttonLabel}
        </Link>
      )}
    </div>
  );
}