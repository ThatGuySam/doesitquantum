---
schema_version: 2
id: "axios"
name: "axios"
kind: "package"
ecosystem: "npm"
vendor: "axios"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Node adapter uses Node HTTPS. Browser and custom adapters have separate TLS behavior."
  sources:
    - url: "https://raw.githubusercontent.com/axios/axios/v1.x/lib/adapters/http.js"
      title: "Axios Node HTTP adapter source"
      published: null
      accessed: "2026-12-03"
      quote: "import https from 'https';"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Node adapter uses Node HTTPS. Browser and custom adapters have separate TLS behavior."
  sources:
    - url: "https://raw.githubusercontent.com/axios/axios/v1.x/lib/adapters/http.js"
      title: "Axios Node HTTP adapter source"
      published: null
      accessed: "2026-12-03"
      quote: "import https from 'https';"
summary: "Check Node.js HTTPS agents or browser TLS for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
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
    url: https://registry.npmjs.org/axios/1.22.0
    title: axios 1.22.0 registry dependency declaration
    quote: '"https-proxy-agent":"^5.0.1"'
    published: null
    accessed: '2026-12-03'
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
          note: The 1.22.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check Node.js HTTPS agents or browser TLS for the effective algorithms.
