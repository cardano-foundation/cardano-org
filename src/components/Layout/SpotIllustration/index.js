import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";

const COUNTS = { spot: 6, hero: 30 };

/**
 * Square illustration from the Figma "Illustration / Spot" (01 to 06, on the
 * Clarity page color) and "Illustration / Hero Spot" (01 to 30, on Cardano
 * Blue) sets. The background color is part of the image, so place it on a
 * surface of the same color, or let it show as a tile.
 *
 * @param {object} props
 * @param {string|number} [props.illustration="01"] Number of the illustration in its set.
 * @param {"spot"|"hero"} [props.set="spot"] "spot" for Illustration / Spot, "hero" for
 *   Illustration / Hero Spot.
 * @param {string} [props.alt=""] Text alternative. Leave empty when the illustration is decorative.
 * @param {string} [props.className] Extra class on the image, for size and position.
 */
export default function SpotIllustration({ illustration = "01", set = "spot", alt = "", className }) {
  const resolvedSet = set === "hero" ? "hero" : "spot";
  const number = Math.min(Math.max(parseInt(illustration, 10) || 1, 1), COUNTS[resolvedSet]);
  const id = String(number).padStart(2, "0");
  const src = useBaseUrl(`/img/web2026/illustrations/${resolvedSet === "hero" ? "hero-spot" : "spot"}-${id}.webp`);

  return (
    <img
      className={clsx(styles.illustration, className)}
      src={src}
      width="600"
      height="600"
      alt={alt}
      aria-hidden={alt ? undefined : "true"}
      loading="lazy"
      decoding="async"
    />
  );
}
