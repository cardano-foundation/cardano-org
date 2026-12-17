import React, {useState} from "react";
import Layout from "@theme/Layout";
import {translate} from '@docusaurus/Translate';
import WelcomeHero from "@site/src/components/Layout/WelcomeHero";
import AdopterLogos from "@site/src/components/AdopterLogos";
import FeaturedTitleWithText from "@site/src/components/Layout/FeaturedTitleWithText";
import StatsBlock from "@site/src/components/Layout/StatsBlock";
import SolutionBlock from "@site/src/components/Layout/SolutionBlock";
import LatestNewsSection from "@site/src/components/LatestNewsSection";
import Subscribe from "@site/src/components/Layout/Subscribe";
import HomeTracking from "@site/src/components/HomeTracking";
import WhyCardano from "@site/src/components/Home/WhyCardano";
import BreakerMessage from "@site/src/components/Home/BreakerMessage";
import CaseStudies from "@site/src/components/Home/CaseStudies";
import SectionHeader, {MobileLink} from "@site/src/components/Home/SectionHeader";
import GetStartedMenu from "@site/src/components/Home/GetStartedMenu";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import styles from "./index.module.css";
import {yearsSinceMainnetLaunch} from "@site/src/utils/mainnetAge";

// The Figma "Landing Home" page (878:9819, copy updated Dec 11): hero and
// partner logos, "The Cardano Value" intro, headline figures, "Reliable for
// every use", a breaker message, one block per audience, case studies, news,
// and the newsletter band. Copy is taken from the design as is. Only links
// inside a data-section wrapper are tracked (see HomeTracking).

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <Layout
      wrapperClassName="web2026"
      title={translate({id: 'home.meta.title', message: 'Cardano, Secure Decentralized Blockchain Platform'})}
      description={translate({id: 'home.meta.description', message: 'Cardano is a decentralized blockchain platform built through peer-reviewed research. Explore ada, staking, governance, DApps, and a global open-source community.'})}
    >
      <OpenGraphInfo />
      <HomeTracking />
      <div data-section="hero">
        <WelcomeHero
          title={[
            translate({id: 'home.hero.title', message: 'Made for trust.'}),
            translate({id: 'home.hero.title2', message: 'Built to last.'}),
          ]}
          description={translate({id: 'home.hero.description', message: 'Cardano is the public blockchain bringing assurance to critical operations. Secure, scalable, sustainable. Ready for the needs of today and tomorrow.'})}
          showWhatIsCardano={false}
          onGetStartedClick={(event) => {
            event.preventDefault();
            setMenuOpen(true);
          }}
        />
        <GetStartedMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
      <main>
        <div data-section="adopters">
          <AdopterLogos />
        </div>

        <div className={styles.container} data-section="intro">
          <FeaturedTitleWithText
            className={styles.intro}
            headingLevel={2}
            titleSize="h1"
            title={translate({id: 'home.intro.title', message: 'The Cardano Value'})}
            lead={translate({id: 'home.intro.lead', message: 'Cardano is a public trust infrastructure, developed on peer-reviewed research from the get-go.'})}
            description={[
              translate({id: 'home.intro.text1', message: 'Build secure traceability, identity solutions, financial services, and decentralized applications with Cardano’s proof-of-stake platform.'}),
              translate({id: 'home.intro.text2', message: 'Get the security and transparency the world craves. Use Cardano’s digital infrastructure.'}),
            ]}
            buttonLabel={translate({id: 'home.intro.button', message: 'Learn More'})}
            buttonLink="/what-is-cardano"
          />
        </div>

        <div className={styles.container} data-section="stats">
          <StatsBlock
            className={styles.stats}
            theme="dark"
            title={translate({id: 'home.stats.title', message: 'Built and measured in the open'})}
            items={[
              {
                tag: translate({id: 'home.stats.uptime.tag', message: 'Uptime'}),
                description: translate({id: 'home.stats.uptime.text', message: 'Of block production since 2017'}),
                value: translate({id: 'home.stats.uptime.value', message: '{years} years'}, {years: yearsSinceMainnetLaunch()}),
              },
              {
                tag: translate({id: 'home.stats.assets.tag', message: 'Assets'}),
                description: translate({id: 'home.stats.assets.text', message: 'Assets live on Cardano mainnet'}),
                value: '11M+',
              },
              {
                tag: translate({id: 'home.stats.pools.tag', message: 'Stake Pools'}),
                description: translate({id: 'home.stats.pools.text', message: 'Stake pools producing blocks'}),
                value: '1000+',
                art: '02',
              },
            ]}
          />
        </div>

        <div data-section="why-cardano">
          <WhyCardano />
        </div>

        <BreakerMessage />

        <div className={styles.container} data-section="solutions">
          <SolutionBlock
            title={translate({id: 'home.solutions.businesses.title', message: 'Chosen by industry leaders and global institutions'})}
            description={translate({id: 'home.solutions.businesses.text', message: 'Transparent records reinforce traceability, boost authentication, and help verify sustainable practices. Organizations like Petrobras and UNDP already rely on Cardano.'})}
            buttonLabel={translate({id: 'home.solutions.businesses.button', message: 'Explore Solutions'})}
            buttonLink="/solutions"
            builtForLabel={translate({id: 'home.solutions.businesses.listLabel', message: 'Used across sectors'})}
            builtFor={translate({id: 'home.solutions.businesses.list', message: 'AI / Energy / Financial Services / Food & Beverage / Government & Public Sector / Manufacturing / Supply Chain'})}
            image="/img/web2026/blocks/solution-businesses.jpg"
            mobileImagePosition="center 12%"
            arrowColor="yellow"
            mobileImage="fullBleed"
          />
          <SolutionBlock
            title={translate({id: 'home.solutions.users.title', message: 'Optimized for personal ownership'})}
            description={translate({id: 'home.solutions.users.text', message: 'Digital identities, credentials, and assets stay with their owners, in wallets only they hold. No single organization controls Cardano.'})}
            buttonLabel={translate({id: 'home.solutions.users.button', message: 'Explore More'})}
            buttonLink="/get-started"
            builtForLabel={translate({id: 'home.solutions.users.listLabel', message: 'Fit for different needs'})}
            builtFor={translate({id: 'home.solutions.users.list', message: 'Credentials / Voting / Identity / Payments / Lending & Borrowing / Building / Gaming'})}
            image="/img/web2026/blocks/solution-users.jpg"
            arrowColor="blue"
            mobileImage="fullBleed"
          />
          <SolutionBlock
            title={translate({id: 'home.solutions.developers.title', message: 'Fluent in the languages developers prefer'})}
            description={translate({id: 'home.solutions.developers.text', message: 'Software development kits (SDKs) for popular languages, dedicated smart contract tools, and public test networks support every step from prototype to production.'})}
            buttonLabel={translate({id: 'home.solutions.developers.button', message: 'Start Building'})}
            buttonLink="/developers"
            builtForLabel={translate({id: 'home.solutions.developers.listLabel', message: 'SDKs for every stack'})}
            builtFor={translate({id: 'home.solutions.developers.list', message: 'Java / TypeScript / Rust / Python / C# / Haskell / Swift / Go / C'})}
            image="/img/web2026/blocks/solution-developers.jpg"
            arrowColor="purple"
            mobileImage="fullBleed"
          />
        </div>

        <div className={styles.container} data-section="case-studies">
          <CaseStudies />
        </div>

        <section className={styles.container} data-section="news" aria-labelledby="home-news-title">
          <div className={styles.news}>
            <SectionHeader
              id="home-news-title"
              className={styles.newsHeader}
              divider
              title={translate({id: 'home.news.heading', message: 'Latest on Cardano'})}
              linkTo="/news"
              linkLabel={translate({id: 'home.news.seeAll', message: 'See all news'})}
            />
            <LatestNewsSection count={6} showViewAll={false} />
            <MobileLink to="/news">
              {translate({id: 'home.news.seeAll', message: 'See all news'})}
            </MobileLink>
          </div>
        </section>

        <div data-section="subscribe">
          <Subscribe />
        </div>
      </main>
    </Layout>
  );
}
