---
schema_version: 3
description: AWS App Runner’s Python 3.11 build environment runs the build command configured for a source repository.
description_source: https://raw.githubusercontent.com/aws/aws-cdk/488a2c246d1fe0f0b94994d5570b3fffc1536aeb/packages/@aws-cdk/aws-apprunner-alpha/lib/service.ts
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: build
aliases: []
id: aws-app-runner-python311-build
name: AWS App Runner Python 3.11 build (Docker image)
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
summary: AWS App Runner Python 3.11 build. AWS supplies the managed image after the source runtime is selected. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
dependencies:
  - target: os/amazon-linux
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
  - target: runtime/python
    constraint: "3.11"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code-python.html
---

AWS App Runner Python 3.11 build. AWS supplies the managed image after the source runtime is selected. Default post-quantum TLS is undetermined for the workload.

Image or stack `App Runner python311 build image`. Python ssl uses OpenSSL. The package table alone leaves the managed binary's linkage and loaded version unverified. App Runner applies runtime updates within the selected version range on deployments and service updates. AWS limits the service to existing customers.

Base OS. Amazon Linux.

System crypto evidence. OpenSSL (unknown).

Platform entry [`cloud/aws`](https://doesitquantum.com/cloud/aws/).

Sources [apprunner](https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html), [apprunner-python](https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code-python.html), [apprunner-availability](https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html), [python-tls](https://docs.python.org/3/library/ssl.html).
