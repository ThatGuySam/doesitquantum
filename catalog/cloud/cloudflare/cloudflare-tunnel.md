---
schema_version: 1
id: "cloudflare-tunnel"
name: "cloudflared QUIC tunnel"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "quic"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/"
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
docs_url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/"
docs_title: "Tunnel run parameters · Cloudflare One docs"
statements:
  - url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/"
    title: "Tunnel run parameters · Cloudflare One docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "By default, Cloudflare Tunnel connections over quic are encrypted using post-quantum cryptography (PQC) but will fall back to non-PQ if there are issues connecting."
---

Use QUIC and set --post-quantum if classical fallback is unacceptable.

## Official statements

- [Tunnel run parameters · Cloudflare One docs](<https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/>) · read 2026-12-03
