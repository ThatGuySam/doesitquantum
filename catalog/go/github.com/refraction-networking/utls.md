---
schema_version: 1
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
---

Check the recorded algorithm, minimum version and provider for the feature you use.
