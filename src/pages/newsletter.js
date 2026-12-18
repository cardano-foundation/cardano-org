import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import SiteHero from "@site/src/components/Layout/SiteHero";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import Divider from "@site/src/components/Layout/Divider";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import MauticForm from "@site/src/components/MauticForm";
import SpacerBox from "@site/src/components/Layout/SpacerBox";
import FollowCardanoSection from "@site/src/components/FollowCardanoSection";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import {translate} from '@docusaurus/Translate';
import {useLocation} from '@docusaurus/router';

function HomepageHeader() {
  return (
    <SiteHero
      title={translate({id: 'newsletter.hero.title', message: 'Stay Informed'})}
      description={translate({id: 'newsletter.hero.description', message: 'Get access to the latest Cardano news and content, and the hottest topics happening around the Cardano ecosystem.'})}
      bannerType="overlap"
    />
  );
}

export default function Home() {
  // The Subscribe band on other pages passes the address in the router state.
  const subscribeEmail = useLocation().state?.subscribeEmail;

  return (
    <Layout
    title={translate({id: 'newsletter.layout.title', message: 'Cardano Community Digest, Weekly News and Updates'})}
    description={translate({id: 'newsletter.layout.description', message: 'Get access to the latest Cardano news and content, and the hottest topics happening around the Cardano ecosystem.'})}
    >
      <OpenGraphInfo pageName="newsletter" />
      <HomepageHeader />
      <BoundaryBox>
          <Divider text={translate({id: 'newsletter.divider.text', message: 'Stay informed'})} />
          <TitleWithText headingLevel={2}
              title={translate({id: 'newsletter.content.title', message: 'Cardano Community Digest'})}
              description={[
                translate({id: 'newsletter.content.description', message: 'Get your bi-weekly dose of the latest hot topics, development updates, a list of upcoming meetups, delegation strategy updates, what our Cardano Ambassadors are up to, and much more.'})
              ]}
              headingDot={true}
          />
          <MauticForm id={11} prefill={{ email_address: subscribeEmail }} />
        </BoundaryBox>
        <SpacerBox size="medium" />

        <FollowCardanoSection />
    </Layout>
  );
}
