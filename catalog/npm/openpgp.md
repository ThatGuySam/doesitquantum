---
schema_version: 2
id: "openpgp"
name: "openpgp"
kind: "package"
ecosystem: "npm"
vendor: "openpgpjs"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The 6.3.3 public-key algorithm enum is classical."
  sources:
    - url: "https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js"
      title: "raw.githubusercontent.com · enums.js"
      published: null
      accessed: "2026-12-03"
      quote: "rsaEncryptSign: 1,"
    - url: "https://github.com/openpgpjs/openpgpjs/pull/2077"
      title: "Open upstream tracker"
      published: "2026-11-14"
      accessed: "2026-12-03"
      quote: "PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The 6.3.3 public-key algorithm enum is classical."
  sources:
    - url: "https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js"
      title: "raw.githubusercontent.com · enums.js"
      published: null
      accessed: "2026-12-03"
      quote: "rsaEncryptSign: 1,"
    - url: "https://github.com/openpgpjs/openpgpjs/pull/2077"
      title: "Open upstream tracker"
      published: "2026-11-14"
      accessed: "2026-12-03"
      quote: "PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js
    title: raw.githubusercontent.com · enums.js
    published: null
    accessed: '2026-12-03'
    quote: 'rsaEncryptSign: 1,'
    id: key-exchange-1
  - url: https://github.com/openpgpjs/openpgpjs/pull/2077
    title: Open upstream tracker
    published: '2026-11-14'
    accessed: '2026-12-03'
    quote: 'PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448'
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js
    title: raw.githubusercontent.com · enums.js
    published: null
    accessed: '2026-12-03'
    quote: 'rsaEncryptSign: 1,'
    id: signatures-1
  - url: https://github.com/openpgpjs/openpgpjs/pull/2077
    title: Open upstream tracker
    published: '2026-11-14'
    accessed: '2026-12-03'
    quote: 'PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448'
    id: signatures-2
scopes:
  - id: file-encryption
    label: OpenPGP.js file encryption and signing
    operation: file-encryption
    plane: at-rest
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The 6.3.3 public-key algorithm enum is classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-pq
        note: The 6.3.3 public-key algorithm enum is classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Review the package’s key exchange and signature paths where it is used.
