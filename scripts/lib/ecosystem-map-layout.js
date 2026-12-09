//
// Layout of the radial ecosystem map image (scripts/generate-ecosystem-map.js).
// Cardano sits in the center, every group gets a sector, and inside a sector the apps are
// placed from the core outwards in map order, so the most active apps are closest to the
// core. Everything here is plain geometry without Chrome, so the tests can run it.
//

// Both images come from the same layout code with different sizes.
// `gap` is the spacing around an icon: along its ring, between rings, and from the core to
// the first ring. In the share image that room holds the names below the icons. `label` is
// extra room a category label keeps free along its ring.
// The link preview is too small for 104 readable names, so it shows icons only, without
// names and category labels. Its logo is 64 px high, the brand minimum for the web.
const CURATED = 'Apps listed on cardano.org';
const VARIANTS = {
  share: {
    width: 1600,
    height: 900,
    core: 118,
    groupFont: 11,
    gap: { along: 48, rings: 36, core: 38, label: 12 },
    names: true,
    icons: [72, 34],
    footer: { height: 92, pad: 40, logo: 44, title: 34, url: 24, stamp: 17 },
    // The share image also explains what the distance to the center means.
    subtitle: `${CURATED}. Where on-chain data exists, the most active apps sit closest to the center.`,
  },
  og: {
    width: 1200,
    height: 630,
    core: 112,
    // Smaller group names, the sectors around the core are narrower here.
    groupFont: 9,
    gap: { along: 12, rings: 12, core: 20, label: 0 },
    names: false,
    icons: [64, 28],
    footer: { height: 96, pad: 32, logo: 64, title: 30, url: 22, stamp: 15 },
    subtitle: CURATED,
    // Delivered at the size link previews expect, rendered at 2x for sharp edges.
    resize: { width: 1200, height: 630 },
  },
};

// Distance kept free from the image edges.
const MARGIN = 14;
// Advance widths of Chivo in em for the printable ASCII characters (space to tilde),
// measured in Chrome. Text widths are summed from them with a small margin, so the layout
// knows them without Chrome. The tests compare the result with Chrome.
const CHIVO_600 = [
  0.214, 0.294, 0.405, 0.654, 0.578, 0.707, 0.701, 0.231, 0.296, 0.295, 0.49, 0.616, 0.267, 0.368,
  0.267, 0.484, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.28, 0.28,
  0.615, 0.611, 0.615, 0.548, 0.887, 0.683, 0.654, 0.675, 0.684, 0.597, 0.557, 0.69, 0.696, 0.412,
  0.537, 0.659, 0.534, 0.971, 0.693, 0.705, 0.633, 0.705, 0.677, 0.641, 0.583, 0.684, 0.634,
  0.978, 0.657, 0.615, 0.603, 0.307, 0.63, 0.307, 0.599, 0.694, 0.598, 0.608, 0.596, 0.56, 0.597,
  0.582, 0.37, 0.586, 0.597, 0.289, 0.294, 0.575, 0.276, 0.871, 0.597, 0.598, 0.596, 0.597, 0.497,
  0.548, 0.388, 0.622, 0.539, 0.837, 0.557, 0.536, 0.484, 0.325, 0.239, 0.325, 0.665,
];
const CHIVO_800 = [
  0.2, 0.305, 0.424, 0.659, 0.593, 0.711, 0.72, 0.231, 0.302, 0.302, 0.501, 0.615, 0.28, 0.357,
  0.28, 0.494, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.615, 0.299, 0.298,
  0.615, 0.614, 0.615, 0.57, 0.893, 0.701, 0.655, 0.68, 0.695, 0.599, 0.56, 0.696, 0.697, 0.434,
  0.542, 0.677, 0.541, 0.993, 0.695, 0.714, 0.641, 0.714, 0.68, 0.648, 0.585, 0.686, 0.649, 1.007,
  0.669, 0.636, 0.606, 0.315, 0.645, 0.315, 0.6, 0.694, 0.609, 0.619, 0.605, 0.566, 0.606, 0.595,
  0.396, 0.594, 0.598, 0.302, 0.31, 0.594, 0.29, 0.871, 0.598, 0.609, 0.605, 0.606, 0.504, 0.555,
  0.409, 0.626, 0.552, 0.849, 0.576, 0.547, 0.493, 0.333, 0.234, 0.333, 0.654,
];
// Text styles of the image. The renderer builds its CSS from these, so the estimate and
// the drawn text use the same numbers. Group names take their size from the variant.
const TEXT = {
  name: { widths: CHIVO_600, weight: 600, size: 10, spacing: 0 },
  label: { widths: CHIVO_800, weight: 800, size: 10.5, spacing: 0.06 },
  group: { widths: CHIVO_800, weight: 800, spacing: 0.14 },
};

