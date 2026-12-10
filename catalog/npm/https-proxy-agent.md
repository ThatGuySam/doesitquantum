---
schema_version: 3
description: An HTTP(s) proxy http.Agent implementation for HTTPS.
description_source: https://registry.npmjs.org/https-proxy-agent/latest
latest_known_version: 9.1.0
latest_known_version_source: https://registry.npmjs.org/https-proxy-agent/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/https-proxy-agent
id: "https-proxy-agent"
name: "https-proxy-agent"
kind: "package"
ecosystem: "npm"
vendor: "TooTallNate"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://registry.npmjs.org/https-proxy-agent/latest"
      title: "npm publisher metadata for https-proxy-agent"
      published: null
      accessed: "2026-12-03"
      quote: "An HTTP(s) proxy `http.Agent` implementation for HTTPS"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://registry.npmjs.org/https-proxy-agent/latest"
      title: "npm publisher metadata for https-proxy-agent"
      published: null
      accessed: "2026-12-03"
      quote: "An HTTP(s) proxy `http.Agent` implementation for HTTPS"
summary: "Check Node.js tls for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/https-proxy-agent/latest
    title: npm publisher metadata for https-proxy-agent
    published: null
    accessed: '2026-12-03'
    quote: An HTTP(s) proxy `http.Agent` implementation for HTTPS
    id: key-exchange-1
  - url: https://registry.npmjs.org/https-proxy-agent/latest
    title: npm publisher metadata for https-proxy-agent
    published: null
    accessed: '2026-12-03'
    quote: An HTTP(s) proxy `http.Agent` implementation for HTTPS
    id: signatures-1
  - id: node-tls
    url: https://nodejs.org/download/release/latest-v22.x/docs/api/tls.html
    title: Node.js TLS module
    quote: is built on top of OpenSSL
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: HTTPS proxy connection
    operation: tls
    plane: data
    applies_when: Check Node.js tls for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - node-tls
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: nodejs
        target: runtime/nodejs
        version_constraint: Node.js and the selected Agent options
        applies_when: Check Node.js tls for the effective algorithms.
        feature: TLS to an HTTPS proxy
        source_refs:
          - key-exchange-1
          - node-tls
        selection: selected
        evaluation:
          status: unresolved
          note: Verify whether the proxy leg uses HTTPS and which Node TLS options it consumes.
dependencies:
  - target: npm/agent-base
    constraint: 9.0.0
    usage: runtime
    source: https://registry.npmjs.org/https-proxy-agent/9.1.0
    basis: declared
  - target: npm/debug
    constraint: ^4.3.4
    usage: runtime
    source: https://registry.npmjs.org/https-proxy-agent/9.1.0
    basis: declared
  - target: npm/proxy-agent-negotiate
    constraint: 1.1.0
    usage: runtime
    source: https://registry.npmjs.org/https-proxy-agent/9.1.0
    basis: declared
---

Check Node.js tls for the effective algorithms.
