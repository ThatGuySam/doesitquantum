---
schema_version: 2
id: "github.com/refraction-networking/utls"
name: "github.com/refraction-networking/utls"
kind: "package"
ecosystem: "go"
vendor: "refraction-networking"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "v1.7.0"
  algorithm: "X25519MLKEM768"
  note: "Uses profiles that advertise the ML-KEM group, including Chrome 131."
  sources:
    - url: "https://github.com/refraction-networking/utls/releases/tag/v1.7.0"
      title: "refraction-networking/utls v1.7.0 release notes"
      published: "2025-04-20"
      accessed: "2026-12-03"
      quote: "Add Chrome 131 parrot and ML-KEM support"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check TLS certificate authentication."
  sources:
    - url: "https://github.com/refraction-networking/utls"
      title: "refraction-networking/utls repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Fork of the Go standard TLS library, providing low-level access to the ClientHello for mimicry purposes."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/refraction-networking/utls/releases/tag/v1.7.0
    title: refraction-networking/utls v1.7.0 release notes
    published: '2025-04-20'
    accessed: '2026-12-03'
    quote: Add Chrome 131 parrot and ML-KEM support
    id: key-exchange-1
  - url: https://github.com/refraction-networking/utls
    title: refraction-networking/utls repository description
    published: null
    accessed: '2026-12-03'
    quote: Fork of the Go standard TLS library, providing low-level access to the ClientHello for mimicry purposes.
    id: signatures-1
scopes:
  - id: tls
    label: uTLS outbound ClientHello profiles
    operation: tls
    plane: data
    applies_when: The selected uTLS fingerprint profile and configuration, with a compatible server. Profiles can offer different groups.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Uses profiles that advertise the ML-KEM group, including Chrome 131.
        basis: primary
        since_version: v1.7.0
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.
