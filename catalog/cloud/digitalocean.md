---
schema_version: 1
id: "digitalocean"
name: "DigitalOcean managed load-balancer TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "DigitalOcean"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The protocol list does not establish the TLS 1.3 groups."
  sources:
    - url: "https://docs.digitalocean.com/products/networking/load-balancers/how-to/ssl-termination/"
      title: "How to Configure SSL Termination | DigitalOcean Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "DigitalOcean Load Balancers only support TLS 1.2 and TLS 1.3 for incoming connections"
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
summary: "Check the load-balancer handshake and distinguish managed Let’s Encrypt certificates from uploaded certificates."
last_verified: "2026-12-03"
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
---

Check the load-balancer handshake and distinguish managed Let’s Encrypt certificates from uploaded certificates.

## Official statements

- [Load Balancers Limits &#124; DigitalOcean Documentation](<https://docs.digitalocean.com/products/networking/load-balancers/details/limits/>) · read 2026-12-03
