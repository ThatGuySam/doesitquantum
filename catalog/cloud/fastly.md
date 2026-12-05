---
schema_version: 3
description: Fastly's edge network caches and delivers websites and other content.
description_source: https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "fastly"
name: "Fastly CDN TLS 1.3"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Fastly"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "ML-KEM (vendor does not name the group here)"
  note: "Earlier catalog scope and release details include rollout began 2025-04."
  sources:
    - url: "https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats"
      title: "Future-Proofing TLS Encryption Against Quantum Threats"
      published: "2025-04-02"
      accessed: "2026-12-03"
      quote: "Customers using TLS v1.3 will automatically benefit from post-quantum key exchange with no required action."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA (uploaded certificates)"
  note: "This covers the published requirements for bring-your-own certificates."
  sources:
    - url: "https://www.fastly.com/documentation/guides/getting-started/domains/securing-domains/tls-prerequisites-and-limitations/"
      title: "Fastly TLS prerequisites and limitations | Fastly Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "matching 256-bit ECDSA private key (recommended) or 2048-bit RSA private key"
summary: "Enable a TLS 1.3 configuration and verify the actual client handshake."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats"
docs_title: "Future-Proofing TLS Encryption Against Quantum Threats"
how_to_check: "Enable a TLS 1.3 configuration and verify the actual client handshake."
effective: "rollout began 2025-04"
statements:
  - url: "https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats"
    title: "Future-Proofing TLS Encryption Against Quantum Threats | Fastly"
    publisher: "Fastly"
    published: "2025-04-02"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Customers using TLS v1.3 will automatically benefit from post-quantum key exchange with no required action."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats
    title: Future-Proofing TLS Encryption Against Quantum Threats
    quote: Customers using TLS v1.3 will automatically benefit from post-quantum key exchange with no required action.
    published: 2025-04-02
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Visitor to edge
    operation: tls
    plane: data
    applies_when: Fastly terminates TLS 1.3 for a client that offers ML-KEM.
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
        note: Fastly enables hybrid TLS 1.3 key exchange without a customer setting.
        since_version: rollout began 2025-04
        algorithm: ML-KEM (vendor does not name the group here)
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Enable a TLS 1.3 configuration and verify the actual client handshake.

## Official statements

- [Future-Proofing TLS Encryption Against Quantum Threats &#124; Fastly](<https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats>) · 2025-04-02
