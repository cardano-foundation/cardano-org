import Divider from "@site/src/components/Layout/Divider";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import SpacerBox from "@site/src/components/Layout/SpacerBox";
import {translate} from '@docusaurus/Translate';

export default function WalletSection() {
  return (
    <section>
      <Divider text={translate({id: 'walletSection.divider', message: 'Cardano Wallets'})} id="wallets" />
      <TitleWithText headingLevel={2}
        title={translate({id: 'walletSection.cta.title', message: 'Find the Right Wallet for You'})}
        description={[
          translate({id: 'walletSection.cta.description', message: "A wallet holds the keys to your ada and lets you send and receive it. There are many options for different platforms and needs. Use our Wallet Finder to compare features and pick the one that fits you best."}),
        ]}
        titleType="black"
        headingDot={true}
        buttonLabel={translate({id: 'walletSection.cta.button', message: 'Find a Wallet'})}
        buttonLink="/wallets"
      />
      <SpacerBox size="medium" />
    </section>
  );
}
