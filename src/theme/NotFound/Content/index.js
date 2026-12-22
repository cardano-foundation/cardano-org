import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { useColorMode } from "@docusaurus/theme-common";

export default function NotFoundContent({ className }) {
  const { colorMode } = useColorMode();
  const logo =
    colorMode === "dark" ? "img/cardano-white.svg" : "img/cardano-black.svg";

  return (
    <main
      className={clsx(className)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        minHeight: "60vh",
        padding: "var(--site-space-lg)",
      }}
    >
      <img
        src={useBaseUrl(logo)}
        alt="Cardano logo"
        style={{
          width: 56,
          height: 56,
          opacity: 0.1,
          marginBottom: "var(--site-space-2xs)",
        }}
      />
      <span
        style={{
          fontSize: "6.875rem",
          fontWeight: "var(--site-fw-light)",
          lineHeight: 1.1,
          marginBottom: "var(--site-space-2xs)",
          color: "var(--ifm-color-primary)",
          opacity: 0.4,
          userSelect: "none",
        }}
      >
        404
      </span>
      <h1
        style={{
          fontSize: "var(--site-fs-h2)",
          lineHeight: "var(--site-type-h2-lh)",
          letterSpacing: "var(--site-type-h2-ls)",
          marginTop: 0,
          marginBottom: "var(--site-space-xs)",
        }}
      >
        <Translate id="theme.NotFound.title" description="The title of the 404 page">
          Page Not Found
        </Translate>
      </h1>
      <p
        style={{
          maxWidth: 420,
          color: "var(--ifm-color-emphasis-700)",
          fontSize: "1.05rem",
          lineHeight: 1.6,
          marginBottom: "var(--site-space-2xs)",
        }}
      >
        <Translate id="notFound.description" description="404 page description text">
          The page you're looking for doesn't exist or may have been moved.
        </Translate>
      </p>
      <p
        style={{
          color: "var(--ifm-color-emphasis-700)",
          fontSize: "0.9rem",
          marginBottom: "var(--site-space-lg)",
        }}
      >
        <Translate id="notFound.hint" description="404 page hint text">
          Try the search bar above or head back to familiar ground.
        </Translate>
      </p>
      <Link className="button button--primary button--lg" to="/">
        <Translate id="notFound.button.homepage" description="404 page homepage button">
          Go to Homepage
        </Translate>
      </Link>
    </main>
  );
}
