---
schema_version: 3
description: Cryptography is a package which provides cryptographic recipes and primitives to Python developers.
description_source: https://pypi.org/pypi/cryptography/json
latest_known_version: 51.0.1
latest_known_version_source: https://pypi.org/pypi/cryptography/json
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/cryptography
id: "cryptography"
name: "cryptography"
kind: "package"
ecosystem: "pypi"
vendor: "pyca"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "47.0.0"
  algorithm: "ML-KEM"
  note: "First shipped for AWS-LC and BoringSSL and available on upstream OpenSSL wheels from 48.0.0."
  sources:
    - url: "https://cryptography.io/en/latest/changelog/#v47-0-0"
      title: "cryptography.io · v47-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "support for ML-KEM key encapsulation with AWS-LC and BoringSSL."
    - url: "https://cryptography.io/en/latest/changelog/#v48-0-0"
      title: "cryptography.io · v48-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum algorithms are now available to users of our wheels."
    - url: "https://raw.githubusercontent.com/pyca/cryptography/51.0.1/docs/hazmat/primitives/asymmetric/mlkem.rst"
      title: "PyCA ML-KEM key generation"
      published: null
      accessed: "2026-12-28"
      quote: "private_key = MLKEM768PrivateKey.generate()"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "47.0.0"
  algorithm: "ML-DSA and ML-DSA-44/Ed25519 composite"
  note: "OpenSSL wheels support ML-DSA from 48.0.0. Since 50.0.0 the X.509 verification APIs accept ML-DSA-44, ML-DSA-65 and ML-DSA-87 by default. Version 51.0.0 adds composite OpenSSH keys. The unreleased 52.0.0 changelog also lists support for these keys in SSH certificates."
  sources:
    - url: "https://cryptography.io/en/latest/changelog/#v47-0-0"
      title: "cryptography.io · v47-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "support for ML-DSA signing and verification with AWS-LC and BoringSSL."
    - url: "https://cryptography.io/en/latest/changelog/#v48-0-0"
      title: "cryptography.io · v48-0-0"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum algorithms are now available to users of our wheels."
    - url: "https://cryptography.io/en/latest/changelog/#v51-0-0"
      title: "cryptography 51.0.0 changelog"
      published: "2026-12-01"
      accessed: "2026-12-03"
      quote: "composite ML-DSA-44 and Ed25519 keys for OpenSSH ssh-mldsa44-ed25519 keys."
    - url: "https://cryptography.io/en/51.0.1/changelog/#v50-0-0"
      title: "cryptography 50.0.0 X.509 verification change"
      published: null
      accessed: "2026-12-13"
      quote: "The X.509 verification APIs now\npermit ML-DSA-44, ML-DSA-65, and ML-DSA-87 (RFC 9881) public keys and\nsignatures by default."
    - url: "https://raw.githubusercontent.com/pyca/cryptography/51.0.1/docs/hazmat/primitives/asymmetric/mldsa.rst"
      title: "PyCA ML-DSA key generation"
      published: null
      accessed: "2026-12-28"
      quote: "private_key = MLDSA65PrivateKey.generate()"
    - url: https://raw.githubusercontent.com/pyca/cryptography/main/CHANGELOG.rst
      title: "cryptography 52.0.0 development changelog"
      published: null
      accessed: 2026-12-30
      quote: "Added support for OpenSSH ``ssh-mldsa44-ed25519`` keys in SSH certificates."
    - url: https://raw.githubusercontent.com/pyca/cryptography/main/CHANGELOG.rst
      title: "cryptography 52.0.0 release status"
      published: null
      accessed: 2026-12-30
      quote: "This version is not yet released and is under active development."
summary: "Use the ML-KEM and ML-DSA APIs in a compatible cryptography build. Upstream OpenSSL wheels support both from version 48.0.0."
last_verified: "2026-12-30"
confidence: "primary"
statement_hosts:
  - "cryptography.io"
statements:
  - url: "https://cryptography.io/en/latest/changelog/#v51-0-0"
    title: "PyCA cryptography 51.0.0 changelog"
    published: "2026-12-01"
    accessed: "2026-12-03"
    quote: "composite ML-DSA-44 and Ed25519 keys for OpenSSH ssh-mldsa44-ed25519 keys."
    publisher: "PyCA"
    kind: "release-notes"
  - url: "https://cryptography.io/en/latest/changelog/#v48-0-0"
    title: "Changelog — Cryptography 52.0.0-dev1 documentation"
    publisher: "pyca"
    published: "2026-05-04"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Added support for ML-KEM key encapsulation and ML-DSA signing when using OpenSSL 3.5.0 or later, in addition to the existing AWS-LC and BoringSSL support."
