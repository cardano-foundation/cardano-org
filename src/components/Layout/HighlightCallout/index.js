import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import GradientArt from "@site/src/components/Layout/GradientArt";
import styles from "./styles.module.css";

// Gradient Art composition of each layout in Figma.
const DEFAULT_ART = { banner: "06", card: "05" };

/**
 * Explainer callout from the Figma "Banner / Explainer" and "Banner / Explainer
 * Card" sets: an optional eyebrow and a short statement on a raised surface,
 * with gradient artwork in the corner.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children Callout content, set at the Headline 4 size.
 * @param {React.ReactNode} [props.eyebrow] All-caps label above the content, such as "In plain terms".
 * @param {React.ReactNode} [props.icon] Decorative icon shown before the eyebrow and content.
 * @param {"default"|"brand"} [props.theme="default"] "default" sits on the raised surface and
 *   follows the site theme. "brand" sits on Cardano Blue with a Photon eyebrow.
 * @param {"banner"|"card"} [props.layout="banner"] "banner" is the full-width strip, "card" the
 *   519px card for a column next to body copy.
 * @param {string} [props.art] Gradient Art composition ("01", "02", "04", "05", "06"), or "none".
 *   Defaults to "06" for the banner and "05" for the card.
 * @param {string} [props.artImage] Path of a one-off artwork image that replaces the Gradient Art,
 *   for a page comp with its own art. It sits in the bottom right corner and needs a transparent
 *   background, so it works on both themes.
 * @param {string} [props.className] Extra class on the wrapper.
 */
export default function HighlightCallout({
  icon,
  eyebrow,
  children,
  theme = "default",
  layout = "banner",
  art,
  artImage,
  className,
}) {
  const resolvedLayout = layout === "card" ? "card" : "banner";
  const isBrand = theme === "brand";
  const artId = artImage ? "image" : art ?? DEFAULT_ART[resolvedLayout];
  const noise = useBaseUrl("/img/web2026/hero/noise.webp");
  const artImageUrl = useBaseUrl(artImage || "");

  return (
    <div
      className={clsx(styles.callout, styles[resolvedLayout], isBrand && styles.brand, className)}
      data-art={artId}
      style={{ "--highlight-callout-noise": `url(${noise})` }}
    >
      {artImage ? (
        <img
          src={artImageUrl}
          alt=""
          aria-hidden="true"
          className={styles.artImage}
          loading="lazy"
          decoding="async"
        />
      ) : (
        artId !== "none" && (
          <GradientArt art={artId} background={isBrand ? "dark" : "auto"} clip={false} className={styles.art} />
        )
      )}
      <span className={styles.noise} aria-hidden="true" />
      <div className={styles.content}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}