/** CSS font declarations of a text style. */
const textCss = (style, size = style.size) =>
  `font-size: ${size}px; font-weight: ${style.weight}; letter-spacing: ${style.spacing}em;`;

// Name lines: line height, baseline below the top of the name box, room between icon and name.
const NAME_LINE = 11.5;
const NAME_BASELINE = 9;
const NAME_GAP = { below: 6, above: 8 };

/** Width of a text in px, on the generous side. Characters outside ASCII count as 0.75 em. */
function textWidth(text, style, size = style.size) {
  let em = 0;
  for (const char of text) em += (style.widths[char.charCodeAt(0) - 32] ?? 0.75) + style.spacing;
  return em * size * 1.04;
}
const LABEL_HALF_HEIGHT = 11;
const TAU = Math.PI * 2;

class FitError extends Error {}

/** Sizes of one variant, as the layout functions read them. */
function geometry(variant) {
  const mapHeight = variant.height - variant.footer.height;
  return { ...variant, mapHeight, center: { x: variant.width / 2, y: mapHeight / 2 } };
}

/** Group name on the core ring, the short form from MapGroups. */
const groupName = (group) => group.short || group.label.toUpperCase();
/** Radius of the ring that carries the group names. */
const groupRingRadius = (g) => g.core + 3;

// Angles are measured clockwise from the top, 0 to TAU.
const pointAt = (g, angle, radius) => ({
  x: g.center.x + Math.sin(angle) * radius,
  y: g.center.y - Math.cos(angle) * radius,
});

// Without names an icon only needs its own room.
function inCanvas(g, { x, y }, icon) {
  const half = icon / 2;
  const side = g.names ? 16 : 0;
  if (x - half - side < MARGIN || x + half + side > g.width - MARGIN) return false;
  return y - half >= MARGIN && y + half + (g.names ? 26 : 0) <= g.mapHeight - 4;
}

// Places an icon can take inside one sector: on every ring, as many as fit between the
// two borders, centered, clipped to the canvas. Sorted from the core outwards.
function sectorSlots(g, from, to, icon) {
  const pitch = icon + g.gap.along;
  const step = icon + g.gap.rings;
  const inset = icon / 2 + 12;
  const mid = (from + to) / 2;
  const slots = [];
  for (let ring = 0, radius = g.core + g.gap.core + icon / 2; radius < g.width; ring++, radius += step) {
    const usable = (to - from) * radius - 2 * inset;
    if (usable < 0) continue;
    const count = Math.floor(usable / pitch) + 1;
    for (let i = 0; i < count; i++) {
      const angle = mid + ((i - (count - 1) / 2) * pitch) / radius;
      const slot = { ...pointAt(g, angle, radius), angle, radius, ring };
      if (inCanvas(g, slot, icon)) slots.push(slot);
    }
  }
  // Ring by ring from the core outwards, changing direction on every ring, so that
  // neighbors in the list are neighbors on the map.
  return slots.sort((a, b) => a.ring - b.ring || (a.ring % 2 ? b.angle - a.angle : a.angle - b.angle));
}

