---
schema_version: 1
id: "signal"
name: "Signal"
kind: "app"
ecosystem: "messaging"
vendor: "Signal"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "PQXDH + SPQR"
  note: "Automatic; nothing to configure. Sessions fall back until both sides have updated."
  sources:
    - url: "https://signal.org/blog/spqr/"
      title: "Signal: Signal Protocol and Post-Quantum Ratchets"
      published: "2025-10-02"
      accessed: "2026-12-03"
      quote: "when it comes to your experience using the app, nothing changes"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: "Messages use hybrid post-quantum key agreement automatically."
last_verified: "2026-12-03"
confidence: "primary"
---

Messages use hybrid post-quantum key agreement automatically.
