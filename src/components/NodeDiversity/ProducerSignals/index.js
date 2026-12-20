/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- scrollable data regions must be keyboard focusable */
import React, { useEffect, useState } from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import { useLocation } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import {
  CIP0203_REGISTRY_FALLBACK,
  CIP0203_REGISTRY_URL,
  KLEIO_API,
  KLEIO_PUBLIC_API,
  NODE_DIVERSITY_SIGNALS,
} from "@site/src/data/nodeDiversitySignals";

const NETWORK_META = Object.fromEntries(NODE_DIVERSITY_SIGNALS.map((network) => [network.id, network]));
const LIVE_CACHE = new Map();
// The landing-page summary and full table mount together; share their pending request.
const LIVE_REQUESTS = new Map();
const CACHE_MS = 5 * 60 * 1000;
const STORAGE_VERSION = 2;

function formatNumber(value, locale) {
  return new Intl.NumberFormat(locale).format(value);
}

function percentage(count, total, locale) {
  return new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(count / total);
}

function swatchFor(name) {
  const key = name.toLowerCase();
  if (key.includes("cardano node") || key.includes("cardano-node")) return "cardano";
  if (key.includes("amaru")) return "amaru";
  if (key.includes("dingo")) return "dingo";
  if (key.includes("bean")) return "bean";
  if (key.includes("gerolamo")) return "gerolamo";
  if (key.includes("scarab")) return "scarab";
  if (key.includes("tsunagi")) return "tsunagi";
  if (key.includes("unknown")) return "unknown";
  return "other";
}

function formatDate(value, locale, includeTime = false) {
  const date = new Date(value);
  if (!Number.isFinite(date.valueOf())) return null;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    ...(includeTime ? { timeStyle: "short" } : {}),
    timeZone: "UTC",
  }).format(date);
}

function networkLabel(networkId) {
  const labels = {
    mainnet: translate({ id: "nodeDiversity.production.network.mainnet", message: "Mainnet" }),
    preview: translate({ id: "nodeDiversity.production.network.preview", message: "Preview" }),
    preprod: translate({ id: "nodeDiversity.production.network.preprod", message: "Preprod" }),
    musashi: translate({ id: "nodeDiversity.production.network.musashi", message: "Musashi · Leios testnet" }),
  };
  return labels[networkId] || networkId;
}

function epochLabel(network, locale) {
  return translate(
    { id: "nodeDiversity.production.epochLabel", message: "{network} · Complete epoch {epoch}" },
    { network: networkLabel(network.id), epoch: formatNumber(network.epoch, locale) },
  );
}

function countLabel(network, locale) {
  return translate(
    { id: "nodeDiversity.production.countLabel", message: "{count} blocks counted" },
    { count: formatNumber(network.total, locale) },
  );
}

function periodLabel(network, locale) {
  const includeTime = network.id === "musashi";
  const start = formatDate(network.startTime, locale, includeTime);
  const end = formatDate(network.endTime, locale, includeTime);
  if (!start || !end) {
    return translate({ id: "nodeDiversity.production.period.completed", message: "Most recently completed epoch." });
  }
  return translate(
    {
      id: "nodeDiversity.production.period.range",
      message: "{start} to {end} (UTC). Most recently completed epoch.",
    },
    { start, end },
  );
}

function networkContext(network, locale) {
  const lines = [];
  if (Number.isSafeInteger(network.startHeight) && Number.isSafeInteger(network.endHeight)) {
    lines.push(
      translate(
        {
          id: "nodeDiversity.production.context.heights",
          message: "Block heights {start} through {end}, inclusive.",
        },
        { start: formatNumber(network.startHeight, locale), end: formatNumber(network.endHeight, locale) },
      ),
    );
  }
  if (network.crossChecked) {
    lines.push(
      translate({
        id: "nodeDiversity.production.context.crossChecked",
        message: "Complete epoch from Koios, cross-checked against Dingo.",
      }),
    );
  }
  if (network.leiosScope) {
    lines.push(
      translate({
        id: "nodeDiversity.production.context.leios",
        message: "This view does not measure Leios endorsement activity.",
      }),
    );
  }
  return lines;
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { cache: "no-cache", credentials: "omit", signal });
  if (!response.ok) throw new Error(`Source returned ${response.status}`);
  return response.json();
}

