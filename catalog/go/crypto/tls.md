---
schema_version: 1
id: "crypto/tls"
name: "crypto/tls"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.24"
  algorithm: "X25519MLKEM768"
  note: "The default applies with a compatible peer and nil CurvePreferences."
  sources:
    - url: "https://go.dev/doc/go1.24#crypto/tls"
      title: "go.dev · crypto/tls"
      published: null
      accessed: "2026-12-03"
      quote: "exchange mechanism is now supported and is enabled by default when"
signatures:
  status: "pq-opt-in"
  since_version: "1.27"
  algorithm: "ML-DSA-44, ML-DSA-65 and ML-DSA-87"
  note: "Go supports ML-DSA in TLS 1.3. Authentication requires configuring an ML-DSA certificate and its trust path."
  sources:
    - url: "https://go.dev/doc/go1.27#crypto_mldsa"
      title: "go.dev · crypto_mldsa"
      published: null
      accessed: "2026-12-03"
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
    - url: "https://go.dev/src/crypto/tls/defaults.go"
      title: "go.dev · defaults.go"
      published: null
      accessed: "2026-12-03"
      quote: "defaultSupportedSignatureAlgorithms returns the signature and hash algorithms"
    - url: "https://pkg.go.dev/crypto/tls"
      title: "Go crypto/tls Config"
      published: null
      accessed: "2026-12-03"
      quote: "Server configurations must set one of Certificates"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
