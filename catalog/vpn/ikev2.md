---
schema_version: 3
description: IKEv2 negotiates keys and security settings for IPsec connections.
description_source: https://www.rfc-editor.org/rfc/rfc9370.txt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
headline_scope: ikev2
scope_sources:
  - url: https://www.rfc-editor.org/rfc/rfc9370.txt
    title: IETF RFC 9370
    published: null
    accessed: '2026-12-03'
    quote: allow multiple key exchanges to take place while computing a shared secret
    id: key-exchange-1
  - url: https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html
    title: strongSwan - strongSwan 6.0.0 Released
    published: '2024-12-03'
    accessed: '2026-12-03'
    quote: supports ML-KEM
    id: key-exchange-2
  - url: https://www.ietf.org/archive/id/draft-ietf-ipsecme-ikev2-pqc-auth-12.html
    title: Signature Authentication in the Internet Key Exchange Version 2 (IKEv2) using PQC
    published: null
    accessed: '2026-12-03'
    quote: Stateless Hash-Based Digital Signatures (SLH-DSA), can be employed as authentication methods within the IKEv2 protocol
    id: signatures-1
scopes:
  - id: ikev2
    label: IKEv2 with an additional ML-KEM exchange
    operation: ikev2
    plane: data
    applies_when: Two IKEv2 gateways configured to use compatible additional key exchanges and ML-KEM.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-opt-in
        note: RFC 9370 permits additional exchanges and RFC 8784 separately permits preshared keys.
        basis: primary
        since_version: null
        algorithm: ML-KEM with classical KE
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Select compatible additional key exchanges at both VPN gateways.
