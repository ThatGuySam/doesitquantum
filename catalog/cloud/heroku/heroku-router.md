---
schema_version: 3
description: Heroku's managed routers terminate inbound TLS for Common Runtime and Fir and Cedar Private Spaces apps.
description_source: https://devcenter.heroku.com/articles/http-routing
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Heroku's managed routers terminate inbound TLS for Common Runtime and Fir and Cedar Private Spaces apps.
aliases: []
id: heroku-router
name: Heroku inbound TLS router
kind: cloud-service
ecosystem: cloud
vendor: Salesforce Heroku
parent: heroku
uses_public_key_crypto: yes
key_exchange:
  status: pq-default
  algorithm: X25519MLKEM768, SecP256r1MLKEM768, SecP384r1MLKEM1024, X25519, ECDH
  note: The standard inbound TLS 1.3 policy supports three hybrid groups from December 4, 2026. A peer without a hybrid offer uses a classical group. The documented Common Runtime classical options are X25519, P-256, P-384 and P-521.
  since_version: null
  sources:
    - url: https://devcenter.heroku.com/articles/http-routing
      title: Heroku Common Runtime TLS groups
      published: null
      accessed: 2026-12-10
      quote: X25519MLKEM768
    - url: https://devcenter.heroku.com/changelog-items/3976
      title: Heroku Dec 4, 2026 inbound TLS rollout
      published: null
      accessed: 2026-12-10
      quote: If you’re using the default cipher suite, no further action is required.
    - url: https://devcenter.heroku.com/articles/routing-in-private-spaces
      title: Heroku Private Spaces TLS groups
      published: null
      accessed: 2026-12-10
      quote: SecP384r1MLKEM1024
signatures:
  status: not-pq
  algorithm: RSA, ECDSA
  note: Published inbound certificate authentication uses RSA or ECDSA according to the app certificate.
  since_version: null
  sources:
    - url: https://devcenter.heroku.com/articles/http-routing
      title: Heroku Common Runtime certificate authentication
      published: null
      accessed: 2026-12-10
      quote: Apps with RSA certificates use the RSA suites.
summary: Heroku's managed routers terminate inbound TLS for Common Runtime and Fir and Cedar Private Spaces apps.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://devcenter.heroku.com/articles/http-routing
responsibility: provider-managed
dependencies:
  - target: standard/ecdh
    constraint: Classical TLS fallback for peers that do not offer the hybrid group.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical TLS fallback for peers that do not offer the hybrid group.
    source: https://devcenter.heroku.com/articles/http-routing
  - target: standard/x25519
    constraint: Classical TLS fallback for peers that do not offer the hybrid group.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical TLS fallback for peers that do not offer the hybrid group.
    source: https://devcenter.heroku.com/articles/http-routing
---

Heroku's managed routers terminate inbound TLS for Common Runtime and Fir and Cedar Private Spaces apps.

[HTTP Routing](https://devcenter.heroku.com/articles/http-routing)
