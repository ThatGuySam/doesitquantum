---
schema_version: 1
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
summary: "Continue automating renewal and track the announced MTC staging and production milestones."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "letsencrypt.org"
statements:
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
---

Continue automating renewal and track the announced MTC staging and production milestones.

## Official statements

- [€1M from Sovereign Tech Agency to Fuel Post-Quantum Readiness at Let&#39;s Encrypt](<https://letsencrypt.org/2026/11/05/sta-pq-funding>) · 2026-11-05
- [A Post-Quantum Future for Let&#39;s Encrypt](<https://letsencrypt.org/2026/06/03/pq-certs>) · 2026-06-03 · Target 2027
