---
schema_version: 3
description: Cloudflare Tunnel connects services to Cloudflare through an outbound connector.
description_source: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
latest_known_version: 2026.12.2
latest_known_version_source: https://api.github.com/repos/cloudflare/cloudflared/releases/latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare-tunnel"
name: "Cloudflare Tunnel (cloudflared)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: Hybrid key agreement can fall back to classical groups unless --post-quantum is set. Both QUIC and HTTP/2 support it from cloudflared 2026.5.0. Earlier versions support it only over QUIC.
  sources:
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/docs/tunnel/configuration/index.mdx"
      title: "Cloudflare Tunnel configuration and fallback"
      published: null
      accessed: "2026-12-28"
      quote: "By default, `cloudflared` prefers X25519MLKEM768 and falls back to classical encryption if a connection issue occurs."
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/partials/cloudflare-one/tunnel/run-parameters.mdx"
      title: "Cloudflare Tunnel run parameters for QUIC and HTTP/2"
      published: null
      accessed: "2026-12-28"
      quote: "Starting in `cloudflared` version 2026.5.0, post-quantum key agreements are supported over both the `quic` and `http2`"
signatures:
  status: pq-opt-in
  since_version: "2026.12.2"
  algorithm: ML-DSA-44
  requires:
    - flag
    - preview
  note: "In the beta, cloudflared verifies the Cloudflare endpoint with a private ML-DSA-44 CA. Enable --pq on every replica. Downloading the connector and fetching its trust anchor still rely on the public WebPKI."
  sources:
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/changelog/tunnel/2026-12-17-pq-mldsa-certificates.mdx"
      title: "Cloudflare Tunnel ML-DSA-44 beta announcement"
      published: "2026-12-17"
      accessed: "2026-12-28"
      quote: "The flag activates [ML-DSA-44 certificate authentication](https://csrc.nist.gov/pubs/fips/204/final) and requires post-quantum key agreement without classical fallback."
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/partials/cloudflare-one/tunnel/run-parameters.mdx"
      title: "Cloudflare Tunnel authentication flag and minimum version"
      published: null
      accessed: "2026-12-28"
      quote: "Starting with [`cloudflared` version 2026.12.2](https://github.com/cloudflare/cloudflared/releases/tag/2026.12.2), `--post-quantum` (or `--pq`) also activates [ML-DSA-44 certificate authentication]"
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/docs/tunnel/configuration/index.mdx"
      title: "Cloudflare Tunnel trust bootstrap and firewall requirements"
      published: null
      accessed: "2026-12-28"
      quote: "Downloading `cloudflared` and retrieving the [ML-DSA](https://csrc.nist.gov/pubs/fips/204/final) trust anchor at startup still use certificates from the [public WebPKI](https://blog.cloudflare.com/pq-ca-with-mtcs/)."
summary: "Cloudflare Tunnel prefers hybrid key exchange over QUIC and, since 2026.5.0, HTTP/2. From cloudflared 2026.12.2, --pq enables ML-DSA-44 endpoint authentication in beta and blocks classical key exchange fallback."
last_verified: "2026-12-28"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Cloudflare manages its endpoint. The customer runs cloudflared and can choose the tunnel protocol."
effective: "QUIC; HTTP/2 from cloudflared 2026.5.0"
console_url: "https://dash.cloudflare.com/?to=/:account/tunnels"
how_to_check: "Check every replica for cloudflared 2026.12.2 or later, --pq or TUNNEL_POST_QUANTUM=true, and outbound HTTPS access to api.cftunnel.com on port 443."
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
  - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/docs/tunnel/configuration/index.mdx"
    title: "Cloudflare Tunnel configuration and fallback"
    published: null
    accessed: "2026-12-28"
    quote: "By default, `cloudflared` prefers X25519MLKEM768 and falls back to classical encryption if a connection issue occurs."
    id: "key-exchange-1"
  - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/changelog/tunnel/2026-12-17-pq-mldsa-certificates.mdx"
    title: "Cloudflare Tunnel ML-DSA-44 beta announcement"
    published: "2026-12-17"
    accessed: "2026-12-28"
    quote: "The flag activates [ML-DSA-44 certificate authentication](https://csrc.nist.gov/pubs/fips/204/final) and requires post-quantum key agreement without classical fallback."
    id: "signatures-1"
  - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/partials/cloudflare-one/tunnel/run-parameters.mdx"
    title: "Cloudflare Tunnel authentication flag and minimum version"
    published: null
    accessed: "2026-12-28"
    quote: "Starting with [`cloudflared` version 2026.12.2](https://github.com/cloudflare/cloudflared/releases/tag/2026.12.2), `--post-quantum` (or `--pq`) also activates [ML-DSA-44 certificate authentication]"
    id: "signatures-2"
  - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/docs/tunnel/configuration/index.mdx"
    title: "Cloudflare Tunnel trust bootstrap and firewall requirements"
    published: null
    accessed: "2026-12-28"
    quote: "Downloading `cloudflared` and retrieving the [ML-DSA](https://csrc.nist.gov/pubs/fips/204/final) trust anchor at startup still use certificates from the [public WebPKI](https://blog.cloudflare.com/pq-ca-with-mtcs/)."
    id: "signatures-3"
  - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/partials/cloudflare-one/tunnel/run-parameters.mdx"
    title: "Cloudflare Tunnel run parameters for QUIC and HTTP/2"
    published: null
    accessed: "2026-12-28"
    quote: "Starting in `cloudflared` version 2026.5.0, post-quantum key agreements are supported over both the `quic` and `http2`"
    id: "http2-transport"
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
      - signatures-2
      - signatures-3
      - http2-transport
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
        status: pq-opt-in
        note: "In the beta, cloudflared verifies the Cloudflare endpoint with a private ML-DSA-44 CA. Enable --pq on every replica. Downloading the connector and fetching its trust anchor still rely on the public WebPKI."
        basis: primary
        since_version: "2026.12.2"
        algorithm: ML-DSA-44
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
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
        status: pq-opt-in
        note: "In the beta, cloudflared verifies the Cloudflare endpoint with a private ML-DSA-44 CA. Enable --pq on every replica. Downloading the connector and fetching its trust anchor still rely on the public WebPKI."
        basis: primary
        since_version: "2026.12.2"
        algorithm: ML-DSA-44
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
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
      - signatures-2
      - signatures-3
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
      - role: client
        capability: signatures
        status: pq-opt-in
        note: "In the beta, cloudflared verifies the Cloudflare endpoint with a private ML-DSA-44 CA. Enable --pq on every replica. Downloading the connector and fetching its trust anchor still rely on the public WebPKI."
        basis: primary
        since_version: "2026.12.2"
        algorithm: ML-DSA-44
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
      - role: server
        capability: signatures
        status: pq-opt-in
        note: "In the beta, cloudflared verifies the Cloudflare endpoint with a private ML-DSA-44 CA. Enable --pq on every replica. Downloading the connector and fetching its trust anchor still rely on the public WebPKI."
        basis: primary
        since_version: "2026.12.2"
        algorithm: ML-DSA-44
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Cloudflare Tunnel prefers hybrid key exchange over QUIC and, since 2026.5.0, HTTP/2. From cloudflared 2026.12.2, --pq enables ML-DSA-44 endpoint authentication in beta and blocks classical key exchange fallback.

## Official statements

- [Tunnel run parameters · Cloudflare One docs](<https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/>) · read 2026-12-09
