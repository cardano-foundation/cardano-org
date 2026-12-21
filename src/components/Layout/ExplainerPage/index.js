import React from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import SiteHero from "@site/src/components/Layout/SiteHero";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import BackgroundWrapper from "@site/src/components/Layout/BackgroundWrapper";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import SpacerBox from "@site/src/components/Layout/SpacerBox";
import FAQSection from "@site/src/components/FAQSection";
import CtaOneColumn from "@site/src/components/Layout/CtaOneColumn";
import { faqJsonLd } from "@site/src/utils/jsonLd";

// Shell shared by the explainer pages (/what-is-cardano, /how-cardano-works,
// /smart-contracts, /defi, /why-build-on-cardano): meta, FAQPage structured data, hero, the zoom
// background with the page sections, the FAQ and a dark call-to-action band.
// Pages pass translated strings, the shell never calls translate() itself.
/**
 * Full page shell for explainer pages with hero, sections, FAQ and a closing call to action.
 *
 * @param {object} props
 * @param {string} props.title Page title for the meta tags.
 * @param {string} props.description Page description for the meta tags.
 * @param {{title: string, description: string, bannerType: string, titleSize?: string}} [props.hero={}] Props passed to the hero.
 * @param {Array<{question: string, answer: string[]}>} [props.faq] FAQ entries, also emitted as FAQPage structured data.
 * @param {{title: string, buttonLabel: string, buttonLink: string}} [props.cta] Closing call-to-action band.
 * @param {string} props.pageName Open Graph image name.
 * @param {React.ReactNode} props.children Page sections rendered above the FAQ.
 */
export default function ExplainerPage({ title, description, hero = {}, faq, cta, pageName, children }) {
  return (
    <Layout title={title} description={description}>
      {faq && (
        <Head>
          <script type="application/ld+json">{faqJsonLd(faq)}</script>
        </Head>
      )}
      <OpenGraphInfo pageName={pageName} />
      <SiteHero title={hero.title} description={hero.description} bannerType={hero.bannerType} titleSize={hero.titleSize} />
      <main>
        <BackgroundWrapper backgroundType="zoom">
          <BoundaryBox>
            {children}
            {faq && (
              <>
                <SpacerBox size="medium" />
                <FAQSection data={faq} />
              </>
            )}
            <SpacerBox size="medium" />
          </BoundaryBox>
        </BackgroundWrapper>
        {cta && (
          <BackgroundWrapper backgroundType="gradientDark">
            <BoundaryBox>
              <CtaOneColumn headingLevel={2} title={cta.title} buttonLabel={cta.buttonLabel} buttonLink={cta.buttonLink} />
            </BoundaryBox>
          </BackgroundWrapper>
        )}
      </main>
    </Layout>
  );
}
