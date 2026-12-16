import React from "react";
import Link from "@docusaurus/Link";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import ThemedImage from "@theme/ThemedImage";
import { ADOPTERS } from "@site/src/data/adopterLogos";
import styles from "./styles.module.css";

// The logos in the Figma "Block / Logo Strip", in its order. Names and
// source links come from src/data/adopterLogos.js. Every file in
// static/img/web2026/partners/ is a 140 x 60 slot with the logo already sized
// and centered in it, in full color. The files in dark/ are for dark surfaces:
// the same logos with black or navy ink turned Clarity white and the brand
// colors kept, as on static/img/adopters/dark/.
const STRIP = [
  "cob",
  "petrobras",
  "uzh",
  "unb",
  "serviceplan",
  "undp",
  "mastercard",
  "syngenta-foundation-india",
];

const BY_ID = Object.fromEntries(ADOPTERS.map((org) => [org.id, org]));

// Static logo strip, no marquee: a moving row is hard to read and ignores
// reduced motion. On small screens the row scrolls sideways, as in the
// mobile design. Logos with a public source link to it.
export default function AdopterLogos() {
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <section className={styles.strip} aria-labelledby="adopter-logos-title">
      <h2 id="adopter-logos-title" className={styles.title}>
        {translate({ id: "home.activity.adopters.title", message: "Working with Cardano" })}
      </h2>
      <ul className={styles.list}>
        {STRIP.filter((id) => BY_ID[id]).map((id) => {
          const org = BY_ID[id];
          const logo = (
            <ThemedImage
              className={styles.logo}
              sources={{
                light: withBaseUrl(`/img/web2026/partners/${id}.svg`),
                dark: withBaseUrl(`/img/web2026/partners/dark/${id}.svg`),
              }}
              alt={org.name}
              width={140}
              height={60}
              loading="lazy"
            />
          );
          return (
            <li key={id} className={styles.item}>
              {org.source ? (
                <Link to={org.source} className={styles.link}>
                  {logo}
                </Link>
              ) : (
                logo
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
