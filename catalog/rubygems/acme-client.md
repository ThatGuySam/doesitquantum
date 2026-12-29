---
schema_version: 3
description: Client for the ACME protocol.
description_source: https://rubygems.org/api/v1/gems/acme-client.json
latest_known_version: 2.0.36
latest_known_version_source: https://rubygems.org/api/v1/gems/acme-client.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/acme-client
id: "acme-client"
name: "acme-client"
kind: "package"
ecosystem: "rubygems"
vendor: "unixcharles"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Faraday and its configured adapter for HTTPS."
  sources:
    - url: "https://rubygems.org/api/v1/gems/acme-client.json"
      title: "RubyGems publisher metadata for acme-client"
      published: null
      accessed: "2026-12-03"
      quote: "Client for the ACME protocol."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check ACME JWS signing."
  sources:
    - url: "https://rubygems.org/api/v1/gems/acme-client.json"
      title: "RubyGems publisher metadata for acme-client"
      published: null
      accessed: "2026-12-03"
      quote: "Client for the ACME protocol."
summary: "The acme-client gem depends on Faraday. The configured adapter’s TLS key exchange and the client’s JWS algorithm remain unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/acme-client.json
    title: RubyGems publisher metadata for acme-client
    published: null
    accessed: '2026-12-03'
    quote: Client for the ACME protocol.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/acme-client.json
    title: RubyGems publisher metadata for acme-client
    published: null
    accessed: '2026-12-03'
    quote: Client for the ACME protocol.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/acme-client/versions/2.0.36.json
    title: acme-client 2.0.36 registry dependency declaration
    quote: '{"name":"faraday","requirements":">= 1.0, < 3.0.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: ACME client HTTPS
    operation: tls
    plane: data
    applies_when: The ACME client connects to a certificate authority over HTTPS.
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
        note: Inherits from Faraday and its configured adapter for HTTPS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: faraday
        target: rubygems/faraday
        version_constraint: '>= 1.0, < 3.0.0'
        applies_when: The Faraday adapter handles the HTTPS request to the ACME server.
        feature: HTTP transport for ACME API requests
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.0.36 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/base64
    constraint: ~> 0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/acme-client/versions/2.0.36.json
    basis: declared
  - target: rubygems/faraday
    constraint: ">= 1.0, < 3.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/acme-client/versions/2.0.36.json
    basis: declared
  - target: rubygems/faraday-retry
    constraint: ">= 1.0, < 3.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/acme-client/versions/2.0.36.json
    basis: declared
---

The acme-client gem depends on Faraday. The configured adapter’s TLS key exchange and the client’s JWS algorithm remain unverified.
