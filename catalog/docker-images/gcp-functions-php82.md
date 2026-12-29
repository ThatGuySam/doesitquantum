---
schema_version: 3
description: "This Google Cloud Run image provides the PHP 8.2 runtime for functions on the google-22-full stack."
description_source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
latest_known_version: google-22-full/php82
latest_known_version_source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: gcp-functions-php82
name: Google Cloud Cloud Run functions php82 (Docker image)
kind: software
ecosystem: docker-images
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Google Cloud Cloud Run functions php82. Google's default stack for this selected function runtime. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-26
confidence: unverified
upstream_url: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
dependencies:
  - target: os/ubuntu
    constraint: "22.04"
    usage: possible
    basis: inferred
    source: https://docs.cloud.google.com/docs/buildpacks/stacks
  - target: tool/openssl
    constraint: 3.0.2-0ubuntu1.31
    usage: possible
    basis: declared
    source: https://docs.cloud.google.com/docs/buildpacks/stacks
  - target: runtime/php
    constraint: php82
    usage: possible
    basis: inferred
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
statement_hosts:
  - docs.cloud.google.com
statements:
  - url: https://docs.cloud.google.com/docs/buildpacks/stacks
    title: google-22-full stack package list for libssl3
    publisher: Google Cloud
    kind: documentation
    published: null
    accessed: 2026-12-18
    quote: "libssl3 3.0.2-0ubuntu1.31"
---

Google Cloud Cloud Run functions php82. Google's default stack for this selected function runtime. Default post-quantum TLS is undetermined for the workload.

Image or stack `google-22-full/php82`. PHP's OpenSSL extension uses an external OpenSSL library when enabled. Image-specific linkage is unconfirmed. Managed runtime security updates are enabled by default for Cloud Run functions and services using this base-image path. Google also documents manual policies and source deploy flags. Runtime major upgrades require a new selection.

Google’s [runtime schedule](https://docs.cloud.google.com/run/docs/runtimes/function-runtimes) lists 2026-12-31 for PHP 8.2 deprecation and “2027-06-30” for decommissioning (accessed 2026-12-26).

Base OS. Ubuntu 22.04.

System crypto evidence. OpenSSL libssl3 3.0.2-0ubuntu1.31 (published stack package table, no runtime digest).

Platform entry [`cloud/gcp`](https://doesitquantum.com/cloud/gcp/).

Sources [google-lifecycle](https://docs.cloud.google.com/run/docs/runtimes/function-runtimes), [google-up-functions](https://docs.cloud.google.com/run/docs/configuring/services/runtime-base-images), [google-stacks](https://docs.cloud.google.com/docs/buildpacks/stacks), [php-tls](https://www.php.net/manual/en/openssl.installation.php).

## Official statements

- [google-22-full stack package list for libssl3](<https://docs.cloud.google.com/docs/buildpacks/stacks>) · read 2026-12-18
