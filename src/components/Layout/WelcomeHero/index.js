import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import styles from "./styles.module.css";

// Keeps the last two words of a title line together when they fit, so a
// narrow screen breaks "Made for trust." as "Made / for trust." instead of
// leaving the last word alone. A pair wider than the line still wraps (see
// .nowrap). Lines without spaces, such as Japanese, and non-string titles are
// returned as they are.
function keepLastWordsTogether(line) {
  if (typeof line !== "string") return line;
  const words = line.split(" ");
  if (words.length < 3) return line;
  // Long pairs (German "Vertrauen geschaffen.") would leave a lone first word, so only
  // short pairs are kept together.
  if (words.slice(-2).join(" ").length > 12) return line;
  return (
    <>
      {words.slice(0, -2).join(" ")}{" "}
      <span className={styles.nowrap}>{words.slice(-2).join(" ")}</span>
    </>
  );
}

/**
 * Homepage hero from the Figma "Hero / Home" set: a centered display title,
 * a short description and a "Get Started" button over the soft circle artwork.
 * The colors follow the page surface, so it works in the light and dark theme.
 *
 * @param {object} props
 * @param {string|string[]} props.title Hero title, or an array of lines. Each line starts on a new line, and a line that wraps is balanced.
 * @param {React.ReactNode} [props.description] Text below the title.
 * @param {React.ReactNode} [props.children] Content below the buttons, such as the intent chips.
 * @param {boolean} [props.showWhatIsCardano=true] Shows a "What is Cardano?" button before
 *   "Get Started".
 * @param {(event: React.MouseEvent) => void} [props.onGetStartedClick] Called when "Get Started"
 *   is clicked, for example to open a menu instead of following the link. Call
 *   `event.preventDefault()` to stay on the page. Without it the button links to /get-started.
 */
function WelcomeHero({ title, description, children, showWhatIsCardano = true, onGetStartedClick }) {
  const artBase = useBaseUrl("/img/web2026/hero/");

  return (
    <header
      className={styles.hero}
      style={{
        "--welcome-hero-shape": `url(${artBase}home-shape.svg)`,
        "--welcome-hero-noise": `url(${artBase}noise.webp)`,
      }}
    >
      <div className={styles.art} aria-hidden="true">
        <span className={styles.shape} />
        <span className={styles.accent}>
          <img src={`${artBase}home-accent-circle.webp`} alt="" decoding="async" />
        </span>
        <span className={styles.noise} />
      </div>

      <div className={styles.content}>
        <div className={styles.text}>
          <h1 className={styles.title}>
            {Array.isArray(title)
              ? title.map((line, index) => (
                  <span key={index} className={styles.titleLine}>
                    {keepLastWordsTogether(line)}
                  </span>
                ))
              : keepLastWordsTogether(title)}
          </h1>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        <div className={styles.actions}>
          {showWhatIsCardano && (
            <Link className="button button--outline button--secondary" to="/what-is-cardano">
              {translate({ id: "home.hero.ctaWhatIsCardano", message: "What is Cardano?" })}
            </Link>
          )}
          <Link
            className={clsx("button button--accent button--arrow", styles.primaryAction)}
            to="/get-started"
            onClick={onGetStartedClick}
            aria-haspopup={onGetStartedClick ? "dialog" : undefined}
          >
            {translate({ id: "home.hero.ctaGetStarted", message: "Get Started" })}
          </Link>
        </div>
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </header>
  );
}

export default WelcomeHero;
