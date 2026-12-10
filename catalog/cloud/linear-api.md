---
schema_version: 3
id: linear-api
name: Linear GraphQL API TLS
kind: cloud-service
ecosystem: cloud
vendor: Linear
parent: null
uses_public_key_crypto: "yes"
description: Linear's public GraphQL API allows clients to read and write Linear data.
description_source: https://linear.app/developers/graphql#endpoint
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: "2026-12-05"
applicability:
  value: applicable
  reason_code: direct
  reason: The documented public GraphQL endpoint uses HTTPS.
aliases: []
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: "TLS 1.3 sample at api.linear.app:443 at 2026-12-10T14:53:59Z. Negotiated TLS1.3 group: X25519MLKEM768. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
  sources:
    - url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
      title: API Tracker by Apideck · 2026-12-05 CSV
      published: 2026-12-05
      accessed: 2026-12-05
      quote: 289,Linear,linear-app,api.linear.app,ready,TLSv1.3,X25519MLKEM768,ECDSA P-256,,2026-12-05
    - url: https://api.linear.app/
      title: api.linear.app:443 · hostname-verified TLS sample
      published: null
      accessed: 2026-12-10
      quote: "Negotiated TLS1.3 group: X25519MLKEM768"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: "TLS 1.3 sample at api.linear.app:443 at 2026-12-10T14:53:59Z. Signature Algorithm: ecdsa-with-SHA384. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint D4:9C:8E:20:54:59:E3:D9:8A:B9:0B:5D:FF:ED:C5:C9:1B:9C:58:01:35:9B:1D:03:9D:19:FD:7C:D9:D2:B4:AB. Other client offers or endpoints can select different algorithms."
  sources:
    - url: https://api.linear.app/
      title: api.linear.app:443 · hostname-verified TLS sample
      published: null
      accessed: 2026-12-10
      quote: "Signature Algorithm: ecdsa-with-SHA384"
summary: "Linear's GraphQL API accepted hybrid key exchange in a dated test. Default negotiation remains unverified."
last_verified: "2026-12-09"
confidence: observed
responsibility: provider-managed
check:
  - kind: tls
    host: api.linear.app
    port: 443
docs_url: https://linear.app/developers/graphql#endpoint
docs_title: Linear GraphQL API reference
list_credits:
  apideck-post-quantum:
    name: API Tracker by Apideck
    publisher: Apideck
    url: https://apitracker.io/post-quantum
    license: CC BY 4.0
    license_url: https://creativecommons.org/licenses/by/4.0/
    terms_url: https://apitracker.io/post-quantum#cite-title
    notice: © 2026 API Tracker. An Apideck product. Product names and trademarks belong to their owners.
    snapshot:
      url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
      date: "2026-12-05"
      sha256: 04beaa6ff79a0ddd8d89c3297be57349c80b2266fb2925bcd6d67940c0744333
    record:
      key: api.linear.app
      scope: "Inbound TLS key exchange at api.linear.app:443"
      accessed: "2026-12-05"
      observed: "2026-12-05"
      method: "Apideck offers three hybrid groups individually on TLS port 443 and uses a normal handshake if none succeeds."
      normalization: "Selected one host row. Parsed rank as an integer and mapped lastSeen to observed. Preserved the empty stale marker and the remaining CSV values."
      fields:
        rank: 289
        name: "Linear"
        slug: "linear-app"
        host: "api.linear.app"
        status: "ready"
        protocol: "TLSv1.3"
        group: "X25519MLKEM768"
        cert: "ECDSA P-256"
        stale: ""
headline_scope: tls
scope_sources:
  - url: https://linear.app/developers/graphql#endpoint
    title: Linear GraphQL API endpoint
    published: null
    accessed: 2026-12-05
    quote: https://api.linear.app/graphql
    id: linear-endpoint
  - url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
    title: API Tracker by Apideck · 2026-12-05 CSV
    published: 2026-12-05
    accessed: 2026-12-05
    quote: 289,Linear,linear-app,api.linear.app,ready,TLSv1.3,X25519MLKEM768,ECDSA P-256,,2026-12-05
    id: apideck-2026-12-05
scopes:
  - id: tls
    label: Linear GraphQL API HTTPS listener
    operation: tls
    plane: data
    applies_when: TLS connections to api.linear.app:443.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - linear-endpoint
    claims:
      - role: server
        capability: key_exchange
        status: needs-info
        note: Hybrid support was observed with a forced group offer. Default group selection remains unverified.
        basis: observed
        effective: 2026-12-05
        endpoint: api.linear.app:443
        since_version: null
        algorithm: null
        source_refs:
          - apideck-2026-12-05
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519mlkem768
    constraint: "TLS 1.3 sample at api.linear.app:443 at 2026-12-10T14:53:59Z. Negotiated TLS1.3 group: X25519MLKEM768. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
    usage: possible
    phase: runtime
    source: https://api.linear.app/
  - target: standard/ecdsa
    constraint: "TLS 1.3 sample at api.linear.app:443 at 2026-12-10T14:53:59Z. Signature Algorithm: ecdsa-with-SHA384. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint D4:9C:8E:20:54:59:E3:D9:8A:B9:0B:5D:FF:ED:C5:C9:1B:9C:58:01:35:9B:1D:03:9D:19:FD:7C:D9:D2:B4:AB. Other client offers or endpoints can select different algorithms."
    usage: possible
    phase: runtime
    source: https://api.linear.app/
---

Linear's GraphQL API accepted hybrid key exchange in a dated test. Default negotiation remains unverified.

## List credits

- [API Tracker by Apideck](<https://apitracker.io/post-quantum>) · [Snapshot 2026-12-05](<https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv>) · [CC BY 4.0](<https://creativecommons.org/licenses/by/4.0/>) · [Publisher terms](<https://apitracker.io/post-quantum#cite-title>) · © 2026 API Tracker. An Apideck product. Product names and trademarks belong to their owners. · Selected one host row. Parsed rank as an integer and mapped lastSeen to observed. Preserved the empty stale marker and the remaining CSV values.
