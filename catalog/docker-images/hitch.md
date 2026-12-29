---
registry: docker-hub/library/hitch
upstream_url: https://hub.docker.com/_/hitch
kind: software
vendor: Varnish Software
description: Hitch terminates TLS connections and forwards HTTP traffic to a backend server.
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/hitch/README.md
latest_known_version: latest@sha256:57801b5b2d411a054642f27556f5051f684bd3e91b5f75f5cfdd97507d97da62
latest_known_version_source: https://raw.githubusercontent.com/docker-library/repo-info/c58f47c2a27ae5f9b21c41b78ba145a03bff0f81/repos/hitch/remote/latest.md
latest_known_version_checked: 2026-12-29
uses_public_key_crypto: yes
applicability:
  value: applicable
  reason_code: direct
  reason: Hitch terminates TLS for incoming HTTPS connections.
  phase: runtime
confidence: unverified
dependencies:
  - target: docker-images/debian
    constraint: bookworm-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/varnish/docker-hitch/fa19f55cf3b713e5f6787315c889a3885ab270bf/Dockerfile
schema_version: 3
id: hitch
name: Hitch (Docker image)
ecosystem: docker-images
parent: null
aliases: []
last_verified: 2026-12-29
status_changed: 2026-12-29
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The TLS terminator accepts incoming connections. The published image documentation does not identify its default key exchange.
  sources:
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/hitch/README.md
      title: Hitch image configuration
      published: null
      accessed: 2026-12-29
      quote: The Hitch Docker image comes with a self-signed certificate that is stored in `/etc/hitch/certs/default`.
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/hitch/README.md
      title: Hitch package and workload details
      published: null
      accessed: 2026-12-29
      quote: a self-signed certificate using 2048-bit RSA
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/hitch/README.md
      title: Hitch certificate configuration
      published: null
      accessed: 2026-12-29
      quote: This certificate is only suited for testing. Using a bind mount, you can override the value of the certificate and use your own certificate, which is advisable.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The image ships a self-signed RSA test certificate. Operators can replace it, so the production signing key and negotiated algorithm are unknown.
  sources:
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/hitch/README.md
      title: Hitch image configuration
      published: null
      accessed: 2026-12-29
      quote: The Hitch Docker image comes with a self-signed certificate that is stored in `/etc/hitch/certs/default`.
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/hitch/README.md
      title: Hitch package and workload details
      published: null
      accessed: 2026-12-29
      quote: a self-signed certificate using 2048-bit RSA
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/hitch/README.md
      title: Hitch certificate configuration
      published: null
      accessed: 2026-12-29
      quote: This certificate is only suited for testing. Using a bind mount, you can override the value of the certificate and use your own certificate, which is advisable.
summary: Hitch ships an RSA certificate for testing. Deployed certificates and the negotiated TLS group depend on configuration.
---

Hitch ships an RSA certificate for testing. Deployed certificates and the negotiated TLS group depend on configuration.
