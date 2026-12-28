---
schema_version: 3
description: "AWS CodeBuild standard 8.0 provides an Ubuntu 24.04 environment for running builds."
description_source: https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/ubuntu/standard/8.0/Dockerfile
latest_known_version: aws/codebuild/standard:8.0
latest_known_version_source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: aws-codebuild-standard-8-0
name: AWS CodeBuild standard 8.0 (Docker image)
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
summary: AWS CodeBuild standard 8.0. Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
dependencies:
  - target: os/ubuntu
    constraint: "24.04"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/ubuntu/standard/8.0/Dockerfile
    phase: build
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/ubuntu/standard/8.0/Dockerfile
    phase: build
---

AWS CodeBuild standard 8.0. Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family. Default post-quantum TLS is undetermined for the workload.

Image or stack `aws/codebuild/standard:8.0`. Node normally bundles OpenSSL, Go includes crypto/tls and Corretto uses JSSE. A build may use the separately installed openssl CLI. AWS republishes supported image lines for minor and patch fixes. The latest-revision selection follows those updates and reuses the cached image.

Base OS. Ubuntu 24.04.

System crypto evidence. OpenSSL openssl (recipe declares unpinned installation). The package index lists `3.0.13-0ubuntu3.18`.

Platform entry [`cloud/aws`](https://doesitquantum.com/cloud/aws/).

Sources [codebuild](https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html), [codebuild-runtime](https://docs.aws.amazon.com/codebuild/latest/userguide/available-runtimes.html), [codebuild-ubuntu--standard--8.0--Dockerfile](https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/ubuntu/standard/8.0/Dockerfile), [ubuntu-index-noble](https://launchpad.net/ubuntu/noble/+package/libssl3t64), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html).
