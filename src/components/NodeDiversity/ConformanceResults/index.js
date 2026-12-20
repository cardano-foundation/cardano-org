/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- scrollable data regions must be keyboard focusable */
import React, { useEffect, useMemo, useState } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { NODE_DIVERSITY_CONFORMANCE_SNAPSHOT } from "@site/src/data/nodeDiversityConformance";

const SOURCE = "https://pragma-org.github.io/node-diversity-conformance/";
const CATALOG_API = "/api/node-diversity/conformance/catalog.json";
const DESCRIPTIONS = {
  "cbor-decoding": translate({
    id: "nodeDiversity.conformance.scenario.cbor",
    message: "Checks whether implementations decode valid binary data consistently and reject invalid samples.",
  }),
  "ledger-rules": translate({
    id: "nodeDiversity.conformance.scenario.ledger",
    message: "Checks whether each implementation accepts or rejects the same transaction fixtures under the specified ledger rules.",
  }),
  "uplc-conformance": translate({
    id: "nodeDiversity.conformance.scenario.uplc",
    message: "Checks whether implementations evaluate the same Plutus script vectors as expected.",
  }),
};

function normalizeCatalog(data) {
  if (
    !data ||
    !Number.isFinite(Date.parse(data.built_at)) ||
    !Array.isArray(data.scenarios) ||
    !Array.isArray(data.nodes) ||
    !data.nodes.length
  ) {
    throw new Error("Invalid catalog");
  }
  const scenarios = data.scenarios.filter(
    (scenario) =>
      scenario?.kind === "functional" &&
      typeof scenario.id === "string" &&
      typeof scenario.title === "string" &&
      /^scenarios\/[a-z0-9-]+\/$/.test(scenario.path),
  );
  if (!scenarios.length || data.nodes.some((node) => !node || typeof node.name !== "string")) {
    throw new Error("Incomplete catalog");
  }
  const nodes = data.nodes.map((node) => ({
    ...node,
    scores: Object.fromEntries(
      (node.scenario_scores || []).filter((score) => score && typeof score.id === "string").map((score) => [score.id, score]),
    ),
  }));
  return { date: data.built_at, scenarios, nodes };
}

function hasScore(score) {
  return (
    score &&
    Number.isInteger(score.passed) &&
    Number.isInteger(score.total) &&
    score.total > 0 &&
    score.passed >= 0 &&
    score.passed <= score.total
  );
}

/**
 * Live PRAGMA conformance comparison with the published snapshot as its schema fallback.
 * The fallback defines the expected catalog shape, but results remain hidden
 * unless the current upstream catalog can be verified.
 */
