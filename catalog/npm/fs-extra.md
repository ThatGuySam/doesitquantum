---
schema_version: 3
description: Fs-extra contains methods that aren't included in the vanilla Node.js fs package.
description_source: https://registry.npmjs.org/fs-extra/latest
latest_known_version: 11.4.1
latest_known_version_source: https://registry.npmjs.org/fs-extra/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package supplies helpers for local filesystem operations.
aliases: []
registry: npm/fs-extra
dependencies:
  - target: npm/graceful-fs
    constraint: ^4.2.0
    usage: runtime
    source: https://registry.npmjs.org/fs-extra/11.4.1
    basis: declared
  - target: npm/jsonfile
    constraint: ^6.0.1
    usage: runtime
    source: https://registry.npmjs.org/fs-extra/11.4.1
    basis: declared
  - target: npm/universalify
    constraint: ^2.0.0
    usage: runtime
    source: https://registry.npmjs.org/fs-extra/11.4.1
    basis: declared
id: "fs-extra"
name: "fs-extra"
kind: "package"
ecosystem: "npm"
vendor: "jprichardson"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/fs-extra/latest
      title: npm publisher metadata for fs-extra
      published: null
      accessed: 2026-12-03
      quote: fs-extra contains methods that aren't included in the vanilla Node.js fs package. Such as recursive mkdir, copy, and remove.
    - url: https://registry.npmjs.org/fs-extra/11.4.1
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: fs-extra contains methods that aren't included in the vanilla Node.js fs package. Such as recursive mkdir, copy, and remove.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/fs-extra/latest
      title: npm publisher metadata for fs-extra
      published: null
      accessed: 2026-12-03
      quote: fs-extra contains methods that aren't included in the vanilla Node.js fs package. Such as recursive mkdir, copy, and remove.
    - url: https://registry.npmjs.org/fs-extra/11.4.1
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: fs-extra contains methods that aren't included in the vanilla Node.js fs package. Such as recursive mkdir, copy, and remove.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
