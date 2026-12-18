import React, { useEffect } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { translate } from '@docusaurus/Translate';
import SiteHero from '@site/src/components/Layout/SiteHero';
import OpenGraphInfo from '@site/src/components/Layout/OpenGraphInfo';
import useLocalStorage from '@site/src/utils/useLocalStorage';
import { LOCAL_KEY, LEGACY_STEP_KEY, emptyLocal, isValidLocal } from '@site/src/utils/getStarted/storage.mjs';
import { computeStations, firstOpenIndex } from '@site/src/utils/getStarted/stations.mjs';
import { STATION_QUESTIONS } from '@site/src/utils/getStarted/questions.mjs';
import { UNKNOWN } from '@site/src/utils/getStarted/status.mjs';
import { formatAda } from '@site/src/utils/cardano/lovelace.mjs';
import useAccountStatus from '@site/src/components/GetStarted/useAccountStatus';
import Station, { StatusTag } from '@site/src/components/GetStarted/Station';
import ProgressRail from '@site/src/components/GetStarted/ProgressRail';
import LiveTip from '@site/src/components/GetStarted/LiveTip';
import ConnectStation from '@site/src/components/GetStarted/ConnectStation';
import WalletPicker from '@site/src/components/GetStarted/WalletPicker';
import PhraseSimulator from '@site/src/components/GetStarted/PhraseSimulator';
import CheckQuestion from '@site/src/components/GetStarted/CheckQuestion';
import Completion, { poolSentence, voteSentence } from '@site/src/components/GetStarted/Completion';
import gs from '@site/src/components/GetStarted/styles.module.css';
import styles from './get-started.module.css';

const ANCHORS = { wallet: 'wallet', phrase: 'phrase', connect: 'connect', ada: 'ada', delegate: 'delegate' };

function stationState(done) {
  if (done === true) return 'done';
  if (done === UNKNOWN) return 'unknown';
  return 'open';
}

function Questions({ station }) {
  return STATION_QUESTIONS[station].map((q) => <CheckQuestion key={q.id} quiz={q.quiz} id={q.id} />);
}

