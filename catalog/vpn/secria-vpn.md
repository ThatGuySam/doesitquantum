---
schema_version: 1
id: "secria-vpn"
name: "Secria VPN"
kind: "app"
ecosystem: "vpn"
vendor: "Secria"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "ML-KEM-1024 + WireGuard"
  note: "The rating covers the VPN client’s tunnel to the provider. Secria documents clients for iOS, Android, Windows, macOS and Linux."
  sources:
    - url: "https://secria.me/faq/"
      title: "Secria FAQ"
      published: null
      accessed: "2026-12-03"
      quote: "For the VPN, WireGuard gets an ML-KEM-1024 key on every connection."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The provider documents signatures for inter-server connections and release files. A post-quantum signature for the client-to-relay handshake is unconfirmed."
  sources: []
summary: "Secria reports that each connection from its VPN app adds a fresh post-quantum secret to the WireGuard tunnel."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "secria.me"
statements:
  - url: "https://secria.me/faq/"
    title: "Secria FAQ: Mail, VPN, Workspace and privacy answers"
    publisher: "Secria"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "For the VPN, WireGuard gets an ML-KEM-1024 key on every connection."
---

Secria reports that each connection from its VPN app adds a fresh post-quantum secret to the WireGuard tunnel.

## Official statements

- [Secria FAQ: Mail, VPN, Workspace and privacy answers](<https://secria.me/faq/>) · read 2026-12-03
