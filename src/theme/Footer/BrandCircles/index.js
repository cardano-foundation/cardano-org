import React from 'react';
import clsx from 'clsx';
import styles from '../styles.module.css';

// Decorative band of overlapping brand circles at the bottom of the footer.
// Positions are the circle centers from Figma, in px from the left edge:
// "Footer" (1440px frame) and "Mobile / Footer" (390px frame). Both stay
// anchored to the left edge at their Figma size, so narrower screens crop
// the row and wider screens see more circles.
const FIGMA_DESKTOP = [
  ['purpleGlass', 7.46],
  ['blue', 115.09],
  ['goldGlass', 366.54],
  ['photon', 467.36],
  ['blue', 631.23],
  ['purple', 734.37],
  ['purpleGlass', 896.18],
  ['obsidianGlow', 1003.81],
  ['blueShade', 1204.26],
  ['purpleGlass', 1419.96],
  ['photon', 1527.58],
];

// The Figma row repeats every 1412.5px (its first nine circles, as in the
// mobile row), so screens wider than 1440px continue it up to about 5400px.
const DESKTOP_PERIOD = 1412.5;
const DESKTOP = [
  ...FIGMA_DESKTOP,
  ...[1, 2, 3].flatMap((k) =>
    FIGMA_DESKTOP.slice(k === 1 ? 2 : 0, 9).map(([kind, left]) => [
      kind,
      left + k * DESKTOP_PERIOD,
    ]),
  ),
];

const MOBILE = [
  ['goldGlass', -2.98],
  ['photon', 47.43],
  ['blue', 129.37],
  ['purple', 180.94],
  ['purpleGlass', 261.84],
  ['obsidian', 315.66],
  ['blueShade', 415.88],
  ['purpleGlass', 523.73],
  ['blue', 577.54],
  ['goldGlass', 703.27],
  ['photon', 753.68],
  ['blue', 835.62],
  ['purple', 887.19],
  ['purpleGlass', 968.09],
  ['obsidian', 1021.9],
  ['blueShade', 1122.13],
  ['purpleGlass', 1229.98],
  ['photon', 1283.79],
];

function Circles({circles, className}) {
  return (
    <div className={className}>
      {circles.map(([kind, left], i) => (
        <span
          // The list is static, so the index is a stable key.
          key={i}
          className={clsx(styles.circle, styles[`circle_${kind}`])}
          style={{left: `${left}px`}}
        />
      ))}
    </div>
  );
}

/** Decorative brand circles band (Figma "Brand circles"). */
export default function BrandCircles() {
  return (
    <div className={styles.circles} aria-hidden="true">
      <Circles circles={DESKTOP} className={styles.circlesDesktop} />
      <Circles circles={MOBILE} className={styles.circlesMobile} />
    </div>
  );
}
