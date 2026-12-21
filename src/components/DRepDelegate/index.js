import React, { useEffect, useState, useCallback, useMemo } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { translate } from "@docusaurus/Translate";
import Link from "@docusaurus/Link";
import { makeApiClient } from "@site/src/utils/insights/api";
import {
  firstRewardAddressBech32,
  delegateVote,
} from "@site/src/utils/cardano/wallet";
import drepAvatarsManifest from "@site/src/data/drep-avatars.json";
import {
  EXPECTED_NETWORK_ID,
  shortAddress,
  stringifyError,
  classifyError,
} from "@site/src/utils/walletTx";
import { WalletPicker, NetworkWarning, TxBanner, Initials, SearchRow, SnapshotImage } from "@site/src/components/WalletDelegation";
import { fisherYates, chunk, readCache, writeCache } from "@site/src/components/WalletDelegation/helpers";
import { canonicalDRepId, fetchDRepIdStatus } from "@site/src/utils/cardano/drepIdStatus.mjs";
import styles from "./styles.module.css";
import Grid from "@site/src/components/Layout/Grid";

const AVATAR_SET = new Set(drepAvatarsManifest.ids);

const VP_MIN_LOVELACE = 50_000_000_000;      // 50k ada
const VP_MAX_LOVELACE = 50_000_000_000_000;  // 50M ada
const DISPLAY_COUNT = 8;
const SEARCH_RESULT_LIMIT = 12;
// data.cardano.org proxy caps POST bodies at 5120 bytes, ~80 drep_ids max per batch.
const BATCH_SIZE = 50;
const POOL_CACHE_KEY = "cardano-org.drep-pool.v4";
const POOL_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const NO_ID_CHECK = { id: null, status: null, drepId: null };

async function fetchAllDRepIds(api) {
  const PAGE_SIZE = 600;
  const ids = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const page = await api.get(
      `/drep_list?registered=eq.true&limit=${PAGE_SIZE}&offset=${offset}`
    );
    const rows = page.data || [];
    for (const r of rows) if (r.drep_id) ids.push(r.drep_id);
    if (rows.length < PAGE_SIZE) break;
  }
  return ids;
}

function formatVotingPower(lovelace) {
  const ada = Number(lovelace) / 1_000_000;
  if (ada >= 1_000_000) return `${(ada / 1_000_000).toFixed(2)}M ada`;
  if (ada >= 1_000) return `${(ada / 1_000).toFixed(0)}k ada`;
  return `${Math.round(ada).toLocaleString()} ada`;
}

// CIP-119 metadata is JSON-LD: string values may be wrapped as `{"@value": "..."}`.
function asString(v) {
  if (v == null) return null;
  if (typeof v === "string") return v;
  if (typeof v === "object" && typeof v["@value"] === "string") return v["@value"];
  return null;
}

function extractName(meta) {
  return (
    asString(meta?.body?.givenName) ||
    asString(meta?.body?.name) ||
    asString(meta?.name) ||
    null
  );
}

function extractBio(meta) {
  const candidate =
    asString(meta?.body?.motivations) ||
    asString(meta?.body?.objectives) ||
    asString(meta?.body?.qualifications) ||
    asString(meta?.motivation) ||
    asString(meta?.bio) ||
    "";
  return candidate.length > 180 ? candidate.slice(0, 177) + "…" : candidate;
}

function isValidDRepId(input) {
  if (!input || typeof input !== "string") return false;
  const t = input.trim();
  if (/^drep(_script)?1[a-z0-9]{40,}$/.test(t)) return true;
  if (/^[0-9a-f]{56,64}$/i.test(t)) return true;
  return false;
}

