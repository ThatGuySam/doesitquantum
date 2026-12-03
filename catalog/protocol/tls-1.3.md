---
schema_version: 1
id: "tls-1.3"
name: "TLS 1.3"
kind: "protocol"
ecosystem: "protocol"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "TLS 1.3 is not post-quantum by itself. A connection is protected only when both sides negotiate a hybrid group such as X25519MLKEM768 (RFC 10024). TLS 1.2 and older cannot do this at all."
  sources:
    - url: "https://github.com/ietf-wg-pquip/state-of-protocols-and-pqc"
      title: "IETF PQUIP: state of protocols and PQC (statuses checked 2026-11-10)"
      published: "2026-11-10"
      accessed: "2026-12-03"
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/"
      title: "Cloudflare: post-quantum interoperability matrix (lists this as supporting X25519MLKEM768)"
      published: "2026-06-24"
      accessed: "2026-12-03"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "ML-DSA in TLS 1.3 is in the RFC Editor queue, and no public certificate authority issues post-quantum certificates yet."
  sources:
    - url: "https://github.com/ietf-wg-pquip/state-of-protocols-and-pqc"
      title: "IETF PQUIP: state of protocols and PQC (statuses checked 2026-11-10)"
      published: "2026-11-10"
      accessed: "2026-12-03"
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "Let's Encrypt: a post-quantum future for Let's Encrypt"
      published: "2026-06-03"
      accessed: "2026-12-03"
      quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
summary: "Not post-quantum on its own: both sides must support a hybrid ML-KEM group, and certificates are still classical."
last_verified: "2026-12-03"
confidence: "primary"
---

Not post-quantum on its own: both sides must support a hybrid ML-KEM group, and certificates are still classical.
