---
schema_version: 1
id: "dnssec"
name: "DNSSEC"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "DNSSEC authenticates DNS records."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc4033.txt"
      title: "IETF RFC 4033"
      published: null
      accessed: "2026-12-03"
      quote: "These extensions do not provide confidentiality."
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA-44"
  note: "IANA algorithm 18 is optional for signers and validators."
  sources:
    - url: "https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.txt"
      title: "www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.txt"
      published: null
      accessed: "2026-12-03"
      quote: "18 ML-DSA-44 MLDSA44 Y * MAY MAY MAY MAY"
summary: "Verify the zone algorithm and the validating resolver’s support."
last_verified: "2026-12-03"
confidence: "primary"
---

Verify the zone algorithm and the validating resolver’s support.
