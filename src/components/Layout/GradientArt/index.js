import React from "react";
import clsx from "clsx";
import { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";

// Geometry of the Figma "Hero / Gradient Art" set (859 x 459). Every layer is
// placed in that frame in Figma pixels and converted to percentages, so the art
// scales with the box the caller gives it. A layer is an image, an image with a
// light and a dark file (the shapes filled with the page color), or a gradient
// band. `rotate` turns a disc around its center, which turns its gradient.
// To add a composition from the Figma set, add an entry to ARTS.
const FRAME = { w: 859, h: 459.12 };
const ART_DIR = "/img/web2026/cards/art/";

// Art 04 sits in a clipped frame that Figma offsets by (-35.24, -6.92).
const A4X = -35.24;
const A4Y = -6.92;
const A4_CIRCLE = 165.981;
const a4Circle = (src, cx, cy, extra = {}) => ({
  ...src,
  x: A4X + cx - A4_CIRCLE / 2,
  y: A4Y + cy - A4_CIRCLE / 2,
  w: A4_CIRCLE,
  h: A4_CIRCLE,
  rotate: 180,
  ...extra,
});
const a4Band = (x, y, w, h, gradient, opacity) => ({
  gradient,
  x: A4X + x,
  y: A4Y + y,
  w,
  h,
  opacity,
});
// Gradients of the art bands. Artwork keeps fixed brand colors in both themes.
const BAND_FADE_A = (deg) =>
  `linear-gradient(${deg}deg, rgba(0, 35, 235, 0) 27.045%, rgba(0, 51, 173, 0.2) 83.888%)`;
const BAND_FADE_B = (deg) =>
  `linear-gradient(${deg}deg, rgba(0, 35, 235, 0) 19.964%, rgba(0, 51, 173, 0.2) 90.021%)`;
const BAND_GLOW = (deg) =>
  `linear-gradient(${deg}deg, rgba(0, 35, 235, 0.5) 6.8755%, rgba(0, 35, 235, 0) 104.06%)`;

const E581 = { src: "art04-e581.svg" };
const E584 = { light: "art04-e584-light.svg", dark: "art04-e584-dark.svg" };
const E585 = { src: "art04-e585.svg" };
const E587 = { light: "art04-e587-light.svg", dark: "art04-e587-dark.svg" };
const E589 = { light: "art04-e589-light.svg", dark: "art04-e589-dark.svg" };
const E590 = { src: "art04-e590.svg" };
const E592 = { src: "art04-e592.svg" };

const ARTS = {
  // Three overlapping discs, used on Card / Use Case and the small Stat Highlight.
  "01": {
    noise: { x: -53.9, y: -147.8, w: 967, h: 792 },
    layers: [
      { src: "art01-bottom.svg", x: 39.34, y: 321.35, w: 533.272, h: 533.272 },
      { src: "art01-top.svg", x: 39.34, y: -236.92, w: 533.272, h: 533.272 },
      { src: "art01-right.svg", x: 285.09, y: 42.21, w: 533.272, h: 533.272 },
    ],
  },
  // The Hero Shape circles, used on the fees Banner / Explainer Card. One
  // raster crop that runs 200 units past the left edge of the frame, as the
  // Figma group does; the page-colored center disc is below it.
  "02": {
    noise: { x: -54, y: -147.4, w: 967, h: 792 },
    layers: [{ src: "/img/web2026/hero/gradient-art/02.webp", x: -200.24, y: 0, w: 1059.24, h: 459.12 }],
  },
  // Grid of discs and gradient bands.
  "04": {
    group: { opacity: 0.96 },
    noise: { x: A4X - 58.59, y: A4Y - 160.61, w: 1048.918, h: 859.46 },
    layers: [
      a4Band(517.4, 166.16, 383.266, 165.981, BAND_FADE_A(60.534)),
      a4Circle(E584, 612.46, 249.15),
      a4Band(348.25, -0.08, 245, 166, BAND_FADE_B(64.547)),
      a4Band(179.4, 166.16, 337.998, 165.981, BAND_FADE_B(56.707)),
      a4Band(740.68, 0.18, 159.946, 165.981, BAND_FADE_A(76.733)),
      a4Circle(E585, 340.68, 82.99),
      a4Circle(E585, 265.41, 249.15),
      a4Circle(E585, 758.82, 82.99),
      a4Circle(E587, 515.89, 249.15),
      a4Circle(E585, 515.89, 249.15),
      a4Band(451.0, 332.14, 449.659, 165.981, BAND_GLOW(56.461)),
      a4Band(175.24, 331.92, 185, 166, BAND_GLOW(74.747), 0.4),
      a4Circle(E590, 369.53, 414.91),
      a4Circle(E584, 452.51, 414.91),
      a4Circle(E584, 900.24, 414.91),
      a4Circle(E584, 592.84, 83.17),
      a4Circle(E581, 675.84, 82.99),
      a4Circle(E589, 182.23, 414.91, { rotate: 30 }),
      a4Circle(E592, 182.23, 414.91, { rotate: 30 }),
    ],
  },
  // Concentric arcs around a disc in the page color, used on the large Stat Highlight.
  "05": {
    noise: { x: -54, y: -147.4, w: 967, h: 792 },
    layers: [{ light: "art05-light.svg", dark: "art05-dark.svg", x: -44.43, y: -74.37, w: 946.981, h: 946.981 }],
  },
  // Single large disc, used on the "In plain terms" Banner / Explainer.
  "06": {
    noise: { x: -54, y: -147.4, w: 967, h: 792 },
    layers: [
      {
        light: "/img/web2026/hero/gradient-art/06-light.svg",
        dark: "/img/web2026/hero/gradient-art/06-dark.svg",
        x: 53.29,
        y: -148.1,
        w: 753.844,
        h: 753.847,
      },
    ],
  },
};

const pct = (value, total) => `${(value / total) * 100}%`;

function boxStyle({ x, y, w, h, opacity }) {
  return {
    left: pct(x, FRAME.w),
    top: pct(y, FRAME.h),
    width: pct(w, FRAME.w),
    height: pct(h, FRAME.h),
    opacity,
  };
}

/**
 * Decorative gradient artwork from the Figma "Hero / Gradient Art" set: discs
 * and arcs in brand blues with a light grain. It fills the width of its box at
 * the 859 x 459 ratio of the Figma frame, so the caller sizes and crops it,
 * usually in an absolutely positioned wrapper with `overflow: hidden` on the
 * card or banner.
 *
 * @param {object} props
 * @param {string} [props.art="01"] Composition from the Figma set: "01", "02", "04", "05", or "06".
 * @param {string} [props.background="auto"] "auto" follows the site theme; "light" or "dark" forces the variant for a light or a dark surface.
 * @param {string} [props.surface="none"] "none" leaves the box transparent; "page" paints it in the page color so the grain blends as on the Figma frame.
 * @param {boolean} [props.clip=true] Crop the shapes to the box. With false the shapes run past the box, as in Figma frames with "Clip content" off, and the container crops them; the page color of `surface="page"` then runs past the box too.
 * @param {string} [props.className] Extra class on the art box, for size and position.
 */
export default function GradientArt({ art = "01", background = "auto", surface = "none", clip = true, className }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const config = ARTS[art] || ARTS["01"];
  // A file name resolves in ART_DIR; a path starting with "/" is used as is.
  const url = (file) => withBaseUrl(file.startsWith("/") ? file : `${ART_DIR}${file}`);
  // Files of a layer as [file, class] pairs. Themed layers render both files
  // and let CSS pick one, unless a variant is forced.
  const filesOf = (layer) => {
    if (layer.src) return [[layer.src, undefined]];
    if (background === "light") return [[layer.light, undefined]];
    if (background === "dark") return [[layer.dark, undefined]];
    return [
      [layer.light, styles.lightOnly],
      [layer.dark, styles.darkOnly],
    ];
  };

  return (
    <div className={clsx(styles.art, surface === "page" && styles.onPage, !clip && styles.unclipped, className)} aria-hidden="true">
      <div className={styles.group} style={config.group}>
        {config.layers.map((layer, index) => {
          const style = boxStyle(layer);
          if (layer.gradient) {
            return <span key={index} className={styles.layer} style={{ ...style, backgroundImage: layer.gradient }} />;
          }
          const inner = layer.rotate ? { transform: `rotate(${layer.rotate}deg)` } : undefined;
          const files = filesOf(layer);
          return (
            <span key={index} className={styles.layer} style={style}>
              {files.map(([file, themeClass]) => (
                <img
                  key={file}
                  src={url(file)}
                  alt=""
                  className={clsx(styles.image, themeClass)}
                  style={inner}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </span>
          );
        })}
      </div>
      <img
        src={url("noise.png")}
        alt=""
        className={styles.noise}
        style={boxStyle(config.noise)}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
