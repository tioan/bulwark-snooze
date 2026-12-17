// Checks on the parts of this repository outside snooze/: the drafts of the
// translations that do not ship, and the script that syncs the shipped ones.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import manifest from '../../snooze/manifest.json' with { type: 'json' };
import drafts from '../../translations-drafts.json' with { type: 'json' };

// The languages of Bulwark itself (locales/ of bulwarkmail/webmail, 2026-12-12).
const BULWARK_LANGUAGES = [
  'ar', 'ca', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fa', 'fr', 'he', 'hu', 'it', 'ja', 'ko', 'lv', 'mn',
  'nb', 'nl', 'nn', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sv', 'th', 'tr', 'uk', 'vi', 'zh-TW', 'zh',
];

const en = manifest.locales.en;
const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe('the translation drafts', () => {
  it('cover the languages of Bulwark that do not ship', () => {
    const shipped = Object.keys(manifest.locales);
    expect(Object.keys(drafts).filter((tag) => shipped.includes(tag))).toEqual([]);
    expect([...shipped, ...Object.keys(drafts)].sort()).toEqual([...BULWARK_LANGUAGES].sort());
    for (const tag of Object.keys(drafts)) expect(tag).toMatch(/^[a-z]{2,3}(-[A-Z][A-Za-z]{1,3})?$/);
  });

  for (const [tag, table] of Object.entries(drafts)) {
    it(`${tag} has the same keys as English, no empty text, and the same placeholders`, () => {
      expect(Object.keys(table).sort()).toEqual(Object.keys(en).sort());
      for (const [key, text] of Object.entries(table)) {
        expect(typeof text, `${tag} ${key}`).toBe('string');
        expect(text.trim(), `${tag} ${key} is empty`).not.toBe('');
        expect(placeholders(text), `${tag} ${key}: placeholders`).toEqual(placeholders(en[key]));
      }
    });

    // Words that really are the same ("Date") are fine; a table that is mostly
    // English is a mistake.
    it(`${tag} is not left in English`, () => {
      const same = Object.keys(en).filter((key) => table[key] === en[key]);
      expect(same.length, `${tag} left ${same.join(', ')} in English`).toBeLessThan(8);
    });
  }
});

describe('scripts/sync-locales.mjs', () => {
  it('finds snooze/manifest.json in step with snooze/locales.json', () => {
    const script = fileURLToPath(new URL('../sync-locales.mjs', import.meta.url));
    expect(() => execFileSync('node', [script, '--check'], { stdio: 'pipe' })).not.toThrow();
  });
});
