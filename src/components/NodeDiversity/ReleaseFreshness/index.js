import React, { useEffect, useState } from "react";
import Translate, { translate } from "@docusaurus/Translate";

const CACHE_MS = 24 * 60 * 60 * 1000;

function cacheKey(item) {
  return `node-diversity-${item.kind || "release"}-${item.repo.replace("/", "-")}`;
}

function readCached(item) {
  if (typeof window === "undefined") return null;
  try {
    const cached = JSON.parse(window.localStorage.getItem(cacheKey(item)));
    return Date.now() - cached.savedAt < CACHE_MS ? cached.revision : null;
  } catch {
    return null;
  }
}

function writeCached(item, revision) {
  try {
    window.localStorage.setItem(cacheKey(item), JSON.stringify({ savedAt: Date.now(), revision }));
  } catch {
    // The page still identifies every reviewed release when storage is unavailable.
  }
}

async function latestRevision(item, signal) {
  const cached = readCached(item);
  if (cached) return cached;
  const source = item.kind === "commit" ? "commits" : "releases";
  const response = await fetch(`/api/node-diversity/${source}/${item.repo.replace("/", "-")}`, {
    cache: "no-cache",
    credentials: "omit",
    signal,
  });
  if (!response.ok) throw new Error("GitHub source unavailable");
  const data = await response.json();
  const revision = item.kind === "commit" ? data?.sha : data?.tag_name;
  if (typeof revision !== "string" || !revision) throw new Error("No source revision found");
  writeCached(item, revision);
  return revision;
}

function revisionHref(item) {
  return item.kind === "commit"
    ? `https://github.com/${item.repo}/commit/${item.latest}`
    : `https://github.com/${item.repo}/releases/tag/${item.latest}`;
}

function revisionLabel(item) {
  return item.kind === "commit"
    ? translate(
        { id: "nodeDiversity.freshness.commit", message: "{name} commit {revision}" },
        { name: item.name, revision: item.latest.slice(0, 7) },
      )
    : `${item.name} ${item.latest}`;
}

/**
 * Warns that a comparison was written for an older release without changing
 * any technical claim automatically.
 *
 * @param {object} props
 * @param {Array<{name: string, repo: string, reviewed: string, kind?: "commit"}>} props.releases Reviewed sources.
 */
export default function ReleaseFreshness({ releases = [] }) {
  const [newer, setNewer] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    Promise.allSettled(
      releases.map(async (release) => ({
        ...release,
        latest: await latestRevision(release, controller.signal),
      })),
    ).then((results) => {
      if (active) {
        setNewer(
          results
            .filter((result) => result.status === "fulfilled")
            .map((result) => result.value)
            .filter((release) => release.latest !== release.reviewed),
        );
      }
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, [releases]);

  if (!newer.length) return null;
  return (
    <aside className="note release-freshness" role="status">
      <strong><Translate id="nodeDiversity.freshness.title">Newer source revisions are available.</Translate></strong>{" "}
      <Translate id="nodeDiversity.freshness.description">
        The comparison remains tied to the reviewed releases and commits until their documentation is verified:
      </Translate>
      {newer.map((release, index) => (
        <React.Fragment key={release.repo}>
          {index > 0 ? ", " : " "}
          <a href={revisionHref(release)}>{revisionLabel(release)}</a>
        </React.Fragment>
      ))}.
    </aside>
  );
}
