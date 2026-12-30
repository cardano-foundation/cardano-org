import React, { useEffect, useState } from 'react';
import { translate } from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import LogoTile from '@site/src/components/Layout/LogoTile';
import Tag from '@site/src/components/Layout/Tag';
import { WalletFeatures } from '@site/src/data/walletFeatures';
import { getWallets } from '@site/src/utils/walletFinderUtils';
import { safeUrl } from '@site/src/utils/safeUrl';
import { detectDevice, pickWalletsForDevice } from '@site/src/utils/getStarted/devices.mjs';
import styles from './styles.module.css';

// Editorial tags from the Figma wallet tiles, keyed by wallet title. A
// wallet without an entry shows no tag.
const WALLET_TAGS = {
  VESPR: () => translate({ id: 'getStarted.wallet.tag.firstWallet', message: 'Good first wallet' }),
  Lace: () => translate({ id: 'getStarted.wallet.tag.openSource', message: 'Open source' }),
  Eternl: () => translate({ id: 'getStarted.wallet.tag.powerUsers', message: 'For power users' }),
};

// Figma "Card / Wallet Tile" and "Mobile / Card / Wallet Tile".
function WalletTile({ wallet }) {
  const tag = WALLET_TAGS[wallet.title]?.();
  // Each feature stays on one line, and the dot stays at the end of a line,
  // so no line starts with a separator.
  const labels = wallet.walletFeatures.features.map((f) => WalletFeatures[f]?.label || f);
  const features = labels.length
    ? labels.map((label, index) => (
        <React.Fragment key={label}>
          <span className={styles.walletFeature}>{label}</span>
          {index < labels.length - 1 && '\u00a0· '}
        </React.Fragment>
      ))
    : null;
  return (
    <li className={styles.walletTile}>
      <LogoTile src={wallet.icon} name={wallet.title} className={styles.walletLogo} />
      <div className={styles.walletInfo}>
        <div className={styles.walletName}>
          <h4 className={styles.walletTitle}>{wallet.title}</h4>
          {tag && <Tag variant="filled" label={tag} className={styles.walletTag} />}
        </div>
        <p className={styles.walletDescription}>{wallet.description}</p>
        {features && <p className={styles.walletFeatures}>{features}</p>}
      </div>
      <a
        className={`button button--primary ${styles.walletInstall}`}
        href={safeUrl(wallet.website)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={translate({ id: 'getStarted.wallet.installLabel', message: 'Install {wallet}' }, { wallet: wallet.title })}
      >
        {translate({ id: 'getStarted.wallet.install', message: 'Install' })}
      </a>
    </li>
  );
}

export default function WalletPicker({ installed, onInstalledChange }) {
  // null until mount so the static render shows every pick instead of nothing.
  const [device, setDevice] = useState(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- user agent is only available in the browser
    setDevice(detectDevice(navigator.userAgent));
  }, []);
  const wallets = pickWalletsForDevice(getWallets(), device);

  return (
    <>
      <h3 className={styles.panelTitle}>{translate({ id: 'getStarted.wallet.panelTitle', message: 'Wallets for your device' })}</h3>
      <ul className={styles.walletList}>
        {wallets.map((w) => <WalletTile key={w.title} wallet={w} />)}
      </ul>
      <label className={styles.checkboxRow}>
        <input type="checkbox" className={styles.checkbox} checked={!!installed} onChange={(e) => onInstalledChange(e.target.checked)} />
        <span>{translate({ id: 'getStarted.wallet.installedCheckbox', message: 'I have installed a wallet.' })}</span>
      </label>
      <Link className={`button button--primary ${styles.panelButton}`} to="/wallets">
        {translate({ id: 'getStarted.wallet.finderLink', message: 'Compare all wallets in the Wallet Finder' })}
      </Link>
    </>
  );
}
