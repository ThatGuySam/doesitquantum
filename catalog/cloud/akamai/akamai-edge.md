---
schema_version: 3
description: Akamai's edge servers accept connections from browsers and other clients.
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
id: "akamai-edge"
name: "Akamai client to edge"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Akamai"
parent: "akamai"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Hybrid ML-KEM"
  note: "Earlier catalog scope and release details include PQC Client to Edge."
  sources:
    - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
      title: "Post Quantum Cryptography (PQC) Client to Edge"
      published: null
      accessed: "2026-12-03"
      quote: "enabled by default for all Enhanced TLS and Standard TLS hostnames."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Enable TLS 1.3 on the certificate deployment and keep the PQC Client to Edge behavior enabled."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
how_to_check: "Verify TLS 1.3 is enabled in your certificate deployment and the client-to-edge behavior is on."
docs_url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
docs_title: "Post Quantum Cryptography (PQC) Client to Edge"
effective: "PQC Client to Edge"
statements:
  - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
    title: "Post Quantum Cryptography (PQC) Client to Edge"
    publisher: "Akamai"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Post Quantum Cryptography (PQC) Client to Edge is enabled by default for all Enhanced TLS and Standard TLS hostnames."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge
    title: Post Quantum Cryptography (PQC) Client to Edge
    quote: enabled by default for all Enhanced TLS and Standard TLS hostnames.
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Visitor to edge
    operation: tls
    plane: data
    applies_when: Enhanced TLS or Standard TLS hostname and a compatible TLS 1.3 client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - tls-policy-1
        note: Akamai enables the hybrid exchange by default on supported edge hostnames.
        since_version: PQC Client to Edge
        algorithm: Hybrid ML-KEM
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Enable TLS 1.3 on the certificate deployment and keep the PQC Client to Edge behavior enabled.

## Official statements

- [Post Quantum Cryptography &#40;PQC&#41; Client to Edge](<https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge>) · read 2026-12-03