// Fold case and strip combining accents so "Muller" also finds "Müller".
function normalizeForSearch(value) {
  return (value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function searchByName(pool, rawQuery) {
  const needle = normalizeForSearch(rawQuery);
  return pool
    .map((drep) => ({ drep, haystack: normalizeForSearch(drep.name) }))
    .filter(({ haystack }) => haystack.includes(needle))
    .sort((a, b) => {
      // A DRep whose full name is exactly the query always stays visible,
      // however small it is against the rest of the matches.
      const aExact = a.haystack === needle;
      const bExact = b.haystack === needle;
      if (aExact !== bExact) return aExact ? -1 : 1;
      return Number(b.drep.votingPower || 0) - Number(a.drep.votingPower || 0);
    })
    .map(({ drep }) => drep);
}

function pickCurated(pool) {
  return fisherYates(pool.filter((d) => d.curated)).slice(0, DISPLAY_COUNT);
}

function formatDelegationLabel(delegation) {
  if (delegation === undefined) {
    return translate({
      id: "governance.delegate.wallet.delegationLoading",
      message: "Checking current delegation…",
    });
  }
  if (delegation === null) {
    return translate({
      id: "governance.delegate.wallet.delegationNone",
      message: "Not yet delegated",
    });
  }
  if (delegation.kind === "abstain") {
    return translate({
      id: "governance.delegate.wallet.delegationAbstain",
      message: "Delegated: Always Abstain",
    });
  }
  if (delegation.kind === "noConfidence") {
    return translate({
      id: "governance.delegate.wallet.delegationNoConfidence",
      message: "Delegated: Always No Confidence",
    });
  }
  if (delegation.name) {
    return translate(
      { id: "governance.delegate.wallet.delegationNamed", message: "Delegated to {name}" },
      { name: delegation.name }
    );
  }
  return translate(
    { id: "governance.delegate.wallet.delegationIdOnly", message: "Delegated to {id}" },
    { id: `${delegation.drepId.slice(0, 14)}…${delegation.drepId.slice(-6)}` }
  );
}

function WalletStatus({ wallet, delegation, onDisconnect }) {
  const wrongNetwork = wallet.networkId !== EXPECTED_NETWORK_ID;
  return (
    <div className={`${styles.walletStatus} ${wrongNetwork ? styles.walletStatusWarning : ""}`}>
      <div className={styles.walletStatusLeft}>
        <span className={styles.walletDot} aria-hidden="true" />
        <div className={styles.walletStatusText}>
          <span>
            {translate(
              { id: "governance.delegate.wallet.connected", message: "Connected: {name} · {addr}" },
              { name: wallet.name, addr: shortAddress(wallet.address) }
            )}
          </span>
          <span className={styles.walletDelegation}>
            {formatDelegationLabel(delegation)}
          </span>
        </div>
      </div>
      <button type="button" onClick={onDisconnect} className="button button--outline button--secondary button--sm">
        {translate({ id: "governance.delegate.wallet.disconnect", message: "Disconnect" })}
      </button>
    </div>
  );
}

function DRepCard({ drep, onSelect, disabled }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <SnapshotImage ids={AVATAR_SET} id={drep.drepId} path={`/img/dreps/${drep.drepId}.jpg`} name={drep.name} className={styles.avatar} />
        <div className={styles.cardIdentity}>
          <h3 className={styles.cardName}>{drep.name}</h3>
          <span className={styles.cardVp}>{formatVotingPower(drep.votingPower)}</span>
        </div>
      </div>
      {drep.bio && <p className={styles.cardBio}>{drep.bio}</p>}
      <button
        type="button"
        className={`button button--primary button--sm ${styles.cardCta}`}
        disabled={disabled}
        onClick={() => onSelect({ dRepId: drep.drepId }, drep.name)}
      >
        {translate({ id: "governance.delegate.card.cta", message: "Delegate" })}
      </button>
    </div>
  );
}

function unknownIdHelp(status) {
  switch (status) {
    case "active":
      return translate({
        id: "governance.delegate.search.unknownId.active",
        message: "This DRep is registered and active but has published no name. You can delegate to this ID.",
      });
    case "inactive":
      return translate({
        id: "governance.delegate.search.unknownId.inactive",
        message: "This DRep is registered but inactive, so it has not voted for a while. Your stake only counts toward votes again once the DRep is active. You can still delegate to this ID.",
      });
    case "unregistered":
      return translate({
        id: "governance.delegate.search.unknownId.unregistered",
        message: "This DRep ID is not registered, or the DRep has retired. A delegation to it would fail, so check the ID.",
      });
    case "invalid":
      return translate({
        id: "governance.delegate.search.unknownId.invalid",
        message: "This is not a valid DRep ID. Check it and paste it again.",
      });
    case "unknown":
      return translate({
        id: "governance.delegate.search.unknownId.unknown",
        message: "Could not check this DRep ID right now. A delegation only works if the DRep is registered.",
      });
    default:
      return translate({
        id: "governance.delegate.search.unknownId.checking",
        message: "Checking this DRep ID on the chain…",
      });
  }
}

// A pasted DRep ID outside the pool of active, named DReps. Its on-chain
// status decides whether a delegation can work at all. The wallet only takes
// the canonical CIP-129 ID, so without one the button stays disabled.
function UnknownIdCard({ drepId, canonicalId, status, onSelect, disabled }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <Initials name="?" />
        <div className={styles.cardIdentity}>
          <h3 className={styles.cardName}>
            {translate({
              id: "governance.delegate.search.unknownId.name",
              message: "Unlisted DRep",
            })}
          </h3>
          <span className={styles.cardId}>{shortAddress(drepId)}</span>
        </div>
      </div>
      <p className={styles.cardBio} aria-live="polite">{unknownIdHelp(status)}</p>
      <button
        type="button"
        className={`button button--primary button--sm ${styles.cardCta}`}
        disabled={disabled || !canonicalId}
        onClick={() => onSelect({ dRepId: canonicalId }, drepId)}
      >
        {translate({ id: "governance.delegate.card.cta", message: "Delegate" })}
      </button>
    </div>
  );
}

