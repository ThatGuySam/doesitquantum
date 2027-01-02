---
schema_version: 3
description: "AWS CodeBuild standard 4.0 runs Arm64 builds on Amazon Linux 2023."
description_source: https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/al/aarch64/standard/4.0/Dockerfile
latest_known_version: aws/codebuild/amazonlinux-aarch64-standard:4.0
latest_known_version_source: https://docs.aws.amazon.com/codebuild/latest/userguide/ec2-compute-images.html
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: aws-codebuild-amazonlinux-aarch64-standard-4-0
name: AWS CodeBuild amazonlinux-aarch64-standard 4.0 (Docker image)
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
summary: AWS CodeBuild amazonlinux-aarch64-standard 4.0. Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family. Default post-quantum TLS is undetermined for the workload.
last_verified: 2027-01-02
confidence: unverified
upstream_url: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
dependencies:
  - target: os/amazon-linux
    constraint: "2023"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/al/aarch64/standard/4.0/Dockerfile
    phase: build
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: declared
    source: https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/al/aarch64/standard/4.0/Dockerfile
    phase: build
---

AWS CodeBuild amazonlinux-aarch64-standard 4.0. Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family. Default post-quantum TLS is undetermined for the workload.

On 2027-01-02, the [AWS CodeBuild EC2 image table](https://docs.aws.amazon.com/codebuild/latest/userguide/ec2-compute-images.html) listed `aws/codebuild/amazonlinux-aarch64-standard:4.0` for Amazon Linux 2023.

Node normally bundles OpenSSL, Go includes crypto/tls and Corretto uses JSSE. A build may use the separately installed openssl CLI. AWS republishes supported image lines for minor and patch fixes. The latest-revision selection follows those updates and reuses the cached image.

Base OS. Amazon Linux 2023.

System crypto evidence. OpenSSL openssl (recipe declares unpinned installation). The package index lists `3.5.8-1.amzn2023.0.3`.

Platform entry [`cloud/aws`](https://doesitquantum.com/cloud/aws/).

Sources [codebuild](https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html), [codebuild-runtime](https://docs.aws.amazon.com/codebuild/latest/userguide/available-runtimes.html), [codebuild-al--aarch64--standard--4.0--Dockerfile](https://raw.githubusercontent.com/aws/aws-codebuild-docker-images/1fe317bb63472a330dace3f4c1d08ae30bff08d8/al/aarch64/standard/4.0/Dockerfile), [amazon-vcmp](https://docs.aws.amazon.com/linux/al2023/release-notes/vercmp-AL2023.12-AL2023.12.html), [node-tls](https://github.com/nodejs/node/blob/main/BUILDING.md), [go-tls](https://pkg.go.dev/crypto/tls), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html).
