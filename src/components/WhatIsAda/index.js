import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Divider from "@site/src/components/Layout/Divider";
import ThemedImage from "@theme/ThemedImage";
import {translate} from '@docusaurus/Translate';

//
// This component:
// Divider with headline
// Image of Ada Lovelace on wide screen
// Title on the right with red dot
// Below some text: the first paragraph, then the question (quote) and the
// paragraphs that answer it

export default function WhatIsAdaSection({
  headline,
  title,
  description,
  quote,
}) {
  const [intro, ...answer] = [].concat(description);

  return (
    <div>
      <Divider text={headline} />

      <div className={clsx("row", styles.row)}>
        <div className={clsx("col col--6", styles.leftColumn)}>
          <div className={clsx(styles.adaRoundWrap, styles.mobileNotVisible)}>
            <ThemedImage
              alt="Ada Lovelace looking to the right"
              sources={{
                light: useBaseUrl(`/img/ada-round.webp`),
                dark: useBaseUrl(`/img/ada-round-dark.webp`),
              }}
            />
          </div>
        </div>
        <div className={clsx("col col--6", styles.rightColumn)}>
          <h2 className={clsx("black-text", "headingDot", "heading-look-h1")}>{title}</h2>

          <p className="black-text">{intro}</p>
          {quote && <h3 className={clsx(styles.quote, "heading-look-h4")}>{quote}</h3>}
          {answer.map((paragraph, index) => (
            <p key={index} className="black-text">
              {paragraph}
            </p>
          ))}

          <p>
            <Link
              className={clsx("button button--primary button--lg", styles.actionButton)}
              to="/get-started"
            >
              {translate({id: 'whatIsAda.button.getStarted', message: 'Get started with Cardano'})}
            </Link>
          </p>

          <p>
            <Link
              className={clsx("button button--primary button--lg", styles.actionButton)}
              to="/where-to-get-ada"
            >
              {translate({id: 'whatIsAda.button.whereToGetAda', message: 'Where to get ada?'})}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
