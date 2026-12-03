---
schema_version: 1
id: "cloudflare-warp"
name: "Cloudflare One Client (WARP) MASQUE tunnel"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "MASQUE"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/"
      title: "Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "using TLS 1.3 with hybrid ML-KEM."
    - url: "https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/"
      title: "Device client settings · Cloudflare One docs"
      published: null
      accessed: "2026-12-03"
      quote: "MASQUE: (default) Establishes an HTTP/3 connection to Cloudflare."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Signatures Not yet"
summary: "Use the MASQUE device tunnel and check for profiles pinned to WireGuard."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Cloudflare supplies MASQUE support. The customer manages device profiles and the selected tunnel protocol."
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/"
docs_title: "Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs"
how_to_check: "Use the MASQUE device tunnel and check for profiles pinned to WireGuard."
effective: "MASQUE"
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/"
    title: "Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "The Cloudflare One Client uses the MASQUE protocol to connect from the device to Cloudflare's global network, using TLS 1.3 with hybrid ML-KEM."
---

Use the MASQUE device tunnel and check for profiles pinned to WireGuard.

## Official statements

- [Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/>) · read 2026-12-03
