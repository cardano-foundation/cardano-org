import React from "react";
import SolutionCard from "@site/src/components/SolutionCard";
import { EnterpriseSolutions, CaseStudiesLink } from "@site/src/data/enterprise-solutions";
import {translate} from '@docusaurus/Translate';
import styles from "./styles.module.css";
import Grid from "@site/src/components/Layout/Grid";
import TitleWithText from "@site/src/components/Layout/TitleWithText";

export default function SolutionsSection() {
  return (
    <section className={styles.solutionsSection}>
      <h2 className={styles.sectionTitle}>{translate({id: 'solutions.section.title', message: 'Enterprise Solutions'})}</h2>

      <Grid minItemWidth="340px" stackOnMobile className={styles.cardsGrid}>
        {EnterpriseSolutions.map((solution, index) => (
          <SolutionCard key={index} {...solution} />
        ))}
      </Grid>

      <TitleWithText
        description={CaseStudiesLink.description}
        buttonLabel={CaseStudiesLink.title}
        buttonLink={CaseStudiesLink.url}
      />
    </section>
  );
}
