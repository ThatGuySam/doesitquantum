---
schema_version: 3
description: "AWS App Runner's Corretto 11 image provides a managed environment for building and running Java web services."
description_source: https://raw.githubusercontent.com/awsdocs/aws-app-runner-developer-guide/dbb4ef66b19acb850fa2f9e0505a61a4175a90d5/doc_source/service-source-code-java.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The deployed workload and its TLS settings need review.
  phase: both
aliases: []
id: aws-app-runner-corretto11
name: AWS App Runner Corretto 11 both (Docker image)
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
summary: AWS App Runner Corretto 11 both. AWS supplies the managed image after the source runtime is selected. Default post-quantum TLS is undetermined for the workload.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
dependencies:
  - target: os/amazon-linux
    constraint: "*"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
  - target: runtime/java
    constraint: "11"
    usage: possible
    basis: inferred
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code-java.html
---

AWS App Runner Corretto 11 both. AWS supplies the managed image after the source runtime is selected. Default post-quantum TLS is undetermined for the workload.

Image or stack `App Runner corretto11 both image`. OpenJDK uses JSSE for standard Java TLS. Application-selected security providers may differ. App Runner applies runtime updates within the selected version range on deployments and service updates. AWS limits the service to existing customers.

Base OS. Amazon Linux.

System crypto evidence. OpenSSL (unknown).

Platform entry [`cloud/aws`](https://doesitquantum.com/cloud/aws/).

Sources [apprunner](https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html), [apprunner-java](https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code-java.html), [apprunner-availability](https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html), [java-tls](https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html).
