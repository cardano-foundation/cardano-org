// Made-up apps for the capacity test of the ecosystem map (scripts/test-ecosystem-map.js):
// titles "App 001" upwards, spread over the categories in turn, without icons.

/**
 * @param {number} count Number of apps.
 * @param {string[]} categories Category ids to cycle through.
 * @returns {Array<{title: string, category: string, maintainerPick: boolean, icon: null}>}
 */
function fixtureApps(count, categories) {
  return Array.from({ length: count }, (_, i) => ({
    title: `App ${String(i + 1).padStart(3, '0')}`,
    category: categories[i % categories.length],
    maintainerPick: false,
    icon: null,
  }));
}

module.exports = { fixtureApps };
