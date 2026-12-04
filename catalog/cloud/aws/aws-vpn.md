---
schema_version: 2
id: "aws-vpn"
name: "Site-to-Site VPN (IKEv2)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2026-11-19"
  algorithm: "DH + ML-KEM-512/768/1024"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html"
      title: "Configure tunnel options for AWS Site-to-Site VPN - AWS Site-to-Site VPN"
      published: null
      accessed: "2026-12-03"
      quote: "Site-to-Site VPN supports hybrid post-quantum key exchange for IKEv2 tunnels."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Set an additional ML-KEM exchange in each tunnel and configure a compatible peer."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html"
docs_title: "Provider documentation"
how_to_check: "Set an additional ML-KEM exchange in each tunnel and configure a compatible peer."
effective: "2026-11-19"
statements:
  - url: "https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html"
    title: "Configure tunnel options for AWS Site-to-Site VPN - AWS Site-to-Site VPN"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Site-to-Site VPN supports hybrid post-quantum key exchange for IKEv2 tunnels."
headline_scope: ikev2
scope_sources:
- url: https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html
  title: Configure tunnel options for AWS Site-to-Site VPN - AWS Site-to-Site VPN
  published: null
  accessed: '2026-12-03'
  quote: Site-to-Site VPN supports hybrid post-quantum key exchange for IKEv2 tunnels.
  id: key-exchange-1
scopes:
- id: ikev2
  label: Site-to-Site VPN IKEv2 tunnel
  operation: ikev2
  plane: data
  applies_when: An AWS-managed tunnel with an additional ML-KEM exchange configured and a compatible customer gateway.
  roles:
  - peer
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  claims:
  - role: peer
    capability: key_exchange
    status: pq-opt-in
    note: An AWS-managed tunnel with an additional ML-KEM exchange configured and a compatible customer gateway.
    basis: primary
    since_version: '2026-11-19'
    algorithm: DH + ML-KEM-512/768/1024
    source_refs:
    - key-exchange-1
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
---

Set an additional ML-KEM exchange in each tunnel and configure a compatible peer.

## Official statements

- [Configure tunnel options for AWS Site-to-Site VPN - AWS Site-to-Site VPN](<https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html>) · read 2026-12-03
