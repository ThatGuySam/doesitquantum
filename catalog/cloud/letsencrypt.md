---
schema_version: 3
description: Let's Encrypt is a certificate authority that issues TLS certificates.
description_source: https://letsencrypt.org/2026/11/05/sta-pq-funding
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "letsencrypt"
name: "Let’s Encrypt production public certificate issuance"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Internet Security Research Group"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "A Post-Quantum Future for Let's Encrypt - Let's Encrypt"
      published: "2026-06-03"
      accessed: "2026-12-03"
      quote: "the ACME protocol our subscribers use to obtain certificates"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://letsencrypt.org/2026/06/03/pq-certs"
      title: "A Post-Quantum Future for Let's Encrypt - Let's Encrypt"
      published: "2026-06-03"
      accessed: "2026-12-03"
      quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
    - url: "https://letsencrypt.org/certificates/"
      title: "Chains of Trust - Let's Encrypt"
      published: null
      accessed: "2026-12-03"
      quote: "Key type: RSA 4096"
summary: "Let’s Encrypt is aiming for general availability of Merkle Tree Certificates in early February 2027."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "letsencrypt.org"
statements:
  - url: "https://letsencrypt.org/2026/12/03/crypto-algorithms"
    title: "Cryptographic Algorithm Plans and Recommendations"
    publisher: "Internet Security Research Group"
    published: "2026-12-03"
    accessed: "2026-12-06"
    kind: "roadmap"
    quote: "we are aiming to make MTCs generally available in early February 2027."
    target_date: "2027"
  - url: "https://letsencrypt.org/2026/11/05/sta-pq-funding"
    title: "€1M from Sovereign Tech Agency to Fuel Post-Quantum Readiness at Let's Encrypt"
    publisher: "Internet Security Research Group"
    published: "2026-11-05"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "This investment will help pave the path for free post-quantum Merkle Tree Certificates for people globally."
  - url: "https://letsencrypt.org/2026/06/03/pq-certs"
    title: "A Post-Quantum Future for Let's Encrypt"
    publisher: "Internet Security Research Group"
    published: "2026-06-03"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment."
    target_date: "2027"
headline_scope: certificate-signing
scope_sources:
  - url: https://letsencrypt.org/2026/06/03/pq-certs
    title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
    published: '2026-06-03'
    accessed: '2026-12-03'
    quote: the ACME protocol our subscribers use to obtain certificates
    id: key-exchange-1
  - url: https://letsencrypt.org/2026/06/03/pq-certs
    title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
    published: '2026-06-03'
    accessed: '2026-12-03'
    quote: We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment.
    id: signatures-1
  - url: https://letsencrypt.org/certificates/
    title: Chains of Trust - Let's Encrypt
    published: null
    accessed: '2026-12-03'
    quote: 'Key type: RSA 4096'
    id: signatures-2
scopes:
  - id: certificate-signing
    label: ACME public certificate signing
    operation: certificate-signing
    plane: data
    applies_when: Let’s Encrypt is aiming for general availability of Merkle Tree Certificates in early February 2027.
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
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: Let’s Encrypt is aiming for general availability of Merkle Tree Certificates in early February 2027.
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
---

Let’s Encrypt is aiming for general availability of Merkle Tree Certificates in early February 2027.

## Official statements

- [Cryptographic Algorithm Plans and Recommendations](<https://letsencrypt.org/2026/12/03/crypto-algorithms>) · 2026-12-03 · Target 2027
- [€1M from Sovereign Tech Agency to Fuel Post-Quantum Readiness at Let&#39;s Encrypt](<https://letsencrypt.org/2026/11/05/sta-pq-funding>) · 2026-11-05
- [A Post-Quantum Future for Let&#39;s Encrypt](<https://letsencrypt.org/2026/06/03/pq-certs>) · 2026-06-03 · Target 2027
