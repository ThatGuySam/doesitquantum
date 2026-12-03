---
schema_version: 1
id: "tectia-quantum-safe-client"
name: "Tectia SSH Client (Quantum Safe Edition)"
kind: "app"
ecosystem: "tool"
vendor: "SSH Communications Security"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "6.6 series"
  algorithm: "Hybrid ML-KEM, FrodoKEM, NTRU Prime or Kyber with ECDH"
  note: "The vendor’s 6.6 manual lists the order for new configurations. A license is required. Review explicit key-exchange lists carried forward from older installations."
  sources:
    - url: "https://docs.ssh.com/manuals/client-user/66/csc-algorithms-kexs.html"
      title: "Tectia Client: Key-Exchange Algorithms"
      published: null
      accessed: "2026-12-03"
      quote: "Default KEXs (in order of client-side preference)"
    - url: "https://docs.ssh.com/manuals/client-user/70/client-planinstall.html"
      title: "Preparing for Installation"
      published: null
      accessed: "2026-12-03"
      quote: "Hybrid Key Exchange algorithms, that require the Tectia Quantum Safe Edition license"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "The Quantum Safe Edition client ranks hybrid exchanges ahead of classical ones for SSH and SFTP connections to a compatible server."
last_verified: "2026-12-03"
confidence: "primary"
---

The Quantum Safe Edition client ranks hybrid exchanges ahead of classical ones for SSH and SFTP connections to a compatible server.