const labelText = (block) => `${block.label.toUpperCase()} ${block.apps.length}`;
const labelWidth = (block) => textWidth(labelText(block), TEXT.label) + 18;

// Fills the slots of a group sector: in the share image every category starts with its
// label, which takes the place of one or two icons on the ring, followed by its apps in map
// order. Returns null when the sector has too few slots.
function fillSector(g, group, slots, icon) {
  const pitch = icon + g.gap.along;
  const items = [];
  let i = 0;
  for (const block of group.blocks) {
    if (g.names) {
      const span = Math.ceil((labelWidth(block) + g.gap.label) / pitch);
      // A label must not be split over two rings.
      while (i + span <= slots.length && slots[i + span - 1].ring !== slots[i].ring) i++;
      if (i + span > slots.length) return null;
      const first = slots[i];
      const last = slots[i + span - 1];
      items.push({ type: 'label', block, angle: (first.angle + last.angle) / 2, radius: first.radius });
      i += span;
    }
    if (i + block.apps.length > slots.length) return null;
    for (const { app } of block.apps) items.push({ type: 'app', app, block, slot: slots[i++] });
  }
  return items;
}

// Gives every group the narrowest sector that holds its categories, going clockwise from
// the top. Returns null when the sectors need more than the full circle. Left over angle
// is shared out by app count.
function layout(g, map, icon) {
  const STEP = TAU / 1440;
  const widths = [];
  let from = 0;
  for (const group of map) {
    let width = STEP * 40;
    while (!fillSector(g, group, sectorSlots(g, from, from + width, icon), icon)) {
      width += STEP;
      if (from + width > TAU + 1e-9) return null;
    }
    widths.push(width);
    from += width;
  }
  // Share out the angle that is left by app count. Wider sectors shift the slots, so a
  // share that breaks a sector is reduced step by step, down to the solved widths.
  const spare = TAU - from;
  const total = map.reduce((sum, group) => sum + group.count, 0);
  for (const share of [1, 0.75, 0.5, 0.25, 0]) {
    const sectors = [];
    let start = 0;
    for (let i = 0; i < map.length; i++) {
      const to = start + widths[i] + (share * spare * map[i].count) / total;
      const items = fillSector(g, map[i], sectorSlots(g, start, to, icon), icon);
      if (!items) break;
      sectors.push({ group: map[i], from: start, to, items });
      start = to;
    }
    if (sectors.length === map.length) {
      // The divider back to the first group sits at the top.
      sectors[sectors.length - 1].to = TAU;
      return sectors;
    }
  }
  return null;
}

// One line for short names and single words, otherwise the split into two lines (three for
// names over 20 characters) with the smallest longest line plus three per line, so a third
// line has to save at least three characters of width.
function wrapName(title) {
  const words = title.split(' ');
  if (title.length <= 11 || words.length === 1) return [title];
  const join = (from, to) => words.slice(from, to).join(' ');
  const options = [];
  for (let i = 1; i < words.length; i++) {
    options.push([join(0, i), join(i)]);
    if (title.length > 20) for (let j = i + 1; j < words.length; j++) options.push([join(0, i), join(i, j), join(j)]);
  }
  const longest = (lines) => Math.max(...lines.map((line) => line.length));
  return options.sort((x, y) => longest(x) + x.length * 3 - (longest(y) + y.length * 3))[0];
}

const appsOf = (sectors) => sectors.flatMap((sector) => sector.items.filter((item) => item.type === 'app'));
const labelsOf = (sectors) => sectors.flatMap((sector) => sector.items.filter((item) => item.type === 'label'));

/**
 * Box of an app name, below its icon or above it when `slot.above` is set. `baseline` is
 * the y of the first line, the renderer draws each further line NAME_LINE lower.
 */