function normalizeRegistry(entries) {
  if (!Array.isArray(entries)) return CIP0203_REGISTRY_FALLBACK;
  const valid = entries.filter(
    (entry) =>
      entry?.scheme === 0 &&
      Number.isInteger(entry.id) &&
      entry.id >= 16 &&
      entry.id <= 254 &&
      typeof entry.name === "string" &&
      entry.name.trim(),
  );
  return valid.length ? valid : CIP0203_REGISTRY_FALLBACK;
}

function buildGroups(impls, registry) {
  const registryById = new Map(registry.map((entry) => [entry.id, entry]));
  const legacy = impls.filter((entry) => entry.impl_id >= 0 && entry.impl_id <= 15);
  const legacyCount = legacy.reduce((sum, entry) => sum + entry.blocks, 0);
  const legacyExample = [...legacy].sort((a, b) => b.blocks - a.blocks)[0]?.impl_id ?? 0;
  const groups = legacyCount
    ? [
        {
          id: "cardano-node",
          count: legacyCount,
          legacy: true,
          swatch: "cardano",
          exampleImpl: legacyExample,
        },
      ]
    : [];

  for (const entry of impls.filter((item) => item.impl_id > 15).sort((a, b) => b.blocks - a.blocks)) {
    const registered = registryById.get(entry.impl_id);
    const name = registered?.name;
    groups.push({
      id: `impl-${entry.impl_id}`,
      name,
      count: entry.blocks,
      implId: entry.impl_id,
      unknownImpl: !registered,
      swatch: swatchFor(name || "unknown"),
      exampleImpl: entry.impl_id,
    });
  }
  return groups;
}

function validateNodeResponse(data, targetEpoch) {
  if (
    !data ||
    data.epoch !== targetEpoch ||
    !Number.isSafeInteger(data.total) ||
    data.total <= 0 ||
    !Array.isArray(data.impls) ||
    !data.impls.length
  ) {
    throw new Error("Incomplete KleioScan node response");
  }
  const ids = new Set();
  for (const item of data.impls) {
    if (
      !Number.isInteger(item.impl_id) ||
      item.impl_id < 0 ||
      item.impl_id > 255 ||
      ids.has(item.impl_id) ||
      !Number.isSafeInteger(item.blocks) ||
      item.blocks < 0
    ) {
      throw new Error("Invalid KleioScan implementation count");
    }
    ids.add(item.impl_id);
  }
  if (data.impls.reduce((sum, item) => sum + item.blocks, 0) !== data.total) {
    throw new Error("KleioScan implementation counts do not match the epoch total");
  }
}

async function requestLiveNetwork(networkId) {
  const cached = LIVE_CACHE.get(networkId);
  if (cached && Date.now() - cached.savedAt < CACHE_MS) return cached.value;

  const overview = await fetchJson(`${KLEIO_API}/nodes`);
  const networkSummary = overview?.items?.find((item) => item.id === networkId && item.hidden !== true);
  if (!networkSummary || !Number.isInteger(networkSummary.tip_epoch) || networkSummary.tip_epoch < 1) {
    throw new Error("Network is not available from KleioScan");
  }
  const epoch = networkSummary.tip_epoch - 1;
  const [nodes, epochInfo, registryResponse] = await Promise.all([
    fetchJson(`${KLEIO_API}/${networkId}/nodes?epoch=${epoch}`),
    fetchJson(`${KLEIO_API}/${networkId}/epochs/${epoch}`),
    fetchJson(CIP0203_REGISTRY_URL).catch(() => CIP0203_REGISTRY_FALLBACK),
  ]);
  validateNodeResponse(nodes, epoch);
  if (
    epochInfo?.epoch !== epoch ||
    epochInfo?.block_count !== nodes.total ||
    !Number.isFinite(Date.parse(epochInfo.start_time)) ||
    !Number.isFinite(Date.parse(epochInfo.end_time))
  ) {
    throw new Error("Invalid KleioScan epoch response");
  }

  const groups = buildGroups(nodes.impls, normalizeRegistry(registryResponse));
  const examples = await Promise.all(
    groups.map(async (group) => {
      try {
        const data = await fetchJson(
          `${KLEIO_API}/${networkId}/nodes/blocks?impl=${group.exampleImpl}&epoch=${epoch}&limit=1`,
        );
        return data?.items?.[0] || null;
      } catch {
        return null;
      }
    }),
  );
  const groupsWithEvidence = groups.map((group, index) => {
    const example = examples[index];
    const blockNumber = Number(example?.block_no);
    return Number.isSafeInteger(blockNumber) && blockNumber >= 0
      ? {
          ...group,
          exampleBlock: blockNumber,
          href: `https://kleioscan.com/#/${networkId}/block/${blockNumber}`,
        }
      : group;
  });
  const meta = NETWORK_META[networkId];
  const value = {
    ...meta,
    total: nodes.total,
    startTime: epochInfo.start_time,
    endTime: epochInfo.end_time,
    groups: groupsWithEvidence,
    epoch,
    live: true,
    sourceUrl: `https://kleioscan.com/#/${networkId}/nodes`,
  };
  LIVE_CACHE.set(networkId, { savedAt: Date.now(), value });
  return value;
}

