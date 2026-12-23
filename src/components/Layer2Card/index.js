import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { translate } from "@docusaurus/Translate";
import LogoTile from "@site/src/components/Layout/LogoTile";
import styles from "./styles.module.css";
import { getHeading } from "@site/src/utils/heading";

// Layer 2 ecosystem card. Displays a project's logo tile, name, a colour-coded
// status pill, a short description and an optional call-to-action link.
//
// Mirrors the "L2Card" component from the cardano.org design system. Used on
// the /layer-2 page but generic enough to list any project by status.

const STATUSES = {
  "production-ready": {
    className: styles.statusBlue,
    label: translate({ id: "layer2.status.productionReady", message: "Production-ready" }),
  },
  "in-production": {
    className: styles.statusBlue,
    label: translate({ id: "layer2.status.inProduction", message: "In production" }),
  },
  deployed: {
    className: styles.statusGreen,
    label: translate({ id: "layer2.status.deployed", message: "Deployed" }),
  },
  mainnet: {
    className: styles.statusGreen,
    label: translate({ id: "layer2.status.mainnet", message: "Mainnet" }),
  },
  "in-development": {
    className: styles.statusPurple,
    label: translate({ id: "layer2.status.inDevelopment", message: "In development" }),
  },
  "proof-of-concept": {
    className: styles.statusAmber,
    label: translate({ id: "layer2.status.proofOfConcept", message: "Proof of concept" }),
  },
  "status-tbc": {
    className: styles.statusGrey,
    label: translate({ id: "layer2.status.tbc", message: "Status TBC" }),
  },
};

// Tones for a caller-provided pill, same names as Layout/StatusPill.
const TONES = {
  info: styles.statusBlue,
  success: styles.statusGreen,
  warning: styles.statusAmber,
  neutral: styles.statusGrey,
};

function StatusPill({ status, pill }) {
  const variant = pill?.label
    ? { label: pill.label, className: TONES[pill.tone] || TONES.neutral }
    : STATUSES[status];
  if (!variant) {
    return null;
  }
  return (
    <span className={clsx(styles.statusPill, variant.className)}>
      {pill?.dot !== false && <span className={styles.statusDot} aria-hidden="true" />}
      {variant.label}
    </span>
  );
}

function Pills({ status, pill }) {
  if (!Array.isArray(pill)) {
    return <StatusPill status={status} pill={pill} />;
  }
  const pills = pill.filter((p) => p?.label);
  if (pills.length === 0) {
    return null;
  }
  return (
    <div className={styles.pills}>
      {pills.map((p) => (
        <StatusPill key={p.label} pill={p} />
      ))}
    </div>
  );
}

/**
 * Layer 2 project card with logo tile, name, status pill, description and optional link.
 *
 * @param {object} props
 * @param {string} props.name Project name (brand name, not translated).
 * @param {string} [props.status] Key of STATUSES, drives the pill color and label. Unknown keys hide the pill. Required unless pill is set.
 * @param {string} props.description Short paragraph describing the project.
 * @param {string} [props.meta] Small meta line below the name, for example "Rust · PRAGMA · Apache-2.0".
 * @param {{label: string, tone: string, dot?: boolean} | Array<{label: string, tone: string, dot?: boolean}>} [props.pill] Pill with a caller-provided, already translated label, or several in a row. Tone is "info", "success", "warning" or "neutral". `dot: false` hides the dot. Takes precedence over status.
 * @param {Array<{label: string, href: string}>} [props.links] Link row at the bottom of the card. With links the card itself never becomes a link, even when cta.href is set.
 * @param {string} [props.logo] Path to a logo image. Falls back to a monogram.
 * @param {string} [props.monogram] Letter shown when no logo is given. Falls back to the first letter of name.
 * @param {string} [props.logoBackground] CSS color of the logo tile.
 * @param {string} [props.logoColor] CSS color of the monogram letter.
 * @param {{label: string, href: string}} [props.cta] Footer link. With href the whole card becomes the link.
 * @param {number} [props.headingLevel=3] Heading level of the name. The look stays the same.
 * @param {string} [props.className] Extra class on the card.
 */
export default function Layer2Card({
  name,
  status,
  pill,
  meta,
  description,
  links,
  logo,
  monogram,
  logoBackground,
  logoColor,
  cta,
  headingLevel,
  className,
}) {
  const { Tag, lookClassName } = getHeading(headingLevel, 3);
  const footerLinks = (links || []).filter((link) => link?.href && link?.label);
  const tileStyle = {
    ...(logoBackground && { "--logo-bg": logoBackground }),
    ...(logoColor && { "--logo-fallback-color": logoColor }),
  };

  const content = (
    <>
      <div className={styles.top}>
        <div className={styles.nameRow}>
          <LogoTile
            src={logo}
            name={name}
            letters={monogram}
            lazy={false}
            className={styles.logoTile}
            style={tileStyle}
          />
          <Tag className={clsx(styles.name, lookClassName)}>{name}</Tag>
        </div>
        {meta && <p className={styles.meta}>{meta}</p>}
        <Pills status={status} pill={pill} />
        <p className={styles.description}>{description}</p>
      </div>
      {cta?.label && (
        <span className={styles.cta}>
          {cta.label}
          <span aria-hidden="true"> →</span>
        </span>
      )}
      {footerLinks.length > 0 && (
        <div className={styles.links}>
          {footerLinks.map((link) => (
            <Link key={link.href} to={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );

  if (cta?.href && footerLinks.length === 0) {
    return (
      <Link
        to={cta.href}
        className={clsx(styles.card, styles.linkCard, className)}
      >
        {content}
      </Link>
    );
  }

  return <article className={clsx(styles.card, className)}>{content}</article>;
}
