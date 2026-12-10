---
schema_version: 3
description: Google Cloud provides cloud infrastructure and managed application services.
description_source: https://cloud.google.com/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp"
name: "Google Cloud"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Google publishes a migration target."
  sources:
    - url: "https://cloud.google.com/security/resources/post-quantum-cryptography"
      title: "Post-quantum cryptography (PQC) | Google Cloud"
      published: null
      accessed: "2026-12-03"
      quote: "migrate Google Cloud to post-quantum cryptography by 2029"
    - url: "https://publicpolicy.google/security/pqc/"
      title: "PQC | Google Public Policy"
      published: null
      accessed: "2026-12-03"
      quote: "We’ve set a 2029 target to complete our post-quantum migration."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "CA Service has a narrower signing list than Cloud KMS."
  sources:
    - url: "https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm"
      title: "Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "two families of algorithms for asymmetric signing operations suitable for CAs: RSA and ECDSA."
summary: "Google Cloud is not fully post-quantum because the load-balancer rollout covers frontends and CA Service still lists RSA and ECDSA."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "developers.google.com"
  - "cloud.google.com"
statements:
  - url: "https://developers.google.com/public-key-infrastructure/updates/december2026-issuing-ca-defaults"
    title: "Google Trust Services December 2026 issuing CA update"
    publisher: "Google"
    published: "2026-12-03"
    accessed: "2026-12-08"
    kind: "roadmap"
    quote: "We plan to make an MTC test endpoint available in January 2027"
  - url: "https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap"
    title: "PQC in Plaintext: Google Cloud’s post-quantum cryptography roadmap | Google Cloud Blog"
    publisher: "Google Cloud"
    published: "2026-08-11"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "We plan to achieve full PQC readiness by 2029, when our efforts converge."
    target_date: "2029"
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: Google Cloud product portfolio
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
    label: Google Cloud load-balancer frontend TLS
    operation: tls
    plane: data
    applies_when: Inbound TLS to the supported Google Cloud load-balancer frontend.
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
        target: cloud/gcp-lb
        version_constraint: Google Cloud load balancer and its SSL policy
        applies_when: Inbound TLS to the supported Google Cloud load-balancer frontend.
        feature: Google Cloud load-balancer frontend TLS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: docker-images/gcp-buildpacks-google-24-builder
    constraint: gcr.io/buildpacks/builder:google-24
    usage: possible
    phase: build
    source: https://docs.cloud.google.com/docs/buildpacks/support-policy
    basis: declared
  - target: docker-images/gcp-buildpacks-google-24-build
    constraint: gcr.io/buildpacks/google-24/build
    usage: possible
    phase: build
    source: https://docs.cloud.google.com/docs/buildpacks/support-policy
    basis: declared
  - target: docker-images/gcp-buildpacks-google-24-run
    constraint: gcr.io/buildpacks/google-24/run
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/docs/buildpacks/support-policy
    basis: declared
  - target: docker-images/gcp-functions-nodejs26
    constraint: google-24/nodejs26
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-nodejs24
    constraint: google-24/nodejs24
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-nodejs22
    constraint: google-22/nodejs22
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-python315
    constraint: google-24/python315
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-python314
    constraint: google-24/python314
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-python313
    constraint: google-22/python313
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-python312
    constraint: google-22/python312
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-python311
    constraint: google-22/python311
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-python310
    constraint: google-22/python310
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-go127
    constraint: google-24/go127
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-go126
    constraint: google-24/go126
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-go125
    constraint: google-22/go125
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-go124
    constraint: google-22/go124
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-java25
    constraint: google-24/java25
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-java21
    constraint: google-22/java21
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-java17
    constraint: google-22/java17
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-ruby40
    constraint: google-24-full/ruby40
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-ruby34
    constraint: google-22/ruby34
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-ruby33
    constraint: google-22/ruby33
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-php85
    constraint: google-24-full/php85
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-php84
    constraint: google-22-full/php84
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-php83
    constraint: google-22-full/php83
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-php82
    constraint: google-22-full/php82
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-dotnet10
    constraint: google-24/dotnet10
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
  - target: docker-images/gcp-functions-dotnet8
    constraint: google-22/dotnet8
    usage: possible
    phase: runtime
    source: https://docs.cloud.google.com/run/docs/runtimes/function-runtimes
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls
    title: Google Cloud load-balancer frontend TLS
    published: null
    accessed: 2026-12-10
    quote: Post-quantum key exchange is supported only for frontend TLS connections
---

Google Cloud is not fully post-quantum because the load-balancer rollout covers frontends and CA Service still lists RSA and ECDSA.

## Default images

