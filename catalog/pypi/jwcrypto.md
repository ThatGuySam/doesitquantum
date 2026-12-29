---
schema_version: 3
description: Implementation of JOSE Web standards.
description_source: https://pypi.org/pypi/jwcrypto/json
latest_known_version: 1.6.4
latest_known_version_source: https://pypi.org/pypi/jwcrypto/json
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/jwcrypto
id: "jwcrypto"
name: "jwcrypto"
kind: "package"
ecosystem: "pypi"
vendor: "latchset"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The shipped JWE key management registry contains RSA, ECDH and symmetric options."
  sources:
    - url: "https://raw.githubusercontent.com/latchset/jwcrypto/v1.6.3/jwcrypto/jwa.py"
      title: "raw.githubusercontent.com · jwa.py"
      published: null
      accessed: "2026-12-03"
      quote: "'ECDH-ES': _EcdhEs,"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "1.5.9"
  algorithm: "ML-DSA"
  note: "Select an ML-DSA JWS algorithm. From 1.6.2, ML-DSA is exposed only when the installed cryptography backend provides it."
  sources:
    - url: "https://github.com/latchset/jwcrypto/releases/tag/v1.5.9"
      title: "latchset/jwcrypto v1.5.9 release notes"
      published: "2026-08-26"
      accessed: "2026-12-03"
      quote: "Add ML-DSA post-quantum signature support (RFC 9964)"
    - url: "https://github.com/latchset/jwcrypto/releases/tag/v1.6.2"
      title: "jwcrypto 1.6.2 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Make ML-DSA optional"
    - url: "https://raw.githubusercontent.com/latchset/jwcrypto/v1.6.4/jwcrypto/jws.py"
      title: "jwcrypto JWS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "def add_signature(self, key, alg=None, protected=None, header=None):"
    - url: "https://raw.githubusercontent.com/latchset/jwcrypto/v1.6.4/jwcrypto/jwa.py"
      title: "jwcrypto 1.6.4 ML-DSA backend requirement"
      published: null
      accessed: "2026-12-28"
      quote: "{self._alg_name} requires cryptography >= 49.0.0"
summary: "Choose an ML-DSA JWS algorithm with a matching key. The ML-DSA path in jwcrypto 1.6.4 requires cryptography 49.0.0 or later."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/latchset/jwcrypto/v1.6.3/jwcrypto/jwa.py
    title: raw.githubusercontent.com · jwa.py
    published: null
    accessed: '2026-12-03'
    quote: '''ECDH-ES'': _EcdhEs,'
    id: key-exchange-1
  - url: https://github.com/latchset/jwcrypto/releases/tag/v1.5.9
    title: latchset/jwcrypto v1.5.9 release notes
    published: '2026-08-26'
    accessed: '2026-12-03'
    quote: Add ML-DSA post-quantum signature support (RFC 9964)
    id: signatures-1
  - url: https://github.com/latchset/jwcrypto/releases/tag/v1.6.2
    title: jwcrypto 1.6.2 release notes
    published: null
    accessed: '2026-12-03'
    quote: Make ML-DSA optional
    id: signatures-2
  - id: registry-1
    url: https://pypi.org/pypi/jwcrypto/1.6.3/json
    title: jwcrypto 1.6.3 registry dependency declaration
    quote: cryptography>=39.0.0
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://pypi.org/pypi/jwcrypto/1.6.3/json
    title: jwcrypto 1.6.3 registry dependency declaration
    quote: cryptography>=39.0.0
    published: null
    accessed: '2026-12-03'
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/latchset/jwcrypto/v1.6.4/jwcrypto/jws.py"
    title: "jwcrypto JWS signature selection"
    published: null
    accessed: "2026-12-28"
    quote: "def add_signature(self, key, alg=None, protected=None, header=None):"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/latchset/jwcrypto/v1.6.4/jwcrypto/jwa.py"
    title: "jwcrypto 1.6.4 ML-DSA backend requirement"
    published: null
    accessed: "2026-12-28"
    quote: "{self._alg_name} requires cryptography >= 49.0.0"
scopes:
  - id: file-encryption
    label: JWE and JWS cryptographic operations
    operation: file-encryption
    plane: at-rest
    applies_when: The application chooses an ML-DSA algorithm for JWS with a compatible cryptography backend. JWE uses separate key management algorithms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - registry-1
      - registry-2
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The shipped JWE key management registry contains RSA, ECDH and symmetric options.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select an ML-DSA JWS algorithm. From 1.6.2, ML-DSA is exposed only when the installed cryptography backend provides it.
        basis: primary
        since_version: 1.5.9
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography>=39.0.0
        applies_when: The application uses the cryptography backend for JWE key management with RSA, ECDH or symmetric keys.
        feature: JWE crypto implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.6.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: signatures
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography>=39.0.0
        applies_when: The installed cryptography backend provides the ML-DSA algorithm selected for JWS.
        feature: JWS crypto implementation
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.6.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/cryptography
    constraint: ">=39.0.0"
    usage: runtime
    source: https://pypi.org/pypi/jwcrypto/1.6.4/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.5.0"
    usage: runtime
    source: https://pypi.org/pypi/jwcrypto/1.6.4/json
    basis: declared
---

Choose an ML-DSA JWS algorithm with a matching key. The ML-DSA path in jwcrypto 1.6.4 requires cryptography 49.0.0 or later.
