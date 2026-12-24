import React, { useEffect, useId, useState } from 'react';
import { translate } from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import { detectWallets, enableWallet, firstRewardAddressBech32, firstAddressBech32, loadEvolution } from '@site/src/utils/cardano/wallet';
import { parseCardanoAddress, shortenAddress } from '@site/src/utils/cardano/address.mjs';
import { formatAda } from '@site/src/utils/cardano/lovelace.mjs';
import styles from './styles.module.css';

const MAINNET = 1;
const CIP30_REFUSED = -3;
// cardano.org always links the Foundation's explorer hub, which lets the user pick an
// explorer. The hub has no dedicated stake route, its address route accepts stake addresses.
export const EXPLORER_STAKE_URL = 'https://explorer.cardano.org/address/';

function errorMessage(code) {
  switch (code) {
    case 'testnet':
      return translate({ id: 'getStarted.connect.error.testnet', message: 'This is a test network address. Paste a mainnet address.' });
    case 'noStake':
      return translate({ id: 'getStarted.connect.error.noStake', message: 'This address has no stake part. Use another receiving address from the same wallet.' });
    case 'empty':
    case 'invalid':
    default:
      return translate({ id: 'getStarted.connect.error.invalid', message: 'That does not look like a Cardano address.' });
  }
}

function activityText(status, lastResult, locale, checking) {
  if (status.ada === true) {
    return translate({ id: 'getStarted.connect.result.balance', message: '{amount} ada found.' }, { amount: formatAda(status.balanceLovelace, locale) });
  }
  if (status.ada === false) {
    return translate({ id: 'getStarted.connect.result.zero', message: 'Nothing here yet. That changes in the next step.' });
  }
  if (lastResult === 'empty') {
    return translate({ id: 'getStarted.connect.result.noActivity', message: 'No on-chain activity found for this address yet. That changes in the next step.' });
  }
  // The very first request is still running, nothing has failed yet.
  if (checking && lastResult === null) {
    return translate({ id: 'getStarted.connect.result.checking', message: 'Checking this address on the chain.' });
  }
  return translate({ id: 'getStarted.connect.result.unknown', message: 'Could not check this address yet. Refresh to try again.' });
}

function ResultCard({ account, status, lastResult, locale, checking, forget }) {
  const confirmed = account.ownership === 'wallet-confirmed';
  return (
    <div className={styles.resultCard}>
      <h3 className={styles.panelTitle}>{confirmed
        ? translate({ id: 'getStarted.connect.result.you', message: 'This is you' })
        : translate({ id: 'getStarted.connect.result.tracking', message: 'Tracking this address' })}</h3>
      <p className={styles.mono}>{shortenAddress(account.stakeAddress)}</p>
      {!confirmed && (
        <p className={styles.panelNote}>{translate({ id: 'getStarted.connect.result.unverified', message: 'Pasting an address does not prove it is yours. Connect the wallet to confirm.' })}</p>
      )}
      <p className={styles.resultText}>{activityText(status, lastResult, locale, checking)}</p>
      <p className={styles.resultLinks}>
        <Link href={`${EXPLORER_STAKE_URL}${account.stakeAddress}`} target="_blank" rel="noopener noreferrer">
          {translate({ id: 'getStarted.connect.result.explorer', message: 'View on an explorer' })}
        </Link>
        {' · '}
        <button type="button" className="button button--link" onClick={forget}>
          {translate({ id: 'getStarted.connect.result.change', message: 'Use a different address' })}
        </button>
      </p>
    </div>
  );
}

