---
schema_version: 3
description: This package provides Python bindings for key encapsulation and digital signature algorithms.
description_source: https://pypi.org/pypi/pqcrypto/json
latest_known_version: 1.0.0
latest_known_version_source: https://pypi.org/pypi/pqcrypto/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pqcrypto
id: "pqcrypto"
name: "pqcrypto"
kind: "package"
ecosystem: "pypi"
vendor: "backbone-hq"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.3.0"
  algorithm: "ML-KEM"
  note: "Use an ML-KEM module explicitly."
  sources:
    - url: "https://pypi.org/pypi/pqcrypto/0.3.0/json"
      title: "pypi.org · json"
      published: null
      accessed: "2026-12-03"
      quote: "- ml_kem_768"
    - url: "https://raw.githubusercontent.com/backbone-hq/pqcrypto/v1.0.0/README.md"
      title: "pqcrypto ML-KEM module example"
      published: null
      accessed: "2026-12-28"
      quote: "from pqcrypto.kem.ml_kem_512 import keygen, encaps, decaps"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.3.0"
  algorithm: "ML-DSA"
  note: "Use an ML-DSA module explicitly."
  sources:
    - url: "https://pypi.org/pypi/pqcrypto/0.3.0/json"
      title: "pypi.org · json"
      published: null
      accessed: "2026-12-03"
      quote: "- ml_dsa_65"
    - url: "https://raw.githubusercontent.com/backbone-hq/pqcrypto/v1.0.0/README.md"
      title: "pqcrypto ML-DSA module example"
      published: null
      accessed: "2026-12-28"
      quote: "from pqcrypto.sign.ml_dsa_44 import keygen, sign, verify"
summary: "Import the module for the desired parameter set. ML-KEM encapsulation and ML-DSA signing use separate APIs."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://pypi.org/pypi/pqcrypto/0.3.0/json
    title: pypi.org · json
    published: null
    accessed: '2026-12-03'
    quote: '- ml_kem_768'
    id: key-exchange-1
  - url: https://pypi.org/pypi/pqcrypto/0.3.0/json
    title: pypi.org · json
    published: null
    accessed: '2026-12-03'
    quote: '- ml_dsa_65'
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/backbone-hq/pqcrypto/v1.0.0/README.md"
    title: "pqcrypto ML-KEM module example"
    published: null
    accessed: "2026-12-28"
    quote: "from pqcrypto.kem.ml_kem_512 import keygen, encaps, decaps"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/backbone-hq/pqcrypto/v1.0.0/README.md"
    title: "pqcrypto ML-DSA module example"
    published: null
    accessed: "2026-12-28"
    quote: "from pqcrypto.sign.ml_dsa_44 import keygen, sign, verify"
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The Python application imports an ML-KEM module for key encapsulation or an ML-DSA module for signing and verification.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Use an ML-KEM module explicitly.
        basis: primary
        since_version: 0.3.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Use an ML-DSA module explicitly.
        basis: primary
        since_version: 0.3.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/pytest
    constraint: '>=7; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/pqcrypto/1.0.0/json
    basis: declared
    phase: build
---

Import the module for the desired parameter set. ML-KEM encapsulation and ML-DSA signing use separate APIs.
