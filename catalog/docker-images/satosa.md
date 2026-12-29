---
registry: docker-hub/library/satosa
upstream_url: https://hub.docker.com/_/satosa
kind: software
vendor: Identity Python
description: SATOSA translates between authentication protocols including SAML, OpenID Connect and OAuth.
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/satosa/README.md
latest_known_version: latest@sha256:d00003bbb02493a1cce728ebe281ada59c79da03aa9d0576ed0346e804fc8621
latest_known_version_source: https://raw.githubusercontent.com/docker-library/repo-info/c58f47c2a27ae5f9b21c41b78ba145a03bff0f81/repos/satosa/remote/latest.md
latest_known_version_checked: 2026-12-29
uses_public_key_crypto: indirect
applicability:
  value: applicable
  reason_code: unreviewed
  reason: SATOSA uses Gunicorn for HTTPS when configured with a certificate and private key.
  phase: runtime
confidence: unverified
dependencies:
  - target: docker-images/python
    constraint: 3.14-slim-trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/IdentityPython/satosa-docker/b371d344831cc50c3fc98a50320b73166f8ebf0f/8.6/trixie/Dockerfile
schema_version: 3
id: satosa
name: SATOSA (Docker image)
ecosystem: docker-images
parent: null
aliases: []
last_verified: 2026-12-29
status_changed: 2026-12-29
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Providing a certificate and key enables HTTPS through Gunicorn. The TLS group depends on its configuration and peers.
  sources:
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/satosa/README.md
      title: SATOSA image configuration
      published: null
      accessed: 2026-12-29
      quote: provide an X.509 certificate and corresponding private key to the instance, and it will run Gunicorn with HTTPS enabled
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The TLS credentials and the algorithms for signed identity messages are distinct. Neither signature policy is established here.
  sources:
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/satosa/README.md
      title: SATOSA image configuration
      published: null
      accessed: 2026-12-29
      quote: provide an X.509 certificate and corresponding private key to the instance, and it will run Gunicorn with HTTPS enabled
summary: SATOSA can serve HTTPS through Gunicorn with a supplied certificate and key. TLS key exchange and identity protocol signatures remain unverified.
---

SATOSA can serve HTTPS through Gunicorn with a supplied certificate and key. TLS key exchange and identity protocol signatures remain unverified.
