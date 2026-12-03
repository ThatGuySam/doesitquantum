---
schema_version: 1
id: "google.golang.org/grpc"
name: "google.golang.org/grpc"
kind: "package"
ecosystem: "go"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Configure gRPC TLS credentials. With Go 1.24 or later, the default crypto/tls groups include the hybrid unless they have been overridden."
  sources:
    - url: "https://pkg.go.dev/google.golang.org/grpc/credentials"
      title: "gRPC Go transport credentials"
      published: null
      accessed: "2026-12-03"
      quote: "NewTLS uses c to construct a TransportCredentials based on TLS."
    - url: "https://pkg.go.dev/crypto/tls"
      title: "Go crypto/tls documentation"
      published: null
      accessed: "2026-12-03"
      quote: "From Go 1.24, the default includes the [X25519MLKEM768] hybrid"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The configured Go TLS credentials and peer determine the authentication scheme."
  sources:
    - url: "https://pkg.go.dev/google.golang.org/grpc/credentials"
      title: "gRPC Go transport credentials"
      published: null
      accessed: "2026-12-03"
      quote: "NewTLS uses c to construct a TransportCredentials based on TLS."
summary: "Check Go crypto/tls or configured transport credentials for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check Go crypto/tls or configured transport credentials for the effective algorithms.
