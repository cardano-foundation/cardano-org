import React from 'react';
import Layout from "@theme/Layout";
import SiteHero from "@site/src/components/Layout/SiteHero";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import Divider from "@site/src/components/Layout/Divider";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import BackgroundWrapper from "@site/src/components/Layout/BackgroundWrapper";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import MauticForm from "@site/src/components/MauticForm";
import {translate} from '@docusaurus/Translate';

export default function Home() {
  const siteTitle = translate({
    id: 'signalOpenBlockPerf.layout.title',
    message: 'Signal your interest in openBlockPerf',
  });
  const siteDescription = translate({
    id: 'signalOpenBlockPerf.layout.description',
    message: 'Sign up to receive occasional updates, announcements, and communication about openBlockPerf.',
  });

  return (
    <Layout
      title={siteTitle}
      description={siteDescription}
    >
      <OpenGraphInfo
        title={translate({
          id: 'signalOpenBlockPerf.openGraph.title',
          message: 'Signal your interest in openBlockPerf',
        })}
        description={siteDescription}
      />
      <SiteHero
        title={translate({
          id: 'signalOpenBlockPerf.hero.title',
          message: 'Signal your interest in openBlockPerf',
        })}
        description={translate({
          id: 'signalOpenBlockPerf.hero.description',
          message: 'Stay in the loop with occasional updates and communication around openBlockPerf.',
        })}
        bannerType="fluidBlue"
        titleSize="h1"
      />

      <BackgroundWrapper backgroundType={"zoom"}>
        <BoundaryBox>
          <Divider
            headingLevel={2}
            text={translate({
              id: 'signalOpenBlockPerf.divider.text',
              message: 'openBlockPerf',
            })}
          />
          <TitleWithText
            headingLevel={3}
            title={translate({
              id: 'signalOpenBlockPerf.intro.title',
              message: 'Project Updates & Communication',
            })}
            description={[
              translate({
                id: 'signalOpenBlockPerf.intro.description',
                message: 'Register your contact details to receive relevant updates, milestones, and coordination notices regarding openBlockPerf. Communication is sent only as needed when there are meaningful developments to share.',
              }),
              translate({
                id: 'signalOpenBlockPerf.intro.note',
                message: 'Good to know: this subscription is completely separate from any stake pool ownership relationship.',
              }),
            ]}
            headingDot={true}
          />
          <MauticForm id={13} />
        </BoundaryBox>
      </BackgroundWrapper>
    </Layout>
  );
}
