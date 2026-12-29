---
schema_version: 3
description: Pythonic WebAuthn.
description_source: https://pypi.org/pypi/webauthn/json
latest_known_version: 3.1.0
latest_known_version_source: https://pypi.org/pypi/webauthn/json
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/webauthn
dependencies:
  - target: pypi/cbor2
    constraint: ">=6.1.2"
    usage: runtime
    source: https://pypi.org/pypi/webauthn/3.1.0/json
    basis: declared
  - target: pypi/cryptography
    constraint: ">=49.0.0"
    usage: runtime
    source: https://pypi.org/pypi/webauthn/3.1.0/json
    basis: declared
  - target: pypi/pyasn1
    constraint: ">=0.6.2"
    usage: runtime
    source: https://pypi.org/pypi/webauthn/3.1.0/json
    basis: declared
  - target: pypi/pyasn1-modules
    constraint: ">=0.4.2"
    usage: runtime
    source: https://pypi.org/pypi/webauthn/3.1.0/json
    basis: declared
  - target: pypi/pyopenssl
    constraint: ">=26.3.0"
    usage: runtime
    source: https://pypi.org/pypi/webauthn/3.1.0/json
    basis: declared
id: "webauthn"
name: webauthn (Python package)
kind: "package"
ecosystem: "pypi"
vendor: "duo-labs"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/webauthn/json"
      title: "PyPI publisher metadata for webauthn"
      published: null
      accessed: "2026-12-03"
      quote: "Pythonic WebAuthn"
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: "3.0.0"
  algorithm: "ML-DSA-44, ML-DSA-65, ML-DSA-87"
  note: "Register and verify using configured ML-DSA algorithms, a compatible backend and a supporting authenticator. The release supports credential verification, with classical defaults for registration."
  sources:
    - url: "https://duo-labs.github.io/py_webauthn/advanced_use_cases.html#pqc-algorithm-support"
      title: "py_webauthn: PQC Algorithm Support"
      published: null
      accessed: "2026-12-03"
      quote: "py_webauthn v3.0.0+ supports use of ML-DSA-44, ML-DSA-65, and ML-DSA-87 post-quantum cryptography algorithms."
    - url: "https://github.com/duo-labs/py_webauthn/releases/tag/v3.0.0"
      title: "py_webauthn 3.0.0 release notes"
      published: "2026-06-29"
      accessed: "2026-12-03"
      quote: "now support use of PQC ML-DSA-44, ML-DSA-65, and ML-DSA-87 algorithms for credential public key signature verification"
    - url: "https://raw.githubusercontent.com/duo-labs/py_webauthn/v3.1.0/webauthn/registration/generate_registration_options.py"
      title: "Python WebAuthn registration algorithm configuration"
      published: null
      accessed: "2026-12-28"
      quote: "pub_key_cred_params = _generate_pub_key_cred_params(supported_pub_key_algs)"
    - url: "https://raw.githubusercontent.com/duo-labs/py_webauthn/v3.1.0/webauthn/helpers/cose.py"
      title: "Python WebAuthn ML-DSA COSE identifiers"
      published: null
      accessed: "2026-12-28"
      quote: "ML_DSA_44 = -48\n    ML_DSA_65 = -49\n    ML_DSA_87 = -50"
summary: "Python WebAuthn supports ML-DSA credential verification from 3.0.0. Registration defaults remain classical, so the relying party must explicitly allow ML-DSA."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/duo-labs"
statements:
  - url: "https://github.com/duo-labs/py_webauthn/releases/tag/v3.0.0"
    title: "py_webauthn 3.0.0 release notes"
    published: "2026-06-29"
    accessed: "2026-12-03"
    quote: "now support use of PQC ML-DSA-44, ML-DSA-65, and ML-DSA-87 algorithms for credential public key signature verification"
    publisher: "Duo Labs"
    kind: "release-notes"
headline_scope: webauthn
scope_sources:
  - url: https://pypi.org/pypi/webauthn/json
    title: PyPI publisher metadata for webauthn
    published: null
    accessed: '2026-12-03'
    quote: Pythonic WebAuthn
    id: key-exchange-1
  - url: https://duo-labs.github.io/py_webauthn/advanced_use_cases.html#pqc-algorithm-support
    title: 'py_webauthn: PQC Algorithm Support'
    published: null
    accessed: '2026-12-03'
    quote: py_webauthn v3.0.0+ supports use of ML-DSA-44, ML-DSA-65, and ML-DSA-87 post-quantum cryptography algorithms.
    id: signatures-1
  - url: https://github.com/duo-labs/py_webauthn/releases/tag/v3.0.0
    title: py_webauthn 3.0.0 release notes
    published: '2026-06-29'
    accessed: '2026-12-03'
    quote: now support use of PQC ML-DSA-44, ML-DSA-65, and ML-DSA-87 algorithms for credential public key signature verification
    id: signatures-2
  - id: registry-1
    url: https://pypi.org/pypi/webauthn/3.0.1/json
    title: webauthn 3.0.1 registry dependency declaration
    quote: cryptography>=49.0.0
    published: null
    accessed: '2026-12-03'
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/duo-labs/py_webauthn/v3.1.0/webauthn/registration/generate_registration_options.py"
    title: "Python WebAuthn registration algorithm configuration"
    published: null
    accessed: "2026-12-28"
    quote: "pub_key_cred_params = _generate_pub_key_cred_params(supported_pub_key_algs)"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/duo-labs/py_webauthn/v3.1.0/webauthn/helpers/cose.py"
    title: "Python WebAuthn ML-DSA COSE identifiers"
    published: null
    accessed: "2026-12-28"
    quote: "ML_DSA_44 = -48\n    ML_DSA_65 = -49\n    ML_DSA_87 = -50"
scopes:
  - id: webauthn
    label: Python WebAuthn relying-party verification
    operation: webauthn
    plane: data
    applies_when: The relying party enables ML-DSA for registration and verification with a compatible authenticator.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - registry-1
    claims:
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Register and verify using configured ML-DSA algorithms, a compatible backend and a supporting authenticator. The release supports credential verification, with classical defaults for registration.
        basis: primary
        since_version: 3.0.0
        algorithm: ML-DSA-44, ML-DSA-65, ML-DSA-87
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: server
        capability: signatures
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography>=49.0.0
        applies_when: The installed cryptography backend can verify the selected ML-DSA credential signature.
        feature: Credential and attestation signature verification implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.0.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Python WebAuthn supports ML-DSA credential verification from 3.0.0. Registration defaults remain classical, so the relying party must explicitly allow ML-DSA.

## Official statements

- [py&#95;webauthn 3.0.0 release notes](<https://github.com/duo-labs/py_webauthn/releases/tag/v3.0.0>) · 2026-06-29
