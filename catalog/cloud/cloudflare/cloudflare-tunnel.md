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
---

Use QUIC and set --post-quantum if classical fallback is unacceptable.
