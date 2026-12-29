---
registry: docker-hub/library/nim
upstream_url: https://hub.docker.com/_/nim
kind: software
vendor: Nim Core Team
description: The Nim image provides a compiler and Nimble package manager for the Nim programming language.
description_source: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/nim/README.md
latest_known_version: latest@sha256:520a126de538ba614492e6a6fb9908966a923ba559d56a78a20ace1241b77d7e
latest_known_version_source: https://raw.githubusercontent.com/docker-library/repo-info/c58f47c2a27ae5f9b21c41b78ba145a03bff0f81/repos/nim/remote/latest.md
latest_known_version_checked: 2026-12-29
uses_public_key_crypto: indirect
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The packaged Nimble client can fetch dependencies over SSL during project setup.
  phase: build
confidence: unverified
dependencies:
  - target: docker-images/debian
    constraint: bookworm-slim
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/nim-lang/docker-images/d1f3b9fe98acf49a58bd15467845356aa0f8c41d/dockerfiles/2.4.4/Dockerfile
schema_version: 3
id: nim
name: Nim language (Docker image)
ecosystem: docker-images
parent: null
aliases: []
last_verified: 2026-12-29
status_changed: 2026-12-29
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Nimble can use SSL for remote package installation. The group offered by the packaged client remains unverified.
  sources:
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/nim/README.md
      title: Nim language image configuration
      published: null
      accessed: 2026-12-29
      quote: "The image is configured with SSL support to allow Nimble to install packages from remote repositories:"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The image documentation does not identify the certificate algorithms used for package downloads.
  sources:
    - url: https://raw.githubusercontent.com/docker-library/docs/4924b5cccde0dd574fe4533760be9e972af8b67b/nim/README.md
      title: Nim language image configuration
      published: null
      accessed: 2026-12-29
      quote: "The image is configured with SSL support to allow Nimble to install packages from remote repositories:"
summary: Nimble can download packages over SSL. Its TLS key exchange and certificate verification algorithms remain unverified.
---

Nimble can download packages over SSL. Its TLS key exchange and certificate verification algorithms remain unverified.
