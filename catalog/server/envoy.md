---
schema_version: 1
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
---

Inspect the TLS context on each listener and upstream cluster.
