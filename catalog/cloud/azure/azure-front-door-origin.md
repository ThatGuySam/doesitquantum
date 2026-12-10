---
schema_version: 3
description: Azure Front Door opens connections from its edge to the customer origin.
description_source: https://learn.microsoft.com/en-us/azure/frontdoor/origin
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-front-door-origin"
name: "Front Door to Azure service origin"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: ECDH
  note: Microsoft documents ECDHE suites for compatible TLS 1.2 origins. The selected origin policy and peer determine negotiation.
  sources:
    - url: https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081
      title: Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3
      published: 2026-11-06
      accessed: 2026-12-03
      quote: extending it to Azure service connections is the next engineering phase.
    - url: https://learn.microsoft.com/en-us/azure/frontdoor/diffie-hellman-ciphers
      title: Azure Front Door origin cipher guidance
      published: null
      accessed: 2026-12-10
      quote: TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Verify origin TLS separately before counting the path as protected."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Azure manages Front Door. You choose and configure the origin."
docs_url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081"
docs_title: "Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3"
how_to_check: "Verify origin TLS separately before counting the path as protected."
statement_hosts:
  - "learn.microsoft.com"
statements:
  - url: "https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy"
    title: "TLS Key Exchange Policy - Azure Front Door"
    publisher: "Microsoft Azure"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "It doesn't configure key exchange on the separate Front Door-to-origin connection."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081
    title: Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3
    quote: extending it to Azure service connections is the next engineering phase.
    published: 2026-11-06
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Front Door to origin
    operation: tls
    plane: data
    applies_when: Front Door initiates a TLS connection to the configured origin.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        basis: primary
        source_refs:
          - tls-policy-1
        note: Microsoft scopes the documented rollout to the client-facing segment.
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Verify origin TLS separately before counting the path as protected.

## Official statements

- [TLS Key Exchange Policy - Azure Front Door](<https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy>) · read 2026-12-03
