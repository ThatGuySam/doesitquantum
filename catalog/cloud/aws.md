---
schema_version: 3
description: AWS supplies cloud computing, storage, networking, and managed software services.
description_source: https://aws.amazon.com/what-is-aws/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws"
name: "AWS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "AWS aligns with federal 2030 key-establishment and 2031 signing deadlines without giving one fleet-wide finish date."
  sources:
    - url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
      title: "AWS post-quantum cryptography migration plan | AWS Security Blog"
      published: null
      accessed: "2026-12-03"
      quote: "This transition will happen in phases"
    - url: "https://aws.amazon.com/blogs/publicsector/how-aws-is-helping-federal-agencies-lead-in-quantum-computing-and-post-quantum-security/"
      title: "How AWS is helping federal agencies lead in quantum computing and post-quantum security | AWS Public Sector Blog"
      published: null
      accessed: "2026-12-03"
      quote: "in alignment with the 2030 and 2031 deadlines outlined in the Executive Order."
    - url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html
      title: Amazon RDS Proxy hybrid key exchange limitations
      published: null
      accessed: 2026-12-20
      quote: "RDS Proxy currently does not support hybrid post-quantum named groups."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Public and private certificates have different capabilities."
  sources:
    - url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html"
      title: "AWS Certificate Manager public certificate characteristics and limitations - AWS Certificate Manager"
      published: null
      accessed: "2026-12-03"
      quote: "ACM supports these RSA and ECDSA public key algorithms"
summary: "AWS is not fully post-quantum because RDS Proxy lacks hybrid key exchange and ACM public certificates use classical keys."
last_verified: "2026-12-20"
confidence: "primary"
statement_hosts:
  - "aws.amazon.com"
statements:
  - url: "https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/"
    title: "Accelerating the adoption of post-quantum cryptography | Amazon Web Services"
    publisher: "Amazon Web Services"
    published: "2026-12-02"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We’ve already migrated a significant majority of our API endpoints to support post-quantum cryptography and are accelerating our plans to complete this migration."
  - url: "https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/"
    title: "AWS post-quantum cryptography migration plan | Amazon Web Services"
    publisher: "Amazon Web Services"
    published: "2024-12-05"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "This transition will happen in phases, starting with systems that communicate over untrusted networks such as the internet."
  - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
    title: "Support for Post-Quantum Confidentiality | Amazon Web Services (AWS)"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "The endpoints transparently enforce use of PQ key exchange for any client that advertises support for ML-KEM."
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: AWS product portfolio
    operation: provider-portfolio
    plane: data
    applies_when: The provider’s cataloged products have individually assessed operations.
    roles: []
    role_coverage: unreviewed
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Amazon S3 regional endpoint TLS
    operation: tls
    plane: data
    applies_when: Inbound TLS 1.3 to S3 endpoints that support hybrid TLS.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: cloud/aws-s3
        version_constraint: Amazon S3 API endpoints in the documented rollout
        applies_when: Inbound TLS 1.3 to S3 endpoints that support hybrid TLS.
        feature: Amazon S3 regional endpoint TLS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: docker-images/aws-app-runner-nodejs22-build
    constraint: App Runner nodejs22 build image
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
    basis: declared
  - target: docker-images/aws-app-runner-nodejs22-runtime
    constraint: App Runner nodejs22 runtime image
    usage: possible
    phase: runtime
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
    basis: declared
  - target: docker-images/aws-app-runner-python311-build
    constraint: App Runner python311 build image
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
    basis: declared
  - target: docker-images/aws-app-runner-python311-runtime
    constraint: App Runner python311 runtime image
    usage: possible
    phase: runtime
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
    basis: declared
  - target: docker-images/aws-app-runner-corretto11
    constraint: App Runner corretto11 both image
    usage: possible
    phase: both
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
    basis: declared
  - target: docker-images/aws-app-runner-corretto8
    constraint: App Runner corretto8 both image
    usage: possible
    phase: both
    source: https://docs.aws.amazon.com/apprunner/latest/dg/service-source-code.html
    basis: declared
  - target: docker-images/aws-codebuild-standard-6-0
    constraint: aws/codebuild/standard:6.0
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
    basis: declared
  - target: docker-images/aws-codebuild-amazonlinux-x86_64-standard-5-0
    constraint: aws/codebuild/amazonlinux-x86_64-standard:5.0
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
    basis: declared
  - target: docker-images/aws-codebuild-amazonlinux-aarch64-standard-3-0
    constraint: aws/codebuild/amazonlinux-aarch64-standard:3.0
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
    basis: declared
  - target: docker-images/aws-codebuild-standard-8-0
    constraint: aws/codebuild/standard:8.0
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
    basis: declared
  - target: docker-images/aws-codebuild-standard-7-0
    constraint: aws/codebuild/standard:7.0
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
    basis: declared
  - target: docker-images/aws-codebuild-amazonlinux-x86_64-standard-6-0
    constraint: aws/codebuild/amazonlinux-x86_64-standard:6.0
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
    basis: declared
  - target: docker-images/aws-codebuild-amazonlinux-aarch64-standard-4-0
    constraint: aws/codebuild/amazonlinux-aarch64-standard:4.0
    usage: possible
    phase: build
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-available.html
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryptionInTransit.PQ-TLS.html
    title: Amazon S3 regional endpoint TLS
    published: null
    accessed: 2026-12-10
    quote: Hybrid post-quantum TLS is supported for all S3 endpoints except for Multi-Region Access Points.