function nameBox(app, slot, icon) {
  const lines = wrapName(app.title);
  const half = Math.max(...lines.map((line) => textWidth(line, TEXT.name))) / 2 + 2;
  const height = 12 + (lines.length - 1) * NAME_LINE;
  const y0 = slot.above ? slot.y - icon / 2 - NAME_GAP.above - height : slot.y + icon / 2 + NAME_GAP.below;
  return { lines, x0: slot.x - half, x1: slot.x + half, y0, y1: y0 + height, baseline: y0 + NAME_BASELINE };
}

/** Corners of a category label, a rectangle turned along its ring. */
function labelCorners(g, label) {
  const at = pointAt(g, label.angle, label.radius);
  const hw = labelWidth(label.block) / 2;
  const along = { x: Math.cos(label.angle), y: Math.sin(label.angle) };
  const across = { x: -Math.sin(label.angle), y: Math.cos(label.angle) };
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([a, c]) => ({
    x: at.x + a * hw * along.x + c * LABEL_HALF_HEIGHT * across.x,
    y: at.y + a * hw * along.y + c * LABEL_HALF_HEIGHT * across.y,
  }));
}

// Separating axis test for two convex polygons given as corner lists.
function polygonsOverlap(a, b) {
  for (const poly of [a, b]) {
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i];
      const q = poly[(i + 1) % poly.length];
      const axis = { x: q.y - p.y, y: p.x - q.x };
      const project = (pts) => pts.map((pt) => pt.x * axis.x + pt.y * axis.y);
      const pa = project(a);
      const pb = project(b);
      if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa)) return false;
    }
  }
  return true;
}

// Distance from a point to a convex polygon, 0 when inside.
function distanceToPolygon(point, poly) {
  const inside = poly.every((p, i) => {
    const q = poly[(i + 1) % poly.length];
    return (q.x - p.x) * (point.y - p.y) - (q.y - p.y) * (point.x - p.x) >= 0;
  });
  if (inside) return 0;
  return Math.min(
    ...poly.map((p, i) => {
      const q = poly[(i + 1) % poly.length];
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const t = Math.max(0, Math.min(1, ((point.x - p.x) * dx + (point.y - p.y) * dy) / (dx * dx + dy * dy)));
      return Math.hypot(point.x - p.x - t * dx, point.y - p.y - t * dy);
    })
  );
}

const boxCorners = (box) => [
  { x: box.x0, y: box.y0 },
  { x: box.x1, y: box.y0 },
  { x: box.x1, y: box.y1 },
  { x: box.x0, y: box.y1 },
];

// Angular extent of each group name on the ring around the core, for the overlap check.
function groupNameExtents(g, sectors) {
  const radius = groupRingRadius(g);
  return sectors.map((sector) => {
    const text = groupName(sector.group);
    const half = textWidth(text, TEXT.group, g.groupFont) / radius / 2;
    const mid = (sector.from + sector.to) / 2;
    return { id: sector.group.id, from: mid - half, to: mid + half };
  });
}

/**
 * Lists everything that touches something it should not:
 * names against icons, labels, the core, other names and the four edges of the map area,
 * labels against icons, other labels, the core and the edges, and group names on the core
 * ring against their neighbors. Each hit is a short text for the log.
 */
