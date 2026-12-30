import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import ArrowLink from "@site/src/components/Layout/ArrowLink";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import { getHeading } from "@site/src/utils/heading";
import styles from "./styles.module.css";

/**
 * Figma "Card / Stablecoin Bridge" (917:12720). `layout="row"` is the
 * directory row on the page surface: logo and name, description, and a text
 * link on the right. Below 996px it turns into the Mobile / Card / Stablecoin
 * Bridge card. `layout="card"` is the grid tile of the routes band: title,
 * description, and the link at the bottom.
 *
 * @param {object} props
 * @param {string} props.name Coin name in a row, or the card title.
 * @param {string} [props.logo] Logo path, shown in the row layout.
 * @param {string} props.body Description, with markdown-like links.
 * @param {string} [props.href] Target of the text link.
 * @param {string} [props.linkLabel] Link text. Defaults to "About {name}".
 * @param {"row"|"card"} [props.layout="row"] Row in a directory list or tile in a grid.
 * @param {number} [props.headingLevel=3] Heading level of the name. The look stays the same.
 * @param {string} [props.className] Extra class on the root element.
 */
export default function BridgeCard({
  name,
  logo,
  body,
  href,
  linkLabel,
  layout = "row",
  headingLevel,
  className,
}) {
  const { Tag } = getHeading(headingLevel, 3);
  const logoUrl = useBaseUrl(logo || "");
  const isCard = layout === "card";
  const label =
    linkLabel ||
    translate(
      {
        id: "stablecoins.bridge.aboutLink",
        message: "About {name}",
        description: "Link from a bridged stablecoin row to the coin's site",
      },
      { name }
    );

  return (
    <article className={clsx(styles.bridge, isCard ? styles.card : styles.row, className)}>
      <div className={styles.content}>
        <div className={styles.header}>
          {logo && !isCard && (
            <span className={styles.logoWrap} aria-hidden="true">
              <img src={logoUrl} alt="" width="56" height="56" className={styles.logo} />
            </span>
          )}
          <Tag className={styles.name}>{name}</Tag>
        </div>
        <p className={styles.body}>{parseMarkdownLikeText(body)}</p>
      </div>
      {href && (
        <ArrowLink to={href} className={styles.link}>
          {label}
        </ArrowLink>
      )}
    </article>
  );
}
