---
schema_version: 3
description: Cloudflare Tunnel connects services to Cloudflare through an outbound connector.
description_source: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
latest_known_version: 2026.12.0
latest_known_version_source: https://api.github.com/repos/cloudflare/cloudflared/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare-tunnel"
name: "cloudflared QUIC tunnel"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Earlier catalog scope and release details include quic."
  sources:
    - url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/"
      title: "Tunnel run parameters · Cloudflare One docs"
      published: null
      accessed: "2026-12-03"
      quote: "By default, Cloudflare Tunnel connections over quic are encrypted using post-quantum cryptography (PQC)"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/"
      title: "Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Post-quantum signatures are not yet used for authentication on that path."
summary: "Use QUIC and set --post-quantum if classical fallback is unacceptable."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Cloudflare manages its endpoint. The customer runs cloudflared and can choose the tunnel protocol."
effective: "QUIC"
console_url: "https://dash.cloudflare.com/?to=/:account/tunnels"
how_to_check: "Check that your tunnel uses QUIC and whether the fallback setting permits classical key exchange."
docs_url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/"
docs_title: "Tunnel run parameters · Cloudflare One docs"
statements:
  - url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/"
    title: "Tunnel run parameters · Cloudflare One docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "By default, Cloudflare Tunnel connections over quic are encrypted using post-quantum cryptography (PQC) but will fall back to non-PQ if there are issues connecting."
headline_scope: quic
scope_sources:
  - url: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
    title: Tunnel run parameters · Cloudflare One docs
    published: null
    accessed: '2026-12-03'
    quote: By default, Cloudflare Tunnel connections over quic are encrypted using post-quantum cryptography (PQC)
    id: key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/
    title: Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: Post-quantum signatures are not yet used for authentication on that path.
    id: signatures-1
  - id: http2-transport
    url: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/#post-quantum
    title: Cloudflare Tunnel run parameters
    quote: Post-quantum key agreements are not supported when using `http2` protocol.
    published: null
    accessed: '2026-12-03'
scopes:
  - id: quic
    label: cloudflared to edge over QUIC
    operation: quic
    plane: data
    applies_when: The cloudflared connector and Cloudflare edge on QUIC. The default can fall back to non-PQ; the post-quantum flag forbids that fallback.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The cloudflared connector and Cloudflare edge on QUIC. The default can fall back to non-PQ; the post-quantum flag forbids that fallback.
        basis: primary
        since_version: quic
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: not-pq
        note: The cloudflared connector and Cloudflare edge on QUIC. The default can fall back to non-PQ; the post-quantum flag forbids that fallback.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: The cloudflared connector and Cloudflare edge on QUIC. The default can fall back to non-PQ; the post-quantum flag forbids that fallback.
        basis: primary
        since_version: quic
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: The cloudflared connector and Cloudflare edge on QUIC. The default can fall back to non-PQ; the post-quantum flag forbids that fallback.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: http2-transport
    label: cloudflared to edge over HTTP/2
    operation: tls
    plane: data
    applies_when: The HTTP/2 tunnel transport, including when automatic protocol selection falls back from QUIC.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - http2-transport
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: Cloudflare explicitly excludes hybrid key agreement on the HTTP/2 tunnel transport.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - http2-transport
      - role: server
        capability: key_exchange
        status: not-pq
        note: Cloudflare explicitly excludes hybrid key agreement on the HTTP/2 tunnel transport.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - http2-transport
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use QUIC and set --post-quantum if classical fallback is unacceptable.

## Official statements

- [Tunnel run parameters · Cloudflare One docs](<https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/>) · read 2026-12-03
