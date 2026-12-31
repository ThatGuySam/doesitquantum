---
schema_version: 3
description: Promise based HTTP client for the browser and node.js.
description_source: https://registry.npmjs.org/axios/latest
latest_known_version: 1.23.0
latest_known_version_source: https://registry.npmjs.org/axios/latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/axios
id: "axios"
name: "axios"
kind: "package"
ecosystem: "npm"
vendor: "axios"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: For the standard Node HTTPS path, use an official Node.js 22.20 build or equivalent OpenSSL 3.5+ runtime and a TLS 1.3 endpoint that negotiates X25519MLKEM768. Browser adapters and configured transports use their own TLS settings.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/axios/axios/v1.23.0/lib/adapters/http.js
      title: raw.githubusercontent.com · adapters/http.js
      published: null
      accessed: 2026-12-31
      quote: "} else if (maxRedirects === 0) {\n          transport = isHttpsRequest ? https : http;"
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/axios/axios/v1.23.0/README.md
      title: raw.githubusercontent.com · v1.23.0/README.md
      published: null
      accessed: 2026-12-31
      quote: define a custom agent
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
    - client-upgrade-config
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The tagged Node adapter can select Node HTTPS or an application transport. A package-wide TLS signature conclusion needs the chosen adapter, runtime and exact peer certificate chain.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/axios/axios/v1.23.0/lib/adapters/http.js
      title: raw.githubusercontent.com · adapters/http.js
      published: null
      accessed: 2026-12-31
      quote: "} else if (maxRedirects === 0) {\n          transport = isHttpsRequest ? https : http;"
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/axios/axios/v1.23.0/lib/adapters/http.js
      title: raw.githubusercontent.com · adapters/http.js
      published: null
      accessed: 2026-12-31
      quote: transport = configTransport;
summary: Axios can negotiate hybrid X25519MLKEM768 over direct HTTPS on Node.js 22.20 or an equivalent OpenSSL 3.5+ runtime with a compatible TLS 1.3 server. Browser and proxy paths differ.
last_verified: "2026-12-31"
confidence: "primary"
headline_scope: direct-https
scope_sources:
  - url: https://raw.githubusercontent.com/axios/axios/v1.x/lib/adapters/http.js
    title: Axios Node HTTP adapter source
    published: null
    accessed: '2026-12-03'
    quote: import https from 'https';
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/axios/axios/v1.x/lib/adapters/http.js
    title: Axios Node HTTP adapter source
    published: null
    accessed: '2026-12-03'
    quote: import https from 'https';
    id: signatures-1
  - id: registry-1
    url: https://registry.npmjs.org/axios/1.23.0
    title: axios 1.23.0 registry dependency declaration
    quote: '"https-proxy-agent":"^5.0.1"'
    published: null
    accessed: '2026-12-31'
scopes:
  - id: tls
    label: Axios outbound HTTPS through a configured proxy
    operation: tls
    plane: data
    applies_when: The Node proxy path on the cataloged Axios version. Browser transport and direct HTTPS have their own paths.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The Node adapter uses Node HTTPS. Browser and custom adapters have separate TLS behavior.
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: unknown
        note: The tagged Node adapter can select Node HTTPS or an application transport. A package-wide TLS signature conclusion needs the chosen adapter, runtime and exact peer certificate chain.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: https-proxy-agent
        target: npm/https-proxy-agent
        version_constraint: ^5.0.1
        applies_when: The Node proxy path on the cataloged Axios version. Browser transport and direct HTTPS have their own paths.
        feature: Optional HTTPS proxy connector
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 1.23.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: direct-https
    label: Axios direct HTTPS in Node.js
    operation: tls
    plane: data
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - search-20261210-key-exchange-1
      - search-20261210-key-exchange-2
      - search-20261210-key-exchange-3
      - search-20261210-key-exchange-4
    applies_when: Axios can negotiate hybrid X25519MLKEM768 over direct HTTPS on Node.js 22.20 or an equivalent OpenSSL 3.5+ runtime with a compatible TLS 1.3 server. Browser and proxy paths differ.
    claims:
      - role: client
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/follow-redirects
    constraint: ^1.16.2
    usage: runtime
    source: https://registry.npmjs.org/axios/1.23.0
    basis: declared
  - target: npm/form-data
    constraint: ^4.0.6
    usage: runtime
    source: https://registry.npmjs.org/axios/1.23.0
    basis: declared
  - target: npm/https-proxy-agent
    constraint: ^5.0.1
    usage: runtime
    source: https://registry.npmjs.org/axios/1.23.0
    basis: declared
---

Axios can negotiate hybrid X25519MLKEM768 over direct HTTPS on Node.js 22.20 or an equivalent OpenSSL 3.5+ runtime with a compatible TLS 1.3 server. Browser and proxy paths differ.
