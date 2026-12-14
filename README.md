# bulwark-snooze

The **snooze** plugin for [Bulwark Webmail](https://github.com/bulwarkmail/webmail): put a message aside until a date and time, and it comes back to your inbox, unread, when the time has come. A job on the mail server brings it back, so it works with the browser closed. The job is [`jmap-snooze`](https://github.com/tioan/jmap-core).

What it does, how to set it up and the contract with the job are in [`snooze/README.md`](snooze/README.md).

This repository has the layout of [bulwarkmail/plugins](https://github.com/bulwarkmail/plugins) (a folder per plugin, `scripts/build.mjs`, `test-utils/`), so the folder `snooze/` builds and tests there unchanged.

```bash
npm install
npm test
node scripts/build.mjs snooze      # snooze/snooze.zip
```

## Status

Version 0.1.3, for Bulwark 1.22.2 or newer (the version its calls were checked against). The unit tests and a test of the whole bundled plugin against a stand-in for the host pass. It has **not yet run in a real Bulwark**: the first test in a running webmail with a job on the server is still to do.

## Files taken from bulwarkmail/plugins

`scripts/build.mjs`, `test-utils/fake-api.mjs`, `test-utils/ui-kit.mjs`, `vitest.config.mjs` and `LICENSE` are copies from that repository (AGPL-3.0), as of its commit of 2026-12-08, so the plugin builds and tests the same here and there. Everything else is this plugin's own.

## Licence

AGPL-3.0-only. See [LICENSE](LICENSE).