---

AWS is not fully post-quantum because RDS Proxy lacks hybrid key exchange and ACM public certificates use classical keys.

## Default images

- App Runner Node.js 22 build default image [`App Runner nodejs22 build image`](https://doesitquantum.com/docker-images/aws-app-runner-nodejs22-build/). AWS supplies the managed image after the source runtime is selected.
- App Runner Node.js 22 runtime default image [`App Runner nodejs22 runtime image`](https://doesitquantum.com/docker-images/aws-app-runner-nodejs22-runtime/). AWS supplies the managed image after the source runtime is selected.
- App Runner Python 3.11 build default image [`App Runner python311 build image`](https://doesitquantum.com/docker-images/aws-app-runner-python311-build/). AWS supplies the managed image after the source runtime is selected.
- App Runner Python 3.11 runtime default image [`App Runner python311 runtime image`](https://doesitquantum.com/docker-images/aws-app-runner-python311-runtime/). AWS supplies the managed image after the source runtime is selected.
- App Runner Corretto 11 both default image [`App Runner corretto11 both image`](https://doesitquantum.com/docker-images/aws-app-runner-corretto11/). AWS supplies the managed image after the source runtime is selected.
- App Runner Corretto 8 both default image [`App Runner corretto8 both image`](https://doesitquantum.com/docker-images/aws-app-runner-corretto8/). AWS supplies the managed image after the source runtime is selected.
- CodeBuild standard 6.0 default image [`aws/codebuild/standard:6.0`](https://doesitquantum.com/docker-images/aws-codebuild-standard-6-0/). Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family.
- CodeBuild amazonlinux-x86_64-standard 5.0 default image [`aws/codebuild/amazonlinux-x86_64-standard:5.0`](https://doesitquantum.com/docker-images/aws-codebuild-amazonlinux-x86_64-standard-5-0/). Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family.
- CodeBuild amazonlinux-aarch64-standard 3.0 default image [`aws/codebuild/amazonlinux-aarch64-standard:3.0`](https://doesitquantum.com/docker-images/aws-codebuild-amazonlinux-aarch64-standard-3-0/). Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family.
- CodeBuild standard 8.0 default image [`aws/codebuild/standard:8.0`](https://doesitquantum.com/docker-images/aws-codebuild-standard-8-0/). Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family.
- CodeBuild standard 7.0 default image [`aws/codebuild/standard:7.0`](https://doesitquantum.com/docker-images/aws-codebuild-standard-7-0/). Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family.
- CodeBuild amazonlinux-x86_64-standard 6.0 default image [`aws/codebuild/amazonlinux-x86_64-standard:6.0`](https://doesitquantum.com/docker-images/aws-codebuild-amazonlinux-x86_64-standard-6-0/). Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family.
- CodeBuild amazonlinux-aarch64-standard 4.0 default image [`aws/codebuild/amazonlinux-aarch64-standard:4.0`](https://doesitquantum.com/docker-images/aws-codebuild-amazonlinux-aarch64-standard-4-0/). Managed build image after choosing the compute OS and image family. The console can follow the latest image revision within that family.

## Selectable Lambda base images

For a container deployment, the Dockerfile selects the base image. AWS publishes supported Lambda bases by runtime, including [Node.js 26](https://doesitquantum.com/docker-images/aws-lambda-nodejs-26/), [Python 3.15](https://doesitquantum.com/docker-images/aws-lambda-python-3-15/), and [Amazon Linux 2023 for a custom runtime](https://doesitquantum.com/docker-images/aws-lambda-provided-al2023/).

## Official statements

- [Accelerating the adoption of post-quantum cryptography &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/accelerating-the-adoption-of-post-quantum-cryptography/>) · 2026-12-02
- [AWS post-quantum cryptography migration plan &#124; Amazon Web Services](<https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/>) · 2024-12-05
- [Support for Post-Quantum Confidentiality &#124; Amazon Web Services &#40;AWS&#41;](<https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/>) · read 2026-12-03
