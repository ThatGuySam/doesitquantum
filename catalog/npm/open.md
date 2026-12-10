---
schema_version: 3
description: Open stuff like URLs, files, executables.
description_source: https://registry.npmjs.org/open/latest
latest_known_version: 11.0.4
latest_known_version_source: https://registry.npmjs.org/open/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Launches the default app or browser for a URL or file via a child process; it does not fetch the URL itself.
aliases: []
registry: npm/open
id: open
name: open
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Launches the default app or browser for a URL or file via a child process; it does not fetch the URL itself.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/sindresorhus/open.git
dependencies:
  - target: npm/default-browser
    constraint: ^5.5.1
    usage: runtime
    source: https://registry.npmjs.org/open/11.0.4
    basis: declared
  - target: npm/define-lazy-prop
    constraint: ^3.0.0
    usage: runtime
    source: https://registry.npmjs.org/open/11.0.4
    basis: declared
  - target: npm/is-in-ssh
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/open/11.0.4
    basis: declared
  - target: npm/is-inside-container
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/open/11.0.4
    basis: declared
  - target: npm/powershell-utils
    constraint: ^0.2.1
    usage: runtime
    source: https://registry.npmjs.org/open/11.0.4
    basis: declared
  - target: npm/wsl-utils
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/open/11.0.4
    basis: declared
---

Launches the default app or browser for a URL or file via a child process; it does not fetch the URL itself.
