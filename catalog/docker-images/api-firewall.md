---
registry: docker-hub/library/api-firewall
upstream_url: https://hub.docker.com/_/api-firewall
kind: software
vendor: Wallarm
description: Wallarm API Firewall checks API requests and responses against an OpenAPI schema.
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/api-firewall/README.md
latest_known_version: latest@sha256:d5c522da5686b25f6d7eeb4f7b78db4b4db984d7985856a5447fa55e53a87a34
latest_known_version_source: https://raw.githubusercontent.com/docker-library/repo-info/c58f47c2a27ae5f9b21c41b78ba145a03bff0f81/repos/api-firewall/remote/latest.md
latest_known_version_checked: 2026-12-29
uses_public_key_crypto: yes
applicability:
  value: applicable
  reason_code: direct
  reason: API Firewall supports HTTPS connections to clients and protected applications.
  phase: runtime
confidence: unverified
dependencies:
  - target: docker-images/alpine
    constraint: "3.23"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/wallarm/api-firewall-docker/b764f4908aeb542d2a7595b0cca70d14dac976cb/0.9.6/Dockerfile
schema_version: 3
id: api-firewall
name: Wallarm API Firewall (Docker image)
ecosystem: docker-images
parent: null
aliases: []
last_verified: 2026-12-29
status_changed: 2026-12-29
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: TLS can protect both the listener and the connection to the protected application. Neither negotiated group is established.
  sources:
    - url: https://raw.githubusercontent.com/wallarm/api-firewall/8ed75e4ca7dc66998265a0cac3d32acd2f167211/docs/configuration-guides/ssl-tls.md
      title: Wallarm API Firewall image configuration
      published: null
      accessed: 2026-12-29
      quote: configuring SSL/TLS connections between the API Firewall and the protected application, as well as for the API Firewall server itself.
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/api-firewall/README.md
      title: Wallarm API Firewall package and workload details
      published: null
      accessed: 2026-12-29
      quote: API Firewall works as a reverse proxy with a built-in OpenAPI 3.0 request and response validator.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The configured certificates and handshake signature algorithms on both connections remain unverified.
  sources:
    - url: https://raw.githubusercontent.com/wallarm/api-firewall/8ed75e4ca7dc66998265a0cac3d32acd2f167211/docs/configuration-guides/ssl-tls.md
      title: Wallarm API Firewall image configuration
      published: null
      accessed: 2026-12-29
      quote: configuring SSL/TLS connections between the API Firewall and the protected application, as well as for the API Firewall server itself.
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/api-firewall/README.md
      title: Wallarm API Firewall package and workload details
      published: null
      accessed: 2026-12-29
      quote: API Firewall works as a reverse proxy with a built-in OpenAPI 3.0 request and response validator.
summary: API Firewall configures server TLS separately from TLS to the protected application. The negotiated algorithms remain unverified for both connections.
---

API Firewall configures server TLS separately from TLS to the protected application. The negotiated algorithms remain unverified for both connections.
