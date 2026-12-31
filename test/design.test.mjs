import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, existsSync } from 'node:fs';

test('family behavior is a bundled package dependency, not a vendored fork', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
  assert.ok(pkg.dependencies['@bitosome/ha-card-ui']);
  assert.equal(lock.packages[''].dependencies['@bitosome/ha-card-ui'], pkg.dependencies['@bitosome/ha-card-ui']);
  for (const file of ['card-primitives.ts', 'design-tokens.ts', 'glow.ts'])
    assert.equal(existsSync(new URL('../src/shared/' + file, import.meta.url)), false);
});

test('card CSS uses the shared semantic aliases instead of private status colours', () => {
  for (const file of ['styles.ts', 'curves.ts', 'history.ts']) {
    const source = readFileSync(new URL('../src/' + file, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /--status-(success|warn|alert|active)-color|--(success|warning|error)-color|var\(--(surface|muted)\)|system-ui/);
    assert.doesNotMatch(source, /class="notice|\.notice\b|\.pill\.active/);
    assert.doesNotMatch(source, /<select|class="family-action|font-size: (9|10|11)px/);
  }
  const styles = readFileSync(new URL('../src/styles.ts', import.meta.url), 'utf8');
  for (const sheet of ['familyStyles', 'controlStyles', 'fieldStyles', 'tileStyles']) assert.match(styles, new RegExp(`${sheet},`));
  // Tiles, discs and their tints come from the library.
  assert.doesNotMatch(styles, /\.dot\b|\.metric\b|\.family-metric|\.family-tile-grid|grid-template-columns/);
  // So do the lit face, the main reading, a field's unit, groups, facts, hints and the disclosure.
  assert.doesNotMatch(styles, /\.on \{|\.data-row|\.hint|\.group\b|\.family-disclosure|--family-telemetry-on|\.family-unavailable|\.speed-|setting-input|font-size: (18|38)px/);
});
