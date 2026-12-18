import React, { useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import useModalA11y from "@site/src/utils/useModalA11y";
import styles from "./styles.module.css";

// The homepage "Get Started" menu, Figma "MenuX", "MenuA" to "MenuC"
// (1021:37098 and siblings) and "Mobile 390 / Get Started menu (open)"
// (1065:12893). A dialog with three audience buttons: with none selected it
// lists general starting points, and picking an audience swaps in that
// audience's five links. Picking the selected audience again goes back to the
// general list.

function getAudiences() {
  return [
    {
      id: "businesses",
      title: translate({ id: "home.getStartedMenu.businesses.title", message: "Businesses" }),
      subtitle: translate({ id: "home.getStartedMenu.businesses.subtitle", message: "Enterprises, governments & NGOs" }),
      links: [
        {
          label: translate({ id: "home.getStartedMenu.businesses.tokenize.label", message: "Tokenize assets:" }),
          text: translate({ id: "home.getStartedMenu.businesses.tokenize.text", message: "bring real-world assets on-chain" }),
          to: "/docs/use-cases/tokenized-assets",
        },
        {
          label: translate({ id: "home.getStartedMenu.businesses.trace.label", message: "Trace products:" }),
          text: translate({ id: "home.getStartedMenu.businesses.trace.text", message: "supply chain transparency and provenance" }),
          to: "/docs/use-cases/logistics",
        },
        {
          label: translate({ id: "home.getStartedMenu.businesses.identity.label", message: "Verify identity & credentials:" }),
          text: translate({ id: "home.getStartedMenu.businesses.identity.text", message: "tamper-proof, reusable KYC" }),
          to: "/docs/use-cases/digital-identity",
        },
        {
          label: translate({ id: "home.getStartedMenu.businesses.payments.label", message: "Settle payments:" }),
          text: translate({ id: "home.getStartedMenu.businesses.payments.text", message: "fast, low-cost cross-border transactions" }),
          to: "/docs/use-cases/payments",
        },
        {
          label: translate({ id: "home.getStartedMenu.businesses.contact.label", message: "Get in touch:" }),
          text: translate({ id: "home.getStartedMenu.businesses.contact.text", message: "talk to the partnerships team" }),
          to: "/contact",
        },
      ],
    },
    {
      id: "users",
      title: translate({ id: "home.getStartedMenu.users.title", message: "Users" }),
      subtitle: translate({ id: "home.getStartedMenu.users.subtitle", message: "Holders & community members" }),
      links: [
        {
          label: translate({ id: "home.getStartedMenu.users.ada.label", message: "Get ada:" }),
          text: translate({ id: "home.getStartedMenu.users.ada.text", message: "where and how to buy safely" }),
          to: "/where-to-get-ada",
        },
        {
          label: translate({ id: "home.getStartedMenu.users.wallet.label", message: "Set up a wallet:" }),
          text: translate({ id: "home.getStartedMenu.users.wallet.text", message: "choose a wallet and secure your keys" }),
          to: "/get-started",
        },
        {
          label: translate({ id: "home.getStartedMenu.users.stake.label", message: "Stake your ada:" }),
          text: translate({ id: "home.getStartedMenu.users.stake.text", message: "earn rewards by delegating to a pool" }),
          to: "/stake-pool-delegation",
        },
        {
          label: translate({ id: "home.getStartedMenu.users.governance.label", message: "Participate in governance:" }),
          text: translate({ id: "home.getStartedMenu.users.governance.text", message: "vote, delegate to DReps, and shape the network" }),
          to: "/governance",
        },
        {
          label: translate({ id: "home.getStartedMenu.users.dapps.label", message: "Discover DApps:" }),
          text: translate({ id: "home.getStartedMenu.users.dapps.text", message: "explore apps built on Cardano" }),
          to: "/apps",
        },
      ],
    },
    {
      id: "developers",
      title: translate({ id: "home.getStartedMenu.developers.title", message: "Developers" }),
      subtitle: translate({ id: "home.getStartedMenu.developers.subtitle", message: "Builders & technical teams" }),
      links: [
        {
          label: translate({ id: "home.getStartedMenu.developers.portal.label", message: "Developer portal:" }),
          text: translate({ id: "home.getStartedMenu.developers.portal.text", message: "docs, tooling, and quickstarts" }),
          to: "https://developers.cardano.org",
        },
        {
          label: translate({ id: "home.getStartedMenu.developers.firstDapp.label", message: "Build your first DApp:" }),
          text: translate({ id: "home.getStartedMenu.developers.firstDapp.text", message: "a step-by-step starter tutorial" }),
          to: "https://developers.cardano.org/docs/developers/",
        },
        {
          label: translate({ id: "home.getStartedMenu.developers.contracts.label", message: "Write smart contracts:" }),
          text: translate({ id: "home.getStartedMenu.developers.contracts.text", message: "Aiken, Plutus, and other languages" }),
          to: "https://developers.cardano.org/docs/developers/curriculum/smart-contracts/choose-a-language/",
        },
        {
          label: translate({ id: "home.getStartedMenu.developers.node.label", message: "Run a node or stake pool:" }),
          text: translate({ id: "home.getStartedMenu.developers.node.text", message: "infrastructure and operator guides" }),
          to: "/stake-pool-operation",
        },
        {
          label: translate({ id: "home.getStartedMenu.developers.funding.label", message: "Get funded:" }),
          text: translate({ id: "home.getStartedMenu.developers.funding.text", message: "Project Catalyst, grants, and the Accelerator Program" }),
          to: "/grants-funding",
        },
      ],
    },
  ];
}

function getGeneralLinks() {
  return [
    {
      label: translate({ id: "home.getStartedMenu.general.whatIs.label", message: "What is Cardano:" }),
      text: translate({ id: "home.getStartedMenu.general.whatIs.text", message: "the network, its mission, and who’s behind it" }),
      to: "/what-is-cardano",
    },
    {
      label: translate({ id: "home.getStartedMenu.general.howItWorks.label", message: "How Cardano works:" }),
      text: translate({ id: "home.getStartedMenu.general.howItWorks.text", message: "Ouroboros, eUTXO, and peer-reviewed research" }),
      to: "/how-cardano-works",
    },
    {
      label: translate({ id: "home.getStartedMenu.general.ecosystem.label", message: "Explore the ecosystem:" }),
      text: translate({ id: "home.getStartedMenu.general.ecosystem.text", message: "projects, partners, and live use cases" }),
      to: "/apps",
    },
    {
      label: translate({ id: "home.getStartedMenu.general.ada.label", message: "Learn about ada:" }),
      text: translate({ id: "home.getStartedMenu.general.ada.text", message: "what the token does and why it matters" }),
      to: "/what-is-ada",
    },
    {
      label: translate({ id: "home.getStartedMenu.general.community.label", message: "Join the community:" }),
      text: translate({ id: "home.getStartedMenu.general.community.text", message: "forums, events, and local meetups" }),
      to: "/community",
    },
  ];
}

/**
 * Homepage "Get Started" dialog: a brand header, three audience buttons, and
 * the links for the selected audience (or general links when none is
 * selected). Renders nothing while closed.
 *
 * @param {object} props
 * @param {boolean} props.open Whether the dialog is shown.
 * @param {() => void} props.onClose Called on the close button, Escape, a click on the backdrop, or a link click.
 */
export default function GetStartedMenu({ open, onClose }) {
  const [audienceId, setAudienceId] = useState(null);
  const dialogRef = useModalA11y(open, onClose);
  const iconBase = useBaseUrl("/img/web2026/get-started-menu/");
  const logo = useBaseUrl("/img/web2026/nav/logo-dark.svg");

  if (!open || typeof document === "undefined") return null;

  const audiences = getAudiences();
  const selected = audiences.find((audience) => audience.id === audienceId);
  const links = selected ? selected.links : getGeneralLinks();
  const title = translate({ id: "home.getStartedMenu.title", message: "Get Started" });

  const dialog = (
    // Backdrop click-outside-to-close. Escape, the focus trap and focus
    // restore live in useModalA11y, alongside the close button.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className={clsx("web2026", styles.overlay)}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="get-started-menu-title"
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className={styles.header}>
          <div className={styles.brand}>
            {/* The menu only opens on the homepage, so the logo closes it there. */}
            <Link to="/" className={styles.logoLink} onClick={onClose}>
              <img className={styles.logo} src={logo} alt={translate({ id: "home.getStartedMenu.logoHome", message: "Cardano home" })} width="142" height="29" />
            </Link>
            <span className={styles.divider} aria-hidden="true" />
            <h2 id="get-started-menu-title" className={styles.title}>{title}</h2>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={translate(
              {
                id: "modal.close",
                message: "Close {label}",
                description: "Accessible name of the close button, {label} is the dialog name",
              },
              { label: title },
            )}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
              <path d="M2 2L22 22M22 2L2 22" stroke="currentColor" strokeWidth="1" />
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          <div
            className={styles.audiences}
            role="group"
            aria-label={translate({ id: "home.getStartedMenu.audienceLabel", message: "Choose who you are" })}
          >
            {audiences.map((audience) => {
              const isSelected = audience.id === audienceId;
              return (
                <button
                  key={audience.id}
                  type="button"
                  className={clsx(styles.audience, isSelected && styles.audienceSelected)}
                  aria-pressed={isSelected}
                  onClick={() => setAudienceId(isSelected ? null : audience.id)}
                >
                  {/* Slate icon at 30% until hovered or selected, then the brand one. */}
                  <span className={styles.audienceIcon} aria-hidden="true">
                    <img className={styles.iconMuted} src={`${iconBase}${audience.id}-muted.svg`} alt="" />
                    <img className={styles.iconActive} src={`${iconBase}${audience.id}.svg`} alt="" />
                  </span>
                  <span className={styles.audienceText}>
                    <span className={styles.audienceTitle}>{audience.title}</span>
                    <span className={styles.audienceSubtitle}>{audience.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <ul className={styles.links} aria-live="polite">
            {links.map((link) => (
              <li key={link.to}>
                <Link className={styles.link} to={link.to} onClick={onClose}>
                  <span className={styles.linkText}>
                    <strong>{link.label}</strong> {link.text}
                  </span>
                  <span className={styles.linkArrow} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  return createPortal(dialog, document.body);
}
