---
schema_version: 3
description: Cloudflare connects private networks over IPsec using IKEv2.
description_source: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare-ipsec"
name: "IPsec private connectivity (IKEv2)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-KEM-768/1024 + DH group 20"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/"
      title: "Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "supports post-quantum key agreement with compatible third-party network devices using standard IKEv2"
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/docs/cloudflare-wan/reference/gre-ipsec-tunnels.mdx"
      title: "Cloudflare WAN IKEv2 router settings"
      published: null
      accessed: "2026-12-28"
      quote: "When configuring the first Additional Key Exchange, use the IANA-assigned Transform ID `36` for ML-KEM-768, or Transform ID `37` for ML-KEM-1024."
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
summary: "Configure compatible IKEv2 proposals at the branch connector and Cloudflare."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Cloudflare operates its endpoint. A compatible third-party VPN device must be configured by the customer."
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/"
docs_title: "Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs"
how_to_check: "Configure compatible IKEv2 proposals at the branch connector and Cloudflare."
statement_hosts:
  - "blog.cloudflare.com"
statements:
  - url: "https://blog.cloudflare.com/post-quantum-ipsec/"
    title: "Post-quantum encryption for Cloudflare IPsec is generally available"
    publisher: "Cloudflare"
    published: "2026-04-30"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "To advance that goal, we’ve made post-quantum encryption in Cloudflare IPsec generally available."
headline_scope: ikev2
scope_sources:
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/
    title: Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: supports post-quantum key agreement with compatible third-party network devices using standard IKEv2
    id: key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: Signatures Not yet
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/docs/cloudflare-wan/reference/gre-ipsec-tunnels.mdx"
    title: "Cloudflare WAN IKEv2 router settings"
    published: null
    accessed: "2026-12-28"
    quote: "When configuring the first Additional Key Exchange, use the IANA-assigned Transform ID `36` for ML-KEM-768, or Transform ID `37` for ML-KEM-1024."
scopes:
  - id: ikev2
    label: Third-party IPsec IKEv2 tunnel
    operation: ikev2
    plane: data
    applies_when: A Cloudflare IPsec tunnel to a compatible branch device with compatible IKEv2 proposals configured.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-opt-in
        note: A Cloudflare IPsec tunnel to a compatible branch device with compatible IKEv2 proposals configured.
        basis: primary
        since_version: null
        algorithm: ML-KEM-768/1024 + DH group 20
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: peer
        capability: signatures
        status: not-pq
        note: A Cloudflare IPsec tunnel to a compatible branch device with compatible IKEv2 proposals configured.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Configure compatible IKEv2 proposals at the branch connector and Cloudflare.

## Official statements

- [Post-quantum encryption for Cloudflare IPsec is generally available](<https://blog.cloudflare.com/post-quantum-ipsec/>) · 2026-04-30
