---
schema_version: 3
description: Node.js virtual environment builder.
description_source: https://pypi.org/pypi/nodeenv/json
latest_known_version: 1.12.0
latest_known_version_source: https://pypi.org/pypi/nodeenv/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Downloads Node.js distributions from nodejs.org over HTTPS (urllib with certifi).
aliases: []
registry: pypi/nodeenv
id: nodeenv
name: nodeenv
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Downloads Node.js distributions from nodejs.org over HTTPS (urllib with certifi).
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/certifi
    constraint: ; extra == "certifi"
    usage: possible
    source: https://pypi.org/pypi/nodeenv/1.12.0/json
    basis: declared
  - target: pypi/shtab
    constraint: '>=1.11; extra == "completion"'
    usage: possible
    source: https://pypi.org/pypi/nodeenv/1.12.0/json
    basis: declared
---

Downloads Node.js distributions from nodejs.org over HTTPS (urllib with certifi).
