import React from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.css";

// Page-specific art direction for /what-is-cardano: the "What is ada?" media
// and text block of the Figma "What is Cardano" page (935:18720 and
// 935:18694). Dark arched rings with a light disc on the left, the text on
// the right. The library has no media + text block yet; the text side is
// built from shared components by the page. On phones the art is left out,
// as in the Figma mobile frame.

// Layers of the Figma group, in the order they are drawn. Each file keeps its
// root width and height; the CSS places it in percentages of the art.
const RINGS = [
  { file: "ada-art-outer.svg", width: 949, height: 1621.33, className: "outer" },
  { file: "ada-art-ring-1.svg", width: 738.903, height: 1410.1, className: "ring1" },
  { file: "ada-art-ring-2.svg", width: 527.612, height: 1198.88, className: "ring2" },
  { file: "ada-art-ring-3.svg", width: 316.559, height: 987.698, className: "ring3" },
  { file: "ada-art-ring-4.svg", width: 105.506, height: 776.476, className: "ring4" },
];

/**
 * Media and text block with the "What is ada?" artwork on the left.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children The text side, such as a TitleWithText block.
 * @param {string} [props.id] Anchor id of the section.
 * @param {string} [props.className] Extra class on the section.
 */
export default function AdaMedia({ children, id, className }) {
  const base = useBaseUrl("/img/web2026/what-is-cardano/");
  return (
    <section id={id} className={clsx(styles.block, className)}>
      <div className={styles.art} aria-hidden="true">
        <div className={styles.stage}>
          {RINGS.map((ring) => (
            <img
              key={ring.file}
              className={clsx(styles.layer, styles[ring.className])}
              src={`${base}${ring.file}`}
              width={ring.width}
              height={ring.height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ))}
          <span className={styles.dot} />
        </div>
      </div>
      <div className={styles.text}>{children}</div>
    </section>
  );
}
