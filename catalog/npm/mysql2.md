---
schema_version: 2
id: "mysql2"
name: "mysql2"
kind: "package"
ecosystem: "npm"
vendor: "sidorares"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://registry.npmjs.org/mysql2/latest"
      title: "npm publisher metadata for mysql2"
      published: null
      accessed: "2026-12-03"
      quote: "fast mysql driver. Implements core protocol, prepared statements, ssl and compression in native JS"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://registry.npmjs.org/mysql2/latest"
      title: "npm publisher metadata for mysql2"
      published: null
      accessed: "2026-12-03"
      quote: "fast mysql driver. Implements core protocol, prepared statements, ssl and compression in native JS"
summary: "Check Node.js tls for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/mysql2/latest
    title: npm publisher metadata for mysql2
    published: null
    accessed: '2026-12-03'
    quote: fast mysql driver. Implements core protocol, prepared statements, ssl and compression in native JS
    id: key-exchange-1
  - url: https://registry.npmjs.org/mysql2/latest
    title: npm publisher metadata for mysql2
    published: null
    accessed: '2026-12-03'
    quote: fast mysql driver. Implements core protocol, prepared statements, ssl and compression in native JS
    id: signatures-1
  - id: provider-evidence
    url: https://raw.githubusercontent.com/sidorares/node-mysql2/master/lib/base/connection.js
    title: MySQL2 TLS socket
    published: null
    accessed: '2026-12-03'
    quote: const secureSocket = Tls.connect(
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check Node.js tls for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The MySQL2 TLS path uses Node TLS. Its version and the connection’s SSL options determine the group.
        source_refs:
          - provider-evidence
        basis: primary
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: runtime/nodejs
        version_constraint: Installed provider and application settings
        applies_when: Check Node.js tls for the effective algorithms.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The MySQL2 TLS path uses Node TLS. Its version and the connection’s SSL options determine the group.
---

Check Node.js tls for the effective algorithms.
