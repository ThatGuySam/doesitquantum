---
schema_version: 3
description: "This Google Cloud Run image provides the Java 21 runtime for functions on the google-22 stack."
description_source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
latest_known_version: google-22/java21
latest_known_version_source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: gcp-functions-java21
name: Google Cloud Cloud Run functions java21 (Docker image)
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
summary: Google Cloud Cloud Run functions java21. Google's default stack for this selected function runtime. Default post-quantum TLS is undetermined for the workload.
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
  - target: runtime/java
    constraint: java21
    usage: possible
    basis: inferred
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
---

Google Cloud Cloud Run functions java21. Google's default stack for this selected function runtime. Default post-quantum TLS is undetermined for the workload.

Image or stack `google-22/java21`. OpenJDK uses JSSE for standard Java TLS. Application-selected security providers may differ. Managed runtime security updates are enabled by default for Cloud Run functions and services using this base-image path. Google also documents manual policies and source deploy flags. Runtime major upgrades require a new selection.

The [Java 21 JSSE guide](https://docs.oracle.com/en/java/javase/21/security/java-secure-socket-extension-jsse-reference-guide.html) says that an unset or empty `jdk.tls.namedGroups` uses “the implementation default groups and preferences” (accessed 2026-12-26).

Base OS. Ubuntu 22.04.

System crypto evidence. OpenSSL libssl3 3.0.2-0ubuntu1.31 (published stack package table, no runtime digest).

Platform entry [`cloud/gcp`](https://doesitquantum.com/cloud/gcp/).

Sources [google-lifecycle](https://docs.cloud.google.com/run/docs/runtimes/function-runtimes), [google-up-functions](https://docs.cloud.google.com/run/docs/configuring/services/runtime-base-images), [google-stacks](https://docs.cloud.google.com/docs/buildpacks/stacks), [java-tls](https://docs.oracle.com/en/java/javase/21/security/java-secure-socket-extension-jsse-reference-guide.html).
