#!/usr/bin/env node
// Checks the node implementation list in src/data/nodeDiversity.js against
// the rules of the /node-diversity page: allowed roles, stages and license
// kinds, at least one public link, the reference node, CIP-0203 ids and the
// display order. Reads the file as an AST, so translate() calls stay literal
// and nothing from Docusaurus has to load. Runs as part of `yarn test`.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DATA_FILE = 'src/data/nodeDiversity.js';
const ROLES = ['block-producer', 'relay-data'];
const REQUIRED = ['id', 'name', 'language', 'team', 'license', 'role', 'stage', 'descriptionId'];
const STAGE_ROLE = { 'mainnet-blocks': 'block-producer', 'testnet-blocks': 'block-producer', follower: 'relay-data' };

/**
 * Validates the entries in their display order.
 *
 * @param {Array<object>} entries Entries with plain fields, `description` replaced by `descriptionId`.
 * @param {{stages: object, licenseKinds: string[], openSourceSpdx: string[]}} rules Allowed stage keys, license kinds and open source licenses.
 * @returns {string[]} One message per problem, empty when the list is valid.
 */
function checkEntries(entries, { stages, licenseKinds, openSourceSpdx }) {
  const errors = [];
  const seenIds = new Set();
  const seenCip = new Map();
  let references = 0;

  for (const e of entries) {
    const at = `${e.id || '(no id)'}:`;
    const missing = REQUIRED.filter((field) => e[field] === undefined || e[field] === null || e[field] === '');
    if (missing.length) {
      errors.push(`${at} missing ${missing.join(', ')}`);
      continue;
    }
    if (seenIds.has(e.id)) errors.push(`${at} duplicate id`);
    seenIds.add(e.id);

    if (!ROLES.includes(e.role)) errors.push(`${at} unknown role "${e.role}"`);
    if (!Object.hasOwn(stages, e.stage)) {
      errors.push(`${at} unknown stage "${e.stage}"`);
    } else if (e.stage === 'reference') {
      references += 1;
      if (e.id !== 'cardano-node') errors.push(`${at} stage reference is only for cardano-node`);
    } else if (STAGE_ROLE[e.stage] && STAGE_ROLE[e.stage] !== e.role) {
      errors.push(`${at} stage "${e.stage}" needs role "${STAGE_ROLE[e.stage]}"`);
    }

    const { license } = e;
    const hasSpdx = typeof license.spdx === 'string' && license.spdx !== '';
    const hasKind = license.kind !== undefined;
    if (hasSpdx === hasKind) {
      errors.push(`${at} license needs exactly one of spdx and kind`);
    } else if (hasKind && !licenseKinds.includes(license.kind)) {
      errors.push(`${at} unknown license kind "${license.kind}"`);
    } else if (hasSpdx && !openSourceSpdx.includes(license.spdx)) {
      errors.push(`${at} spdx "${license.spdx}" is not in OPEN_SOURCE_SPDX, add it if OSI-approved, otherwise use kind "source-available"`);
    }

    if (!e.repo && !e.website) errors.push(`${at} needs a repo or a website`);
    for (const field of ['repo', 'website']) {
      if (e[field] && !/^https:\/\/\S+$/.test(e[field])) errors.push(`${at} ${field} must be an https URL`);
    }

    if (e.cip0203Id !== undefined) {
      if (!Number.isInteger(e.cip0203Id) || e.cip0203Id < 16 || e.cip0203Id > 254) {
        errors.push(`${at} cip0203Id must be an integer from 16 to 254`);
      } else if (seenCip.has(e.cip0203Id)) {
        errors.push(`${at} cip0203Id ${e.cip0203Id} already used by ${seenCip.get(e.cip0203Id)}`);
      } else {
        seenCip.set(e.cip0203Id, e.id);
      }
    } else if (e.stage === 'mainnet-blocks') {
      errors.push(`${at} stage mainnet-blocks needs a cip0203Id`);
    }

    if (e.descriptionId !== `nodeDiversity.data.${e.id}.description`) {
      errors.push(`${at} description id must be nodeDiversity.data.${e.id}.description`);
    }
  }

  // A second reference entry is already reported above, since only cardano-node may use it.
  if (references === 0) errors.push('exactly one entry needs stage reference, found 0');

  // Roles stay grouped, and per role cardano-node comes first, then alphabetical by name.
  const rank = (e) => [ROLES.indexOf(e.role), e.id === 'cardano-node' ? 0 : 1];
  const expected = [...entries].sort((a, b) => {
    const [ra, ca] = rank(a);
    const [rb, cb] = rank(b);
    return ra - rb || ca - cb || (a.name || '').localeCompare(b.name || '', 'en', { sensitivity: 'base' });
  });
  if (expected.some((e, i) => e !== entries[i])) {
    errors.push(`wrong order, expected ${expected.map((e) => e.name).join(', ')}`);
  }

  return errors;
}

