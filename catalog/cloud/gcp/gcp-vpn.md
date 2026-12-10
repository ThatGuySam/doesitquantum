---
schema_version: 3
description: Cloud VPN connects private networks to Google Cloud over IPsec.
description_source: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-09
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
  status: pq-opt-in
  since_version: gcloud 595.0.0 (preview)
  algorithm: ML-KEM-768 / ML-KEM-1024
  note: gcloud 595.0.0 adds preview flags for extra ML-KEM key exchanges when creating Cloud VPN tunnels. The preview needs setup on both IKE peers.
  sources:
    - url: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/supported-ike-ciphers
      title: Supported IKE ciphers | Cloud VPN | Google Cloud Documentation
      published: null
      accessed: 2026-12-03
      quote: Group-14 modp-2048-224 modp-2048-256 Group-5 Group-15 Group-16 Group-18 Group-2 modp-1024-160 Group-19 Group-20 Group-21 Group-31
    - url: https://docs.cloud.google.com/sdk/gcloud/reference/preview/compute/vpn-tunnels/create
      title: gcloud preview compute vpn-tunnels create | Google Cloud SDK
      published: null
      accessed: 2026-12-09
      quote: Valid mechanisms are KE_NONE, ML_KEM_768, and ML_KEM_1024.
    - url: https://docs.cloud.google.com/sdk/docs/release-notes
      title: Google Cloud CLI release notes
      published: 2026-12-08
      accessed: 2026-12-09
      quote: to configure Post-Quantum Cryptography (PQC) key exchanges for IKE Phase 1 and Phase 2.
  requires:
    - preview
    - flag
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Use the product’s supported IKE group table when checking a Cloud VPN tunnel."
last_verified: "2026-12-09"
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
    accessed: 2026-12-03
    quote: Group-14 modp-2048-224 modp-2048-256 Group-5 Group-15 Group-16 Group-18 Group-2 modp-1024-160 Group-19 Group-20 Group-21 Group-31
    id: key-exchange-1
  - url: https://docs.cloud.google.com/sdk/gcloud/reference/preview/compute/vpn-tunnels/create
    title: gcloud preview compute vpn-tunnels create | Google Cloud SDK
    published: null
    accessed: 2026-12-09
    quote: Valid mechanisms are KE_NONE, ML_KEM_768, and ML_KEM_1024.
    id: gcloud-pqc-preview-1
  - url: https://docs.cloud.google.com/sdk/docs/release-notes
    title: Google Cloud CLI release notes
    published: 2026-12-08
    accessed: 2026-12-09
    quote: to configure Post-Quantum Cryptography (PQC) key exchanges for IKE Phase 1 and Phase 2.
    id: gcloud-pqc-preview-2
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
      - gcloud-pqc-preview-1
      - gcloud-pqc-preview-2
    claims:
      - role: peer
        capability: key_exchange
        status: pq-opt-in
        note: gcloud 595.0.0 adds preview flags for extra ML-KEM key exchanges when creating Cloud VPN tunnels. The preview needs setup on both IKE peers.
        basis: primary
        since_version: gcloud 595.0.0 (preview)
        algorithm: ML-KEM-768 / ML-KEM-1024
        source_refs:
          - gcloud-pqc-preview-1
          - gcloud-pqc-preview-2
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use the product’s supported IKE group table when checking a Cloud VPN tunnel.
