---
schema_version: 1
id: "github.com/crewjam/saml"
name: "github.com/crewjam/saml"
kind: "package"
ecosystem: "go"
vendor: "crewjam"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The encrypted assertion path uses RSA-OAEP key transport."
  sources:
    - url: "https://raw.githubusercontent.com/crewjam/saml/main/service_provider.go"
      title: "raw.githubusercontent.com · service_provider.go"
      published: null
      accessed: "2026-12-03"
      quote: "RSA-OAEP-MGF1P with a SHA-1 digest"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check SAML XML signatures."
  sources:
    - url: "https://github.com/crewjam/saml"
      title: "crewjam/saml repository description"
      published: null
      accessed: "2026-12-03"
      quote: "SAML library for go"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
