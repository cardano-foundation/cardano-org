import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { getHeading } from "@site/src/utils/heading";

import styles from "./styles.module.css";

// Spot illustrations of the banner, with the banner themes each one has a file
// for. A file has the banner color baked in. A "baked" file also carries the
// Figma grain, so it sits above the grain layer. Baked files are desktop
// exports, so phones show "01" instead, as the Figma mobile frames do, unless
// `phones` is set because the mobile frames use the same illustration.
const ILLUSTRATIONS = {
  "01": { themes: ["brand", "dark"] },
  "03": { themes: ["brand"], baked: true },
  "05": { themes: ["brand"], baked: true, phones: true },
};

/** Spot illustrations available for the banner. */
export const PAGE_CTA_ILLUSTRATIONS = Object.keys(ILLUSTRATIONS);

/**
 * Rounded call to action banner from the Figma "Banner / CTA" set, with a spot
 * illustration on the right. With a description it uses the "Heading + Body"
 * layout, without one the larger "Statement" layout.
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Heading of the banner.
 * @param {React.ReactNode} [props.description] Text below the heading.
 * @param {string} props.href Target of the main button.
 * @param {React.ReactNode} props.buttonText Label of the main button.
 * @param {{ href: string, label: React.ReactNode }} [props.secondaryButton] Optional outline
 *   button next to the main one.
 * @param {"dark"|"brand"} [props.theme] Obsidian banner with a Primary button, or Cardano Blue
 *   banner with a cream button. Defaults from `variant`.
 * @param {"secondary"|"primary"} [props.variant="secondary"] Older name for the theme:
 *   "secondary" is dark, "primary" is brand.
 * @param {string} [props.illustration="01"] Spot illustration on the right: "01", "03", "05", or
 *   "none". "03" and "05" exist for the brand theme; the dark theme shows "01", and phones show
 *   "01" in place of "03".
 * @param {number} [props.headingLevel=2] Heading level of the title. The look stays the same.
 * @param {string} [props.className] Extra class on the section.
 */
export default function PageCTA({
  title,
  description,
  href,
  buttonText,
  secondaryButton = null,
  theme,
  variant = "secondary",
  illustration = "01",
  headingLevel,
  className,
}) {
  const resolvedTheme = theme === "brand" || theme === "dark" ? theme : variant === "primary" ? "brand" : "dark";
  const isBrand = resolvedTheme === "brand";
  const { Tag } = getHeading(headingLevel, 2);
  const requested = ILLUSTRATIONS[illustration];
  const illustrationId = !requested ? null : requested.themes.includes(resolvedTheme) ? illustration : "01";
  const illustrationSrc = useBaseUrl(
    `/img/web2026/illustrations/spot-${illustrationId || "01"}-on-${resolvedTheme}.webp`
  );
  const fallbackSrc = useBaseUrl(`/img/web2026/illustrations/spot-01-on-${resolvedTheme}.webp`);
  const isBaked = Boolean(illustrationId && ILLUSTRATIONS[illustrationId].baked);
  const phoneSrc = illustrationId && ILLUSTRATIONS[illustrationId].phones ? illustrationSrc : fallbackSrc;
  const noise = useBaseUrl("/img/web2026/hero/noise.webp");

  return (
    <section className={clsx(styles.section, className)}>
      <div className={styles.wrap}>
        <div
          className={clsx(
            styles.banner,
            isBrand ? styles.brand : styles.dark,
            description ? styles.headingBody : styles.statement,
            illustrationId && styles.hasIllustration
          )}
          style={{ "--page-cta-noise": `url(${noise})` }}
        >
          {illustrationId && !isBaked && (
            <img
              className={styles.illustration}
              src={illustrationSrc}
              width="353"
              height="353"
              alt=""
              loading="lazy"
              decoding="async"
            />
          )}
          {isBaked && (
            <picture>
              <source media="(min-width: 997px)" srcSet={illustrationSrc} />
              <img
                className={clsx(styles.illustration, styles.baked, illustrationId === "05" && styles.wideFade)}
                src={phoneSrc}
                width="353"
                height="353"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </picture>
          )}
          <span className={styles.noise} aria-hidden="true" />
          <div className={styles.content}>
            <div className={styles.text}>
              <Tag className={styles.title}>{title}</Tag>
              {description && <p className={styles.description}>{description}</p>}
            </div>
            <div className={styles.buttonRow}>
              <Link
                className={clsx("button", isBrand ? "button--secondary" : "button--primary", styles.mainButton)}
                to={href}
              >
                {buttonText}
              </Link>
              {secondaryButton && (
                <Link
                  className={clsx("button button--outline button--secondary", styles.outlineButton)}
                  to={secondaryButton.href}
                >
                  {secondaryButton.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
