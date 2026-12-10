---
schema_version: 3
description: FIDO2/WebAuthn library for implementing clients and servers.
description_source: https://pypi.org/pypi/fido2/json
latest_known_version: 2.3.0
latest_known_version_source: https://pypi.org/pypi/fido2/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/fido2
id: "fido2"
name: "fido2"
kind: "package"
ecosystem: "pypi"
vendor: "Yubico"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This status covers the CTAP PIN protocols using P-256 ECDH."
  sources:
    - url: "https://raw.githubusercontent.com/Yubico/python-fido2/main/fido2/ctap2/pin.py"
      title: "raw.githubusercontent.com · pin.py"
      published: null
      accessed: "2026-12-03"
      quote: "ec.SECP256R1()"
signatures:
  status: "pq-default"
  since_version: "2.2.1"
  algorithm: "ML-DSA-44, ML-DSA-65 and ML-DSA-87"
  note: "The supported COSE algorithm list includes these with a compatible cryptography provider. The authenticator still chooses a supported credential type."
  sources:
    - url: "https://raw.githubusercontent.com/Yubico/python-fido2/2.2.1/fido2/cose.py"
      title: "raw.githubusercontent.com · cose.py"
      published: null
      accessed: "2026-12-03"
      quote: "algs.extend([MLDSA44, MLDSA65, MLDSA87])"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: webauthn
scope_sources:
  - url: https://raw.githubusercontent.com/Yubico/python-fido2/main/fido2/ctap2/pin.py
    title: raw.githubusercontent.com · pin.py
    published: null
    accessed: '2026-12-03'
    quote: ec.SECP256R1()
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/Yubico/python-fido2/2.2.1/fido2/cose.py
    title: raw.githubusercontent.com · cose.py
    published: null
    accessed: '2026-12-03'
    quote: algs.extend([MLDSA44, MLDSA65, MLDSA87])
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/fido2/2.2.1/json
    title: fido2 2.2.1 registry dependency declaration
    quote: cryptography!=35,<52,>=2.6
    published: null
    accessed: '2026-12-03'
scopes:
  - id: webauthn
    label: FIDO2 relying-party verification
    operation: webauthn
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: server
        capability: signatures
        status: pq-default
        note: The supported COSE algorithm list includes these with a compatible cryptography provider. The authenticator still chooses a supported credential type.
        basis: primary
        since_version: 2.2.1
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: server
        capability: signatures
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography!=35,<52,>=2.6
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Public-key credential verification provider
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.2.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/cryptography
    constraint: <54,>=40
    usage: runtime
    source: https://pypi.org/pypi/fido2/2.3.0/json
    basis: declared
  - target: pypi/pyscard
    constraint: <3,>=1.9; extra == "pcsc"
    usage: possible
    source: https://pypi.org/pypi/fido2/2.3.0/json
    basis: declared
---

Check the recorded algorithm, minimum version and provider for the feature you use.
