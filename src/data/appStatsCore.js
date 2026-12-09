// Attribution of on-chain transactions to apps, shared by the site (src/utils/appStats.js)
// and Node scripts such as scripts/generate-ecosystem-map.js. This file has no imports, so
// both can load it.

/**
 * Lowercases a title and drops whitespace and a trailing "dex", the form the
 * transaction stats use as label.
 *
 * @param {string} title
 * @returns {string}
 */
export function normalizeTitle(title) {
  return title
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/dex$/i, "")
    .trim();
}

/**
 * Builds the lookup from an app to its row in the transaction stats.
 *
 * Order: `statsLabel` when the stats have a row for it, then `metadataLabel` when it is a
 * number (and nothing else after that, not even the title), then the normalized title.
 * The returned function hands back the original row object or null, never a copy.
 *
 * @param {{appStats: Array<{label: string}>, metadataLabelStats?: Array<{label: number}>}} stats
 *   Contents of src/data/tx-stats.json.
 * @returns {(app: {title: string, statsLabel?: string, metadataLabel?: number}) => ?object}
 */
export function createTxLookup(stats) {
  const byLabel = new Map(stats.appStats.map((row) => [row.label, row]));
  const byMetadataLabel = new Map((stats.metadataLabelStats || []).map((row) => [row.label, row]));

  return function getAppStats(app) {
    if (app.statsLabel) {
      const hit = byLabel.get(app.statsLabel);
      if (hit) return hit;
    }
    if (typeof app.metadataLabel === "number") {
      return byMetadataLabel.get(app.metadataLabel) || null;
    }
    return byLabel.get(normalizeTitle(app.title)) || null;
  };
}
