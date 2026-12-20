import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { checkEntries, checkSignalSnapshots } = require('./check-node-diversity.js');

const rules = {
  stages: { reference: 'info', 'mainnet-blocks': 'success', 'testnet-blocks': 'neutral', follower: 'neutral' },
  licenseKinds: ['none', 'source-available', 'not-public'],
  openSourceSpdx: ['Apache-2.0', 'MIT'],
};

function entry(id, name, fields) {
  return {
    id,
    name,
    language: 'Rust',
    team: 'Team',
    license: { spdx: 'Apache-2.0' },
    descriptionId: `nodeDiversity.data.${id}.description`,
    repo: `https://github.com/example/${id}`,
    ...fields,
  };
}

function base() {
  return [
    entry('cardano-node', 'cardano-node', { role: 'block-producer', stage: 'reference' }),
    entry('amaru', 'Amaru', { role: 'block-producer', stage: 'mainnet-blocks', cip0203Id: 65 }),
    entry('yano', 'Yano', { role: 'relay-data', stage: 'follower', license: { spdx: 'MIT' } }),
  ];
}

// Applies a change to one entry of the valid base list and returns the errors.
function errorsAfter(index, change) {
  const entries = base();
  entries[index] = change(entries[index]);
  return checkEntries(entries, rules);
}

function assertOneError(errors, ...fragments) {
  assert.equal(errors.length, 1, `expected one error, got: ${JSON.stringify(errors)}`);
  for (const fragment of fragments) assert.match(errors[0], new RegExp(fragment));
}

test('valid base list has no errors', () => {
  assert.deepEqual(checkEntries(base(), rules), []);
});

test('entry with only a website is valid', () => {
  assert.deepEqual(errorsAfter(1, (e) => ({ ...e, repo: undefined, website: 'https://amaru.global' })), []);
});

test('entry without repo and website fails', () => {
  assertOneError(errorsAfter(1, (e) => ({ ...e, repo: undefined })), 'amaru', 'repo');
});

test('http url fails', () => {
  assertOneError(errorsAfter(1, (e) => ({ ...e, website: 'http://amaru.global' })), 'amaru', 'website');
});

test('unknown stage fails', () => {
  assertOneError(errorsAfter(2, (e) => ({ ...e, stage: 'devnet' })), 'yano', 'stage');
});

test('missing required field fails', () => {
  assertOneError(errorsAfter(2, (e) => ({ ...e, team: undefined })), 'yano', 'team');
});

test('unknown license kind fails', () => {
  assertOneError(errorsAfter(2, (e) => ({ ...e, license: { kind: 'proprietary' } })), 'yano', 'license');
});

test('spdx outside the open source list fails', () => {
  assertOneError(errorsAfter(2, (e) => ({ ...e, license: { spdx: 'BUSL-1.1' } })), 'yano', 'OPEN_SOURCE_SPDX');
});

test('license with spdx and kind fails', () => {
  assertOneError(errorsAfter(2, (e) => ({ ...e, license: { spdx: 'MIT', kind: 'none' } })), 'yano', 'license');
});

test('follower on a block producer fails', () => {
  assertOneError(errorsAfter(1, (e) => ({ ...e, stage: 'follower', cip0203Id: undefined })), 'amaru', 'stage');
});

test('second reference entry fails', () => {
  assertOneError(errorsAfter(1, (e) => ({ ...e, stage: 'reference', cip0203Id: undefined })), 'amaru', 'reference');
});

test('mainnet-blocks without cip0203Id fails', () => {
  assertOneError(errorsAfter(1, (e) => ({ ...e, cip0203Id: undefined })), 'amaru', 'cip0203Id');
});

test('cip0203Id outside the registry range fails', () => {
  assertOneError(errorsAfter(1, (e) => ({ ...e, cip0203Id: 300 })), 'amaru', 'cip0203Id');
});

test('duplicate cip0203Id fails', () => {
  const entries = base();
  entries.splice(2, 0, entry('bean', 'Bean', { role: 'block-producer', stage: 'mainnet-blocks', cip0203Id: 65 }));
  assertOneError(checkEntries(entries, rules), 'cip0203Id', '65');
});

test('wrong order fails', () => {
  const entries = base();
  entries.splice(2, 0, entry('acropolis', 'Acropolis', { role: 'block-producer', stage: 'testnet-blocks' }));
  assertOneError(checkEntries(entries, rules), 'order');
});

test('description id that does not match the entry id fails', () => {
  assertOneError(errorsAfter(1, (e) => ({ ...e, descriptionId: 'nodeDiversity.data.other.description' })), 'amaru', 'description');
});

const registry = [{ id: 65, name: 'Amaru', repository: 'https://github.com/pragma-org/amaru' }];

function signalSnapshot(fields = {}) {
  return {
    id: 'mainnet',
    epoch: 673,
    total: 3,
    startTime: '2026-12-10T21:44:51Z',
    endTime: '2026-12-15T21:44:51Z',
    groups: [
      { id: 'cardano-node', count: 2, legacy: true },
      { id: 'amaru', count: 1, implId: 65, exampleBlock: 1, href: 'https://example.com/block/1' },
    ],
    ...fields,
  };
}

test('valid producer fallback has no errors', () => {
  assert.deepEqual(checkSignalSnapshots([signalSnapshot()], registry), []);
});

test('producer fallback totals must match its groups', () => {
  assertOneError(checkSignalSnapshots([signalSnapshot({ total: 4 })], registry), 'mainnet', 'total 3', 'expected 4');
});

test('producer fallback network ids must be unique', () => {
  assertOneError(checkSignalSnapshots([signalSnapshot(), signalSnapshot()], registry), 'mainnet', 'duplicate network id');
});

test('producer fallback examples require an https source', () => {
  const snapshot = signalSnapshot({ groups: [{ id: 'cardano-node', count: 3, legacy: true, exampleBlock: 1 }] });
  assertOneError(checkSignalSnapshots([snapshot], registry), 'mainnet', 'exampleBlock and href');
});

test('producer fallback time range must move forward', () => {
  assertOneError(
    checkSignalSnapshots([signalSnapshot({ endTime: '2026-12-09T21:44:51Z' })], registry),
    'mainnet',
    'endTime',
  );
});