export default function ConnectStation({ account, setAccount, forget, status, lastResult, checking, locale }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [wallets, setWallets] = useState(null);
  const [walletError, setWalletError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState(null);
  const pickerId = useId();

  useEffect(() => {
    let cancelled = false;
    detectWallets().then((found) => {
      if (cancelled) return;
      setWallets(found);
    });
    return () => { cancelled = true; };
  }, []);
  const handleConnect = async (walletId) => {
    setBusy(true);
    setWalletError(null);
    let api;
    try {
      api = await enableWallet(walletId);
    } catch (e) {
      setWalletError(e && e.code === CIP30_REFUSED
        ? translate({ id: 'getStarted.connect.error.cancelled', message: 'Connection cancelled.' })
        : translate({ id: 'getStarted.connect.error.failed', message: 'Could not connect to the wallet. Try again, or paste your address.' }));
      setBusy(false);
      return;
    }
    try {
      const networkId = await api.getNetworkId();
      if (networkId !== MAINNET) {
        setWalletError(translate({ id: 'getStarted.connect.error.wrongNetwork', message: 'Your wallet is on a test network. Switch it to mainnet and connect again.' }));
        return;
      }
      const stakeAddress = await firstRewardAddressBech32(api);
      if (!stakeAddress) {
        setWalletError(translate({ id: 'getStarted.connect.error.noReward', message: 'This wallet did not return a stake address. Try pasting a receiving address instead.' }));
        return;
      }
      // The payment address is optional context, a failure here must not
      // throw away a valid stake address.
      let baseAddress = null;
      try {
        baseAddress = await firstAddressBech32(api);
      } catch {
        baseAddress = null;
      }
      setAccount({ stakeAddress, baseAddress, ownership: 'wallet-confirmed' }, api);
    } catch {
      setWalletError(translate({ id: 'getStarted.connect.error.failed', message: 'Could not connect to the wallet. Try again, or paste your address.' }));
    } finally {
      setBusy(false);
    }
  };

  const handlePaste = async (e) => {
    e.preventDefault();
    setBusy(true);
    setInputError(null);
    try {
      const sdk = await loadEvolution();
      const result = parseCardanoAddress(input, sdk);
      if (result.error) {
        setInputError(errorMessage(result.error));
        return;
      }
      setAccount({ stakeAddress: result.stakeAddress, baseAddress: result.baseAddress || null, ownership: 'unverified' }, null);
      setInput('');
    } catch {
      setInputError(translate({ id: 'getStarted.connect.error.sdk', message: 'Could not check the address in this browser. Reload the page and try again.' }));
    } finally {
      setBusy(false);
    }
  };

  if (account) return <ResultCard account={account} status={status} lastResult={lastResult} locale={locale} checking={checking} forget={forget} />;

  const privacy = (
    <p className={styles.fieldNote}>
      {translate({ id: 'getStarted.connect.privacy', message: "Your address is stored only in this browser. To check its public on-chain activity, it is sent to cardano.org's chain-data service, the same way an explorer works." })}{' '}
      <Link href="https://cardanofoundation.org/en/privacy" target="_blank" rel="noopener noreferrer">{translate({ id: 'getStarted.connect.privacyLink', message: 'Privacy policy' })}</Link>
    </p>
  );

  return (
    <>
      <div className={styles.connectWallet}>
        <button
          type="button"
          className={`button button--primary ${styles.panelButton}`}
          aria-expanded={pickerOpen}
          aria-controls={pickerId}
          onClick={() => setPickerOpen((open) => !open)}
        >
          {translate({ id: 'getStarted.connect.tab.wallet', message: 'Connect wallet' })}
        </button>
        <div id={pickerId} hidden={!pickerOpen} className={styles.walletPicker}>
          {wallets === null && <p className={styles.panelNote}>{translate({ id: 'getStarted.connect.detecting', message: 'Looking for wallets in this browser.' })}</p>}
          {wallets && wallets.length === 0 && (
            <p className={styles.panelNote}>{translate({ id: 'getStarted.connect.noWallet', message: "No wallet extension found in this browser. On a phone, open this page in your wallet's browser, or paste your address." })}</p>
          )}
          {wallets && wallets.length > 0 && (
            <p className={styles.panelNote}>
              {translate({ id: 'getStarted.connect.detected', message: 'These wallets are installed in this browser. Pick the one you set up in step 1:' })}
            </p>
          )}
          {wallets && wallets.length > 0 && (
            <div className={styles.walletButtons}>
              {wallets.map((w) => (
                <button key={w.id} type="button" className={styles.walletButton} disabled={busy} onClick={() => handleConnect(w.id)}>
                  {w.icon && <img src={w.icon} alt="" />}
                  <span>{w.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        {walletError && <p className={styles.fieldError} role="alert">{walletError}</p>}
      </div>

      <div className={styles.or} aria-hidden="true">
        <span className={styles.orRule} />
        <span>{translate({ id: 'getStarted.connect.or', message: 'or' })}</span>
        <span className={styles.orRule} />
      </div>

      <form onSubmit={handlePaste} className={styles.addressField}>
        <label htmlFor="connect-address" className={styles.fieldLabel}>{translate({ id: 'getStarted.connect.pasteReceiving', message: 'Paste a receiving address' })}</label>
        <div className={styles.addressForm}>
          <input id="connect-address" className={styles.addressInput} value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="addr1…" autoComplete="off" spellCheck="false"
            aria-invalid={inputError ? 'true' : undefined} aria-describedby={inputError ? 'connect-address-error' : undefined} />
          <button type="submit" className="button button--primary" disabled={busy || !input.trim()}>
            {translate({ id: 'getStarted.connect.pasteButton', message: 'Track this address' })}
          </button>
        </div>
        {inputError && <p id="connect-address-error" className={styles.fieldError} role="alert">{inputError}</p>}
      </form>
      {privacy}
    </>
  );
}
