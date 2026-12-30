import React from "react";
import clsx from "clsx";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import Tag from "@site/src/components/Layout/Tag";
import ArrowLink from "@site/src/components/Layout/ArrowLink";
import SectionHeader, { MobileLink } from "@site/src/components/Home/SectionHeader";
import styles from "./styles.module.css";

// "World-leading institutions trust Cardano" (Figma "Case Studies B -
// neutral" 1238:17390, mobile 1238:16989): one featured case on a photo next
// to two case cards. Each card carries the partner logos and links to the
// Cardano Foundation case study.

const LOGO_DIR = "/img/web2026/home/";

// Logos as placed in Figma: `slot` is the width of the "Logo / Partner"
// slot the mark is centered in (56px high), `mobile` the mark width on
// phones. `dark` is the mark for the dark theme. The featured card is always
// on Obsidian, so it only needs the light mark.
// Built per render so the texts follow the active locale. Literal ids, so
// write-translations can extract them.
function getCases() {
  return [
    {
      id: "petrobras-saf",
      featured: true,
      tag: translate({ id: "home.cases.petrobras.tag", message: "Energy" }),
      category: translate({ id: "home.cases.petrobras.category", message: "Aviation" }),
      title: translate({
        id: "home.cases.petrobras.title",
        message: "Low-carbon fuel benefits that airlines and passengers can claim",
      }),
      partner: "Petrobras",
      to: "https://cardanofoundation.org/case-studies/petrobras-saf",
      logos: [
        { name: "Petrobras", src: "case-logo-petrobras.svg", width: 94, height: 20, slot: 130.667, mobile: 70 },
      ],
    },
    {
      id: "trivolvetech-fms",
      tag: translate({ id: "home.cases.trivolve.tag", message: "Government" }),
      category: translate({ id: "home.cases.trivolve.category", message: "Forensics" }),
      title: translate({
        id: "home.cases.trivolve.title",
        message: "Police evidence with a chain of custody no one can alter",
      }),
      partner: "TrivolveTech",
      to: "https://cardanofoundation.org/case-studies/trivolvetech-fms",
      logos: [
        {
          name: "TrivolveTech",
          src: "case-logo-trivolve.svg",
          dark: "case-logo-trivolve-dark.svg",
          width: 108,
          height: 36,
          slot: 130.667,
          mobile: 86,
        },
      ],
    },
    {
      id: "plastiks",
      tag: translate({ id: "home.cases.plastiks.tag", message: "ESG Reporting" }),
      category: translate({ id: "home.cases.plastiks.category", message: "Recycling" }),
      title: translate({
        id: "home.cases.plastiks.title",
        message: "Plastic recovery data ready for impact reporting",
      }),
      partner: "Plastiks",
      to: "https://cardanofoundation.org/case-studies/plastiks",
      logos: [
        {
          name: "UNDP",
          src: "case-logo-undp.svg",
          dark: "case-logo-undp-dark.svg",
          width: 68,
          height: 34,
          slot: 130.667,
          mobile: 37,
        },
        {
          name: "Plastiks",
          src: "case-logo-plastiks.svg",
          dark: "case-logo-plastiks-dark.svg",
          width: 96,
          height: 22,
          slot: 96,
          mobile: 66,
        },
      ],
    },
  ];
}

const PHOTO = "/img/web2026/home/case-petrobras-saf.jpg";

function Logo({ name, src, dark, width, height, slot, mobile }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const style = { "--logo-width": `${width}px`, "--logo-mobile-width": `${mobile}px` };
  return (
    <span className={styles.logoSlot} style={{ "--logo-slot": `${slot}px` }}>
      <img
        className={clsx(styles.logo, dark && styles.logoLight)}
        src={withBaseUrl(LOGO_DIR + src)}
        width={width}
        height={height}
        style={style}
        alt={name}
        loading="lazy"
      />
      {dark && (
        <img
          className={clsx(styles.logo, styles.logoDark)}
          src={withBaseUrl(LOGO_DIR + dark)}
          width={width}
          height={height}
          style={style}
          alt={name}
          loading="lazy"
        />
      )}
    </span>
  );
}

function CaseCard({ featured, tag, category, title, partner, to, logos }) {
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <article className={clsx(styles.card, featured ? styles.featured : styles.plain)}>
      {featured && (
        <div className={styles.media} aria-hidden="true">
          <img className={styles.photo} src={withBaseUrl(PHOTO)} alt="" loading="lazy" decoding="async" />
          <span className={styles.scrim} />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.meta}>
          <Tag className={styles.tag} label={tag} />
          <span className={styles.category}>{category}</span>
        </div>
        <h3 className={styles.title}>{title}</h3>
      </div>
      <div className={styles.footer}>
        <span className={styles.logos}>
          {logos.map((logo) => (
            <Logo key={logo.src} {...logo} />
          ))}
        </span>
        <ArrowLink to={to} className={styles.link}>
          {translate({ id: "home.cases.learnMore", message: "Learn More" })}
          <span className={styles.srOnly}>
            {` (${partner})`}
          </span>
        </ArrowLink>
      </div>
    </article>
  );
}

export default function CaseStudies() {
  const [featured, ...rest] = getCases();
  return (
    <section className={styles.section} aria-labelledby="home-cases-title">
      <SectionHeader
        id="home-cases-title"
        title={translate({ id: "home.cases.title", message: "World-leading institutions trust Cardano" })}
        linkTo="/use-cases"
        linkLabel={translate({ id: "home.cases.all", message: "All case studies" })}
      />
      <div className={styles.grid}>
        <CaseCard {...featured} />
        <div className={styles.side}>
          {rest.map((item) => (
            <CaseCard key={item.id} {...item} />
          ))}
        </div>
      </div>
      <MobileLink to="/use-cases">
        {translate({ id: "home.cases.allMobile", message: "All stories" })}
      </MobileLink>
    </section>
  );
}
