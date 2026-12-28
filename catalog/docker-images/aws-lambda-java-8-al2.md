---
schema_version: 3
description: "This AWS Lambda base image runs containerized Java 8 functions on Amazon Linux 2."
description_source: https://raw.githubusercontent.com/aws/aws-lambda-base-images/912a0051a3a89b8c89c3c750b43068ff67e8425b/README.md
latest_known_version: public.ecr.aws/lambda/java:8.al2
latest_known_version_source: https://docs.aws.amazon.com/lambda/latest/dg/java-image.html
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: aws-lambda-java-8-al2
name: AWS Lambda java 8.al2 base (Docker image)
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
summary: AWS Lambda java 8.al2 base. AWS-published runtime base for container builds. The author selects it in the recipe. AWS managed zip runtimes use their selected language runtime separately. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.aws.amazon.com/lambda/latest/dg/java-image.html
dependencies:
  - target: os/amazon-linux
    constraint: "2"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/lambda/latest/dg/java-image.html
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/linux/al2023/release-notes/vercmp-AL2-AL2023.12.html
  - target: runtime/java
    constraint: "8"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/lambda/latest/dg/java-image.html
---

AWS Lambda java 8.al2 base. AWS-published runtime base for container builds. The author selects it in the recipe. AWS managed zip runtimes use their selected language runtime separately. Default post-quantum TLS is undetermined for the workload.

Image or stack `public.ecr.aws/lambda/java:8.al2`. OpenJDK uses JSSE for standard Java TLS. Application-selected security providers may differ. AWS refreshes the published base tags. Lambda resolves the deployed container tag to a digest, so users rebuild and explicitly update the function to consume a new base.

Base OS. Amazon Linux 2.

System crypto evidence. OpenSSL openssl-libs or openssl11-libs (AL2 package family, per-tag presence and linkage unverified).

Platform entry [`cloud/aws`](https://doesitquantum.com/cloud/aws/).

Sources [lambda-java](https://docs.aws.amazon.com/lambda/latest/dg/java-image.html), [lambda](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html), [lambda-versions](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html), [amazon-packages](https://docs.aws.amazon.com/linux/al2023/ug/al2023-container-image-types.html), [amazon-vcmp](https://docs.aws.amazon.com/linux/al2023/release-notes/vercmp-AL2023.12-AL2023.12.html), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html), [amazon-al2](https://docs.aws.amazon.com/linux/al2023/release-notes/vercmp-AL2-AL2023.12.html).
