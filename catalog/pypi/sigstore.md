---
schema_version: 3
description: A tool for signing Python package distributions.
description_source: https://pypi.org/pypi/sigstore/json
latest_known_version: 4.6.0
latest_known_version_source: https://pypi.org/pypi/sigstore/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/sigstore
id: "sigstore"
name: "sigstore"
kind: "package"
ecosystem: "pypi"
vendor: "sigstore"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The artifact signer creates an ephemeral ECDSA key and signs the artifact. TLS key exchange for separate Fulcio and Rekor requests depends on the HTTPS transport and service endpoints.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/sigstore/sigstore-python/v4.6.0/sigstore/sign.py
      title: Sigstore Python 4.6.0 artifact signer
      published: null
      accessed: 2026-12-11
      quote: ec.generate_private_key(ec.SECP256R1())
    - id: search-key-exchange-2
      url: https://sigstore.github.io/sigstore-python/policy/
      title: Sigstore Python signing policy
      published: null
      accessed: 2026-12-11
      quote: sigstore-python uses ECDSA as its signing algorithm.
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA P-256
  note: The Sigstore Python artifact signer generates a P-256 key and signs with ECDSA.
  sources:
    - id: search-signatures-1
      url: https://sigstore.github.io/sigstore-python/policy/
      title: Sigstore Python signing policy
      published: null
      accessed: 2026-12-11
      quote: sigstore-python uses ECDSA as its signing algorithm.
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/sigstore/sigstore-python/v4.6.0/sigstore/sign.py
      title: Sigstore Python 4.6.0 artifact signer
      published: null
      accessed: 2026-12-11
      quote: ec.generate_private_key(ec.SECP256R1())
summary: Sigstore Python signs artifacts with ECDSA P-256. Its separate HTTPS connections depend on the configured TLS transport.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: code-signing
scope_sources:
  - url: https://pypi.org/pypi/sigstore/json
    title: PyPI publisher metadata for sigstore
    published: null
    accessed: '2026-12-03'
    quote: A tool for signing Python package distributions
    id: key-exchange-1
  - url: https://pypi.org/pypi/sigstore/json
    title: PyPI publisher metadata for sigstore
    published: null
    accessed: '2026-12-03'
    quote: A tool for signing Python package distributions
    id: signatures-1
scopes:
  - id: code-signing
    label: Artifact signing
    operation: code-signing
    plane: update
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: The artifact signer creates an ephemeral ECDSA key and signs the artifact. TLS key exchange for separate Fulcio and Rekor requests depends on the HTTPS transport and service endpoints.
        status: not-applicable
        basis: primary
        algorithm: null
        since_version: null
      - role: local
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: The Sigstore Python artifact signer generates a P-256 key and signs with ECDSA.
        status: not-pq
        basis: primary
        algorithm: ECDSA P-256
        since_version: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/cryptography
    constraint: ">=47"
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/id
    constraint: ">=1.1.0"
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/platformdirs
    constraint: ~=4.2
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/pydantic
    constraint: <3,>=2
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/pyjwt
    constraint: ">=2.1"
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/rfc3161-client
    constraint: <1.1.0,>=1.0.3
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/rfc8785
    constraint: ~=0.1.2
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/rich
    constraint: <16,>=13
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/securesystemslib
    constraint: "[crypto]"
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/sigstore-models
    constraint: ==0.0.6
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/sigstore-rekor-types
    constraint: ==0.0.18
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/tuf
    constraint: <8,>=6
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
  - target: pypi/urllib3
    constraint: <3,>=2
    usage: runtime
    source: https://pypi.org/pypi/sigstore/4.6.0/json
    basis: declared
---

Sigstore Python signs artifacts with ECDSA P-256. Its separate HTTPS connections depend on the configured TLS transport.
