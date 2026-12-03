---
schema_version: 1
id: does-it-quantum-cli
name: Does It Quantum CLI
kind: software
ecosystem: tool
vendor: Does It Quantum
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The CLI uses Bun TCP sockets for its TLS and SSH probes. It reads the server's initial reply and stops.
  sources:
    - url: https://github.com/ThatGuySam/doesitquantum/blob/08444d3462a9447040e55a648e8e9022059db378/packages/cli/README.md#what-the-probes-measure
      title: Does It Quantum CLI · What the probes measure
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "The CLI does not perform key exchange or verify signatures."
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The CLI stops before TLS certificate authentication or SSH host-key verification.
  sources:
    - url: https://github.com/ThatGuySam/doesitquantum/blob/08444d3462a9447040e55a648e8e9022059db378/packages/cli/README.md#what-the-probes-measure
      title: Does It Quantum CLI · What the probes measure
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "The CLI does not perform key exchange or verify signatures."
summary: The CLI scans local files and can observe the algorithms a named server supports through Bun's TCP sockets. Both public-key capabilities are outside the probe's scope.
last_verified: "2026-12-03"
confidence: primary
---
The CLI uses the local Markdown catalog to interpret dependency manifests.
Its optional TLS and SSH probes read early protocol replies through Bun's
TCP sockets and stop before cryptographic key exchange and authentication.
