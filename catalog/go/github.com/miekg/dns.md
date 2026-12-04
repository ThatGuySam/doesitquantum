---
schema_version: 2
id: "github.com/miekg/dns"
name: "github.com/miekg/dns"
kind: "package"
ecosystem: "go"
vendor: "miekg"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls for DNS over TLS."
  sources:
    - url: "https://github.com/miekg/dns"
      title: "miekg/dns repository description"
      published: null
      accessed: "2026-12-03"
      quote: "DNS library in Go"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The implemented DNSSEC algorithm registry is classical."
  sources:
    - url: "https://raw.githubusercontent.com/miekg/dns/master/dnssec.go"
      title: "raw.githubusercontent.com · dnssec.go"
      published: null
      accessed: "2026-12-03"
      quote: "ECDSAP256SHA256"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: dnssec
scope_sources:
  - url: https://github.com/miekg/dns
    title: miekg/dns repository description
    published: null
    accessed: '2026-12-03'
    quote: DNS library in Go
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/miekg/dns/master/dnssec.go
    title: raw.githubusercontent.com · dnssec.go
    published: null
    accessed: '2026-12-03'
    quote: ECDSAP256SHA256
    id: signatures-1
scopes:
  - id: dnssec
    label: DNSSEC record signing and verification
    operation: dnssec
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The implemented DNSSEC algorithm registry is classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Review the package’s key exchange and signature paths where it is used.
