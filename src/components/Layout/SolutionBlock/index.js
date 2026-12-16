import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import { getHeading } from "@site/src/utils/heading";
import styles from "./styles.module.css";

// Block / Solution (Figma 594:2787) and Mobile / Block / Solution (773:8533):
// an audience block with a large title, text, button, and a "Built for" list
// on the left, and a full-height photo with a round arrow on the right. Below
// 996px the photo moves to the top and the arrow to its lower right corner.

const ARROWS = {
  blue: "/img/web2026/blocks/arrow-round-blue.svg",
  purple: "/img/web2026/blocks/arrow-round-purple.svg",
  yellow: "/img/web2026/blocks/arrow-round-yellow.svg",
};

/**
 * Audience block with title, text, button, and "Built for" list next to a large photo with a round arrow.
 *
 * @param {object} props
 * @param {string} props.title Heading text, for example "For Developers".
 * @param {string|string[]} [props.description] Text, one string per paragraph. Supports `[label](url)` links and `**bold**`.
 * @param {string} [props.buttonLabel] Label of the button.
 * @param {string} [props.buttonLink] Target of the button and of the round arrow.
 * @param {string|string[]} [props.builtFor] Audiences or use cases below the rule. An array is joined with " / ".
 * @param {string} [props.builtForLabel] Label above the list. Defaults to the translated "Built for".
 * @param {string} props.image Photo path, such as "/img/web2026/blocks/solution-developers.jpg".
 * @param {string} [props.imageAlt=""] Alt text of the photo. Leave empty when it is decorative.
 * @param {string} [props.imagePosition="center"] CSS object-position of the photo inside its frame.
 * @param {string} [props.mobileImagePosition] CSS object-position of the photo below 996px, where the frame is wide and short. Defaults to `imagePosition`. Set it when a portrait photo would lose a face, for example "center 12%".
 * @param {string} [props.arrowColor="blue"] Color of the round arrow: "blue", "purple", or "yellow".
 * @param {string} [props.mobileImage="inset"] Photo below 996px: "inset" keeps it inside the page margins with the arrow at the lower right (Mobile / Block / Solution); "fullBleed" runs it edge to edge with a 64px arrow on its lower left edge (the mobile home page).
 * @param {number} [props.headingLevel=2] Heading level of the title. The look stays the same.
 * @param {string} [props.className] Extra class on the section.
 */
export default function SolutionBlock({
  title,
  description,
  buttonLabel,
  buttonLink,
  builtFor,
  builtForLabel,
  image,
  imageAlt = "",
  imagePosition = "center",
  mobileImagePosition,
  arrowColor = "blue",
  mobileImage = "inset",
  headingLevel,
  className,
}) {
  const { Tag } = getHeading(headingLevel, 2);
  const imageSrc = useBaseUrl(image);
  const arrowSrc = useBaseUrl(ARROWS[arrowColor] || ARROWS.blue);
  const paragraphs = Array.isArray(description) ? description : description ? [description] : [];
  const builtForText = Array.isArray(builtFor) ? builtFor.join(" / ") : builtFor;

  return (
    <section className={clsx(styles.block, mobileImage === "fullBleed" && styles.fullBleed, className)}>
      <div className={styles.media}>
        {image && (
          <img
            className={styles.photo}
            src={imageSrc}
            alt={imageAlt}
            style={{
              "--solution-photo-position": imagePosition,
              "--solution-photo-position-mobile": mobileImagePosition ?? imagePosition,
            }}
            loading="lazy"
            decoding="async"
          />
        )}
        {buttonLink && (
          // Same target as the button, so it stays out of the tab order and
          // the accessibility tree.
          <Link to={buttonLink} className={styles.arrow} tabIndex={-1} aria-hidden="true">
            <img src={arrowSrc} width="82.8838" height="82.2654" alt="" />
          </Link>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.top}>
          <Tag className={styles.title}>{title}</Tag>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={styles.text}>
              {parseMarkdownLikeText(paragraph)}
            </p>
          ))}
          {buttonLabel && buttonLink && (
            <Link className={clsx("button button--primary button--lg", styles.button)} to={buttonLink}>
              {buttonLabel}
            </Link>
          )}
        </div>
        {builtForText && (
          <div className={styles.builtFor}>
            <p className={styles.builtForLabel}>
              {builtForLabel ?? translate({ id: "solutionBlock.builtFor", message: "Built for" })}
            </p>
            <p className={styles.builtForList}>{builtForText}</p>
          </div>
        )}
      </div>
    </section>
  );
}
