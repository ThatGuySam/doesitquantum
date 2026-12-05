---
schema_version: 3
description: Cloud VPN connects private networks to Google Cloud over IPsec.
description_source: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-vpn"
name: "Cloud VPN IKE groups"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "Classical DH / ECDH"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers"
      title: "Supported IKE ciphers | Cloud VPN | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Group-14 modp-2048-224 modp-2048-256 Group-5 Group-15 Group-16 Group-18 Group-2 modp-1024-160 Group-19 Group-20 Group-21 Group-31"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Use the product’s supported IKE group table when checking a Cloud VPN tunnel."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers"
docs_title: "Supported IKE ciphers | Cloud VPN | Google Cloud Documentation"
how_to_check: "Use the product’s supported IKE group table when checking a Cloud VPN tunnel."
headline_scope: ikev2
scope_sources:
- url: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers
  title: Supported IKE ciphers | Cloud VPN | Google Cloud Documentation
  published: null
  accessed: '2026-12-03'
  quote: Group-14 modp-2048-224 modp-2048-256 Group-5 Group-15 Group-16 Group-18 Group-2 modp-1024-160 Group-19 Group-20 Group-21 Group-31
  id: key-exchange-1
scopes:
- id: ikev2
  label: Cloud VPN IKE key exchange
  operation: ikev2
  plane: data
  applies_when: Use the product’s supported IKE group table when checking a Cloud VPN tunnel.
  roles:
  - peer
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  claims:
  - role: peer
    capability: key_exchange
    status: not-pq
    note: Use the product’s supported IKE group table when checking a Cloud VPN tunnel.
    basis: primary
    since_version: null
    algorithm: Classical DH / ECDH
    source_refs:
    - key-exchange-1
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
---

Use the product’s supported IKE group table when checking a Cloud VPN tunnel.
