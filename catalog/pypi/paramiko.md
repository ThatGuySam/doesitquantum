---
schema_version: 3
description: SSH2 protocol library.
description_source: https://pypi.org/pypi/paramiko/json
latest_known_version: 5.1.0
latest_known_version_source: https://pypi.org/pypi/paramiko/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/paramiko
id: "paramiko"
name: "paramiko"
kind: "package"
ecosystem: "pypi"
vendor: "paramiko"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "5.1.0"
  algorithm: "mlkem768x25519-sha256"
  note: "Paramiko prefers the hybrid when cryptography exposes ML-KEM and the peer supports it."
  sources:
    - url: "https://raw.githubusercontent.com/paramiko/paramiko/5.1.0/sites/www/changelog.rst"
      title: "raw.githubusercontent.com · changelog.rst"
      published: null
      accessed: "2026-12-03"
      quote: "it is preferred over the existing classical methods when available."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released preferred host and user keys are classical."
  sources:
    - url: "https://raw.githubusercontent.com/paramiko/paramiko/5.1.0/paramiko/transport.py"
      title: "raw.githubusercontent.com · transport.py"
      published: null
      accessed: "2026-12-03"
      quote: "_preferred_pubkeys = ("
    - url: "https://github.com/paramiko/paramiko/issues/2594"
      title: "Open upstream tracker"
      published: "2026-04-18"
      accessed: "2026-12-03"
      quote: "Post-quantum cryptography audit — RSA/ECC/SHA-1 usages flagged by NIST migration guidance"
summary: "Paramiko 5.1.0 prefers mlkem768x25519-sha256 when cryptography provides ML-KEM and the SSH peer supports the hybrid. Host and user keys remain classical."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/paramiko/paramiko/5.1.0/sites/www/changelog.rst
    title: raw.githubusercontent.com · changelog.rst
    published: null
    accessed: '2026-12-03'
    quote: it is preferred over the existing classical methods when available.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/paramiko/paramiko/5.1.0/paramiko/transport.py
    title: raw.githubusercontent.com · transport.py
    published: null
    accessed: '2026-12-03'
    quote: _preferred_pubkeys = (
    id: signatures-1
  - url: https://github.com/paramiko/paramiko/issues/2594
    title: Open upstream tracker
    published: '2026-04-18'
    accessed: '2026-12-03'
    quote: Post-quantum cryptography audit — RSA/ECC/SHA-1 usages flagged by NIST migration guidance
    id: signatures-2
  - id: registry-1
    url: https://pypi.org/pypi/paramiko/5.1.0/json
    title: paramiko 5.1.0 registry dependency declaration
    quote: cryptography>=3.3
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://pypi.org/pypi/paramiko/5.1.0/json
    title: paramiko 5.1.0 registry dependency declaration
    quote: pynacl>=1.5
    published: null
    accessed: '2026-12-03'
scopes:
  - id: ssh
    label: Paramiko SSH transport
    operation: ssh
    plane: data
    applies_when: Paramiko’s documented hybrid-enabled transport with a cryptography provider offering ML-KEM and a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - registry-1
      - registry-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Paramiko prefers the hybrid when cryptography exposes ML-KEM and the peer supports it.
        basis: primary
        since_version: 5.1.0
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: not-pq
        note: The released preferred host and user keys are classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
      - role: server
        capability: key_exchange
        status: pq-default
        note: Paramiko prefers the hybrid when cryptography exposes ML-KEM and the peer supports it.
        basis: primary
        since_version: 5.1.0
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: The released preferred host and user keys are classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography>=3.3
        applies_when: Paramiko’s documented hybrid-enabled transport with a cryptography provider offering ML-KEM and a compatible peer.
        feature: ML-KEM implementation on capable PyCA builds
        source_refs:
          - registry-1
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 5.1.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: signatures
        group: pynacl
        target: pypi/pynacl
        version_constraint: pynacl>=1.5
        applies_when: Paramiko’s documented hybrid-enabled transport with a cryptography provider offering ML-KEM and a compatible peer.
        feature: Ed25519 support in Paramiko
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 5.1.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/bcrypt
    constraint: ">=3.2"
    usage: runtime
    source: https://pypi.org/pypi/paramiko/5.1.0/json
    basis: declared
  - target: pypi/cryptography
    constraint: ">=3.3"
    usage: runtime
    source: https://pypi.org/pypi/paramiko/5.1.0/json
    basis: declared
  - target: pypi/invoke
    constraint: ">=2.0"
    usage: runtime
    source: https://pypi.org/pypi/paramiko/5.1.0/json
    basis: declared
  - target: pypi/pynacl
    constraint: ">=1.5"
    usage: runtime
    source: https://pypi.org/pypi/paramiko/5.1.0/json
    basis: declared
    relationship: context
    scope: Ed25519 signing and verification dependency. SSH key exchange uses a separate implementation path.
  - target: standard/ffdhe
    constraint: Classical finite-field Diffie–Hellman in older releases and compatible-peer fallback.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical finite-field Diffie–Hellman in older releases and compatible-peer fallback.
    source: https://raw.githubusercontent.com/paramiko/paramiko/4.0.0/paramiko/transport.py
---

Paramiko 5.1.0 prefers mlkem768x25519-sha256 when cryptography provides ML-KEM and the SSH peer supports the hybrid. Host and user keys remain classical.
