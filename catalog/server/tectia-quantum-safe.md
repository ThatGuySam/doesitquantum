---
schema_version: 1
id: "tectia-quantum-safe"
name: "Tectia SSH Server (Quantum Safe Edition)"
kind: "server"
ecosystem: "server"
vendor: "SSH Communications Security"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "6.6"
  algorithm: "Hybrid ECDH with a post-quantum KEM"
  note: "The Quantum Safe Edition license is required. Older custom configurations can retain their previous preferences. The SSH client must also support and prefer a shared hybrid option."
  sources:
    - url: "https://www.ssh.com/tectia-server-product-update"
      title: "Tectia SSH Server product updates"
      published: null
      accessed: "2026-12-03"
      quote: "enabled by default when Tectia Quantum Safe Edition license is installed:"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "New Tectia Quantum Safe Edition server installations enable hybrid SSH key exchange for clients that prefer a compatible hybrid algorithm."
last_verified: "2026-12-03"
confidence: "primary"
---

New Tectia Quantum Safe Edition server installations enable hybrid SSH key exchange for clients that prefer a compatible hybrid algorithm.