function loadLiveNetwork(networkId) {
  const cached = LIVE_CACHE.get(networkId);
  if (cached && Date.now() - cached.savedAt < CACHE_MS) return Promise.resolve(cached.value);
  if (LIVE_REQUESTS.has(networkId)) return LIVE_REQUESTS.get(networkId);

  const request = requestLiveNetwork(networkId).finally(() => LIVE_REQUESTS.delete(networkId));
  LIVE_REQUESTS.set(networkId, request);
  return request;
}

function storageKey(networkId) {
  return `node-diversity-kleio-${networkId}`;
}

function readStoredNetwork(networkId) {
  if (typeof window === "undefined") return null;
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(networkId)));
    const value = stored?.value;
    return stored?.version === STORAGE_VERSION &&
      value?.id === networkId &&
      value.live === true &&
      Number.isFinite(Date.parse(value.startTime)) &&
      Number.isFinite(Date.parse(value.endTime)) &&
      Array.isArray(value.groups)
      ? value
      : null;
  } catch {
    return null;
  }
}

function saveStoredNetwork(network) {
  try {
    window.localStorage.setItem(
      storageKey(network.id),
      JSON.stringify({ version: STORAGE_VERSION, savedAt: Date.now(), value: network }),
    );
  } catch {
    // Storage may be disabled; the bundled fallback still keeps the page usable.
  }
}

function useLiveNetwork(networkId) {
  const fallback = NETWORK_META[networkId] || NODE_DIVERSITY_SIGNALS[0];
  const stored = readStoredNetwork(networkId);
  const [result, setResult] = useState(null);
  const current = result?.networkId === networkId ? result : null;
  const network = current?.network || stored || fallback;
  const status = current?.status || "loading";

  useEffect(() => {
    let active = true;
    loadLiveNetwork(networkId)
      .then((next) => {
        if (!active) return;
        saveStoredNetwork(next);
        setResult({ networkId, network: next, status: "live" });
      })
      .catch(() => {
        if (!active) return;
        const lastVerified = readStoredNetwork(networkId);
        setResult({
          networkId,
          network: lastVerified || fallback,
          status: lastVerified ? "stored" : "fallback",
        });
      });
    return () => {
      active = false;
    };
  }, [fallback, networkId]);

  return { network, status };
}

function Methodology({ network }) {
  const sourceResponse = (
    <a href={`${KLEIO_PUBLIC_API}/${network.id}/nodes?epoch=${network.epoch || "current"}`}>
      <Translate id="nodeDiversity.production.method.sourceResponse">Open the source response</Translate>
    </a>
  );
  const kleioEpoch = (
    <a href={network.sourceUrl || `https://kleioscan.com/#/${network.id}/nodes`}>
      <Translate id="nodeDiversity.production.method.kleioEpoch">Explore the epoch on KleioScan</Translate>
    </a>
  );
  return (
    <>
      <p>
        <Translate
          id="nodeDiversity.production.method.source"
          values={{ kleio: <a href={network.sourceUrl || "https://kleioscan.com/#/mainnet/nodes"}>KleioScan</a> }}
        >
          {"Counts come from {kleio} for the most recently completed epoch. KleioScan reads the CIP-0203 implementation identifier from the low byte of each block header’s protocol minor value. Values 0–15 are grouped as legacy Cardano node values."}
        </Translate>
      </p>
      <p>
        <Translate
          id="nodeDiversity.production.method.registry"
          values={{
            registry: (
              <a href="https://github.com/cardano-foundation/CIPs/blob/master/CIP-0203/registry.json">
                CIP-0203 registry
              </a>
            ),
          }}
        >
          {"Names for registered identifiers come from the official {registry}. An unregistered value remains labeled with its numeric ID. Header tags are voluntary and self-reported; they do not prove which software produced a block, count relays or measure stake share."}
        </Translate>
      </p>
      {network.id === "musashi" && (
        <p><Translate id="nodeDiversity.production.method.musashi">This view counts Praos block producer signals. It does not measure Leios endorsement activity.</Translate></p>
      )}
      <p>
        {sourceResponse}{" · "}{kleioEpoch}
      </p>
    </>
  );
}

