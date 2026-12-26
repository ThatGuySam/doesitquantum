---
schema_version: 3
description: An HTTP(s) proxy http.Agent implementation for HTTPS.
description_source: https://registry.npmjs.org/https-proxy-agent/latest
latest_known_version: 9.1.1
latest_known_version_source: https://registry.npmjs.org/https-proxy-agent/latest
latest_known_version_checked: 2026-12-26
status_changed: 2026-12-11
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
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Configure an HTTPS proxy and run on official Node.js 22.20 or an equivalent OpenSSL 3.5+ build. The proxy TLS leg can negotiate X25519MLKEM768 with a compatible TLS 1.3 proxy.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/TooTallNate/proxy-agents/https-proxy-agent%409.1.0/packages/https-proxy-agent/src/index.ts
      title: raw.githubusercontent.com · src/index.ts
      published: null
      accessed: 2026-12-11
      quote: if (proxy.protocol === 'https:')
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/TooTallNate/proxy-agents/https-proxy-agent%409.1.0/packages/https-proxy-agent/src/index.ts
      title: raw.githubusercontent.com · src/index.ts
      published: null
      accessed: 2026-12-11
      quote: socket = tls.connect(setServernameFromNonIpHost(this.connectOpts));
    - id: search-20261210-key-exchange-3
      url: https://nodejs.org/en/blog/release/v22.20.0
      title: nodejs.org · release/v22.20.0
      published: null
      accessed: 2026-12-11
      quote: Node.js now bundles OpenSSL 3.5.2.
    - id: search-20261210-key-exchange-4
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
      title: raw.githubusercontent.com · openssl-3.5.0/NEWS.md
      published: null
      accessed: 2026-12-11
      quote: The default TLS keyshares have been changed to offer X25519MLKEM768
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The HTTPS proxy leg uses Node TLS. The effective TLS signature depends on the proxy's certificate and the Node/OpenSSL build. The origin's separate certificate chain can differ.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/TooTallNate/proxy-agents/https-proxy-agent%409.1.0/packages/https-proxy-agent/src/index.ts
      title: raw.githubusercontent.com · src/index.ts
      published: null
      accessed: 2026-12-11
      quote: socket = tls.connect(setServernameFromNonIpHost(this.connectOpts));
summary: https-proxy-agent can use hybrid TLS on the connection to an HTTPS proxy with a compatible Node runtime and proxy. The destination connection is separate.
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
    applies_when: https-proxy-agent can use hybrid TLS on the connection to an HTTPS proxy with a compatible Node runtime and proxy. The destination connection is separate.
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
        status: pq-opt-in
        note: Configure an HTTPS proxy and run on official Node.js 22.20 or an equivalent OpenSSL 3.5+ build. The proxy TLS leg can negotiate X25519MLKEM768 with a compatible TLS 1.3 proxy.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
      - role: client
        capability: signatures
        status: unknown
        note: The HTTPS proxy leg uses Node TLS. The effective TLS signature depends on the proxy's certificate and the Node/OpenSSL build. The origin's separate certificate chain can differ.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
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
    constraint: 9.0.1
    usage: runtime
    source: https://registry.npmjs.org/https-proxy-agent/9.1.1
    basis: declared
  - target: npm/debug
    constraint: ^4.3.4
    usage: runtime
    source: https://registry.npmjs.org/https-proxy-agent/9.1.1
    basis: declared
  - target: npm/proxy-agent-negotiate
    constraint: 1.1.1
    usage: runtime
    source: https://registry.npmjs.org/https-proxy-agent/9.1.1
    basis: declared
---

https-proxy-agent can use hybrid TLS on the connection to an HTTPS proxy with a compatible Node runtime and proxy. The destination connection is separate.
