---
schema_version: 3
description: "This Ubuntu 24.04 runtime image runs applications built with Google's google-24 buildpacks."
description_source: https://raw.githubusercontent.com/GoogleCloudPlatform/buildpacks/6477ee955860e6def36218b82ba15125863e5644/builders/gcp/base/google.24.builder.toml
latest_known_version: gcr.io/buildpacks/google-24/run
latest_known_version_source: https://docs.cloud.google.com/docs/buildpacks/support-policy
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: gcp-buildpacks-google-24-run
name: Google Cloud Buildpacks google-24 run (Docker image)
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
summary: Google Cloud Buildpacks google-24 run. Cloud Run chooses the latest Google builder when source is deployed without a Dockerfile through the conventional buildpack path. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.cloud.google.com/docs/buildpacks/support-policy
dependencies:
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/GoogleCloudPlatform/buildpacks/6477ee955860e6def36218b82ba15125863e5644/stacks/google_24/run.Dockerfile
    phase: runtime
  - target: tool/openssl
    constraint: 3.0.13-0ubuntu3.18
    usage: possible
    basis: declared
    source: https://docs.cloud.google.com/docs/buildpacks/stacks
    phase: runtime
---

Google Cloud Buildpacks google-24 run. Cloud Run chooses the latest Google builder when source is deployed without a Dockerfile through the conventional buildpack path. Default post-quantum TLS is undetermined for the workload.

Image or stack `gcr.io/buildpacks/google-24/run`. Workload TLS depends on the selected buildpack. Node normally bundles OpenSSL, Go includes crypto/tls and OpenJDK provides JSSE. Google republishes its supported builders and stacks. Conventional source deployments pick up newer base layers on rebuild and redeploy.

Base OS. Ubuntu 24.04.

System crypto evidence. OpenSSL libssl3t64 3.0.13-0ubuntu3.18 (Google stack package manifest).

Platform entry [`cloud/gcp`](https://doesitquantum.com/cloud/gcp/).

Sources [google-policy](https://docs.cloud.google.com/docs/buildpacks/support-policy), [google-run-source](https://docs.cloud.google.com/run/docs/deploying-source-code), [google-builders--gcp--base--google.24.builder.toml](https://raw.githubusercontent.com/GoogleCloudPlatform/buildpacks/6477ee955860e6def36218b82ba15125863e5644/builders/gcp/base/google.24.builder.toml), [google-stacks](https://docs.cloud.google.com/docs/buildpacks/stacks), [google-release](https://docs.cloud.google.com/docs/buildpacks/release-notes/), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html), [google-stacks--google_24--run.Dockerfile](https://raw.githubusercontent.com/GoogleCloudPlatform/buildpacks/6477ee955860e6def36218b82ba15125863e5644/stacks/google_24/run.Dockerfile).
