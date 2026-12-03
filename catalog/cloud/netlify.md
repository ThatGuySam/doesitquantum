---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/"
docs_title: "HTTPS (SSL) | Netlify Docs"
how_to_check: "Use the managed certificate and check the negotiated key exchange for the deployed hostname."
---

Use the managed certificate and check the negotiated key exchange for the deployed hostname.
