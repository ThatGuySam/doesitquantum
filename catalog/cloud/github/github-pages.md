---
schema_version: 3
description: GitHub Pages serves static websites from GitHub repositories.
description_source: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "github-pages"
name: "GitHub Pages managed HTTPS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: "github"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Certificate issuance does not identify the connection’s key exchange."
  sources:
    - url: "https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https"
      title: "Securing your GitHub Pages site with HTTPS - GitHub Docs"
      published: null
      accessed: "2026-12-03"
      quote: "request a TLS certificate from Let's Encrypt"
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
    - url: "https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https"
      title: "Securing your GitHub Pages site with HTTPS - GitHub Docs"
      published: null
      accessed: "2026-12-03"
      quote: "request a TLS certificate from Let's Encrypt"
    - url: "https://letsencrypt.org/certificates/"
      title: "Chains of Trust - Let's Encrypt"
      published: null
      accessed: "2026-12-03"
      quote: "Key type: ECDSA P-384"
summary: "Enforce HTTPS and verify the handshake for the actual Pages hostname."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https"
docs_title: "Securing your GitHub Pages site with HTTPS - GitHub Docs"
how_to_check: "Enforce HTTPS and verify the handshake for the actual Pages hostname."
headline_scope: tls
scope_sources:
  - url: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
    title: Securing your GitHub Pages site with HTTPS - GitHub Docs
    published: null
    accessed: '2026-12-03'
    quote: request a TLS certificate from Let's Encrypt
    id: key-exchange-1
  - url: https://letsencrypt.org/2026/06/03/pq-certs
    title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
    published: '2026-06-03'
    accessed: '2026-12-03'
    quote: We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment.
    id: signatures-1
  - url: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
    title: Securing your GitHub Pages site with HTTPS - GitHub Docs
    published: null
    accessed: '2026-12-03'
    quote: request a TLS certificate from Let's Encrypt
    id: signatures-2
  - url: https://letsencrypt.org/certificates/
    title: Chains of Trust - Let's Encrypt
    published: null
    accessed: '2026-12-03'
    quote: 'Key type: ECDSA P-384'
    id: signatures-3
scopes:
  - id: tls
    label: GitHub Pages custom-domain HTTPS
    operation: tls
    plane: data
    applies_when: Enforce HTTPS and verify the handshake for the actual Pages hostname.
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
        note: Certificate issuance does not identify the Pages TLS key exchange.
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
        version_constraint: GitHub Pages managed certificate
        applies_when: Enforce HTTPS and verify the handshake for the actual Pages hostname.
        feature: Managed custom-domain TLS certificate issuance
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Pages documents requesting a certificate from its issuer. Authentication applies to the managed certificate path.
---

Enforce HTTPS and verify the handshake for the actual Pages hostname.
