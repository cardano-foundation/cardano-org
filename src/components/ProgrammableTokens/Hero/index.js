import React from "react";
import Link from "@docusaurus/Link";
import SiteHero from "@site/src/components/Layout/SiteHero";
import styles from "./styles.module.css";

// Programmable Tokens page hero: the shared SiteHero with a supporting
// paragraph and a button below the lead. The title is a full sentence with
// long words, so it uses the Headline 1 size.
//
// Props:
//   hero - HERO from src/data/programmable-tokens.js

export default function ProgrammableTokensHero({ hero }) {
  const isExternal = /^https?:\/\//.test(hero.button.href);

  return (
    <SiteHero title={hero.title} description={hero.subtitle} art="E" titleSize="h1">
      <p className={styles.body}>{hero.body}</p>
      <Link
        className={`button button--pill-white ${styles.button}`}
        to={hero.button.href}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {hero.button.label}
      </Link>
    </SiteHero>
  );
}
