import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { translate } from "@docusaurus/Translate";
import styles from "./styles.module.css";
import OuroborosLogo from "@site/src/components/Layout/OuroborosLogo";

/** Hero artworks from the Figma "Hero / Art" set. */
export const HERO_ART_VARIANTS = ["A", "B", "C", "D", "E", "F", "G", "H"];

// Pages written before the 2026 redesign pass a bannerType. Each one maps to
// an artwork, so those pages keep a varied look without changes.
const LEGACY_ART = {
  starburst: "A",
  fluidBlue: "B",
  waves: "B",
  fluidRed: "C",
  zoomBlueRed: "C",
  braidBlue: "D",
  braidRedBlue: "D",
  braidBlack: "E",
  docs: "E",
  ouroboros: "E",
  dots: "F",
  zoom: "F",
  zoomRedWhite: "F",
  zoomRedWhiteDark: "F",
  ada: "G",
  overlap: "H",
};

function resolveArt(art, bannerType) {
  if (art === "none") return null;
  const letter = typeof art === "string" ? art.toUpperCase() : undefined;
  if (letter && HERO_ART_VARIANTS.includes(letter)) return letter.toLowerCase();
  return (LEGACY_ART[bannerType] || "A").toLowerCase();
}

function Breadcrumb({ items }) {
  const label = translate({ id: "siteHero.breadcrumb.ariaLabel", message: "Breadcrumb" });
  if (!Array.isArray(items)) {
    return (
      <nav className={styles.breadcrumb} aria-label={label}>
        {items}
      </nav>
    );
  }
  return (
    <nav className={styles.breadcrumb} aria-label={label}>
      <ol className={styles.breadcrumbList}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className={styles.breadcrumbItem}>
              {item.to && !isLast ? (
                <Link to={item.to} className={styles.breadcrumbLink}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Sub-page hero from the Figma "Hero / Sub Page" set: breadcrumb, Display Hero
 * title, lead text, an optional "In short" summary, and artwork on the right.
 * On phones the artwork moves below the text.
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Hero title.
 * @param {React.ReactNode} [props.description] Lead text below the title.
 * @param {Array<{label: React.ReactNode, to?: string}>|React.ReactNode} [props.breadcrumb] Trail above
 *   the title. An array renders links separated by slashes, the last item is the current page.
 * @param {React.ReactNode} [props.inShort] One-sentence summary below a short rule, after the
 *   "IN SHORT:" label.
 * @param {React.ReactNode} [props.inShortLabel] Replaces the translated "IN SHORT:" label.
 * @param {"A"|"B"|"C"|"D"|"E"|"F"|"G"|"H"|"none"} [props.art] Artwork from the Figma "Hero / Art"
 *   set. Without it the artwork follows `bannerType`, and falls back to "A".
 * @param {"large"|"compact"} [props.size] Large is 864px tall, compact 480px. Defaults to large
 *   when `inShort` is set, compact otherwise.
 * @param {"auto"|"brand"|"dark"} [props.theme="auto"] Brand is Cardano Blue, dark is Obsidian.
 *   "auto" uses brand in the light theme and dark in the dark theme.
 * @param {string} [props.bannerType] Banner of the previous design. Picks a matching artwork when
 *   `art` is not set; "ouroboros" also renders the Ouroboros logo as the title.
 * @param {React.ReactNode} [props.children] Extra content below the text, such as a search field.
 * @param {"display"|"h1"} [props.titleSize="display"] Display Hero, or Headline 1 for a long,
 *   tagline-like title with words too wide for the text column at Display size.
 * @param {number} [props.headingLevel=1] 1 renders the title as the page's h1. 0 renders it
 *   without heading semantics, for heroes that sit above the real page title (blog posts).
 * @param {string} [props.className] Extra class on the hero element.
 */
export default function SiteHero({
  title,
  description,
  breadcrumb,
  inShort,
  inShortLabel,
  art,
  size,
  theme = "auto",
  bannerType,
  children,
  className,
  headingLevel = 1,
  titleSize = "display",
}) {
  const TitleTag = headingLevel === 0 ? "div" : "h1";
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  // A long word (a German compound such as "Transaktionsmodell") does not fit
  // the column at Display size, so such a title is set a little smaller. The
  // limit is 12 letters ("Finanzierung"), and 13 in English, where the
  // 12-letter words fit. From 14 letters on the word may also hyphenate.
  // Japanese has no spaces and its own size rule, so it is left out.
  const titleText = [title].flat().filter((part) => typeof part === "string").join(" ");
  const longestWord = /[\u3000-\u9fff\uff00-\uffef]/.test(titleText)
    ? 0
    : Math.max(...titleText.split(/\s+/).map((word) => word.length));
  const titleClassName = clsx(
    "hero__title",
    headingLevel === 0 && "hero__title--text",
    styles.title,
    titleSize === "h1" && styles.titleH1,
    longestWord >= (currentLocale === "en" ? 13 : 12) && styles.titleLongWord,
    longestWord >= 14 && styles.titleHyphenate
  );
  const resolvedSize = size === "large" || size === "compact" ? size : inShort ? "large" : "compact";
  const resolvedTheme = theme === "brand" || theme === "dark" ? theme : "auto";
  const artLetter = resolveArt(art, bannerType);
  const artBase = useBaseUrl("/img/web2026/hero/");
  const artStyle = artLetter
    ? {
        "--site-hero-art-brand": `url(${artBase}art-${artLetter}-brand.webp)`,
        "--site-hero-art-dark": `url(${artBase}art-${artLetter}-dark.webp)`,
      }
    : undefined;

  return (
    <header
      className={clsx(
        styles.hero,
        styles[resolvedSize],
        styles[`theme_${resolvedTheme}`],
        children && styles.hasChildren,
        className
      )}
      style={artStyle}
    >
      {artLetter && <div className={styles.art} aria-hidden="true" />}
      <div className={styles.inner}>
        <div className={styles.content}>
          {breadcrumb && <Breadcrumb items={breadcrumb} />}
          {bannerType === "ouroboros" ? (
            <h1 className={titleClassName} aria-label={typeof title === "string" ? title : undefined}>
              <OuroborosLogo className={styles.ouroborosLogo} />
            </h1>
          ) : (
            <TitleTag className={titleClassName}>{title}</TitleTag>
          )}
          {description && <p className={styles.description}>{description}</p>}
          {inShort && (
            <>
              <span className={styles.rule} aria-hidden="true" />
              <p className={styles.inShort}>
                <span className={styles.inShortLabel}>
                  {inShortLabel ?? translate({ id: "siteHero.inShort.label", message: "In short:" })}
                </span>{" "}
                {inShort}
              </p>
            </>
          )}
          {children && <div className={styles.heroChildren}>{children}</div>}
        </div>
      </div>
    </header>
  );
}
