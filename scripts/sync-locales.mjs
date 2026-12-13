#!/usr/bin/env node
// Copies snooze/locales.json into the "locales" of snooze/manifest.json.
//
//   node scripts/sync-locales.mjs           write the manifest
//   node scripts/sync-locales.mjs --check   fail if the manifest is not in step
//
// The translations are kept in one file of their own, so a reviewer reads
// them without the rest of the manifest; Bulwark wants them inside the
// manifest, which is what the zip carries.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(ROOT, 'snooze', 'manifest.json');
const locales = JSON.parse(readFileSync(path.join(ROOT, 'snooze', 'locales.json'), 'utf8'));
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const wanted = `${JSON.stringify({ ...manifest, locales }, null, 2)}\n`;
const current = readFileSync(manifestPath, 'utf8');

if (process.argv.includes('--check')) {
  if (wanted !== current) {
    console.error('snooze/manifest.json is not in step with snooze/locales.json (run node scripts/sync-locales.mjs)');
    process.exit(1);
  }
} else if (wanted !== current) {
  writeFileSync(manifestPath, wanted);
  console.log(`snooze/manifest.json: ${Object.keys(locales).length} languages`);
}
