---
schema_version: 3
description: Cloudflare Tunnel connects services to Cloudflare through an outbound connector.
description_source: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
latest_known_version: 2026.12.0
latest_known_version_source: https://api.github.com/repos/cloudflare/cloudflared/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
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
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: Default hybrid key agreement with classical fallback; --post-quantum forbids fallback. From cloudflared 2026.5.0 it covers both quic and http2; earlier versions support it only over quic.
  sources:
    - url: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
      title: Tunnel run parameters · Cloudflare One docs
      published: null
      accessed: 2026-12-09
      quote: By default, Cloudflare Tunnel connections are encrypted using post-quantum cryptography (PQC) but will fall back to non-PQ if there are issues connecting.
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
summary: "PQ key agreement is the default over QUIC, and over HTTP/2 from cloudflared 2026.5.0. Set --post-quantum if classical fallback is unacceptable."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Cloudflare manages its endpoint. The customer runs cloudflared and can choose the tunnel protocol."
effective: "QUIC; HTTP/2 from cloudflared 2026.5.0"
console_url: "https://dash.cloudflare.com/?to=/:account/tunnels"
how_to_check: "Check that cloudflared is 2026.5.0 or later if it may use HTTP/2, and whether the fallback setting permits classical key exchange."
docs_url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/"
docs_title: "Tunnel run parameters · Cloudflare One docs"
statements:
  - url: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
    title: Tunnel run parameters · Cloudflare One docs
    publisher: Cloudflare
    published: null
    accessed: 2026-12-09
    kind: documentation
    quote: By default, Cloudflare Tunnel connections are encrypted using post-quantum cryptography (PQC) but will fall back to non-PQ if there are issues connecting.
headline_scope: quic
scope_sources:
  - url: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
    title: Tunnel run parameters · Cloudflare One docs
    published: null
    accessed: 2026-12-09
    quote: By default, Cloudflare Tunnel connections are encrypted using post-quantum cryptography (PQC) but will fall back to non-PQ if there are issues connecting.
    id: key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/
    title: Post-quantum between Cloudflare and origin servers · Cloudflare SSL/TLS docs
    published: null
    accessed: 2026-12-03
    quote: Post-quantum signatures are not yet used for authentication on that path.
    id: signatures-1
  - id: http2-transport
    url: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/#post-quantum
    title: Tunnel run parameters · Cloudflare One docs
    quote: Starting in cloudflared version 2026.5.0, post-quantum key agreements are supported over both the quic and http2 protocols
    published: null
    accessed: 2026-12-09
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
    applies_when: The HTTP/2 tunnel transport, including when automatic protocol selection falls back from QUIC. Hybrid key agreement needs cloudflared 2026.5.0 or later.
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
        status: pq-default
        note: From cloudflared 2026.5.0, the default hybrid key agreement also applies to the HTTP/2 transport; earlier versions use classical key agreement on HTTP/2.
        basis: primary
        since_version: 2026.5.0
        algorithm: X25519MLKEM768
        source_refs:
          - http2-transport
      - role: server
        capability: key_exchange
        status: pq-default
        note: From cloudflared 2026.5.0, the default hybrid key agreement also applies to the HTTP/2 transport; earlier versions use classical key agreement on HTTP/2.
        basis: primary
        since_version: 2026.5.0
        algorithm: X25519MLKEM768
        source_refs:
          - http2-transport
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

PQ key agreement is the default over QUIC, and over HTTP/2 from cloudflared 2026.5.0. Set --post-quantum if classical fallback is unacceptable.

## Official statements

- [Tunnel run parameters · Cloudflare One docs](<https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/>) · read 2026-12-09