headline_scope: primitive-api
scope_sources:
  - url: https://cryptography.io/en/latest/changelog/#v47-0-0
    title: cryptography.io · v47-0-0
    published: null
    accessed: '2026-12-03'
    quote: support for ML-KEM key encapsulation with AWS-LC and BoringSSL.
    id: key-exchange-1
  - url: https://cryptography.io/en/latest/changelog/#v48-0-0
    title: cryptography.io · v48-0-0
    published: null
    accessed: '2026-12-03'
    quote: post-quantum algorithms are now available to users of our wheels.
    id: key-exchange-2
  - url: https://cryptography.io/en/latest/changelog/#v47-0-0
    title: cryptography.io · v47-0-0
    published: null
    accessed: '2026-12-03'
    quote: support for ML-DSA signing and verification with AWS-LC and BoringSSL.
    id: signatures-1
  - url: https://cryptography.io/en/latest/changelog/#v48-0-0
    title: cryptography.io · v48-0-0
    published: null
    accessed: '2026-12-03'
    quote: post-quantum algorithms are now available to users of our wheels.
    id: signatures-2
  - url: https://cryptography.io/en/latest/changelog/#v51-0-0
    title: cryptography 51.0.0 changelog
    published: '2026-12-01'
    accessed: '2026-12-03'
    quote: composite ML-DSA-44 and Ed25519 keys for OpenSSH ssh-mldsa44-ed25519 keys.
    id: signatures-3
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/pyca/cryptography/51.0.1/docs/hazmat/primitives/asymmetric/mlkem.rst"
    title: "PyCA ML-KEM key generation"
    published: null
    accessed: "2026-12-28"
    quote: "private_key = MLKEM768PrivateKey.generate()"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/pyca/cryptography/51.0.1/docs/hazmat/primitives/asymmetric/mldsa.rst"
    title: "PyCA ML-DSA key generation"
    published: null
    accessed: "2026-12-28"
    quote: "private_key = MLDSA65PrivateKey.generate()"
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application calls the ML-KEM or ML-DSA API with a compatible backend. The upstream OpenSSL wheels include both from cryptography 48.0.0.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
      - signatures-3
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: First shipped for AWS-LC and BoringSSL and available on upstream OpenSSL wheels from 48.0.0.
        basis: primary
        since_version: 47.0.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: OpenSSL wheels support ML-DSA from 48.0.0. Since 50.0.0 the X.509 verification APIs accept ML-DSA-44, ML-DSA-65 and ML-DSA-87 by default. Version 51.0.0 adds composite OpenSSH keys. The unreleased 52.0.0 changelog also lists support for these keys in SSH certificates.
        basis: primary
        since_version: 47.0.0
        algorithm: ML-DSA and ML-DSA-44/Ed25519 composite
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/bcrypt
    constraint: '>=3.1.5; extra == "ssh"'
    usage: possible
    source: https://pypi.org/pypi/cryptography/51.0.1/json
    basis: declared
  - target: pypi/cffi
    constraint: '>=2.0.0; platform_python_implementation != "PyPy"'
    usage: possible
    source: https://pypi.org/pypi/cryptography/51.0.1/json
    basis: declared
  - target: pypi/cffi
    constraint: '>=2.1.1; python_full_version >= "3.15" and platform_python_implementation != "PyPy"'
    usage: possible
    source: https://pypi.org/pypi/cryptography/51.0.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.13.2; python_full_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/cryptography/51.0.1/json
    basis: declared
---

Use the ML-KEM and ML-DSA APIs in a compatible cryptography build. Upstream OpenSSL wheels support both from version 48.0.0.

## Official statements

- [PyCA cryptography 51.0.0 changelog](<https://cryptography.io/en/latest/changelog/#v51-0-0>) · 2026-12-01
- [Changelog — Cryptography 52.0.0-dev1 documentation](<https://cryptography.io/en/latest/changelog/#v48-0-0>) · 2026-05-04
