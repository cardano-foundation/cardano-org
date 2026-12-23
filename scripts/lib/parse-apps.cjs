//
// Shared regex parser for src/data/apps.js. Used by build scripts that need to read
// the Showcases array without invoking the React/webpack module system.
//

const vm = require('vm');

function parseStringValue(s) {
  if (s === 'null') return null;
  return s.replace(/^"|"$/g, '').replace(/\\"/g, '"').replace(/\\n/g, ' ');
}

// The "mobile" property of a wallet is derived from walletFeatures.platforms.
// Mirrors the derivation in src/data/apps.js.
function isMobileWallet(platformsList) {
  return /["'](ios|android)["']/.test(platformsList);
}

function parseShowcases(source) {
  const startMatch = source.match(/export const Showcases = \[/);
  if (!startMatch) throw new Error('Cannot find Showcases array');
  const blockStart = startMatch.index + startMatch[0].length;
  const closeIdx = source.indexOf('\n];', blockStart);
  if (closeIdx < 0) throw new Error('Cannot find end of Showcases array');
  const block = source.slice(blockStart, closeIdx);

  const entryRegex = /\{\s*\n\s*title:\s*"((?:[^"\\]|\\.)+)",[\s\S]*?(?:description:\s*(?:\n\s*)?"((?:[^"\\]|\\.)*)"[\s\S]*?)?(?:tagline:\s*"((?:[^"\\]|\\.)*)",[\s\S]*?)?(?:icon:\s*"([^"]+)",[\s\S]*?)?(?:statsLabel:\s*"([^"]+)",[\s\S]*?)?(?:metadataLabel:\s*(\d+),[\s\S]*?)?website:\s*"([^"]+)"[\s\S]*?source:\s*(null|"[^"]+"),[\s\S]*?category:\s*"([^"]+)",[\s\S]*?properties:\s*\[([^\]]*)\],[\s\S]*?maintainerPick:\s*(true|false),[\s\S]*?(?:x:\s*"([^"]+)",[\s\S]*?)?(?:spotlight:\s*\{\s*url:\s*"([^"]+)",\s*title:\s*"((?:[^"\\]|\\.)+)",\s*date:\s*"([^"]+)",?\s*\},?[\s\S]*?)?\n\s*\},?/g;

  // Preview is a webpack require() expression, not captured by the main regex
  // because group ordering is too brittle to extend. Searched per-entry so missing
  // preview lines yield null instead of misaligning the array.
  const previewLineRegex = /preview:\s*require\(["']\.\/app-screenshots\/([^"']+)["']\)/;
  const extraPreviewsRegex = /extraPreviews:\s*\[([^\]]*)\]/;
  const extraPreviewItemRegex = /require\(["']\.\/app-screenshots\/([^"']+)["']\)/g;
  const platformsRegex = /platforms:\s*\[([^\]]*)\]/;
  const ogIconStyleRegex = /ogIconStyle:\s*"([^"]+)"/;

  const apps = [];
  let m;
  while ((m = entryRegex.exec(block)) !== null) {
    const entrySlice = block.slice(m.index, entryRegex.lastIndex);
    const previewMatch = entrySlice.match(previewLineRegex);
    const extraMatch = entrySlice.match(extraPreviewsRegex);
    const platformsMatch = entrySlice.match(platformsRegex);
    const ogIconStyleMatch = entrySlice.match(ogIconStyleRegex);
    const properties = m[10]
      .split(',')
      .map((t) => t.trim().replace(/^"|"$/g, ''))
      .filter(Boolean);
    if (platformsMatch && isMobileWallet(platformsMatch[1])) properties.push('mobile');
    const extraPreviewFiles = [];
    if (extraMatch) {
      extraPreviewItemRegex.lastIndex = 0;
      let item;
      while ((item = extraPreviewItemRegex.exec(extraMatch[1])) !== null) {
        extraPreviewFiles.push(item[1]);
      }
    }
    apps.push({
      title: parseStringValue(`"${m[1]}"`),
      description: m[2]
        ? parseStringValue(`"${m[2]}"`).replace(/\s+/g, ' ').trim()
        : '',
      tagline: m[3] ? parseStringValue(`"${m[3]}"`) : null,
      icon: m[4] || null,
      statsLabel: m[5] || null,
      metadataLabel: m[6] ? Number(m[6]) : null,
      website: m[7],
      source: parseStringValue(m[8]),
      category: m[9],
      properties,
      maintainerPick: m[11] === 'true',
      x: m[12] || null,
      spotlight: m[13]
        ? {
            url: m[13],
            title: parseStringValue(`"${m[14]}"`),
            date: m[15],
          }
        : null,
      ogIconStyle: ogIconStyleMatch ? ogIconStyleMatch[1] : null,
      previewFile: previewMatch ? previewMatch[1] : null,
      extraPreviewFiles,
    });
  }

  return { apps, block };
}

function assertEntryCountMatches(apps, block) {
  // Only count entry-level title lines (4-space indent). Nested objects like
  // `spotlight: { title: "..." }` use deeper indentation and must be excluded.
  const titleCount = (block.match(/^ {4}title:\s*"/gm) || []).length;
  if (apps.length < titleCount) {
    throw new Error(
      `Parsed ${apps.length} apps but found ${titleCount} title: lines, regex missed entries.`
    );
  }
}

/**
 * Reads the Categories literal from apps.js. apps.js cannot be imported in Node because of
 * its screenshot require() calls, so the object literal is cut out and evaluated on its own.
 */
function parseCategories(source) {
  const match = source.match(/export const Categories = (\{[\s\S]*?\n\});/);
  if (!match) throw new Error('Cannot find Categories in apps.js');
  return vm.runInNewContext(`(${match[1]})`);
}

module.exports = { parseShowcases, parseCategories, assertEntryCountMatches };