// Reads a literal node as plain data. translate({ id }) becomes its id.
function literalValue(node) {
  if (!node) return undefined;
  switch (node.type) {
    case 'StringLiteral':
    case 'NumericLiteral':
    case 'BooleanLiteral':
      return node.value;
    case 'TemplateLiteral':
      return node.expressions.length ? undefined : node.quasis[0].value.cooked;
    case 'ArrayExpression':
      return node.elements.map(literalValue);
    case 'ObjectExpression': {
      const out = {};
      for (const prop of node.properties) {
        if (prop.type !== 'ObjectProperty') continue;
        const key = prop.key.name ?? prop.key.value;
        out[key] = literalValue(prop.value);
      }
      return out;
    }
    case 'CallExpression':
      if (node.callee.name === 'translate') return { translateId: literalValue(node.arguments[0])?.id };
      return undefined;
    default:
      return undefined;
  }
}

function readData(source) {
  const parser = require('@babel/parser');
  const traverse = require('@babel/traverse').default;
  const ast = parser.parse(source, { sourceType: 'module', plugins: ['jsx'] });
  const consts = {};
  let list;
  const translateIds = new Set();

  traverse(ast, {
    VariableDeclarator(p) {
      const name = p.node.id.name;
      if (['STAGES', 'LICENSE_KINDS', 'OPEN_SOURCE_SPDX'].includes(name) && p.scope.parent === undefined) {
        consts[name] = literalValue(p.node.init);
      }
    },
    FunctionDeclaration(p) {
      if (p.node.id?.name !== 'getNodeImplementations') return;
      p.traverse({
        ReturnStatement(r) {
          if (r.getFunctionParent() === p && r.node.argument?.type === 'ArrayExpression') list = r.node.argument;
        },
      });
    },
    CallExpression(p) {
      if (p.node.callee.name === 'translate') {
        const id = literalValue(p.node.arguments[0])?.id;
        if (id) translateIds.add(id);
      }
    },
  });

  const entries = list
    ? list.elements.map((el) => {
        const raw = literalValue(el) || {};
        const { description, ...rest } = raw;
        return { ...rest, descriptionId: description?.translateId };
      })
    : undefined;
  return {
    stages: consts.STAGES,
    licenseKinds: consts.LICENSE_KINDS,
    openSourceSpdx: consts.OPEN_SOURCE_SPDX,
    entries,
    translateIds,
  };
}

function main() {
  const file = path.join(ROOT, DATA_FILE);
  if (!fs.existsSync(file)) {
    console.error(`check-node-diversity: ${DATA_FILE} not found`);
    process.exit(1);
  }
  const { stages, licenseKinds, openSourceSpdx, entries, translateIds } = readData(fs.readFileSync(file, 'utf8'));
  if (!entries || !stages || !licenseKinds || !openSourceSpdx) {
    console.error(`check-node-diversity: ${DATA_FILE} needs STAGES, LICENSE_KINDS, OPEN_SOURCE_SPDX and getNodeImplementations() returning an array literal`);
    process.exit(1);
  }

  const errors = checkEntries(entries, { stages, licenseKinds, openSourceSpdx });
  for (const e of entries) {
    if (e.logo === undefined) continue;
    if (typeof e.logo !== 'string' || !e.logo.startsWith('/img/node-diversity/')) {
      errors.push(`${e.id}: logo must start with /img/node-diversity/`);
    } else if (!fs.existsSync(path.join(ROOT, 'static', e.logo))) {
      errors.push(`${e.id}: logo static${e.logo} does not exist`);
    }
  }
  // Every stage and license kind needs its translated label.
  for (const stage of Object.keys(stages)) {
    if (!translateIds.has(`nodeDiversity.stage.${stage}`)) errors.push(`no label nodeDiversity.stage.${stage}`);
  }
  for (const kind of licenseKinds) {
    if (!translateIds.has(`nodeDiversity.license.${kind}`)) errors.push(`no label nodeDiversity.license.${kind}`);
  }

  if (errors.length) {
    for (const msg of errors) console.error(`check-node-diversity: ${msg}`);
    process.exit(1);
  }
  console.log(`check-node-diversity: ok (${entries.length} implementations)`);
}

if (require.main === module) main();

module.exports = { checkEntries };
