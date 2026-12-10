---
schema_version: 3
description: Node.js Streams, a user-land copy of the stream library from Node.js.
description_source: https://registry.npmjs.org/readable-stream/latest
latest_known_version: 4.8.0
latest_known_version_source: https://registry.npmjs.org/readable-stream/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package exposes stream interfaces for data supplied by other components.
aliases: []
registry: npm/readable-stream
dependencies:
  - target: npm/abort-controller
    constraint: ^3.0.0
    usage: runtime
    source: https://registry.npmjs.org/readable-stream/4.8.0
    basis: declared
  - target: npm/buffer
    constraint: ^6.0.3
    usage: runtime
    source: https://registry.npmjs.org/readable-stream/4.8.0
    basis: declared
  - target: npm/events
    constraint: ^3.3.0
    usage: runtime
    source: https://registry.npmjs.org/readable-stream/4.8.0
    basis: declared
  - target: npm/process
    constraint: ^0.11.10
    usage: runtime
    source: https://registry.npmjs.org/readable-stream/4.8.0
    basis: declared
  - target: npm/string_decoder
    constraint: ^1.3.0
    usage: runtime
    source: https://registry.npmjs.org/readable-stream/4.8.0
    basis: declared
id: "readable-stream"
name: "readable-stream"
kind: "package"
ecosystem: "npm"
vendor: "nodejs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/readable-stream/latest
      title: npm publisher metadata for readable-stream
      published: null
      accessed: 2026-12-03
      quote: Node.js Streams, a user-land copy of the stream library from Node.js
    - url: https://registry.npmjs.org/readable-stream/4.8.0
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Node.js Streams, a user-land copy of the stream library from Node.js
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/readable-stream/latest
      title: npm publisher metadata for readable-stream
      published: null
      accessed: 2026-12-03
      quote: Node.js Streams, a user-land copy of the stream library from Node.js
    - url: https://registry.npmjs.org/readable-stream/4.8.0
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Node.js Streams, a user-land copy of the stream library from Node.js
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
