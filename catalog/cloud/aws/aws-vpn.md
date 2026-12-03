---
schema_version: 1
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
---

Set an additional ML-KEM exchange in each tunnel and configure a compatible peer.

## Official statements

- [Configure tunnel options for AWS Site-to-Site VPN - AWS Site-to-Site VPN](<https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html>) · read 2026-12-03