export default function GetStarted() {
  const { siteConfig: { customFields }, i18n: { currentLocale } } = useDocusaurusContext();
  const chain = useAccountStatus();
  const [local, setLocal] = useLocalStorage(LOCAL_KEY, emptyLocal(), isValidLocal);

  // The retired wizard stored its step under this key.
  useEffect(() => {
    try { localStorage.removeItem(LEGACY_STEP_KEY); } catch (e) { /* storage unavailable */ }
  }, []);

  const labels = {
    wallet: translate({ id: 'getStarted.station.wallet.title', message: 'Your wallet' }),
    phrase: translate({ id: 'getStarted.station.phrase.title', message: 'Your recovery phrase' }),
    connect: translate({ id: 'getStarted.station.connect.title', message: 'You, on the chain' }),
    ada: translate({ id: 'getStarted.station.ada.title', message: 'Your first ada' }),
    delegate: translate({ id: 'getStarted.station.delegate.title', message: 'Stake and vote' }),
  };
  // Shorter labels for the progress segments.
  const railLabels = {
    wallet: translate({ id: 'getStarted.rail.step.wallet', message: 'Your wallet' }),
    phrase: translate({ id: 'getStarted.rail.step.phrase', message: 'Recovery phrase' }),
    connect: translate({ id: 'getStarted.rail.step.connect', message: 'On the chain' }),
    ada: translate({ id: 'getStarted.rail.step.ada', message: 'First ada' }),
    delegate: translate({ id: 'getStarted.rail.step.delegate', message: 'Stake and vote' }),
  };
  const stations = computeStations({ local, account: chain.account, status: chain.status })
    .map((s) => ({ ...s, anchor: ANCHORS[s.key], label: labels[s.key], railLabel: railLabels[s.key] }));
  const openIndex = firstOpenIndex(stations);
  const state = (key) => stationState(stations.find((s) => s.key === key).done);
  const confirmed = chain.account?.ownership === 'wallet-confirmed';
  const refreshLabel = chain.checking
    ? translate({ id: 'getStarted.rail.checking', message: 'Checking' })
    : translate({ id: 'getStarted.rail.refresh', message: 'Refresh' });

  function adaText() {
    if (!chain.account) return translate({ id: 'getStarted.rail.hint', message: 'Connect in step 3 to see your on-chain status' });
    if (chain.status.ada === true) {
      return confirmed
        ? translate({ id: 'getStarted.station.ada.proofWallet', message: '{amount} ada in your wallet.' }, { amount: formatAda(chain.status.balanceLovelace, currentLocale) })
        : translate({ id: 'getStarted.station.ada.proofAddress', message: '{amount} ada in this account.' }, { amount: formatAda(chain.status.balanceLovelace, currentLocale) });
    }
    if (chain.status.ada === false) {
      return confirmed
        ? translate({ id: 'getStarted.station.ada.none', message: 'No ada yet. Once your transfer arrives, refresh to see it here.' })
        : translate({ id: 'getStarted.station.ada.noneAddress', message: 'No ada in this account yet. Once a transfer arrives, refresh to see it here.' });
    }
    return chain.checking && chain.lastResult === null
      ? translate({ id: 'getStarted.station.ada.checking', message: 'Checking the balance on the chain.' })
      : translate({ id: 'getStarted.station.ada.unknown', message: 'Could not check the balance yet. Refresh to try again.' });
  }

  // Without an account nothing is known yet, and the station counts as open.
  const stakeValue = chain.account ? chain.status.stake : false;
  const voteValue = chain.account ? chain.status.vote : false;

  return (
    <Layout
      wrapperClassName="web2026"
      title={translate({ id: 'getStarted.meta.title', message: 'Get Started with Cardano, Your First Steps' })}
      description={translate({ id: 'getStarted.meta.description', message: 'Set up a Cardano wallet, back up your recovery phrase, get your first ada and delegate your stake and vote. Five guided steps, with your wallet activity confirmed on the chain.' })}
    >
      <OpenGraphInfo />
      <SiteHero
        breadcrumb={[
          { label: translate({ id: 'getStarted.hero.crumb.learn', message: 'Learn' }), to: '/learn' },
          { label: translate({ id: 'getStarted.hero.crumb.page', message: 'Get started' }) },
        ]}
        title={translate({ id: 'getStarted.hero.titleShort', message: 'Get started' })}
        description={(
          <>
            {translate({ id: 'getStarted.hero.lead', message: 'Set up a wallet, get your first ada and put it to work.' })}
            <br />
            {translate({ id: 'getStarted.hero.time', message: 'About 20 minutes, plus transfer time.' })}
          </>
        )}
        art="G"
      >
        <LiveTip apiUrl={customFields.CARDANO_ORG_API_URL} locale={currentLocale} />
      </SiteHero>
      <main className={styles.page}>
        <ProgressRail
          stations={stations}
          account={chain.account}
          checking={chain.checking}
          error={chain.error}
          lastChecked={chain.lastChecked}
          onRefresh={chain.refresh}
          nextIndex={openIndex}
          locale={currentLocale}
        />
        <div className={styles.journey}>

          <Station anchor={ANCHORS.wallet} number={1} title={labels.wallet} state={state('wallet')}
            lead={translate({ id: 'getStarted.station.wallet.why', message: 'A wallet holds keys, not coins. Your ada lives on the chain, and the wallet is how you prove it is yours.' })}
            body={<p>{translate({ id: 'getStarted.station.wallet.action', message: 'Install one of these wallets for your device, or compare them all in the Wallet Finder.' })}</p>}
            question={<Questions station="wallet" />}
          >
            <WalletPicker installed={local.walletInstalled} onInstalledChange={(v) => setLocal({ ...local, walletInstalled: v })} />
          </Station>

          <Station anchor={ANCHORS.phrase} number={2} title={labels.phrase} state={state('phrase')}
            lead={translate({ id: 'getStarted.station.phrase.why', message: 'Twelve to twenty-four words are the only backup. There is no company, no support desk and no reset. Whoever has the words has the ada.' })}
            body={(
              <>
                <p>{translate({ id: 'getStarted.station.phrase.action', message: 'Practise the check your wallet will ask for, with a demo phrase. Then write your real one on paper and keep it offline.' })}</p>
                <Link className="button button--primary" to="/common-scams">
                  {translate({ id: 'getStarted.station.phrase.scamLink', message: 'Be aware of the most common scams.' })}
                </Link>
              </>
            )}
            question={<Questions station="phrase" />}
          >
            <PhraseSimulator passed={local.phrasePracticePassed} onPassed={() => setLocal({ ...local, phrasePracticePassed: true })} />
          </Station>

          <Station anchor={ANCHORS.connect} number={3} title={labels.connect} state={state('connect')}
            lead={translate({ id: 'getStarted.station.connect.why', message: 'Your address is public, like an account number. You can share it with anyone. Your phrase you share with no one.' })}
            body={<p>{translate({ id: 'getStarted.station.connect.action', message: 'Connect your wallet, or paste a receiving address.' })}</p>}
            question={<Questions station="connect" />}
          >
            <ConnectStation account={chain.account} setAccount={chain.setAccount} forget={chain.forget} status={chain.status} lastResult={chain.lastResult} checking={chain.checking} locale={currentLocale} />
          </Station>

          <Station anchor={ANCHORS.ada} number={4} title={labels.ada} state={state('ada')}
            lead={translate({ id: 'getStarted.station.ada.why', message: 'Most people buy their first ada on an exchange. On the exchange it is theirs, in your wallet it is yours.' })}
            body={<p>{translate({ id: 'getStarted.station.ada.action', message: 'Choose a way to get ada, then send it to your own address.' })}</p>}
            question={<Questions station="ada" />}
          >
            <Link className={`button button--primary ${gs.panelButton}`} to="/where-to-get-ada">
              {translate({ id: 'getStarted.station.ada.button', message: 'See where to get ada' })}
            </Link>
            <div className={gs.statusRow}>
              <StatusTag state={chain.account ? stationState(chain.status.ada) : 'open'} />
              <p className={gs.statusText} aria-live="polite">{adaText()}</p>
              {chain.account && (
                <button type="button" className={`button button--primary ${gs.statusButton}`} onClick={chain.refresh} disabled={chain.checking}>
                  {refreshLabel}
                </button>
              )}
            </div>
          </Station>

          <Station anchor={ANCHORS.delegate} number={5} title={labels.delegate} state={state('delegate')}
            lead={translate({ id: 'getStarted.station.delegate.whyShort', message: 'Delegation moves rights, not ada. Your ada stays spendable, the pool produces blocks with it, your DRep votes with it.' })}
            body={<p>{translate({ id: 'getStarted.station.delegate.action', message: 'Start with the stake pool: that delegation also registers your stake key. Then delegate your vote to a DRep. Both happen in your wallet.' })}</p>}
            question={<Questions station="delegate" />}
          >
            <div className={gs.delegations}>
              <div className={gs.delegationCard}>
                <h3 className={gs.panelTitle}>{translate({ id: 'getStarted.station.delegate.stakeButton', message: 'Delegate your ada' })}</h3>
                <p className={gs.panelNote}>
                  {stakeValue === true && poolSentence(chain.status, chain.names)}
                  {stakeValue === false && translate({ id: 'getStarted.station.delegate.stakeOpen', message: 'Not staked yet.' })}
                  {stakeValue === UNKNOWN && translate({ id: 'getStarted.station.delegate.stakeUnknown', message: 'Could not check the stake delegation yet.' })}
                </p>
                <Link className="button button--primary" to="/stake-pool-delegation">
                  {translate({ id: 'getStarted.station.delegate.stakeButton', message: 'Delegate your ada' })}
                </Link>
              </div>
              <div className={gs.delegationCard}>
                <h3 className={gs.panelTitle}>{translate({ id: 'getStarted.station.delegate.voteButton', message: 'Delegate your vote' })}</h3>
                <p className={gs.panelNote}>
                  {voteValue === true && voteSentence(chain.status, chain.names)}
                  {voteValue === false && translate({ id: 'getStarted.station.delegate.voteOpen', message: 'No vote delegation yet.' })}
                  {voteValue === UNKNOWN && translate({ id: 'getStarted.station.delegate.voteUnknown', message: 'Could not check the vote delegation yet.' })}
                </p>
                <Link className="button button--primary" to="/governance/delegate">
                  {translate({ id: 'getStarted.station.delegate.voteButton', message: 'Delegate your vote' })}
                </Link>
              </div>
            </div>
            {chain.account && chain.status.stakeRegistered === false && (
              <p className={gs.panelNote}>{translate({ id: 'getStarted.station.delegate.notRegistered', message: 'Your stake key is not registered yet. Your first stake pool delegation registers it and takes a small refundable deposit.' })}</p>
            )}
          </Station>
        </div>

        <section id="done" tabIndex={-1} className={styles.done} aria-labelledby="done-title">
          <h2 id="done-title" className={styles.srOnly}>{translate({ id: 'getStarted.done.sectionTitle', message: 'Summary' })}</h2>
          <Completion stations={stations} account={chain.account} status={chain.status} names={chain.names} />
        </section>
      </main>
    </Layout>
  );
}
