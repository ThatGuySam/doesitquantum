---
registry: docker-hub/library/krakend
upstream_url: https://hub.docker.com/_/krakend
kind: software
vendor: KrakenD Maintainers
description: KrakenD is a Go API gateway that combines responses from multiple backend services.
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/krakend/README.md
latest_known_version: latest@sha256:4e3dab75d061324305b9fd431275d99ff449398cc34c63a72d9cb6f560ed6f5e
latest_known_version_source: https://raw.githubusercontent.com/docker-library/repo-info/c58f47c2a27ae5f9b21c41b78ba145a03bff0f81/repos/krakend/remote/latest.md
latest_known_version_checked: 2026-12-29
uses_public_key_crypto: indirect
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The build verifies release signatures and the gateway can process signed tokens.
  phase: both
confidence: unverified
dependencies:
  - target: docker-images/alpine
    constraint: "3.25"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/krakend/docker-library/31d2f85792b59ea6076446d74000b1f95afe6ef6/3.0.8/Dockerfile
schema_version: 3
id: krakend
name: KrakenD (Docker image)
ecosystem: docker-images
parent: null
aliases: []
last_verified: 2026-12-29
status_changed: 2026-12-29
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The gateway contacts backend services. The TLS group offered by this build is unverified.
  sources:
    - url: https://raw.githubusercontent.com/krakend/docker-library/31d2f85792b59ea6076446d74000b1f95afe6ef6/3.0.8/Dockerfile
      title: KrakenD image configuration
      published: null
      accessed: 2026-12-29
      quote: gpg --batch --verify krakend.tar.gz.asc krakend.tar.gz
    - url: https://raw.githubusercontent.com/krakend/krakend-ce/1f5e09546a6d1bc3c0aef2151cd454f333ebb8fe/handler_factory.go
      title: KrakenD package and workload details
      published: null
      accessed: 2026-12-29
      quote: handlerFactory = ginjose.HandlerFactory(handlerFactory, logger, rejecter)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The image build checks a release signature with GnuPG. That step leaves the release key algorithm and the gateway’s runtime token algorithms unresolved.
  sources:
    - url: https://raw.githubusercontent.com/krakend/docker-library/31d2f85792b59ea6076446d74000b1f95afe6ef6/3.0.8/Dockerfile
      title: KrakenD image configuration
      published: null
      accessed: 2026-12-29
      quote: gpg --batch --verify krakend.tar.gz.asc krakend.tar.gz
    - url: https://raw.githubusercontent.com/krakend/krakend-ce/1f5e09546a6d1bc3c0aef2151cd454f333ebb8fe/handler_factory.go
      title: KrakenD package and workload details
      published: null
      accessed: 2026-12-29
      quote: handlerFactory = ginjose.HandlerFactory(handlerFactory, logger, rejecter)
summary: The image build verifies the KrakenD release with GnuPG. The gateway’s runtime TLS and token signature algorithms remain unverified.
---

The image build verifies the KrakenD release with GnuPG. The gateway’s runtime TLS and token signature algorithms remain unverified.
