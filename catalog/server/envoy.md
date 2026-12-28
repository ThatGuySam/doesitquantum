---
schema_version: 3
description: Envoy is a proxy for traffic between services and at the network edge.
description_source: https://github.com/envoyproxy/envoy
latest_known_version: v1.40.2
latest_known_version_source: https://api.github.com/repos/envoyproxy/envoy/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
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
  status: pq-opt-in
  requires: [setting]
  since_version: null
  algorithm: ML-DSA (downstream signer)
  note: Envoy 1.40.2 pins BoringSSL 0.20260929.0 for the ordinary build. Its TLS signer includes ML-DSA, so an operator can select it with an ML-DSA server credential and a capable client. The linked default verifier list is classical and the CNSA2_202603 profile restricts handshake signatures to classical ECDSA or RSA. This assesses non-FIPS downstream signing. The FIPS loader restricts the certificate key type to RSA or ECDSA.
  sources:
    - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/MODULE.bazel
      title: Envoy 1.40.2 Bazel dependencies
      published: null
      accessed: 2026-12-11
      quote: bazel_dep(name = "boringssl", version = "0.20260929.0")
    - url: "https://raw.githubusercontent.com/google/boringssl/0.20260929.0/ssl/extensions.cc"
      title: "BoringSSL 0.20260929.0 TLS signing preferences"
      published: null
      accessed: "2026-12-28"
      quote: "static const uint16_t kSignSignatureAlgorithms[] = { // List our preferred algorithms first. SSL_SIGN_ML_DSA_44, SSL_SIGN_ML_DSA_65, SSL_SIGN_ML_DSA_87,"
    - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/api/envoy/extensions/transport_sockets/tls/v3/common.proto
      title: Envoy 1.40.2 TLS parameters
      published: null
      accessed: 2026-12-11
      quote: If not specified, the default signature algorithms defined by BoringSSL will be used.
    - url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/source/common/tls/context_impl.cc
      title: Envoy 1.40.2 TLS private-key loading
      published: null
      accessed: 2026-12-11
      quote: SSL_CTX_use_PrivateKey(ssl_ctx_.get(), pkey.get())
    - url: "https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/api/envoy/extensions/transport_sockets/tls/v3/common.proto"
      title: "Envoy 1.40.2 TLS certificate configuration"
      published: null
      accessed: "2026-12-28"
      quote: "config.core.v3.DataSource certificate_chain = 1;"
summary: Envoy 1.40.0+ offers hybrid X25519MLKEM768 by default for upstream and downstream TLS. Envoy 1.40.2’s non-FIPS build can sign downstream with ML-DSA when configured with a matching server credential and compatible client.
last_verified: 2026-12-11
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
  - id: search-signatures-1
    url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/MODULE.bazel
    title: Envoy 1.40.2 Bazel dependencies
    published: null
    accessed: 2026-12-11
    quote: bazel_dep(name = "boringssl", version = "0.20260929.0")
  - id: search-signatures-2
    url: "https://raw.githubusercontent.com/google/boringssl/0.20260929.0/ssl/extensions.cc"
    title: "BoringSSL 0.20260929.0 TLS signing preferences"
    published: null
    accessed: "2026-12-28"
    quote: "static const uint16_t kSignSignatureAlgorithms[] = { // List our preferred algorithms first. SSL_SIGN_ML_DSA_44, SSL_SIGN_ML_DSA_65, SSL_SIGN_ML_DSA_87,"
  - id: search-signatures-3
    url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/api/envoy/extensions/transport_sockets/tls/v3/common.proto
    title: Envoy 1.40.2 TLS parameters
    published: null
    accessed: 2026-12-11
    quote: If not specified, the default signature algorithms defined by BoringSSL will be used.
  - id: search-signatures-4
    url: https://raw.githubusercontent.com/envoyproxy/envoy/v1.40.2/source/common/tls/context_impl.cc
    title: Envoy 1.40.2 TLS private-key loading
    published: null
    accessed: 2026-12-11
    quote: SSL_CTX_use_PrivateKey(ssl_ctx_.get(), pkey.get())
scopes:
  - id: tls-server
    label: Envoy upstream and downstream TLS
    operation: tls
    plane: data
    applies_when: Envoy 1.40.0 or later with the default curve list (no explicit ecdh_curves) and the pqc_default_ecdh_curves runtime flag left on.
    roles:
      - client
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
  - id: mldsa-listener
    label: Envoy downstream TLS with ML-DSA credential
    operation: tls
    plane: data
    roles:
      - server
    applies_when: Requires a configured ML-DSA server credential and a client that verifies it. Scope is the ordinary BoringSSL build.
    role_coverage: complete
    role_source_refs:
      - search-signatures-1
      - search-signatures-2
      - search-signatures-3
      - search-signatures-4
    claims:
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Requires a configured ML-DSA server credential and a client that verifies it. Scope is the ordinary BoringSSL build.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
          - search-signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Envoy 1.40.0+ offers hybrid X25519MLKEM768 by default for upstream and downstream TLS. Envoy 1.40.2’s non-FIPS build can sign downstream with ML-DSA when configured with a matching server credential and compatible client.