function SpecialOption({ label, help, onSelect, target, disabled }) {
  return (
    <div className={styles.specialOption}>
      <button
        type="button"
        className={`button button--outline button--secondary button--sm ${styles.specialButton}`}
        disabled={disabled}
        onClick={() => onSelect(target, label)}
      >
        {label}
      </button>
      <p className={styles.specialHelp}>{help}</p>
    </div>
  );
}

// The tool cannot register a stake key itself, so point to the page that can.
const stakeNotRegisteredMessage = () => (
  <>
    {translate({
      id: "governance.delegate.error.stakeNotRegistered",
      message: "This tool needs a registered stake key. You can register yours by delegating to a stake pool first.",
    })}{" "}
    <Link to="/stake-pool-delegation">
      {translate({ id: "governance.delegate.error.stakeNotRegistered.link", message: "Delegate your ada" })}
    </Link>
  </>
);

export default function DRepDelegate() {
  const { siteConfig: { customFields } } = useDocusaurusContext();
  const API_URL = customFields.CARDANO_ORG_API_URL;
  // Create the API client once. A lazy useState initializer keeps it stable
  // across renders without reading a ref during render.
  const [apiClient] = useState(() => (API_URL ? makeApiClient(API_URL) : null));

  const [pool, setPool] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [tx, setTx] = useState({ status: "idle" });
  const [delegation, setDelegation] = useState(undefined);
  const [stakeRegistered, setStakeRegistered] = useState(undefined);

  useEffect(() => {
    if (!API_URL) return;
    const api = apiClient;
    if (!api) return;

    let cancelled = false;

    const cached = readCache(POOL_CACHE_KEY, POOL_CACHE_TTL_MS);
    if (cached) {
      // Hydrate from the client-only localStorage cache on mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPool(cached);
      setDisplayed(pickCurated(cached));
      setLoading(false);
      return () => { cancelled = true; };
    }

    async function fetchDReps() {
      try {
        const ids = await fetchAllDRepIds(api);
        if (!ids.length) throw new Error("No DReps returned by /drep_list");

        const infoResults = await Promise.all(
          chunk(ids, BATCH_SIZE).map((b) =>
            api.post("/drep_info", { _drep_ids: b })
          )
        );
        const infos = infoResults.flatMap((r) => r.data || []);

        // Everything active and self-described is searchable by name. The
        // curated voting-power range only narrows the randomly shown cards.
        const searchable = infos.filter((i) => i.active && i.meta_url);

        if (!searchable.length) {
          if (!cancelled) {
            setPool([]);
            setDisplayed([]);
            setLoading(false);
          }
          return;
        }

        const metaResults = await Promise.all(
          chunk(searchable.map((i) => i.drep_id), BATCH_SIZE).map((b) =>
            api.post("/drep_metadata", { _drep_ids: b })
          )
        );
        const metaById = new Map();
        for (const r of metaResults) {
          for (const m of r.data || []) {
            if (m.meta_json) metaById.set(m.drep_id, m.meta_json);
          }
        }

        const enriched = searchable
          .map((i) => {
            const meta = metaById.get(i.drep_id);
            if (!meta) return null;
            const name = extractName(meta);
            if (!name) return null;
            const vp = Number(i.amount || 0);
            return {
              drepId: i.drep_id,
              // Kept so a pasted hex ID resolves to the same DRep as bech32.
              hex: i.hex || null,
              votingPower: i.amount,
              name,
              bio: extractBio(meta),
              curated: vp >= VP_MIN_LOVELACE && vp <= VP_MAX_LOVELACE,
            };
          })
          .filter(Boolean);

        if (cancelled) return;
        writeCache(POOL_CACHE_KEY, enriched);
        setPool(enriched);
        setDisplayed(pickCurated(enriched));
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        console.error("DRepDelegate: failed to fetch DReps", err);
        setError(true);
        setLoading(false);
      }
    }

    fetchDReps();
    return () => { cancelled = true; };
  }, [API_URL, apiClient]);

  const reshuffle = useCallback(() => {
    setDisplayed(pickCurated(pool));
  }, [pool]);

  const curatedCount = useMemo(
    () => pool.filter((d) => d.curated).length,
    [pool]
  );

  const trimmedQuery = query.trim();

  // One field serves both lookups: anything shaped like a DRep ID resolves to
  // that single DRep, everything else is a name search across the whole pool.
  const search = useMemo(() => {
    if (!trimmedQuery) return null;
    if (isValidDRepId(trimmedQuery)) {
      const wanted = trimmedQuery.toLowerCase();
      // CIP-105 and hex spellings of a listed DRep resolve to its pool entry too.
      const canonical = canonicalDRepId(trimmedQuery);
      const match = pool.find(
        (d) => d.drepId === canonical || d.drepId.toLowerCase() === wanted || d.hex?.toLowerCase() === wanted
      );
      return { byId: trimmedQuery, matches: match ? [match] : [] };
    }
    return { byId: null, matches: searchByName(pool, trimmedQuery) };
  }, [trimmedQuery, pool]);

  // A pasted ID outside the pool is checked on chain before it can be used.
  const unknownId = search?.byId && !search.matches.length ? search.byId : null;
  // drepId is the ID the wallet may receive, null while loading and whenever
  // a delegation cannot work (unregistered, invalid, unresolved bare hash).
  const [idCheck, setIdCheck] = useState(NO_ID_CHECK);
  useEffect(() => {
    if (!unknownId || !apiClient) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      fetchDRepIdStatus(apiClient, unknownId)
        .then(({ status, drepId }) => {
          if (!cancelled) setIdCheck({ id: unknownId, status, drepId });
        })
        .catch((err) => {
          console.error("DRepDelegate: DRep ID check failed", err);
          // Offline, a typed ID can still be converted locally, a bare hash cannot.
          if (!cancelled) setIdCheck({ id: unknownId, status: "unknown", drepId: canonicalDRepId(unknownId) });
        });
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [unknownId, apiClient]);
  const idChecked = idCheck.id === unknownId;
  const unknownIdStatus = idChecked ? idCheck.status : "loading";
  // A changed search starts a fresh check, so pasting an ID again never reuses
  // an old result. Whitespace-only edits keep the result, the lookup stays the same.
  const handleQueryChange = useCallback((value) => {
    setQuery(value);
    if (value.trim() !== trimmedQuery) setIdCheck(NO_ID_CHECK);
  }, [trimmedQuery]);

  const visible = search
    ? search.matches.slice(0, SEARCH_RESULT_LIMIT)
    : displayed;

  const listStatus = (() => {
    if (!search) {
      return translate(
        {
          id: "governance.delegate.poolIntro",
          message: "{count} active DReps with mid-tier voting power. Refresh for a different selection.",
        },
        { count: curatedCount }
      );
    }
    // An ID card and the empty state both speak for themselves.
    if (search.byId || !search.matches.length) return null;
    if (search.matches.length > SEARCH_RESULT_LIMIT) {
      return translate(
        {
          id: "governance.delegate.search.resultCountCapped",
          message: "Showing the first {shown} of {total} matching DReps. Refine your search to narrow it down.",
        },
        { shown: SEARCH_RESULT_LIMIT, total: search.matches.length }
      );
    }
    if (search.matches.length === 1) {
      return translate({
        id: "governance.delegate.search.resultCountOne",
        message: "One matching DRep.",
      });
    }
    return translate(
      { id: "governance.delegate.search.resultCount", message: "{count} matching DReps." },
      { count: search.matches.length }
    );
  })();

  const wrongNetwork = wallet && wallet.networkId !== EXPECTED_NETWORK_ID;
  const txBusy = tx.status === "building";
  const canDelegate = !!wallet && !wrongNetwork && !txBusy;

  const handleDisconnect = useCallback(() => {
    setWallet(null);
    setTx({ status: "idle" });
    setDelegation(undefined);
    setStakeRegistered(undefined);
  }, []);

  useEffect(() => {
    if (!wallet) return;
    const api = apiClient;
    if (!api) return;
    let cancelled = false;
    // Reset delegation state when the connected wallet changes, before refetch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDelegation(undefined);
    setStakeRegistered(undefined);
    (async () => {
      try {
        const stakeAddr = await firstRewardAddressBech32(wallet.instance);
        if (!stakeAddr) {
          if (!cancelled) { setDelegation(null); setStakeRegistered(false); }
          return;
        }
        const res = await api.post("/account_info", { _stake_addresses: [stakeAddr] });
        if (cancelled) return;
        const info = res.data?.[0] || {};
        setStakeRegistered(info.status === "registered");
        const drepId = info.delegated_drep || null;
        if (!drepId) { setDelegation(null); return; }
        if (drepId.startsWith("drep_always_abstain")) { setDelegation({ kind: "abstain" }); return; }
        if (drepId.startsWith("drep_always_no_confidence")) { setDelegation({ kind: "noConfidence" }); return; }
        const match = pool.find((p) => p.drepId === drepId);
        setDelegation({ kind: "drep", drepId, name: match?.name || null });
      } catch (err) {
        if (cancelled) return;
        console.error("DRepDelegate: failed to load current delegation", err);
        setDelegation(null);
        setStakeRegistered(undefined);
      }
    })();
    return () => { cancelled = true; };
  }, [wallet, pool, tx.status, apiClient]);

  const handleSelect = useCallback(async (target, displayName) => {
    if (!wallet || wrongNetwork || txBusy) return;
    if (stakeRegistered === false) {
      setTx({ status: "error", message: stakeNotRegisteredMessage() });
      return;
    }
    setTx({
      status: "building",
      message: translate(
        { id: "governance.delegate.tx.building", message: "Preparing delegation to {target}. Please confirm in your wallet…" },
        { target: displayName }
      ),
    });
    try {
      // Re-check network live in case user switched wallet network since connect.
      const liveNetworkId = await wallet.instance.getNetworkId();
      if (liveNetworkId !== EXPECTED_NETWORK_ID) {
        throw new Error(translate({
          id: "governance.delegate.error.wrongNetwork",
          message: "Wallet is on the wrong network. Switch to Mainnet and try again.",
        }));
      }
      const txHash = await delegateVote({
        api: wallet.instance,
        target,
        koiosUrl: API_URL,
      });
      setTx({
        status: "success",
        txHash,
        message: translate(
          { id: "governance.delegate.tx.success", message: "Delegation submitted to {target}." },
          { target: displayName }
        ),
      });
    } catch (err) {
      const kind = classifyError(err);
      if (kind === "userCancelled") {
        setTx({ status: "idle" });
        return;
      }
      console.error("DRepDelegate: delegation failed", err);
      const message = kind === "stakeNotRegistered"
        ? stakeNotRegisteredMessage()
        : translate(
            { id: "governance.delegate.error.generic", message: "Delegation failed: {error}" },
            { error: stringifyError(err) }
          );
      setTx({ status: "error", message });
    }
  }, [wallet, wrongNetwork, txBusy, API_URL, stakeRegistered]);

  if (!API_URL) return null;

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.statusLine}>
          {translate({ id: "governance.delegate.loadingDReps", message: "Loading active DReps…" })}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.statusLine}>
          {translate({
            id: "governance.delegate.error.fetch",
            message: "Could not load DReps right now. Please refresh in a moment.",
          })}
        </div>
      </div>
    );
  }

  if (!pool.length) {
    return (
      <div className={styles.container}>
        <div className={styles.statusLine}>
          {translate({
            id: "governance.delegate.noResults",
            message: "No active DReps available right now. Try one of the alternative tools below.",
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.walletSection}>
        {wallet ? (
          <WalletStatus wallet={wallet} delegation={delegation} onDisconnect={handleDisconnect} />
        ) : (
          <>
            <h3 className={styles.sectionHeading}>
              {translate({ id: "governance.delegate.wallet.heading", message: "Connect a wallet to delegate" })}
            </h3>
            <WalletPicker onConnect={setWallet} busy={txBusy} />
          </>
        )}
        {wrongNetwork && <NetworkWarning />}
      </div>

      <TxBanner state={tx} />

      <div className={styles.searchSection}>
        <h3 className={styles.sectionHeading}>
          {translate({
            id: "governance.delegate.search.heading",
            message: "Find a DRep",
          })}
        </h3>
        <SearchRow
          value={query}
          onChange={handleQueryChange}
          placeholder={translate({ id: "governance.delegate.search.placeholder", message: "Search by name, or paste a DRep ID" })}
          label={translate({ id: "governance.delegate.search.label", message: "Search DReps by name or DRep ID" })}
        />
      </div>

      {(listStatus || !search) && (
        <div className={styles.poolHeader}>
          {listStatus && <p className={styles.poolIntro}>{listStatus}</p>}
          {!search && (
            <button
              type="button"
              className={`button button--secondary button--sm ${styles.shuffleButton}`}
              onClick={reshuffle}
            >
              {translate({ id: "governance.delegate.shuffle", message: "Shuffle DReps" })}
            </button>
          )}
        </div>
      )}

      {/* Both card grids use auto-fill, the Grid default, so a single result keeps card width. */}
      {unknownId ? (
        <Grid minItemWidth="260px">
          <UnknownIdCard
            drepId={unknownId}
            canonicalId={idChecked ? idCheck.drepId : null}
            status={unknownIdStatus}
            onSelect={handleSelect}
            disabled={!canDelegate}
          />
        </Grid>
      ) : search && !search.matches.length ? (
        <p className={styles.searchEmpty}>
          {translate({
            id: "governance.delegate.search.noResults",
            message: "No DRep found under that name. If you have the DRep ID, paste it here instead.",
          })}
        </p>
      ) : (
        <Grid minItemWidth="260px">
          {visible.map((drep) => (
            <DRepCard
              key={drep.drepId}
              drep={drep}
              onSelect={handleSelect}
              disabled={!canDelegate}
            />
          ))}
        </Grid>
      )}

      <div className={styles.specialSection}>
        <h3 className={styles.sectionHeading}>
          {translate({
            id: "governance.delegate.special.heading",
            message: "Or pick a protocol option",
          })}
        </h3>
        <Grid fit minItemWidth="260px">
          <SpecialOption
            label={translate({ id: "governance.delegate.abstain.label", message: "Abstain" })}
            help={translate({
              id: "governance.delegate.abstain.help",
              message: "Always abstain. Your stake is left out of the vote count, so it never counts for or against any proposal.",
            })}
            target={{ alwaysAbstain: null }}
            onSelect={handleSelect}
            disabled={!canDelegate}
          />
          <SpecialOption
            label={translate({ id: "governance.delegate.noConfidence.label", message: "No Confidence" })}
            help={translate({
              id: "governance.delegate.noConfidence.help",
              message: "Counts as a No on every governance action, except a motion of no confidence in the Constitutional Committee, where it counts as a Yes.",
            })}
            target={{ alwaysNoConfidence: null }}
            onSelect={handleSelect}
            disabled={!canDelegate}
          />
        </Grid>
      </div>
    </div>
  );
}