function SignalOverview({ network, locale }) {
  return (
    <div className="producer-overview" aria-hidden="true">
      <div className="producer-share-bar">
        {network.groups.map((group) => (
          <span
            key={group.id}
            className={`producer-swatch ${group.swatch || swatchFor(group.name || group.id)}`}
            style={{ flexGrow: group.count }}
            title={`${groupName(group)}: ${percentage(group.count, network.total, locale)}`}
          />
        ))}
      </div>
      <ul className="producer-legend">
        {network.groups.map((group) => (
          <li key={group.id}>
            <span className={`producer-swatch ${group.swatch || swatchFor(group.name || group.id)}`} />
            {groupName(group)} {percentage(group.count, network.total, locale)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function groupName(group) {
  if (group.unknownImpl) {
    return translate(
      { id: "nodeDiversity.production.group.unknown", message: "Unknown · ID {id}" },
      { id: group.implId },
    );
  }
  const fallbackNames = {
    amaru: "Amaru",
    bean: "Bean",
    dingo: "Dingo",
    gerolamo: "Gerolamo",
    scarab: "Scarab",
    tsunagi: "TSUNAGI",
  };
  if (group.id === "cardano-node") {
    return translate({ id: "nodeDiversity.production.group.cardanoNode", message: "Cardano node (Haskell)" });
  }
  return group.name || fallbackNames[group.id] || group.id;
}

function groupDetail(group) {
  if (group.legacy) {
    return translate({
      id: "nodeDiversity.production.group.legacy",
      message: "Legacy minor/tag values 0–15",
    });
  }
  if (Number.isInteger(group.implId)) {
    return translate(
      { id: "nodeDiversity.production.group.headerId", message: "Header ID {id}" },
      { id: group.implId },
    );
  }
  return null;
}

function exampleLabel(group, locale) {
  return translate(
    { id: "nodeDiversity.production.table.blockExample", message: "Block {number}" },
    { number: formatNumber(group.exampleBlock, locale) },
  );
}

function SignalTable({ network, locale }) {
  const showExamples = network.groups.some((group) => Number.isSafeInteger(group.exampleBlock));
  return (
    <div className="tablebox" tabIndex={0} role="region" aria-label={translate({ id: "nodeDiversity.production.table.label", message: "Blocks by producer client" })}>
      <table className="producer-table">
        <thead>
          <tr>
            <th scope="col"><Translate id="nodeDiversity.production.table.attribution">Header attribution</Translate></th>
            <th scope="col"><Translate id="nodeDiversity.production.table.bar">Share of all blocks</Translate></th>
            <th scope="col"><Translate id="nodeDiversity.production.table.blocks">Blocks</Translate></th>
            <th scope="col"><Translate id="nodeDiversity.production.table.share">Share</Translate></th>
            {showExamples && <th scope="col"><Translate id="nodeDiversity.production.table.example">Example</Translate></th>}
          </tr>
        </thead>
        <tbody>
          {network.groups.map((group) => (
            <tr key={group.id}>
              <th scope="row">
                {groupName(group)}
                {groupDetail(group) && <small>{groupDetail(group)}</small>}
              </th>
              <td className="producer-bar">
                <meter
                  min="0"
                  max={network.total}
                  value={group.count}
                  aria-label={translate(
                    { id: "nodeDiversity.production.table.meterLabel", message: "{client}: {share} of all blocks" },
                    { client: groupName(group), share: percentage(group.count, network.total, locale) },
                  )}
                />
              </td>
              <td className="count">{formatNumber(group.count, locale)}</td>
              <td className="count">{percentage(group.count, network.total, locale)}</td>
              {showExamples && (
                <td>{group.href && Number.isSafeInteger(group.exampleBlock) ? <a href={group.href}>{exampleLabel(group, locale)}</a> : null}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SourceStatus({ status, network, locale }) {
  const throughDate = formatDate(network.endTime, locale);
  const freshness = translate(
    {
      id: "nodeDiversity.production.source.freshness",
      message: "Data through complete epoch {epoch}, ending {date} UTC.",
    },
    { epoch: formatNumber(network.epoch, locale), date: throughDate },
  );
  const isLocalPreview =
    typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname);
  if (status === "loading") {
    return <span className="source-status">{translate({ id: "nodeDiversity.production.source.loading", message: "Checking KleioScan for the latest completed epoch… {freshness}" }, { freshness })}</span>;
  }
  if (status === "stored") {
    return <span className="source-status">{translate({ id: "nodeDiversity.production.source.stored", message: "KleioScan is temporarily unavailable. Showing the last verified automatic update · {freshness}" }, { freshness })}</span>;
  }
  if (status === "fallback") {
    if (isLocalPreview) {
      return <span className="source-status">{translate({ id: "nodeDiversity.production.source.local", message: "Local preview · Showing the bundled verified snapshot · {freshness}" }, { freshness })}</span>;
    }
    return <span className="source-status">{translate({ id: "nodeDiversity.production.source.fallback", message: "KleioScan is temporarily unavailable. Showing the bundled verified snapshot · {freshness}" }, { freshness })}</span>;
  }
  return <span className="source-status">{translate({ id: "nodeDiversity.production.source.live", message: "Automatically updated from KleioScan · {freshness}" }, { freshness })}</span>;
}

/** Compact summary displayed beside the Node Diversity introduction. */
export function MainnetSnapshot() {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const { network, status } = useLiveNetwork("mainnet");
  return (
    <aside className="panel mainnet-snapshot" aria-label={translate({ id: "nodeDiversity.production.snapshot.label", message: "Mainnet snapshot" })}>
      <p className="eyebrow"><Translate id="nodeDiversity.production.snapshot.eyebrow">MAINNET SNAPSHOT</Translate></p>
      <p><strong>{translate({ id: "nodeDiversity.production.snapshot.blocks", message: "{count} blocks" }, { count: formatNumber(network.total, locale) })}</strong></p>
      <p>{translate({ id: "nodeDiversity.production.snapshot.groups", message: "{count} producer client groups shown" }, { count: formatNumber(network.groups.length, locale) })}</p>
      <p>{translate({ id: "nodeDiversity.production.snapshot.epoch", message: "Complete epoch {epoch}" }, { epoch: formatNumber(network.epoch, locale) })}</p>
      <p className="snapshot-source"><SourceStatus status={status} network={network} locale={locale} /></p>
      <Link to="#producer-signals"><Translate id="nodeDiversity.production.snapshot.link">See the block breakdown</Translate></Link>
    </aside>
  );
}

/** Network selector and block-header attribution table backed by KleioScan. */
export default function ProducerSignals() {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const location = useLocation();
  const requested = new URLSearchParams(location.search).get("network");
  const requestedNetwork = NODE_DIVERSITY_SIGNALS.some((item) => item.id === requested) ? requested : "mainnet";
  const [selectedNetwork, setSelectedNetwork] = useState(null);
  const networkId = selectedNetwork || requestedNetwork;
  const { network, status } = useLiveNetwork(networkId);
  const currentEpochLabel = epochLabel(network, locale);
  const context = networkContext(network, locale);

  function selectNetwork(event) {
    const next = event.target.value;
    setSelectedNetwork(next);
    const url = new URL(window.location.href);
    url.searchParams.set("network", next);
    window.history.replaceState({}, "", `${url.pathname}${url.search}#producer-signals`);
  }

  return (
    <>
      <div className="network-control">
        <label htmlFor="producer-network"><Translate id="nodeDiversity.production.network">Network</Translate></label>
        <select id="producer-network" value={networkId} onChange={selectNetwork}>
          {NODE_DIVERSITY_SIGNALS.map((item) => (
            <option key={item.id} value={item.id}>{networkLabel(item.id)}</option>
          ))}
        </select>
        <span className="label">{currentEpochLabel}</span>
        <span className="network-visually-hidden" role="status">{translate({ id: "nodeDiversity.production.showing", message: "Showing {network}" }, { network: networkLabel(network.id) })}</span>
      </div>

      <div className="panel producer-panel">
        <div className="toolbar relaybar">
          <strong>{countLabel(network, locale)}</strong>
          <span className="label">{currentEpochLabel}</span>
        </div>
        <p className="relay-context">
          {periodLabel(network, locale)}
          {context.map((line) => <React.Fragment key={line}><br />{line}</React.Fragment>)}
          <br /><SourceStatus status={status} network={network} locale={locale} />
        </p>
        <SignalOverview network={network} locale={locale} />
        <SignalTable network={network} locale={locale} />
        <details className="producer-method">
          <summary><Translate id="nodeDiversity.production.method.summary">How this was measured</Translate></summary>
          <Methodology network={network} />
        </details>
      </div>
    </>
  );
}
