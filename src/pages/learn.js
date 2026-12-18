import React, { useCallback, useState } from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import SiteHero from "@site/src/components/Layout/SiteHero";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import Grid from "@site/src/components/Layout/Grid";
import LearnLinkCard from "@site/src/components/Layout/LearnLinkCard";
import PageCTA from "@site/src/components/Layout/PageCTA";
import StageOverview from "@site/src/components/Learn/StageOverview";
import StageAccordion from "@site/src/components/Learn/StageAccordion";
import StageQuiz from "@site/src/components/Learn/StageQuiz";
import { jsonLdString } from "@site/src/utils/jsonLd";
import useHashTarget from "@site/src/utils/useHashTarget";
import { getLearningPath, getLevelLabel, ACADEMY_CTA_URL } from "@site/src/data/learningPath";
import styles from "./learn.module.css";

const pad = (number) => String(number).padStart(2, "0");

// The middle dot belongs to the level after it, so a narrow eyebrow wraps
// as "Stage 5 / · Advanced" and never leaves the dot at the end of a line.
const keepSeparatorWithNext = (text) => text.replace(/ · /g, " ·\u00A0");

function LearnHero() {
  return (
    <SiteHero
      breadcrumb={[
        { label: translate({ id: "learn.hero.breadcrumb.learn", message: "Learn" }) },
        { label: translate({ id: "learn.hero.breadcrumb.discover", message: "Discover Cardano" }) },
      ]}
      title={translate({ id: "learn.hero.heading", message: "Learn Cardano" })}
      description={translate({ id: "learn.hero.tagline", message: "From your first wallet to on-chain governance, one stage at a time." })}
      inShort={translate({ id: "learn.intro.callout", message: "Five stages, each with a handful of pages, and a quiz to check the first four." })}
      art="F"
      theme="brand"
    />
  );
}

function StagePanel({ stage }) {
  return (
    <div className={styles.panel}>
      <div className={styles.quizColumn}>
        {stage.quiz && <StageQuiz quizIds={stage.quiz.quizIds} label={stage.quiz.label} caption={stage.quiz.caption} />}
      </div>
      <Grid as="ul" className={styles.topics}>
        {stage.items.map((item, index) => (
          <li key={item.key} className={styles.topic}>
            <LearnLinkCard
              to={item.href}
              variant="brand"
              illustration={item.illustration}
              number={pad(index + 1)}
              title={item.title}
              description={item.text}
            />
          </li>
        ))}
      </Grid>
    </div>
  );
}

// Stage 1 starts open, as in the design. A link to /learn#<anchor> also opens
// that stage, on load and on later hash changes.
function useOpenStages(stages) {
  const [openKeys, setOpenKeys] = useState(() => new Set([stages[0].key]));

  const open = useCallback((key) => {
    setOpenKeys((current) => (current.has(key) ? current : new Set(current).add(key)));
  }, []);

  const toggle = useCallback((key) => {
    setOpenKeys((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  useHashTarget((id) => {
    const match = stages.find((stage) => stage.anchor === id);
    if (match) open(match.key);
  });

  return { openKeys, open, toggle };
}

export default function Learn() {
  const { siteConfig } = useDocusaurusContext();
  const [stages] = useState(getLearningPath);
  const { openKeys, open, toggle } = useOpenStages(stages);
  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const learnBaseUrl = useBaseUrl("/learn").replace(/\/$/, "");
  const overviewStages = stages.map((stage) => ({
    key: stage.key,
    anchor: stage.anchor,
    title: stage.title,
    levelLabel: getLevelLabel(stage.level),
  }));

  return (
    <Layout
      wrapperClassName="web2026"
      title={translate({ id: "learn.meta.title", message: "Learn Cardano, a Guided Path from Beginner to Advanced" })}
      description={translate({ id: "learn.meta.description", message: "A five-stage learning path through cardano.org: understand the basics, use Cardano safely, learn how the technology works, take part in governance and go deeper with research and courses." })}
    >
      <Head>
        <script type="application/ld+json">
          {jsonLdString({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Learn Cardano",
            "itemListElement": stages.map((stage, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": stage.title,
              "url": `${siteUrl}${learnBaseUrl}/#${stage.anchor}`,
            })),
          })}
        </script>
      </Head>
      <OpenGraphInfo />
      <LearnHero />
      <main className={styles.page}>
        <div className={styles.overviewSection}>
          <div className={styles.inner}>
            <StageOverview stages={overviewStages} onSelect={open} />
          </div>
        </div>
        <div className={styles.stagesSection}>
          <div className={styles.inner}>
            <div className={styles.stages}>
              {stages.map((stage, index) => (
                <StageAccordion
                  key={stage.key}
                  id={stage.anchor}
                  eyebrow={keepSeparatorWithNext(
                    translate(
                      { id: "learn.stage.eyebrow", message: "Stage {number} · {level}" },
                      { number: index + 1, level: getLevelLabel(stage.level) },
                    ),
                  )}
                  title={stage.title}
                  summary={stage.intro}
                  meta={translate({ id: "learn.stage.topicCount", message: "{count} topics" }, { count: stage.items.length })}
                  mobileMeta={stage.quiz && stage.quiz.label}
                  open={openKeys.has(stage.key)}
                  onToggle={() => toggle(stage.key)}
                >
                  <StagePanel stage={stage} />
                </StageAccordion>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.ctaSection}>
          <PageCTA
            theme="brand"
            title={translate({ id: "learn.cta.heading", message: "The Cardano Academy offers free courses on everything above." })}
            buttonText={translate({ id: "learn.cta.button", message: "Explore the Academy" })}
            href={ACADEMY_CTA_URL}
          />
        </div>
      </main>
    </Layout>
  );
}
