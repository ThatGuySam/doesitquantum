---
schema_version: 3
description: This package provides Python bindings for the liboqs cryptography library.
description_source: https://pypi.org/pypi/liboqs-python/json
latest_known_version: 0.17.0
latest_known_version_source: https://pypi.org/pypi/liboqs-python/json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/liboqs-python
id: "liboqs-python"
name: "liboqs-python"
kind: "package"
ecosystem: "pypi"
vendor: "open-quantum-safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: null
  algorithm: "ML-KEM"
  note: "Select an enabled KEM from the loaded liboqs 0.11.0 or later for final ML-KEM."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.11.0"
      title: "open-quantum-safe/liboqs 0.11.0 release notes"
      published: "2024-09-27"
      accessed: "2026-12-03"
      quote: "This release updates ML-KEM implementations to their"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/kem.py"
      title: "Python liboqs ML-KEM example"
      published: null
      accessed: "2026-12-28"
      quote: "with oqs.KeyEncapsulation(kemalg) as client:"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/kem.py"
      title: "Python liboqs parameter selection"
      published: null
      accessed: "2026-12-28"
      quote: "kemalg = \"ML-KEM-512\""
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "Select an enabled algorithm from liboqs 0.12.0 or later for final ML-DSA."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0"
      title: "open-quantum-safe/liboqs 0.12.0 release notes"
      published: "2024-12-10"
      accessed: "2026-12-03"
      quote: "This release updates the ML-DSA implementation to the"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/sig.py"
      title: "Python liboqs ML-DSA example"
      published: null
      accessed: "2026-12-28"
      quote: "with oqs.Signature(sigalg) as signer, oqs.Signature(sigalg) as verifier:"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/sig.py"
      title: "Python liboqs signing algorithm selection"
      published: null
      accessed: "2026-12-28"
      quote: "sigalg = \"ML-DSA-44\""
summary: "Select an algorithm enabled by the loaded liboqs library. Check its version for final ML-KEM and ML-DSA support."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://github.com/open-quantum-safe/liboqs/releases/tag/0.11.0
    title: open-quantum-safe/liboqs 0.11.0 release notes
    published: '2024-09-27'
    accessed: '2026-12-03'
    quote: This release updates ML-KEM implementations to their
    id: key-exchange-1
  - url: https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0
    title: open-quantum-safe/liboqs 0.12.0 release notes
    published: '2024-12-10'
    accessed: '2026-12-03'
    quote: This release updates the ML-DSA implementation to the
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/kem.py"
    title: "Python liboqs ML-KEM example"
    published: null
    accessed: "2026-12-28"
    quote: "with oqs.KeyEncapsulation(kemalg) as client:"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/kem.py"
    title: "Python liboqs parameter selection"
    published: null
    accessed: "2026-12-28"
    quote: "kemalg = \"ML-KEM-512\""
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/sig.py"
    title: "Python liboqs ML-DSA example"
    published: null
    accessed: "2026-12-28"
    quote: "with oqs.Signature(sigalg) as signer, oqs.Signature(sigalg) as verifier:"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-python/0.17.0/examples/sig.py"
    title: "Python liboqs signing algorithm selection"
    published: null
    accessed: "2026-12-28"
    quote: "sigalg = \"ML-DSA-44\""
scopes:
  - id: primitive-api
    label: Python liboqs KEM and signature wrapper
    operation: primitive-api
    plane: data
    applies_when: The Python application selects an enabled liboqs algorithm through KeyEncapsulation or Signature.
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
        note: Select an enabled KEM from the loaded liboqs 0.11.0 or later for final ML-KEM.
        basis: primary
        since_version: null
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-setup
          - key-exchange-setup-2
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select an enabled algorithm from liboqs 0.12.0 or later for final ML-DSA.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: liboqs
        target: tool/liboqs
        version_constraint: liboqs 0.11.0 or later
        applies_when: The application loads liboqs 0.11.0 or later with the selected ML-KEM parameter set enabled.
        feature: Native ML-KEM library
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Check the actual native liboqs library loaded by the wrapper.
      - id: requirement-2
        role: local
        capability: signatures
        group: liboqs
        target: tool/liboqs
        version_constraint: liboqs 0.12.0 or later
        applies_when: The application loads liboqs 0.12.0 or later with the selected ML-DSA parameter set enabled.
        feature: Native ML-DSA library
        source_refs:
          - signatures-1
        selection: selected
        evaluation:
          status: unresolved
          note: Check the actual native signature provider loaded by the wrapper.
dependencies:
  - target: pypi/isort
    constraint: ==5.13.2; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: ==1.14.1; extra == "lint"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
  - target: pypi/nose2
    constraint: ==0.15.1; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ==4.1.0; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
    phase: build
  - target: pypi/pyasn1
    constraint: ==0.6.4; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
    phase: build
  - target: pypi/pyasn1-alt-modules
    constraint: ==0.4.6; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: ==0.9.4; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
    phase: build
  - target: pypi/tomli
    constraint: '>=2; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
  - target: pypi/types-pytz
    constraint: ==2024.2.0.20241221; extra == "lint"
    usage: possible
    source: https://pypi.org/pypi/liboqs-python/0.17.0/json
    basis: declared
---

Select an algorithm enabled by the loaded liboqs library. Check its version for final ML-KEM and ML-DSA support.
