---
schema_version: 3
description: "This Google Cloud Run image provides the Python 3.10 runtime for functions on the google-22 stack."
description_source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
latest_known_version: google-22/python310
latest_known_version_source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: gcp-functions-python310
name: Google Cloud Cloud Run functions python310 (Docker image)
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
summary: Google Cloud Cloud Run functions python310. Google's default stack for this selected function runtime. Default post-quantum TLS is undetermined for the workload.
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
  - target: runtime/python
    constraint: python310
    usage: possible
    basis: inferred
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
---

Google Cloud Cloud Run functions python310. Google's default stack for this selected function runtime. Default post-quantum TLS is undetermined for the workload.

Image or stack `google-22/python310`. Python ssl uses OpenSSL. The package table alone leaves the managed binary's linkage and loaded version unverified. Managed runtime security updates are enabled by default for Cloud Run functions and services using this base-image path. Google also documents manual policies and source deploy flags. Runtime major upgrades require a new selection.

Google’s [runtime schedule](https://docs.cloud.google.com/run/docs/runtimes/function-runtimes) lists 2026-10-04 for Python 3.10 deprecation and “2027-04-04” for decommissioning (accessed 2026-12-26).

Base OS. Ubuntu 22.04.

System crypto evidence. OpenSSL libssl3 3.0.2-0ubuntu1.31 (published stack package table, no runtime digest).

Platform entry [`cloud/gcp`](https://doesitquantum.com/cloud/gcp/).

Sources [google-lifecycle](https://docs.cloud.google.com/run/docs/runtimes/function-runtimes), [google-up-functions](https://docs.cloud.google.com/run/docs/configuring/services/runtime-base-images), [google-stacks](https://docs.cloud.google.com/docs/buildpacks/stacks), [python-tls](https://docs.python.org/3/library/ssl.html).
