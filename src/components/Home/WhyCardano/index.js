import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import ProofPointsList from "@site/src/components/Layout/ProofPointsList";
import styles from "./styles.module.css";

// "Reliable for every use" on the obsidian band (Figma 878:9961, mobile 957:11484):
// the shared ProofPointsList in its inverse variant, plus the page's own art
// direction, nested blue arches with a light dot, cut off at the bottom left
// of the band, under the same film grain as the hero and the breaker.

// The arches are the Figma vectors, each at its own size, nested with an even
// 79px inset inside the outer arch (711.37 x 1215.35).
const ARCHES = [
  { file: "why-arch-outer.svg", width: 711.37, height: 1215.35, left: 0, top: 0 },
  { file: "why-arch-2.svg", width: 553.881, height: 1057.01, left: 78.74, top: 79.17 },
  { file: "why-arch-3.svg", width: 395.497, height: 898.681, left: 157.94, top: 158.33 },
  { file: "why-arch-4.svg", width: 237.292, height: 740.378, left: 237.04, top: 237.49 },
  { file: "why-arch-inner.svg", width: 79.0875, height: 582.046, left: 316.14, top: 316.65 },
];

// Literal ids, so write-translations can extract them. The row links come
// from the homepage copy document.
function getPoints() {
  return [
    {
      key: "point1",
      title: translate({ id: "home.why.point1.title", message: "Resilient from day one" }),
      text: translate({
        id: "home.why.point1.text",
        message: "Backed by formal proofs and peer-reviewed research, Cardano is secured by a decentralized network of international operators.",
      }),
      to: "/research",
    },
    {
      key: "point2",
      title: translate({ id: "home.why.point2.title", message: "Predictable by design" }),
      text: translate({
        id: "home.why.point2.text",
        message: "Deterministic transactions make every fee and transaction result known in advance, so costs stay clear, applications can run as designed, and operations grow with confidence.",
      }),
      to: "/glossary/eutxo",
    },
    {
      key: "point3",
      title: translate({ id: "home.why.point3.title", message: "Secured through decentralization" }),
      text: translate({
        id: "home.why.point3.text",
        message: "The staking model distributes protection across a wide, independent network, with no lock-up periods and no risk to the assets supporting it.",
      }),
      to: "/glossary/edinburgh-decentralisation-index-edi",
    },
    {
      key: "point4",
      title: translate({ id: "home.why.point4.title", message: "Versatile at its core" }),
      text: translate({
        id: "home.why.point4.text",
        message: "Native tokens and flexible transaction metadata let organizations record assets and data directly on the ledger, across private or public sectors.",
      }),
      to: "/solutions",
    },
    {
      key: "point5",
      title: translate({ id: "home.why.point5.title", message: "Governed in the open" }),
      text: translate({
        id: "home.why.point5.text",
        message: "Protocol changes and treasury spending follow a clear, public process, from proposal to on-chain vote and permanent record.",
      }),
      to: "/governance",
    },
  ];
}

function Arches() {
  const base = useBaseUrl("/img/web2026/home/");
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.arches}>
        {ARCHES.map((arch) => (
          <img
            key={arch.file}
            className={styles.arch}
            src={`${base}${arch.file}`}
            width={arch.width}
            height={arch.height}
            style={{ left: `${arch.left}px`, top: `${arch.top}px` }}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ))}
        <span className={styles.dot} />
      </div>
    </div>
  );
}

export default function WhyCardano() {
  const noise = useBaseUrl("/img/web2026/home/breaker-noise.png");
  return (
    <section className={styles.band} style={{ "--why-noise": `url(${noise})` }}>
      <div className={styles.inner}>
        <ProofPointsList
          variant="inverse"
          title={translate({ id: "home.why.title", message: "Reliable for every use" })}
          description={translate({
            id: "home.why.description",
            message: "Experience the blockchain that combines peer-reviewed security with real-world utility.",
          })}
          cta={{
            label: translate({ id: "home.why.button", message: "Explore Cardano" }),
            to: "/what-is-cardano",
          }}
          points={getPoints()}
        />
      </div>
      <Arches />
    </section>
  );
}
