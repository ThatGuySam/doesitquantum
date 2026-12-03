---
schema_version: 1
id: "ikev2"
name: "IPsec / IKEv2"
kind: "protocol"
ecosystem: "vpn"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM with classical KE"
  note: "RFC 9370 permits additional exchanges and RFC 8784 separately permits preshared keys."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9370.txt"
      title: "IETF RFC 9370"
      published: null
      accessed: "2026-12-03"
      quote: "allow multiple key exchanges to take place while computing a shared secret"
    - url: "https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html"
      title: "strongSwan - strongSwan 6.0.0 Released"
      published: "2024-12-03"
      accessed: "2026-12-03"
      quote: "supports ML-KEM"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "An IETF draft defines ML-DSA and SLH-DSA authentication; a stable interoperable implementation was not established."
  sources:
    - url: "https://www.ietf.org/archive/id/draft-ietf-ipsecme-ikev2-pqc-auth-12.html"
      title: "Signature Authentication in the Internet Key Exchange Version 2 (IKEv2) using PQC"
      published: null
      accessed: "2026-12-03"
      quote: "Stateless Hash-Based Digital Signatures (SLH-DSA), can be employed as authentication methods within the IKEv2 protocol"
summary: "Select compatible additional key exchanges at both VPN gateways."
last_verified: "2026-12-03"
confidence: "primary"
---

Select compatible additional key exchanges at both VPN gateways.
