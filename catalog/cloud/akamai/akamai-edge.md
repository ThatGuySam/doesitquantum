---
schema_version: 3
description: Akamai's edge servers accept connections from browsers and other clients.
description_source: https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
  status: not-pq
  since_version: null
  algorithm: RSA or ECDSA
  note: For documented CPS edge deployments, Akamai lists RSA and ECDSA certificate key algorithms. The hybrid key exchange setting covers key agreement.
  sources:
    - url: https://techdocs.akamai.com/powershell/docs/provision-certificates
      title: Provision certificates
      published: null
      accessed: 2026-12-11
      quote: Possible values for KeyAlgorithm are RSA or ECDSA.
    - url: https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge
      title: Post Quantum Cryptography (PQC) Client to Edge
      published: null
      accessed: 2026-12-11
      quote: Post Quantum Cryptography (PQC) Client to Edge is enabled by default for all Enhanced TLS and Standard TLS hostnames.
summary: Akamai offers hybrid ML-KEM by default on TLS 1.3 edge deployments with PQC Client to Edge enabled. CPS certificates use classical RSA or ECDSA.
last_verified: 2026-12-11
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
  - url: https://techdocs.akamai.com/powershell/docs/provision-certificates
    title: Provision certificates
    published: null
    accessed: 2026-12-11
    quote: Possible values for KeyAlgorithm are RSA or ECDSA.
    id: search-gap-signatures-1
  - url: https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge
    title: Post Quantum Cryptography (PQC) Client to Edge
    published: null
    accessed: 2026-12-11
    quote: Post Quantum Cryptography (PQC) Client to Edge is enabled by default for all Enhanced TLS and Standard TLS hostnames.
    id: search-gap-signatures-2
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
      - role: server
        capability: signatures
        status: not-pq
        note: For documented CPS edge deployments, Akamai lists RSA and ECDSA certificate key algorithms. The hybrid key exchange setting covers key agreement.
        basis: primary
        since_version: null
        algorithm: RSA or ECDSA
        source_refs:
          - search-gap-signatures-1
          - search-gap-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Akamai offers hybrid ML-KEM by default on TLS 1.3 edge deployments with PQC Client to Edge enabled. CPS certificates use classical RSA or ECDSA.

## Official statements

- [Post Quantum Cryptography &#40;PQC&#41; Client to Edge](<https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge>) · read 2026-12-03

## Official statements

- [Post Quantum Cryptography &#40;PQC&#41; Client to Edge](<https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge>) · read 2026-12-03
