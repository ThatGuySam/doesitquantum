---
schema_version: 3
description: A library to create readable "multipart/form-data" streams.
description_source: https://registry.npmjs.org/form-data/latest
latest_known_version: 4.0.7
latest_known_version_source: https://registry.npmjs.org/form-data/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package can submit multipart requests through the Node.js HTTP or HTTPS client.
aliases: []
registry: npm/form-data
id: form-data
name: form-data
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "For HTTPS submissions, form-data calls the Node.js HTTPS client. Check the runtime, request options and peer."
  sources:
    - url: https://raw.githubusercontent.com/form-data/form-data/v4.0.7/lib/form_data.js
      title: "form-data 4.0.7 submit implementation"
      published: null
      accessed: "2026-12-21"
      quote: "request = https.request(options);"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: "For HTTPS submissions, form-data calls the Node.js HTTPS client. Check the runtime, request options and peer."
  sources:
    - url: https://raw.githubusercontent.com/form-data/form-data/v4.0.7/lib/form_data.js
      title: "form-data 4.0.7 submit implementation"
      published: null
      accessed: "2026-12-21"
      quote: "request = https.request(options);"
summary: The package can submit multipart requests through the Node.js HTTP or HTTPS client.
last_verified: 2026-12-21
confidence: primary
upstream_url: https://github.com/form-data/form-data
dependencies:
  - target: npm/asynckit
    constraint: ^0.4.0
    usage: runtime
    source: https://registry.npmjs.org/form-data/4.0.7
    basis: declared
  - target: npm/combined-stream
    constraint: ^1.0.8
    usage: runtime
    source: https://registry.npmjs.org/form-data/4.0.7
    basis: declared
  - target: npm/es-set-tostringtag
    constraint: ^2.1.0
    usage: runtime
    source: https://registry.npmjs.org/form-data/4.0.7
    basis: declared
  - target: npm/hasown
    constraint: ^2.0.4
    usage: runtime
    source: https://registry.npmjs.org/form-data/4.0.7
    basis: declared
  - target: npm/mime-types
    constraint: ^2.1.35
    usage: runtime
    source: https://registry.npmjs.org/form-data/4.0.7
    basis: declared
  - target: runtime/nodejs
    basis: inferred
    phase: runtime
    usage: possible
    constraint: form-data 4.0.7 submit with an HTTPS URL under Node.js
    source: https://raw.githubusercontent.com/form-data/form-data/v4.0.7/lib/form_data.js
---

The package can submit multipart requests through the Node.js HTTP or HTTPS client.