export default function ConformanceResults() {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const [snapshot, setSnapshot] = useState(NODE_DIVERSITY_CONFORMANCE_SNAPSHOT);
  const [scenarioId, setScenarioId] = useState("ledger-rules");
  const [sourceAvailable, setSourceAvailable] = useState(false);
  const [status, setStatus] = useState(() =>
    translate({ id: "nodeDiversity.conformance.status.checking", message: "Checking PRAGMA for the latest build…" }),
  );

  useEffect(() => {
    let active = true;

    async function refresh() {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(CATALOG_API, {
          cache: "no-cache",
          credentials: "omit",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Source unavailable");
        const next = normalizeCatalog(await response.json());
        if (Date.parse(next.date) < Date.parse(NODE_DIVERSITY_CONFORMANCE_SNAPSHOT.date)) {
          throw new Error("Source returned an older build");
        }
        if (!active) return;
        setSnapshot(next);
        setSourceAvailable(true);
        const date = new Intl.DateTimeFormat(locale, {
          dateStyle: "medium",
          timeZone: "UTC",
        }).format(new Date(next.date));
        setStatus(
          translate(
            { id: "nodeDiversity.conformance.status.source", message: "Source build: {date} (UTC)" },
            { date },
          ),
        );
      } catch {
        if (!active) return;
        setSourceAvailable(false);
        setStatus(
          translate({
            id: "nodeDiversity.conformance.status.unavailable",
            message: "Could not confirm an up-to-date PRAGMA build. Results are hidden.",
          }),
        );
      } finally {
        window.clearTimeout(timeout);
      }
    }

    refresh();
    const interval = window.setInterval(() => {
      if (!document.hidden) refresh();
    }, 5 * 60 * 1000);
    const onVisibility = () => {
      if (!document.hidden) refresh();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [locale]);

  const scenarios = snapshot.scenarios.filter((scenario) => scenario.kind === "functional");
  const scenario = scenarios.find((item) => item.id === scenarioId) || scenarios[0];
  const nodes = useMemo(
    () => [...snapshot.nodes].sort((a, b) => a.name.localeCompare(b.name, locale)),
    [locale, snapshot.nodes],
  );
  const numberFormat = useMemo(() => new Intl.NumberFormat(locale), [locale]);

  return (
    <div className="panel">
      <div className="toolbar">
        <div>
          <label htmlFor="scenario"><Translate id="nodeDiversity.conformance.select">Compare a functional test</Translate></label>
          <select id="scenario" value={scenario.id} onChange={(event) => setScenarioId(event.target.value)}>
            {scenarios.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <p id="snapshot" role="status">{status}</p>
      </div>
      <p id="scenario-copy">{DESCRIPTIONS[scenario.id] || scenario.description || ""}</p>
      <p className="note">
        <strong><Translate id="nodeDiversity.conformance.outdated.label">Outdated in source:</Translate></strong>{" "}
        <Translate id="nodeDiversity.conformance.outdated.description">
          The report may use an older test set or not say which version it used. The result is left blank. This label does not mean the client failed.
        </Translate>
      </p>
      <p className="scrollhint"><Translate id="nodeDiversity.conformance.scroll">Scroll the table to see more on small screens.</Translate></p>
      <div className="tablebox" tabIndex={0} role="region" aria-label={translate({ id: "nodeDiversity.conformance.table.label", message: "Conformance comparison" })}>
        <table>
          <thead>
            <tr>
              <th scope="col"><Translate id="nodeDiversity.conformance.table.implementation">Implementation</Translate></th>
              <th scope="col"><Translate id="nodeDiversity.conformance.table.language">Language</Translate></th>
              <th scope="col"><Translate id="nodeDiversity.conformance.table.result">Published result</Translate></th>
              <th scope="col"><Translate id="nodeDiversity.conformance.table.status">Report status</Translate></th>
            </tr>
          </thead>
          <tbody>
            {nodes.map((node) => {
              const score = node.scores[scenario.id];
              const available = hasScore(score);
              const fresh = score?.outdated === false;
              const result =
                !sourceAvailable || (available && !fresh)
                  ? ""
                  : available
                    ? translate(
                        { id: "nodeDiversity.conformance.result.passed", message: "{passed} / {total} passed" },
                        { passed: numberFormat.format(score.passed), total: numberFormat.format(score.total) },
                      )
                    : translate({ id: "nodeDiversity.conformance.result.unavailable", message: "Not available" });
              const label = !sourceAvailable
                ? translate({ id: "nodeDiversity.conformance.label.sourceUnavailable", message: "Source unavailable" })
                : !available
                  ? translate({ id: "nodeDiversity.conformance.label.noResult", message: "No published result" })
                  : score.outdated === true
                    ? translate({ id: "nodeDiversity.conformance.label.outdated", message: "Outdated in source" })
                    : fresh
                      ? translate({ id: "nodeDiversity.conformance.label.published", message: "Published" })
                      : translate({ id: "nodeDiversity.conformance.label.unknown", message: "Currency not confirmed" });
              const href = node.repository || node.website;
              return (
                <tr key={node.id}>
                  <th scope="row">{href?.startsWith("https://") ? <a href={href}>{node.name}</a> : node.name}</th>
                  <td>{node.language || translate({ id: "nodeDiversity.conformance.language.unlisted", message: "Not listed" })}</td>
                  <td className="count">{result}</td>
                  <td>
                    <span className={`status${!sourceAvailable || !available ? " missing" : !fresh ? " old" : ""}`}>
                      {label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p id="detail">
        <Translate
          id="nodeDiversity.conformance.detail"
          values={{
            source: (
              <a href={new URL(scenario.path, SOURCE).href}>
                <Translate id="nodeDiversity.conformance.detail.link">Open source scenario and reports</Translate>
              </a>
            ),
          }}
        >
          {"{source}. Results apply only to these test cases and reported builds."}
        </Translate>
      </p>
    </div>
  );
}
