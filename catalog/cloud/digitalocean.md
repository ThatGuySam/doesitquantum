---
schema_version: 3
description: DigitalOcean offers cloud infrastructure including managed load balancers.
description_source: https://docs.digitalocean.com/products/networking/load-balancers/how-to/ssl-termination/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "digitalocean"
name: "DigitalOcean managed load-balancer TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "DigitalOcean"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: DigitalOcean’s managed Load Balancer limits and SSL termination docs confirm inbound TLS 1.3, but provide no supported-group list or hybrid-negotiation default.
  sources:
    - url: https://docs.digitalocean.com/products/networking/load-balancers/details/limits/
      title: Load Balancers Limits | DigitalOcean Documentation
      published: null
      accessed: 2026-12-11
      quote: DigitalOcean Load Balancers only support TLS 1.2 and TLS 1.3 for incoming connections
    - url: https://docs.digitalocean.com/products/networking/load-balancers/how-to/ssl-termination/
      title: How to Configure SSL Termination | DigitalOcean Documentation
      published: null
      accessed: 2026-12-11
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
    - url: "https://docs.digitalocean.com/products/networking/load-balancers/how-to/ssl-termination/"
      title: "How to Configure SSL Termination | DigitalOcean Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Let’s Encrypt integration to create a fully managed SSL certificate."
    - url: "https://letsencrypt.org/certificates/"
      title: "Chains of Trust - Let's Encrypt"
      published: null
      accessed: "2026-12-03"
      quote: "Key type: ECDSA P-384"
summary: DigitalOcean’s managed load balancer supports TLS 1.3, but hybrid negotiation remains unverified. Its managed Let’s Encrypt chain uses classical signatures.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.digitalocean.com/products/networking/load-balancers/how-to/ssl-termination/"
docs_title: "How to Configure SSL Termination | DigitalOcean Documentation"
how_to_check: "Check the load-balancer handshake and distinguish managed Let’s Encrypt certificates from uploaded certificates."
statements:
  - url: "https://docs.digitalocean.com/products/networking/load-balancers/details/limits/"
    title: "Load Balancers Limits | DigitalOcean Documentation"
    publisher: "DigitalOcean"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Let’s Encrypt TLS certificates are ECDSA P-256."
headline_scope: tls
scope_sources:
  - url: https://docs.digitalocean.com/products/networking/load-balancers/how-to/ssl-termination/
    title: How to Configure SSL Termination | DigitalOcean Documentation
    published: null
    accessed: 2026-12-03
    quote: DigitalOcean Load Balancers only support TLS 1.2 and TLS 1.3 for incoming connections
    id: key-exchange-1
  - url: https://letsencrypt.org/2026/06/03/pq-certs
    title: A Post-Quantum Future for Let's Encrypt - Let's Encrypt
    published: 2026-06-03
    accessed: 2026-12-03
    quote: We are targeting late 2026 for a staging environment that issues MTCs, and 2027 for a production-ready environment.
    id: signatures-1
  - url: https://docs.digitalocean.com/products/networking/load-balancers/how-to/ssl-termination/
    title: How to Configure SSL Termination | DigitalOcean Documentation
    published: null
    accessed: 2026-12-03
    quote: Let’s Encrypt integration to create a fully managed SSL certificate.
    id: signatures-2
  - url: https://letsencrypt.org/certificates/
    title: Chains of Trust - Let's Encrypt
    published: null
    accessed: 2026-12-03
    quote: "Key type: ECDSA P-384"
    id: signatures-3
  - url: https://docs.digitalocean.com/products/networking/load-balancers/details/limits/
    title: Load Balancers Limits | DigitalOcean Documentation
    published: null
    accessed: 2026-12-11
    quote: DigitalOcean Load Balancers only support TLS 1.2 and TLS 1.3 for incoming connections
    id: search-gap-key-exchange-1
scopes:
  - id: tls
    label: Load Balancer inbound HTTPS
    operation: tls
    plane: data
    applies_when: DigitalOcean’s managed load balancer supports TLS 1.3, but hybrid negotiation remains unverified. Its managed Let’s Encrypt chain uses classical signatures.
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
        note: DigitalOcean’s managed Load Balancer limits and SSL termination docs confirm inbound TLS 1.3, but provide no supported-group list or hybrid-negotiation default.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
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
      signatures: unreviewed
    requirements: []
---

DigitalOcean’s managed load balancer supports TLS 1.3, but hybrid negotiation remains unverified. Its managed Let’s Encrypt chain uses classical signatures.

## Official statements

- [Load Balancers Limits &#124; DigitalOcean Documentation](<https://docs.digitalocean.com/products/networking/load-balancers/details/limits/>) · read 2026-12-03

## Official statements

- [Load Balancers Limits &#124; DigitalOcean Documentation](<https://docs.digitalocean.com/products/networking/load-balancers/details/limits/>) · read 2026-12-03
