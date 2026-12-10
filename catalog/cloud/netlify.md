---
schema_version: 3
description: Netlify hosts websites and manages HTTPS for hosted domains.
description_source: https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "netlify"
name: "Netlify-managed HTTPS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Netlify"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The HTTPS guide establishes issuance but gives no TLS group."
  sources:
    - url: "https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/"
      title: "HTTPS (SSL) | Netlify Docs"
      published: null
      accessed: "2026-12-03"
      quote: "automatically provision a certificate with Let’s Encrypt"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: "The managed Let’s Encrypt production chain uses classical signatures."
  sources:
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "A Post-Quantum Future for Let's Encrypt - Let's Encrypt"
      published: "2026-06-03"
      accessed: "2026-12-03"
      quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
    - url: "https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/"
      title: "HTTPS (SSL) | Netlify Docs"
      published: null
      accessed: "2026-12-03"
      quote: "automatically provision a certificate with Let’s Encrypt"
    - url: "https://letsencrypt.org/certificates/"
      title: "Chains of Trust - Let's Encrypt"
      published: null
      accessed: "2026-12-03"
      quote: "Key type: ECDSA P-384"
summary: "Use the managed certificate and check the negotiated key exchange for the deployed hostname."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/"
docs_title: "HTTPS (SSL) | Netlify Docs"
how_to_check: "Use the managed certificate and check the negotiated key exchange for the deployed hostname."
headline_scope: tls
scope_sources:
- url: https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/
  title: HTTPS (SSL) | Netlify Docs
  published: null
  accessed: '2026-12-03'
  quote: automatically provision a certificate with Let’s Encrypt
  id: key-exchange-1
- url: https://letsencrypt.org/2026/06/03/pq-certs
  title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
  published: '2026-06-03'
  accessed: '2026-12-03'
  quote: We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment.
  id: signatures-1
- url: https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/
  title: HTTPS (SSL) | Netlify Docs
  published: null
  accessed: '2026-12-03'
  quote: automatically provision a certificate with Let’s Encrypt
  id: signatures-2
- url: https://letsencrypt.org/certificates/
  title: Chains of Trust - Let's Encrypt
  published: null
  accessed: '2026-12-03'
  quote: 'Key type: ECDSA P-384'
  id: signatures-3
scopes:
- id: tls
  label: Netlify managed website HTTPS
  operation: tls
  plane: data
  applies_when: Use the managed certificate and check the negotiated key exchange for the deployed hostname.
  roles:
  - server
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  - signatures-1
  - signatures-2
  - signatures-3
  claims:
  - role: server
    capability: key_exchange
    status: unknown
    note: Netlify documents certificate issuance without providing the HTTPS key exchange group.
    source_refs:
    - key-exchange-1
  - role: server
    capability: signatures
    status: not-pq
    note: The managed Let’s Encrypt production chain uses classical signatures.
    basis: primary
    since_version: null
    algorithm: RSA / ECDSA
    source_refs:
    - signatures-1
    - signatures-2
    - signatures-3
  dependency_review:
    key_exchange: unreviewed
    signatures: partial
  requirements:
  - id: requirement-1
    role: server
    capability: signatures
    group: letsencrypt
    target: cloud/letsencrypt
    version_constraint: Netlify managed certificate
    applies_when: Use the managed certificate and check the negotiated key exchange for the deployed hostname.
    feature: Automatically provisioned website certificates
    source_refs:
    - key-exchange-1
    selection: selected
    evaluation:
      status: unresolved
      note: The issuer supplies the automatic certificate. Imported certificates are a separate path.
dependencies:
  - target: docker-images/netlify-build-noble
    constraint: netlify/build:noble
    usage: possible
    phase: build
    source: https://docs.netlify.com/build/configure-builds/available-software-at-build-time/
    basis: declared
---

Use the managed certificate and check the negotiated key exchange for the deployed hostname.

## Default images

- managed build default image [`netlify/build:noble`](https://doesitquantum.com/docker-images/netlify-build-noble/). Netlify documents Noble as the current build image. Docker Hub publishes the noble tag.

## Functions runtime

Netlify documents managed Functions runtimes separately from the Noble build image. The provider’s documentation gives no public runtime image reference. [Netlify Functions](https://docs.netlify.com/build/functions/overview/).
