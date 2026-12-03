---
schema_version: 1
id: "go-crypto-tls"
name: "Go crypto/tls"
kind: "software"
ecosystem: "go"
vendor: "Go Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.23"
  algorithm: "X25519Kyber768Draft00, then X25519MLKEM768"
  note: "1.22 defaults were classical, 1.23 preferred draft Kyber, 1.24 replaced it with ML-KEM, and 1.26 added two NIST-curve hybrids."
  sources:
    - url: "https://raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go"
      title: "raw.githubusercontent.com/golang/go/go1.22.0/src/crypto/tls/common.go"
      published: null
      accessed: "2026-12-03"
      quote: "var defaultCurvePreferences = []CurveID{X25519, CurveP256, CurveP384, CurveP521}"
    - url: "https://go.dev/doc/go1.23"
      title: "Go 1.23 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "X25519Kyber768Draft00 is now enabled by default"
    - url: "https://go.dev/doc/go1.24"
      title: "Go 1.24 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "X25519MLKEM768 key exchange mechanism is now supported and is enabled by default"
    - url: "https://go.dev/doc/go1.26"
      title: "Go 1.26 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key exchanges are now enabled by default."
signatures:
  status: "pq-opt-in"
  since_version: "1.27"
  algorithm: "ML-DSA"
  note: "TLS 1.3 authentication requires a compatible certificate."
  sources:
    - url: "https://go.dev/doc/go1.27"
      title: "Go 1.27 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
summary: "Check CurvePreferences, GODEBUG and the Go version embedded in the binary."
last_verified: "2026-12-03"
confidence: "primary"
---

Check CurvePreferences, GODEBUG and the Go version embedded in the binary.
