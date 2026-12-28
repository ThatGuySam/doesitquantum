---
schema_version: 3
description: "This AWS Lambda base image runs containerized .NET 10 functions."
description_source: https://raw.githubusercontent.com/aws/aws-lambda-base-images/912a0051a3a89b8c89c3c750b43068ff67e8425b/README.md
latest_known_version: public.ecr.aws/lambda/dotnet:10
latest_known_version_source: https://docs.aws.amazon.com/lambda/latest/dg/csharp-image.html
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: runtime
aliases: []
id: aws-lambda-dotnet-10
name: AWS Lambda dotnet 10 base (Docker image)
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
summary: AWS Lambda dotnet 10 base. AWS-published runtime base for container builds. The author selects it in the recipe. AWS managed zip runtimes use their selected language runtime separately. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.aws.amazon.com/lambda/latest/dg/csharp-image.html
dependencies:
  - target: os/amazon-linux
    constraint: "2023"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/lambda/latest/dg/csharp-image.html
  - target: tool/openssl
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/linux/al2023/ug/al2023-container-image-types.html
  - target: runtime/dotnet
    constraint: "10"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/lambda/latest/dg/csharp-image.html
---

AWS Lambda dotnet 10 base. AWS-published runtime base for container builds. The author selects it in the recipe. AWS managed zip runtimes use their selected language runtime separately. Default post-quantum TLS is undetermined for the workload.

Image or stack `public.ecr.aws/lambda/dotnet:10`. On Linux .NET uses OpenSSL through the platform crypto abstraction. AWS refreshes the published base tags. Lambda resolves the deployed container tag to a digest, so users rebuild and explicitly update the function to consume a new base.

Base OS. Amazon Linux 2023.

System crypto evidence. OpenSSL openssl-libs (minimal AL2023 base lists package; per-tag RPM revision unverified). The package index lists `3.5.8-1.amzn2023.0.3`.

Platform entry [`cloud/aws`](https://doesitquantum.com/cloud/aws/).

Sources [lambda-dotnet](https://docs.aws.amazon.com/lambda/latest/dg/csharp-image.html), [lambda](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html), [lambda-versions](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html), [amazon-packages](https://docs.aws.amazon.com/linux/al2023/ug/al2023-container-image-types.html), [amazon-vcmp](https://docs.aws.amazon.com/linux/al2023/release-notes/vercmp-AL2023.12-AL2023.12.html), [dotnet-linux](https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography).