function collisions(g, sectors, icon) {
  const r = icon / 2;
  const apps = appsOf(sectors);
  const labels = labelsOf(sectors).map((label) => ({ label, corners: labelCorners(g, label) }));
  const coreLimit = g.core + 22;
  const outside = (pt) => pt.x < 4 || pt.x > g.width - 4 || pt.y < 4 || pt.y > g.mapHeight - 2;
  const hits = [];

  if (g.names) {
    const boxes = apps.map(({ app, slot }) => ({ app, slot, ...nameBox(app, slot, icon) }));
    boxes.forEach((box, i) => {
      const corners = boxCorners(box);
      if (distanceToPolygon(g.center, corners) < coreLimit) hits.push(`${box.app.title} / core`);
      if (corners.some(outside)) hits.push(`${box.app.title} / edge`);
      boxes.forEach((other, j) => {
        if (i === j) return;
        if (distanceToPolygon(other.slot, corners) < r + 3) hits.push(`${box.app.title} / icon ${other.app.title}`);
        if (j > i && box.x0 < other.x1 && other.x0 < box.x1 && box.y0 < other.y1 && other.y0 < box.y1) {
          hits.push(`${box.app.title} / name ${other.app.title}`);
        }
      });
      for (const { label, corners: pill } of labels) {
        if (polygonsOverlap(corners, pill)) hits.push(`${box.app.title} / label ${label.block.label}`);
      }
    });
  }

  labels.forEach(({ label, corners }, i) => {
    const name = `label ${label.block.label}`;
    if (corners.some(outside)) hits.push(`${name} / edge`);
    if (distanceToPolygon(g.center, corners) < coreLimit) hits.push(`${name} / core`);
    for (const { app, slot } of apps) {
      if (distanceToPolygon(slot, corners) < r + 2) hits.push(`${name} / icon ${app.title}`);
    }
    labels.forEach((other, j) => {
      if (j > i && polygonsOverlap(corners, other.corners)) hits.push(`${name} / label ${other.label.block.label}`);
    });
  });

  // Group names follow the core ring, each centered on its sector. A name may reach into
  // the neighboring sectors as long as it keeps clear of the neighboring names.
  const extents = groupNameExtents(g, sectors);
  const gap = 8 / groupRingRadius(g);
  extents.forEach((extent, i) => {
    if (extent.to - extent.from > Math.PI) hits.push(`group ${extent.id} / too long`);
    const next = extents[(i + 1) % extents.length];
    const nextFrom = i === extents.length - 1 ? next.from + TAU : next.from;
    if (extents.length > 1 && extent.to + gap > nextFrom) hits.push(`group ${extent.id} / group ${next.id}`);
  });
  return hits;
}

// A name sits below its icon. Where that spot is taken, the name moves above the icon, if
// that lowers the number of collisions. Returns the collisions that are left.
function settleNames(g, sectors, icon) {
  let hits = collisions(g, sectors, icon);
  if (!g.names) return hits;
  const apps = appsOf(sectors);
  for (let round = 0; round < 3 && hits.length; round++) {
    for (const item of apps) {
      const mine = (list) => list.filter((hit) => hit.startsWith(`${item.app.title} / `)).length;
      if (!mine(hits)) continue;
      item.slot.above = !item.slot.above;
      const next = collisions(g, sectors, icon);
      if (next.length < hits.length) hits = next;
      else item.slot.above = !item.slot.above;
    }
  }
  return hits;
}

/**
 * Finds the icon size: from the largest size of the variant downwards, the first size at
 * which everything fits, then up to eight sizes below it in search of a layout without
 * collisions. The layout with the fewest collisions wins.
 *
 * @throws {FitError} when the apps do not fit even at the smallest size.
 * @returns {{icon: number, sectors: Array<object>, hits: Array<string>}}
 */
function solve(g, map) {
  const [largest, smallest] = g.icons;
  let first = null;
  let best = null;
  for (let size = largest; size >= smallest; size -= 1) {
    if (first !== null && size < first - 8) break;
    const sectors = layout(g, map, size);
    if (!sectors) continue;
    if (first === null) first = size;
    const hits = settleNames(g, sectors, size);
    if (!best || hits.length < best.hits.length) best = { icon: size, sectors, hits };
    if (hits.length === 0) break;
  }
  if (!best) throw new FitError(`The apps do not fit the map, even at ${smallest} px icons`);
  return best;
}

module.exports = {
  VARIANTS,
  TEXT,
  NAME_LINE,
  FitError,
  textWidth,
  textCss,
  geometry,
  groupName,
  groupRingRadius,
  pointAt,
  labelText,
  labelWidth,
  nameBox,
  wrapName,
  collisions,
  solve,
  appsOf,
  labelsOf,
};
