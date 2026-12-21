import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";

// Brand assets download button: a Cardano Blue pill with a Chivo Mono label, as
// in the Brand Hub Figma file. External links open in a new tab.
//
// Props:
//   href      - link target
//   children  - button label
//   fixed     - keep the light-mode colors in dark mode (for buttons that sit
//               on a fixed Clarity card)
//   download  - href is a file in static/ to download (an SVG, a zip or a PDF)
//   className - extra class on the link

export default function PillLink({ href, children, fixed = false, download = false, className }) {
  const isExternal = /^https?:\/\//.test(href);
  const fileUrl = useBaseUrl(href);
  const classes = clsx(styles.pill, fixed && styles.pillFixed, className);

  // Static files are not routes, so they get a plain link that the router and
  // the broken link check leave alone.
  if (download) {
    return (
      <a className={classes} href={fileUrl} download>
        {children}
      </a>
    );
  }

  return (
    <Link
      className={classes}
      to={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}
