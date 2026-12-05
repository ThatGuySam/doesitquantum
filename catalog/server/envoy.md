---
schema_version: 3
description: Envoy is a proxy for traffic between services and at the network edge.
description_source: https://github.com/envoyproxy/envoy
latest_known_version: v1.40.2
latest_known_version_source: https://api.github.com/repos/envoyproxy/envoy/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "envoy"
name: "Envoy"
kind: "server"
ecosystem: "server"
vendor: "Envoy Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "1.39.0 (CNSA2_202603 profile)"
  algorithm: "ML-KEM-1024"
  note: "inherits from: boringssl with an explicit CNSA2_202603 policy for pure ML-KEM, while the ordinary curve list remains classical."
  sources:
    - url: "https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto"
      title: "Common TLS configuration (proto) — envoy 1.41.0-dev-c006d6 documentation"
      published: null
      accessed: "2026-12-03"
      quote: "In non-FIPS builds, the default curves are: X25519 P-256"
    - url: "https://raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto"
      title: "raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto"
      published: null
      accessed: "2026-12-03"
      quote: "Only ML-KEM-1024 for key agreement."
    - url: "https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto"
      title: "Common TLS configuration (proto) — envoy 1.41.0-dev-c006d6 documentation"
      published: null
      accessed: "2026-12-03"
      quote: "the default curves are: X25519 P-256"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The documented CNSA2_202603 profile uses classical RSA or ECDSA signatures, and general TLS PQ authentication remains unverified."
  sources:
    - url: "https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto"
      title: "Common TLS configuration (proto) — envoy 1.41.0-dev-c006d6 documentation"
      published: null
      accessed: "2026-12-03"
      quote: "For handshake signatures, only ECDSA with P-384 and SHA-384, or RSA with SHA-384."
summary: "Inspect the TLS context on each listener and upstream cluster."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls-server
scope_sources:
  - url: https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto
    title: Common TLS configuration (proto) — envoy 1.41.0-dev-c006d6 documentation
    published: null
    accessed: '2026-12-03'
    quote: 'In non-FIPS builds, the default curves are: X25519 P-256'
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto
    title: raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto
    published: null
    accessed: '2026-12-03'
    quote: Only ML-KEM-1024 for key agreement.
    id: key-exchange-2
  - url: https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto
    title: Common TLS configuration (proto) — envoy 1.41.0-dev-c006d6 documentation
    published: null
    accessed: '2026-12-03'
    quote: 'the default curves are: X25519 P-256'
    id: key-exchange-3
  - url: https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto
    title: Common TLS configuration (proto) — envoy 1.41.0-dev-c006d6 documentation
    published: null
    accessed: '2026-12-03'
    quote: For handshake signatures, only ECDSA with P-384 and SHA-384, or RSA with SHA-384.
    id: signatures-1
scopes:
  - id: tls-server
    label: Envoy downstream TLS listener
    operation: tls
    plane: data
    applies_when: The non-FIPS default curves on this leg, without a custom TLS profile.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-pq
        note: The documented non-FIPS default curve list is X25519 and P-256.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: tls-client
    label: Envoy upstream TLS connection
    operation: tls
    plane: data
    applies_when: The non-FIPS default curves on this leg, without a custom TLS profile.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The documented non-FIPS default curve list is X25519 and P-256.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: cnsa-listener
    label: Envoy CNSA 2.0 TLS listener
    operation: tls
    plane: data
    applies_when: Select the CNSA2_202603 profile for its documented ML-KEM-1024 group with a capable peer.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: 'inherits from: boringssl with an explicit CNSA2_202603 policy for pure ML-KEM, while the ordinary curve list remains classical.'
        basis: primary
        since_version: 1.39.0 (CNSA2_202603 profile)
        algorithm: ML-KEM-1024
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: signatures
        status: not-pq
        note: The CNSA2_202603 TLS signature list is RSA or ECDSA.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Inspect the TLS context on each listener and upstream cluster.
