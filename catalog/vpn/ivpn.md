---
schema_version: 1
id: "ivpn"
name: "IVPN (WireGuard)"
kind: "app"
ecosystem: "vpn"
vendor: "IVPN"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Kyber-1024 (mobile), Kyber-1024 + Classic McEliece (desktop)"
  note: "Look under WireGuard key information on desktop or WireGuard details on mobile. The claim covers the tunnel from the IVPN app to its server."
  sources:
    - url: "https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/"
      title: "Quantum Resistance FAQ"
      published: null
      accessed: "2026-12-03"
      quote: "all IVPN apps provide quantum-resistant WireGuard connections enabled by default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "The official IVPN apps automatically exchange a post-quantum preshared key for WireGuard tunnels to IVPN servers."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.ivpn.net"
statements:
  - url: "https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/"
    title: "Quantum Resistance FAQ - IVPN Help"
    publisher: "IVPN"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Yes, all IVPN apps provide quantum-resistant WireGuard connections enabled by default."
---

The official IVPN apps automatically exchange a post-quantum preshared key for WireGuard tunnels to IVPN servers.

## Official statements

- [Quantum Resistance FAQ - IVPN Help](<https://www.ivpn.net/knowledgebase/general/quantum-resistance-faq/>) · read 2026-12-03
