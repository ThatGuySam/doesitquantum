---
schema_version: 3
description: The Does It Quantum CLI checks package manifests and reports cryptographic support.
description_source: https://github.com/ThatGuySam/doesitquantum/blob/08444d3462a9447040e55a648e8e9022059db378/packages/cli/README.md#what-the-probes-measure
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The command-line tool opens TCP connections to inspect server offers.
aliases: []
id: does-it-quantum-cli
name: Does It Quantum CLI
kind: software
ecosystem: tool
vendor: Does It Quantum
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: The CLI uses Bun TCP sockets for its TLS and SSH probes. It reads the server's initial reply and stops.
  sources:
    - url: https://github.com/ThatGuySam/doesitquantum/blob/08444d3462a9447040e55a648e8e9022059db378/packages/cli/README.md#what-the-probes-measure
      title: Does It Quantum CLI · What the probes measure
      published: 2026-12-03
      accessed: 2026-12-03
      quote: The CLI does not perform key exchange or verify signatures.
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
headline_scope: inspection
scope_sources:
  - url: https://github.com/ThatGuySam/doesitquantum/blob/08444d3462a9447040e55a648e8e9022059db378/packages/cli/README.md#what-the-probes-measure
    title: Does It Quantum CLI · What the probes measure
    published: '2026-12-03'
    accessed: '2026-12-03'
    quote: The CLI does not perform key exchange or verify signatures.
    id: key-exchange-1
  - url: https://github.com/ThatGuySam/doesitquantum/blob/08444d3462a9447040e55a648e8e9022059db378/packages/cli/README.md#what-the-probes-measure
    title: Does It Quantum CLI · What the probes measure
    published: '2026-12-03'
    accessed: '2026-12-03'
    quote: The CLI does not perform key exchange or verify signatures.
    id: signatures-1
scopes:
  - id: inspection
    label: Local catalog and wire-offer inspection
    operation: inspection
    plane: data
    applies_when: The CLI scans local files and can observe the algorithms a named server supports through Bun's TCP sockets. Both public-key capabilities
      are outside the probe's scope.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures:
        status: none
        note: The inspected CLI does not perform a key exchange or signature verification itself.
        source_refs:
          - key-exchange-1
    requirements: []
---
The CLI uses the local Markdown catalog to interpret dependency manifests.
Its optional TLS and SSH probes read early protocol replies through Bun's
TCP sockets and stop before cryptographic key exchange and authentication.
