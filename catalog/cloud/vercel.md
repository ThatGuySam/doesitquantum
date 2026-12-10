---
schema_version: 3
description: Vercel hosts web applications and serves their deployments over HTTPS.
description_source: https://vercel.com/changelog/post-quantum-crypto
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "vercel"
name: "Vercel CDN"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Vercel"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: Enabled by default on Vercel-hosted domains since 2025-11-07; reconfirmed in Vercel’s 2026-12-03 statement.
  sources:
    - url: https://vercel.com/changelog/post-quantum-crypto
      title: Vercel now supports post-quantum cryptography
      published: 2025-11-07
      accessed: 2026-12-09
      quote: Modern browsers will automatically use it with no configuration or additional cost required.
    - url: https://vercel.com/blog/vercels-response-to-the-nsa-guidance-on-post-quantum-cryptography
      title: Vercel’s response to the NSA guidance on post-quantum cryptography
      published: 2026-12-03
      accessed: 2026-12-09
      quote: has enabled X25519MLKEM768 by default since November 7, 2025
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: "This covers Vercel-managed Let’s Encrypt certificates."
  sources:
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "A Post-Quantum Future for Let's Encrypt - Let's Encrypt"
      published: null
      accessed: "2026-12-03"
      quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
    - url: "https://vercel.com/changelog/upcoming-change-in-lets-encrypt-chain-of-trust"
      title: "Upcoming change in Let's Encrypt Chain of Trust - Vercel"
      published: null
      accessed: "2026-12-03"
      quote: "Vercel uses Let's Encrypt as its certificate authority (CA) to auto-provision TLS certificates"
summary: "Use a current browser for the Vercel edge and verify any upstream connection separately."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://vercel.com/changelog/post-quantum-crypto"
docs_title: "Vercel now supports post-quantum cryptography"
how_to_check: "Use a current browser for the Vercel edge and verify any upstream connection separately."
effective: "2025-11-07"
statements:
  - url: https://vercel.com/blog/vercels-response-to-the-nsa-guidance-on-post-quantum-cryptography
    title: Vercel’s response to the NSA guidance on post-quantum cryptography
    publisher: Vercel
    published: 2026-12-03
    accessed: 2026-12-09
    kind: announcement
    quote: are ready to roll out post-quantum TLS certificates automatically as certificate authorities adopt new standards and browsers implement them with no customer action required.
  - url: https://vercel.com/changelog/post-quantum-crypto
    title: Vercel now supports post-quantum cryptography
    publisher: Vercel
    published: 2025-11-07
    accessed: 2026-12-03
    kind: release-notes
    quote: Vercel now supports post-quantum encryption during TLS handshakes, protecting applications against these future risks.
headline_scope: tls
scope_sources:
  - url: https://vercel.com/changelog/post-quantum-crypto
    title: Vercel now supports post-quantum cryptography
    published: '2025-11-07'
    accessed: '2026-12-03'
    quote: Modern browsers will automatically use it with no configuration or additional cost required.
    id: key-exchange-1
  - url: https://letsencrypt.org/2026/06/03/pq-certs
    title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
    published: null
    accessed: '2026-12-03'
    quote: We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment.
    id: signatures-1
  - url: https://vercel.com/changelog/upcoming-change-in-lets-encrypt-chain-of-trust
    title: Upcoming change in Let's Encrypt Chain of Trust - Vercel
    published: null
    accessed: '2026-12-03'
    quote: Vercel uses Let's Encrypt as its certificate authority (CA) to auto-provision TLS certificates
    id: signatures-2
scopes:
  - id: tls
    label: Vercel edge inbound HTTPS
    operation: tls
    plane: data
    applies_when: Use a current browser for the Vercel edge and verify any upstream connection separately.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Use a current browser for the Vercel edge and verify any upstream connection separately.
        basis: primary
        since_version: '2025-11-07'
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: This covers Vercel-managed Let’s Encrypt certificates.
        basis: primary
        since_version: null
        algorithm: RSA / ECDSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: docker-images/vercel-build
    constraint: Vercel build image
    usage: possible
    phase: build
    source: https://vercel.com/docs/builds/build-image
    basis: declared
---

Use a current browser for the Vercel edge and verify any upstream connection separately.

## Default images

- managed build default image [`Vercel build image`](https://doesitquantum.com/docker-images/vercel-build/). Vercel selects its managed build image for framework and source builds.

## Functions runtime

Vercel selects a Functions runtime based on the function’s language and configuration. The provider’s documentation gives no public runtime image reference. [Vercel Functions runtimes](https://vercel.com/docs/functions/runtimes).

## Official statements

- [Vercel’s response to the NSA guidance on post-quantum cryptography](<https://vercel.com/blog/vercels-response-to-the-nsa-guidance-on-post-quantum-cryptography>) · 2026-12-03
- [Vercel now supports post-quantum cryptography](<https://vercel.com/changelog/post-quantum-crypto>) · 2025-11-07
