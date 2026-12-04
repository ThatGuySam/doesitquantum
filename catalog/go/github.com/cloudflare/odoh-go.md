---
schema_version: 1
id: "github.com/cloudflare/odoh-go"
name: "github.com/cloudflare/odoh-go"
kind: "package"
ecosystem: "go"
vendor: "cloudflare"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "DHKEM(X25519)"
  note: "The v1.0.0 Oblivious DoH default HPKE suite uses classical X25519. This rating is for the package's default ODoH encryption."
  sources:
    - url: "https://raw.githubusercontent.com/cloudflare/odoh-go/v1.0.0/odoh.go"
      title: "ODoH Go 1.0.0 default HPKE suite"
      published: null
      accessed: "2026-12-03"
      quote: "ODOH_DEFAULT_KEMID hpke.KEMID = hpke.DHKEM_X25519"
    - url: "https://raw.githubusercontent.com/cloudflare/odoh-go/v1.0.0/odoh.go"
      title: "ODoH Go 1.0.0 default key construction"
      published: null
      accessed: "2026-12-03"
      quote: "return CreateKeyPairFromSeed(ODOH_DEFAULT_KEMID, ODOH_DEFAULT_KDFID, ODOH_DEFAULT_AEADID, seed)"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/cloudflare/odoh-go"
      title: "cloudflare/odoh-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Oblivious DoH library in Go"
summary: "Check ODoH HPKE encryption where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Check ODoH HPKE encryption where this dependency is used.
