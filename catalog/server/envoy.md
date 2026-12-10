---
schema_version: 3
description: Envoy is a proxy for traffic between services and at the network edge.
description_source: https://github.com/envoyproxy/envoy
latest_known_version: v1.40.2
latest_known_version_source: https://api.github.com/repos/envoyproxy/envoy/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-09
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
  status: pq-default
  since_version: 1.40.0
  algorithm: X25519MLKEM768 (ML-KEM-768 hybrid); ML-KEM-1024 with the CNSA2_202603 profile
  note: Envoy 1.40.0 added X25519MLKEM768 to the default ECDH curves for downstream and upstream TLS, including FIPS builds; the runtime flag envoy.reloadable_features.pqc_default_ecdh_curves turns it off. An explicit ecdh_curves list replaces the default. The CNSA2_202603 profile (1.39.0) selects pure ML-KEM-1024. The API comment listing X25519 and P-256 was stale until main fixed it on 2026-12-07.
  sources:
    - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.0/changelogs/1.40.0.yaml
      title: Envoy 1.40.0 changelog
      published: 2026-10-13
      accessed: 2026-12-09
      quote: Added ``X25519MLKEM768`` (hybrid post-quantum key exchange) to the default ECDH curves for both upstream and downstream TLS connections (including FIPS builds).
    - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.0/changelogs/1.40.0.yaml
      title: Envoy 1.40.0 changelog
      published: 2026-10-13
      accessed: 2026-12-09
      quote: This can be disabled by setting the runtime flag ``envoy.reloadable_features.pqc_default_ecdh_curves`` to ``false``.
    - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/source/common/tls/server_context_config_impl.cc
      title: Envoy v1.40.2 server_context_config_impl.cc
      published: null
      accessed: 2026-12-09
      quote: Runtime::runtimeFeatureEnabled("envoy.reloadable_features.pqc_default_ecdh_curves")
    - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto
      title: raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto
      published: null
      accessed: 2026-12-03
      quote: Only ML-KEM-1024 for key agreement.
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
summary: "Envoy 1.40.0 and later offer X25519MLKEM768 hybrid key exchange by default on downstream and upstream TLS; PQ signatures remain unverified."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls-server
scope_sources:
  - id: kex-default-1400
    url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.0/changelogs/1.40.0.yaml
    title: Envoy 1.40.0 changelog
    published: 2026-10-13
    accessed: 2026-12-09
    quote: Added ``X25519MLKEM768`` (hybrid post-quantum key exchange) to the default ECDH curves for both upstream and downstream TLS connections (including FIPS builds).
  - id: kex-default-flag
    url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.0/changelogs/1.40.0.yaml
    title: Envoy 1.40.0 changelog
    published: 2026-10-13
    accessed: 2026-12-09
    quote: This can be disabled by setting the runtime flag ``envoy.reloadable_features.pqc_default_ecdh_curves`` to ``false``.
  - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto
    title: raw.githubusercontent.com/envoyproxy/envoy/v1.39.0/api/envoy/extensions/transport_sockets/tls/v3/common.proto
    published: null
    accessed: 2026-12-03
    quote: Only ML-KEM-1024 for key agreement.
    id: key-exchange-2
  - url: https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto
    title: Common TLS configuration (proto) — envoy 1.41.0-dev-c006d6 documentation
    published: null
    accessed: 2026-12-03
    quote: For handshake signatures, only ECDSA with P-384 and SHA-384, or RSA with SHA-384.
    id: signatures-1
scopes:
  - id: tls-server
    label: Envoy downstream TLS listener
    operation: tls
    plane: data
    applies_when: Envoy 1.40.0 or later with the default curve list (no explicit ecdh_curves) and the pqc_default_ecdh_curves runtime flag left on.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - kex-default-1400
      - kex-default-flag
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Envoy 1.40.0 puts X25519MLKEM768 first in the default ECDH curves for this leg, including FIPS builds; the peer must also offer it.
        basis: primary
        since_version: 1.40.0
        algorithm: X25519MLKEM768
        source_refs:
          - kex-default-1400
          - kex-default-flag
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: tls-client
    label: Envoy upstream TLS connection
    operation: tls
    plane: data
    applies_when: Envoy 1.40.0 or later with the default curve list (no explicit ecdh_curves) and the pqc_default_ecdh_curves runtime flag left on.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - kex-default-1400
      - kex-default-flag
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Envoy 1.40.0 puts X25519MLKEM768 first in the default ECDH curves for this leg, including FIPS builds; the peer must also offer it.
        basis: primary
        since_version: 1.40.0
        algorithm: X25519MLKEM768
        source_refs:
          - kex-default-1400
          - kex-default-flag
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
      - key-exchange-2
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: The explicit CNSA2_202603 policy selects pure ML-KEM-1024.
        basis: primary
        since_version: 1.39.0 (CNSA2_202603 profile)
        algorithm: ML-KEM-1024
        source_refs:
          - key-exchange-2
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

Envoy 1.40.0 and later offer X25519MLKEM768 hybrid key exchange by default on downstream and upstream TLS; PQ signatures remain unverified.