- Buildpacks google-24 builder default image [`gcr.io/buildpacks/builder:google-24`](https://doesitquantum.com/docker-images/gcp-buildpacks-google-24-builder/). Cloud Run chooses the latest Google builder when source is deployed without a Dockerfile through the conventional buildpack path.
- Buildpacks google-24 build default image [`gcr.io/buildpacks/google-24/build`](https://doesitquantum.com/docker-images/gcp-buildpacks-google-24-build/). Cloud Run chooses the latest Google builder when source is deployed without a Dockerfile through the conventional buildpack path.
- Buildpacks google-24 run default image [`gcr.io/buildpacks/google-24/run`](https://doesitquantum.com/docker-images/gcp-buildpacks-google-24-run/). Cloud Run chooses the latest Google builder when source is deployed without a Dockerfile through the conventional buildpack path.
- Cloud Run functions nodejs26 default image [`google-24/nodejs26`](https://doesitquantum.com/docker-images/gcp-functions-nodejs26/). Google's default stack for this selected function runtime.
- Cloud Run functions nodejs24 default image [`google-24/nodejs24`](https://doesitquantum.com/docker-images/gcp-functions-nodejs24/). Google's default stack for this selected function runtime.
- Cloud Run functions nodejs22 default image [`google-22/nodejs22`](https://doesitquantum.com/docker-images/gcp-functions-nodejs22/). Google's default stack for this selected function runtime.
- Cloud Run functions python315 default image [`google-24/python315`](https://doesitquantum.com/docker-images/gcp-functions-python315/). Google's default stack for this selected function runtime.
- Cloud Run functions python314 default image [`google-24/python314`](https://doesitquantum.com/docker-images/gcp-functions-python314/). Google's default stack for this selected function runtime.
- Cloud Run functions python313 default image [`google-22/python313`](https://doesitquantum.com/docker-images/gcp-functions-python313/). Google's default stack for this selected function runtime.
- Cloud Run functions python312 default image [`google-22/python312`](https://doesitquantum.com/docker-images/gcp-functions-python312/). Google's default stack for this selected function runtime.
- Cloud Run functions python311 default image [`google-22/python311`](https://doesitquantum.com/docker-images/gcp-functions-python311/). Google's default stack for this selected function runtime.
- Cloud Run functions python310 default image [`google-22/python310`](https://doesitquantum.com/docker-images/gcp-functions-python310/). Google's default stack for this selected function runtime.
- Cloud Run functions go127 default image [`google-24/go127`](https://doesitquantum.com/docker-images/gcp-functions-go127/). Google's default stack for this selected function runtime.
- Cloud Run functions go126 default image [`google-24/go126`](https://doesitquantum.com/docker-images/gcp-functions-go126/). Google's default stack for this selected function runtime.
- Cloud Run functions go125 default image [`google-22/go125`](https://doesitquantum.com/docker-images/gcp-functions-go125/). Google's default stack for this selected function runtime.
- Cloud Run functions go124 default image [`google-22/go124`](https://doesitquantum.com/docker-images/gcp-functions-go124/). Google's default stack for this selected function runtime.
- Cloud Run functions java25 default image [`google-24/java25`](https://doesitquantum.com/docker-images/gcp-functions-java25/). Google's default stack for this selected function runtime.
- Cloud Run functions java21 default image [`google-22/java21`](https://doesitquantum.com/docker-images/gcp-functions-java21/). Google's default stack for this selected function runtime.
- Cloud Run functions java17 default image [`google-22/java17`](https://doesitquantum.com/docker-images/gcp-functions-java17/). Google's default stack for this selected function runtime.
- Cloud Run functions ruby40 default image [`google-24-full/ruby40`](https://doesitquantum.com/docker-images/gcp-functions-ruby40/). Google's default stack for this selected function runtime.
- Cloud Run functions ruby34 default image [`google-22/ruby34`](https://doesitquantum.com/docker-images/gcp-functions-ruby34/). Google's default stack for this selected function runtime.
- Cloud Run functions ruby33 default image [`google-22/ruby33`](https://doesitquantum.com/docker-images/gcp-functions-ruby33/). Google's default stack for this selected function runtime.
- Cloud Run functions php85 default image [`google-24-full/php85`](https://doesitquantum.com/docker-images/gcp-functions-php85/). Google's default stack for this selected function runtime.
- Cloud Run functions php84 default image [`google-22-full/php84`](https://doesitquantum.com/docker-images/gcp-functions-php84/). Google's default stack for this selected function runtime.
- Cloud Run functions php83 default image [`google-22-full/php83`](https://doesitquantum.com/docker-images/gcp-functions-php83/). Google's default stack for this selected function runtime.
- Cloud Run functions php82 default image [`google-22-full/php82`](https://doesitquantum.com/docker-images/gcp-functions-php82/). Google's default stack for this selected function runtime.
- Cloud Run functions dotnet10 default image [`google-24/dotnet10`](https://doesitquantum.com/docker-images/gcp-functions-dotnet10/). Google's default stack for this selected function runtime.
- Cloud Run functions dotnet8 default image [`google-22/dotnet8`](https://doesitquantum.com/docker-images/gcp-functions-dotnet8/). Google's default stack for this selected function runtime.

## Official statements

- [Google Trust Services December 2026 issuing CA update](<https://developers.google.com/public-key-infrastructure/updates/december2026-issuing-ca-defaults>) · 2026-12-03
- [PQC in Plaintext: Google Cloud’s post-quantum cryptography roadmap &#124; Google Cloud Blog](<https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap>) · 2026-08-11 · Target 2029
