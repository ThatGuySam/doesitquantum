---
schema_version: 1
id: "tls-1.2"
name: "TLS 1.2"
kind: "protocol"
ecosystem: "protocol"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Post-quantum key agreement is only defined for TLS 1.3."
  sources:
    - url: "https://github.com/ietf-wg-pquip/state-of-protocols-and-pqc"
      title: "IETF PQUIP: state of protocols and PQC (statuses checked 2026-11-10)"
      published: "2026-11-10"
      accessed: "2026-12-03"
    - url: "https://www.ncsc.gov.uk/blogs/post-quantum-updates-to-our-tls-guidance"
      title: "UK NCSC: post-quantum updates to our TLS guidance"
      published: "2026-10-15"
      accessed: "2026-12-03"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/ietf-wg-pquip/state-of-protocols-and-pqc"
      title: "IETF PQUIP: state of protocols and PQC (statuses checked 2026-11-10)"
      published: "2026-11-10"
      accessed: "2026-12-03"
summary: "Cannot be made post-quantum. Move to TLS 1.3."
last_verified: "2026-12-03"
confidence: "primary"
---

Cannot be made post-quantum. Move to TLS 1.3.
