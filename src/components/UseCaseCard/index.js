import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import GradientArt from "@site/src/components/Layout/GradientArt";
import styles from "./styles.module.css";

/**
 * Use case card (Figma Card / Use Case): artwork or an icon on top, a title
 * in the accent color, a summary, and an optional button. With a link and no
 * button label the whole card is the link.
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Card title.
 * @param {React.ReactNode} [props.summary] Body text below the title.
 * @param {string} [props.icon] Icon path, shown in a tile when there is no `art`.
 * @param {string} [props.link] Link target.
 * @param {string} [props.art] Gradient Art composition for the header ("01", "02", "04", "05", or "06").
 *   Replaces the icon.
 * @param {"auto"|"light"|"dark"} [props.artBackground="auto"] Gradient Art variant: "auto" follows the
 *   site theme, "dark" keeps the dark shapes in both themes, as the What is Cardano comp does.
 * @param {React.ReactNode} [props.buttonLabel] Shows a primary button to `link` with this label.
 */
export default function UseCaseCard({ title, summary, icon, link, art, artBackground = "auto", buttonLabel }) {
  const iconUrl = useBaseUrl(icon || "");
  const withButton = Boolean(link && buttonLabel);

  const cardContent = (
    <>
      {art ? (
        <div className={styles.artFrame}>
          <GradientArt art={art} background={artBackground} surface="page" className={styles.art} />
        </div>
      ) : (
        icon && (
          <div className={styles.iconWrapper}>
            <img src={iconUrl} alt="" className={styles.icon} aria-hidden="true" />
          </div>
        )
      )}
      <div className={styles.cardBody}>
        <div className={styles.text}>
          <h3 className={styles.cardTitle}>{title}</h3>
          {summary && <p className={styles.cardSummary}>{summary}</p>}
        </div>
        {withButton && (
          <Link to={link} className={clsx("button button--primary", styles.button)}>
            {buttonLabel}
          </Link>
        )}
      </div>
    </>
  );

  const classes = clsx(styles.useCaseCard, art ? styles.withArt : styles.withIcon);

  if (link && !withButton) {
    return (
      <Link to={link} className={clsx(classes, styles.clickable)}>
        {cardContent}
      </Link>
    );
  }

  return <div className={classes}>{cardContent}</div>;
}
