---
schema_version: 3
description: This Go library implements the Domain Name System.
description_source: https://pkg.go.dev/github.com/miekg/dns
latest_known_version: v1.1.75
latest_known_version_source: https://proxy.golang.org/github.com/miekg/dns/@latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/miekg/dns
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
  note: "The DNS client passes its TLSConfig to the Go TLS dialer for DNS over TLS."
  sources:
    - url: https://raw.githubusercontent.com/miekg/dns/v1.1.74/client.go
      title: DNS v1.1.74 client TLS dialer
      published: null
      accessed: 2026-12-22
      quote: "Config:    c.TLSConfig,"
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
summary: "The miekg/dns DNSSEC registry lists classical signing algorithms. DNS over TLS uses the Go TLS configuration supplied by the client."
last_verified: "2026-12-22"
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
    applies_when: The Go application signs or verifies DNSSEC records with miekg/dns.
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
dependencies:
  - target: go/golang.org/x/net
    constraint: v0.63.0
    usage: runtime
    source: https://proxy.golang.org/github.com/miekg/dns/@v/v1.1.74.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.23.0
    usage: runtime
    source: https://proxy.golang.org/github.com/miekg/dns/@v/v1.1.74.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.50.0
    usage: runtime
    source: https://proxy.golang.org/github.com/miekg/dns/@v/v1.1.74.mod
    basis: declared
---

The miekg/dns DNSSEC registry lists classical signing algorithms. DNS over TLS uses the Go TLS configuration supplied by the client.
