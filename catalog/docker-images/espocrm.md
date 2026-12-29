---
registry: docker-hub/library/espocrm
upstream_url: https://hub.docker.com/_/espocrm
kind: software
vendor: EspoCRM
description: EspoCRM manages customer relationships through a web application.
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/espocrm/README.md
latest_known_version: latest@sha256:1ac90ea3a569221955a339902e1e292145f947c9df559d2ff2a91daefd28a132
latest_known_version_source: https://raw.githubusercontent.com/docker-library/repo-info/c58f47c2a27ae5f9b21c41b78ba145a03bff0f81/repos/espocrm/remote/latest.md
latest_known_version_checked: 2026-12-29
uses_public_key_crypto: indirect
applicability:
  value: applicable
  reason_code: unreviewed
  reason: Apache provides TLS when configured to serve EspoCRM over HTTPS.
  phase: runtime
confidence: unverified
dependencies:
  - target: docker-images/php
    constraint: 8.4-apache-trixie
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/espocrm/espocrm-docker/8d3cb09b757786d03f54af09120df0f934c0cfcc/10.1/apache/Dockerfile
schema_version: 3
id: espocrm
name: EspoCRM (Docker image)
ecosystem: docker-images
parent: null
aliases: []
last_verified: 2026-12-29
status_changed: 2026-12-29
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Apache can serve this image over HTTPS. The enabled module alone does not identify the TLS group.
  sources:
    - url: https://raw.githubusercontent.com/espocrm/espocrm-docker/8d3cb09b757786d03f54af09120df0f934c0cfcc/10.1/apache/Dockerfile
      title: EspoCRM image configuration
      published: null
      accessed: 2026-12-29
      quote: a2enmod rewrite ssl proxy proxy_wstunnel
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Certificate and handshake signature algorithms depend on the Apache configuration and credentials.
  sources:
    - url: https://raw.githubusercontent.com/espocrm/espocrm-docker/8d3cb09b757786d03f54af09120df0f934c0cfcc/10.1/apache/Dockerfile
      title: EspoCRM image configuration
      published: null
      accessed: 2026-12-29
      quote: a2enmod rewrite ssl proxy proxy_wstunnel
summary: The image enables Apache’s SSL module. The active TLS configuration and certificate algorithms remain unverified.
---

The image enables Apache’s SSL module. The active TLS configuration and certificate algorithms remain unverified.
