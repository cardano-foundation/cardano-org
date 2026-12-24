import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { getHeading } from "@site/src/utils/heading";
import SpotIllustration from "@site/src/components/Layout/SpotIllustration";
import styles from "./styles.module.css";

const IMG = "/img/web2026/cards/learn-link/";

/**
 * Link card to a topic page: a number and an arrow in the top row, a title
 * and a one-line description at the bottom. The whole card is the link.
 * "default" sits on the page surface (raised in dark mode) with a spot
 * illustration on the right, "brand" is Cardano Blue with its own
 * illustration and grain. `illustration` can also name one of the 30 Hero
 * Spot illustrations or an image path, shown in the bottom right corner.
 *
 * @param {object} props
 * @param {string} props.to Link target.
 * @param {React.ReactNode} props.title Card title.
 * @param {React.ReactNode} [props.description] One line below the title.
 * @param {React.ReactNode} [props.number] Position in a learning path, for example "01".
 * @param {string} [props.variant="default"] "default" or "brand".
 * @param {boolean|string} [props.illustration=true] `true` shows the variant's own illustration, `false` none. A Hero Spot number ("01" to "30", see SpotIllustration) or an image path shows that image instead. A brand card with such an image keeps its desktop layout on phones, without the arrow. In a narrow card the image shrinks from 192px to 128px, so it stays clear of the text.
 * @param {boolean} [props.compact=false] Height follows the content, for rows of short links.
 * @param {number} [props.headingLevel=3] Heading level of the title, 1 to 6, or 0 for no heading. The look stays the same.
 * @param {string} [props.className] Extra class on the card.
 */
export default function LearnLinkCard({
  to,
  title,
  description,
  number,
  variant = "default",
  illustration = true,
  compact = false,
  headingLevel = 3,
  className,
}) {
  const { withBaseUrl } = useBaseUrlUtils();
  const { Tag } = getHeading(headingLevel, 3);
  const isBrand = variant === "brand";
  const custom = typeof illustration === "string" && illustration !== "" ? illustration : null;
  const isHeroSpot = custom !== null && /^\d{1,2}$/.test(custom);
  const showArt = Boolean(illustration) && !compact;
  return (
    <Link
      to={to}
      className={clsx(
        styles.card,
        isBrand ? styles.brand : styles.default,
        compact && styles.compact,
        showArt && (isBrand || custom) && styles.withArt,
        showArt && custom && styles.withCustomArt,
        className
      )}
    >
      {isBrand && <span className={styles.noise} aria-hidden="true" />}
      {showArt && custom && (
        <span className={clsx(styles.illustration, styles.custom)} aria-hidden="true">
          {isHeroSpot ? (
            <SpotIllustration set="hero" illustration={custom} className={styles.customArt} />
          ) : (
            <img className={styles.customArt} src={withBaseUrl(custom)} alt="" loading="lazy" decoding="async" />
          )}
        </span>
      )}
      {showArt && !custom && (
        <span className={styles.illustration} aria-hidden="true">
          {isBrand ? (
            <>
              <img className={styles.brandArt} src={withBaseUrl(`${IMG}brand-illustration.svg`)} alt="" loading="lazy" />
              <img
                className={styles.brandArtMobile}
                src={withBaseUrl(`${IMG}brand-illustration-mobile.svg`)}
                alt=""
                loading="lazy"
              />
            </>
          ) : (
            <img className={styles.spot} src={withBaseUrl(`${IMG}spot.svg`)} alt="" loading="lazy" />
          )}
        </span>
      )}
      <div className={styles.top}>
        <span className={styles.number}>{number}</span>
        <span className={styles.arrow} aria-hidden="true" />
      </div>
      <div className={styles.text}>
        <Tag className={styles.title}>{title}</Tag>
        {description && <span className={styles.description}>{description}</span>}
      </div>
    </Link>
  );
}
