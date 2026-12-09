// Layout of the ecosystem map (/apps/map and its share image).
//
// The map is derived from the apps directory: every Showcase appears once, in the block of
// its category, and the category blocks are bundled into a few groups so that small
// categories do not stand alone. This file has no imports, so the page and the image
// script (scripts/generate-ecosystem-map.js) both load it and get the same order.

// Group ids, English labels (the page translates them by id), short names for the ring
// around the core of the map image, and the categories they hold, in display order. A category that is missing here is appended to the last group, so a
// new category never drops off the map.
export const MapGroups = [
  { id: "wallets", label: "Wallets", short: "WALLETS", categories: ["wallet"] },
  { id: "defi", label: "DeFi", short: "DEFI", categories: ["dex", "lending", "bridge"] },
  {
    id: "markets",
    label: "Marketplaces, NFTs, and Games",
    short: "MARKETS & GAMES",
    categories: ["marketplace", "minting", "game", "distribution"],
  },
  {
    id: "governance",
    label: "Governance, Identity, and Proof",
    short: "GOVERNANCE & IDENTITY",
    categories: ["governance", "identity", "notary"],
  },
  {
    id: "tools",
    label: "Tools, Data, and More",
    short: "TOOLS & DATA",
    categories: ["explorer", "analytics", "pooltool", "ecosystem", "education", "other"],
  },
];

const byTitle = (a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" });

const picksFirst = (a, b) =>
  a.maintainerPick === b.maintainerPick ? 0 : a.maintainerPick ? -1 : 1;

/**
 * Groups and orders the apps for the map.
 *
 * Categories with `trackable: true` are ordered by transaction count, most active first.
 * Ties, apps without attributed transactions and all other categories fall back to
 * maintainer picks first, then title.
 *
 * @param {Array<object>} showcases Entries with `title`, `category` and `maintainerPick`.
 * @param {object} categories `Categories` from apps.js.
 * @param {(app: object) => number} getTxCount Transactions attributed to an app, 0 when unknown.
 * @returns {Array<{id: string, label: string, short: string, count: number, blocks: Array<object>}>}
 */
export function buildEcosystemMap(showcases, categories, getTxCount) {
  const assigned = new Set(MapGroups.flatMap((group) => group.categories));
  const leftover = Object.keys(categories).filter((id) => !assigned.has(id));

  return MapGroups.map((group, index) => {
    const ids = index === MapGroups.length - 1 ? [...group.categories, ...leftover] : group.categories;
    const blocks = ids
      .filter((id) => categories[id])
      .map((id) => {
        const { label, color, trackable } = categories[id];
        const apps = showcases
          .filter((app) => app.category === id)
          .map((app) => ({ app, tx: trackable ? getTxCount(app) : 0 }))
          .sort((a, b) => b.tx - a.tx || picksFirst(a.app, b.app) || byTitle(a.app, b.app));
        return { id, label, color, trackable: Boolean(trackable), apps };
      })
      .filter((block) => block.apps.length > 0);
    const count = blocks.reduce((sum, block) => sum + block.apps.length, 0);
    return { id: group.id, label: group.label, short: group.short, count, blocks };
  });
}
