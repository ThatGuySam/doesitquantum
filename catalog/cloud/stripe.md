---
schema_version: 3
description: Stripe provides APIs and services for accepting and managing payments.
description_source: https://stripe.com/payments
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "stripe"
name: "Stripe public API TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Stripe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: API Tracker recorded a fallback TLS 1.3 handshake with X25519 at api.stripe.com after its December 5, 2026 hybrid-group probes. Support for hybrid key exchange and the default for compatible clients remain unverified. On 2026-12-09 (US Central), the preference probe at api.stripe.com:443 received a TLS 1.3 HelloRetryRequest for X25519 when it offered X25519MLKEM768 first. The post-quantum-only probe received a handshake_failure alert. Hybrid availability and default negotiation remain unverified.
  sources:
    - url: https://docs.stripe.com/api
      title: Stripe API reference
      published: null
      accessed: 2026-12-09
      quote: Make all API requests over HTTPS
    - url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
      title: API Tracker by Apideck · 2026-12-05 CSV
      published: 2026-12-05
      accessed: 2026-12-05
      quote: 29,Stripe,stripe,api.stripe.com,classical,TLSv1.3,X25519,RSA-2048,,2026-12-05
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Stripe’s API documentation gives no certificate signature policy. The inherited claim lacks a reproducible transcript.
  sources:
    - url: https://docs.stripe.com/api
      title: Stripe API reference
      published: null
      accessed: 2026-12-09
      quote: Make all API requests over HTTPS
summary: "A December 5 sample used classical X25519. Stripe expects to support post-quantum key exchange for compatible clients by December 31, 2026."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "api.stripe.com"
    port: 443
docs_url: "https://docs.stripe.com/api/authentication"
docs_title: "Stripe API reference"
list_credits:
  apideck-post-quantum:
    name: API Tracker by Apideck
    publisher: Apideck
    url: https://apitracker.io/post-quantum
    license: CC BY 4.0
    license_url: https://creativecommons.org/licenses/by/4.0/
    terms_url: https://apitracker.io/post-quantum#cite-title
    notice: © 2026 API Tracker. An Apideck product. Product names and trademarks belong to their owners.
    snapshot:
      url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
      date: "2026-12-05"
      sha256: 04beaa6ff79a0ddd8d89c3297be57349c80b2266fb2925bcd6d67940c0744333
    record:
      key: api.stripe.com
      scope: "Inbound TLS key exchange at api.stripe.com:443"
      accessed: "2026-12-05"
      observed: "2026-12-05"
      method: "Apideck offers three hybrid groups individually on TLS port 443 and uses a normal handshake if none succeeds."
      normalization: "Selected one host row. Parsed rank as an integer and mapped lastSeen to observed. Preserved the empty stale marker and the remaining CSV values."
      fields:
        rank: 29
        name: "Stripe"
        slug: "stripe"
        host: "api.stripe.com"
        status: "classical"
        protocol: "TLSv1.3"
        group: "X25519"
        cert: "RSA-2048"
        stale: ""
statement_hosts:
  - stripe.com
statements:
  - url: https://stripe.com/blog/pqc
    title: Securing internet commerce with post-quantum cryptography (PQC)
    publisher: Stripe
    kind: announcement
    published: "2026-12-03"
    accessed: "2026-12-05"
    target_date: "2026-12-31"
    quote: "Stripe expects to support post-quantum key exchange algorithms for compatible clients across our customer-facing dashboard and API by December 31, 2026."
headline_scope: tls
scope_sources:
  - url: https://docs.stripe.com/api
    title: Stripe API reference
    published: null
    accessed: 2026-12-09
    quote: Make all API requests over HTTPS
    id: key-exchange-1
  - url: https://docs.stripe.com/api
    title: Stripe API reference
    published: null
    accessed: 2026-12-09
    quote: Make all API requests over HTTPS
    id: signatures-1
  - url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
    title: API Tracker by Apideck · 2026-12-05 CSV
    published: 2026-12-05
    accessed: 2026-12-05
    quote: 29,Stripe,stripe,api.stripe.com,classical,TLSv1.3,X25519,RSA-2048,,2026-12-05
    id: apideck-2026-12-05
scopes:
  - id: tls
    label: Stripe public API HTTPS
    operation: tls
    plane: data
    applies_when: TLS connections to api.stripe.com:443.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: The December 5 sample used X25519. Hybrid availability and default negotiation remain unverified.
        source_refs:
          - key-exchange-1
          - apideck-2026-12-05
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

A December 5 sample used classical X25519. Stripe expects to support post-quantum key exchange for compatible clients by December 31, 2026.

## TLS observation

On 2026-12-09 (US Central), the preference probe at api.stripe.com:443 received a TLS 1.3 HelloRetryRequest for X25519 when it offered X25519MLKEM768 first. The post-quantum-only probe received a handshake_failure alert. Hybrid availability and default negotiation remain unverified. The classical-only control also received a HelloRetryRequest for X25519. The three probes ran from one vantage on 2026-12-10 at 03:40:46.730–03:40:50.940 UTC. [Raw TLS observations](https://github.com/ThatGuySam/doesitquantum/blob/b03a2ba3fed4e131c15af5e3b632b3ffae889020/observations/tls/api.stripe.com.jsonl)

## List credits

- [API Tracker by Apideck](<https://apitracker.io/post-quantum>) · [Snapshot 2026-12-05](<https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv>) · [CC BY 4.0](<https://creativecommons.org/licenses/by/4.0/>) · [Publisher terms](<https://apitracker.io/post-quantum#cite-title>) · © 2026 API Tracker. An Apideck product. Product names and trademarks belong to their owners. · Selected one host row. Parsed rank as an integer and mapped lastSeen to observed. Preserved the empty stale marker and the remaining CSV values.

## Official statements

- [Securing internet commerce with post-quantum cryptography &#40;PQC&#41;](<https://stripe.com/blog/pqc>) · 2026-12-03 · Target 2026-12-31
