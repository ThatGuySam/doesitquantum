---
schema_version: 3
description: Akamai delivers websites and other content through its edge network.
description_source: https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "akamai"
name: "Akamai delivery"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Akamai"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Akamai enables hybrid key exchange for eligible client-to-edge connections by default. The separate edge-to-custom-origin behavior must be enabled."
  sources:
    - url: "https://techdocs.akamai.com/property-mgr/reference/ga-pqc-client-to-edge"
      title: "Akamai Property Manager client-to-edge behavior"
      published: null
      accessed: "2026-12-03"
      quote: "PQC is enabled by default for Enhanced TLS and Standard TLS hostnames."
    - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-origin"
      title: "Akamai Property Manager origin behavior"
      published: null
      accessed: "2026-12-03"
      quote: "Post Quantum Cryptography (PQC) to Origin is disabled by default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Akamai defaults to hybrid key exchange at eligible viewer endpoints. Enable the origin behavior separately."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "techdocs.akamai.com"
  - "www.akamai.com"
statements:
  - url: "https://www.akamai.com/blog/security/2026/aug/future-proofing-internet-akamai-achieves-end-to-end-pqc"
    title: "Future-Proofing the Internet: Akamai Achieves End-to-End PQC"
    publisher: "Akamai"
    published: "2026-08-19"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "As of August 12, 2026, end-to-end post-quantum cryptography (PQC) is generally available (GA) across the Akamai Enhanced TLS network."
  - url: "https://www.akamai.com/blog/security/post-quantum-cryptography-whats-next-edge-security"
    title: "Post-Quantum Cryptography: What’s Next for Edge Security"
    publisher: "Akamai"
    published: "2026-07-15"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "At Akamai, we are evaluating our global roadmap to match this reality, including offering PQC certificates by 2029."
    target_date: "2029"
  - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
    title: "Post Quantum Cryptography (PQC) Client to Edge"
    publisher: "Akamai"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Post Quantum Cryptography (PQC) Client to Edge is enabled by default for all Enhanced TLS and Standard TLS hostnames."
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: Akamai product portfolio
    operation: provider-portfolio
    plane: data
    applies_when: The provider’s cataloged products have individually assessed operations.
    roles: []
    role_coverage: unreviewed
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Akamai edge viewer TLS
    operation: tls
    plane: data
    applies_when: Inbound TLS at an eligible Enhanced TLS or Standard TLS hostname.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: cloud/akamai-edge
        version_constraint: Akamai viewer edge configuration
        applies_when: Inbound TLS at an eligible Enhanced TLS or Standard TLS hostname.
        feature: Akamai edge viewer TLS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
scope_sources:
  - id: trace-provider-1
    url: https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge
    title: Akamai edge viewer TLS
    published: null
    accessed: 2026-12-10
    quote: enabled by default for all Enhanced TLS and Standard TLS hostnames.
---

Akamai defaults to hybrid key exchange at eligible viewer endpoints. Enable the origin behavior separately.

## Official statements

- [Future-Proofing the Internet: Akamai Achieves End-to-End PQC](<https://www.akamai.com/blog/security/2026/aug/future-proofing-internet-akamai-achieves-end-to-end-pqc>) · 2026-08-19
- [Post-Quantum Cryptography: What’s Next for Edge Security](<https://www.akamai.com/blog/security/post-quantum-cryptography-whats-next-edge-security>) · 2026-07-15 · Target 2029
- [Post Quantum Cryptography &#40;PQC&#41; Client to Edge](<https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge>) · read 2026-12-03
