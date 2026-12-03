---
schema_version: 1
id: "expressvpn"
name: "ExpressVPN (Lightway and WireGuard)"
kind: "app"
ecosystem: "vpn"
vendor: "ExpressVPN"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Hybrid ML-KEM"
  note: "Install the official app and select Lightway or WireGuard for predictable coverage. Automatic can choose another protocol. OpenVPN and manual configurations are outside this rating."
  sources:
    - url: "https://www.expressvpn.com/product-features/quantum-resistant-encryption"
      title: "What is quantum-resistant encryption?"
      published: null
      accessed: "2026-12-03"
      quote: "ExpressVPN’s Lightway and WireGuard protocols use post-quantum key exchange by default"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "ExpressVPN uses hybrid key exchange for device-to-server tunnels made with its Lightway and WireGuard implementations."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.expressvpn.com"
statements:
  - url: "https://www.expressvpn.com/product-features/quantum-resistant-encryption"
    title: "What is quantum-resistant encryption? How ExpressVPN uses it"
    publisher: "ExpressVPN"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Lightway includes post-quantum protection by default in both its User Datagram Protocol (UDP) and Transmission Control Protocol (TCP) modes, so there’s no separate setting to turn on."
---

ExpressVPN uses hybrid key exchange for device-to-server tunnels made with its Lightway and WireGuard implementations.

ExpressVPN documents both protocols on Windows, macOS, Linux, Android and iOS. Its platform guide also lists Lightway for supported routers and WireGuard on Apple TV.

## Official statements

- [What is quantum-resistant encryption? How ExpressVPN uses it](<https://www.expressvpn.com/product-features/quantum-resistant-encryption>) · read 2026-12-03
