import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import ThemedImage from "@theme/ThemedImage";
import styles from "./styles.module.css";

// Icon sets from the Figma component library, stored as SVG files in
// static/img/web2026/icons/<set>/. Sets with `themed: true` have a light and a
// dark file (<name>-light.svg, <name>-dark.svg) and switch with the theme.
const SETS = {
  // "Icon / Feature": two-tone icons, blue on light surfaces, Clarity on dark.
  feature: {
    size: 30,
    themed: true,
    names: [
      "money", "exchange", "build", "doc", "talent", "wallet", "link", "overview",
      "code", "eye", "gear", "list", "sun", "eth", "profile", "block",
    ],
  },
  // "Icon / Social": circular social marks, Obsidian on light, Clarity on dark.
  social: {
    size: 28,
    themed: true,
    names: ["x", "facebook", "linkedin", "telegram", "reddit", "stack-exchange", "meetup", "forum"],
  },
  // "Button / Icon": purple navbar icons, the same in both themes.
  button: {
    size: 40,
    themed: false,
    names: ["sun", "moon", "github", "discord"],
  },
  // "Icon / App": rounded brand-color tiles with a sparkle, the same in both themes.
  app: {
    size: 60,
    themed: false,
    names: ["blue", "yellow", "purple"],
  },
};

/** Names available per set, for docs and previews. */
export const FEATURE_ICON_SETS = Object.fromEntries(
  Object.entries(SETS).map(([key, value]) => [key, value.names]),
);

/**
 * Icon from the site's icon library. Feature and social icons follow the
 * theme; navbar and app icons look the same in both themes. Decorative by
 * default; pass `alt` when the icon carries meaning on its own.
 *
 * @param {object} props
 * @param {string} props.name Icon name within the set, for example "wallet" or "github". See FEATURE_ICON_SETS.
 * @param {string} [props.set="feature"] Icon set: "feature", "social", "button", or "app".
 * @param {number} [props.size] Width and height in pixels. Defaults to the size in the design: 30 (feature), 28 (social), 40 (button), 60 (app).
 * @param {string} [props.alt=""] Text alternative, already translated. Empty marks the icon as decorative.
 * @param {string} [props.className] Extra class on the image.
 */
export default function FeatureIcon({ name, set = "feature", size, alt = "", className }) {
  const config = SETS[set] || SETS.feature;
  const known = config.names.includes(name);
  const base = `/img/web2026/icons/${SETS[set] ? set : "feature"}/${name}`;
  const light = useBaseUrl(config.themed ? `${base}-light.svg` : `${base}.svg`);
  const dark = useBaseUrl(config.themed ? `${base}-dark.svg` : `${base}.svg`);
  if (!known) {
    return null;
  }
  const px = size || config.size;
  const imageProps = {
    className: clsx(styles.icon, className),
    width: px,
    height: px,
    "aria-hidden": alt ? undefined : true,
    loading: "lazy",
    decoding: "async",
  };
  if (!config.themed) {
    return <img src={light} alt={alt} {...imageProps} />;
  }
  return <ThemedImage sources={{ light, dark }} alt={alt} {...imageProps} />;
}
