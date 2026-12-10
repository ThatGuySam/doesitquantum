---
schema_version: 3
description: "AsyncSSH: Asynchronous SSHv2 client and server library."
description_source: https://pypi.org/pypi/asyncssh/json
latest_known_version: 2.24.2
latest_known_version_source: https://pypi.org/pypi/asyncssh/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/asyncssh
id: "asyncssh"
name: "asyncssh"
kind: "package"
ecosystem: "pypi"
vendor: "ronf"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2.18.0"
  algorithm: "mlkem768x25519-sha256 and NIST-curve hybrids"
  note: "First available with liboqs installed. From 2.24.0, a compatible PyCA cryptography build also enables ML-KEM without liboqs."
  sources:
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/master/docs/changes.rst"
      title: "raw.githubusercontent.com · changes.rst"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for post-quantum ML-KEM key exchange algorithms,"
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/master/docs/changes.rst"
      title: "AsyncSSH 2.24.0 release notes"
      published: "2026-06-27"
      accessed: "2026-12-03"
      quote: "Added support for ML-KEM key exchange from the PyCA cryptography package when it is available."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The published SSH public-key algorithm list remains classical."
  sources:
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.24.2/asyncssh/eddsa.py"
      title: "raw.githubusercontent.com · eddsa.py"
      published: null
      accessed: "2026-12-03"
      quote: "ssh-ed25519"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/ronf/asyncssh/master/docs/changes.rst
    title: raw.githubusercontent.com · changes.rst
    published: null
    accessed: '2026-12-03'
    quote: Added support for post-quantum ML-KEM key exchange algorithms,
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/ronf/asyncssh/master/docs/changes.rst
    title: AsyncSSH 2.24.0 release notes
    published: '2026-06-27'
    accessed: '2026-12-03'
    quote: Added support for ML-KEM key exchange from the PyCA cryptography package when it is available.
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/ronf/asyncssh/v2.24.2/asyncssh/eddsa.py
    title: raw.githubusercontent.com · eddsa.py
    published: null
    accessed: '2026-12-03'
    quote: ssh-ed25519
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/asyncssh/2.24.2/json
    title: asyncssh 2.24.2 registry dependency declaration
    quote: cryptography>=48.0.1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: ssh
    label: AsyncSSH client and server transport
    operation: ssh
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: First available with liboqs installed. From 2.24.0, a compatible PyCA cryptography build also enables ML-KEM without liboqs.
        basis: primary
        since_version: 2.18.0
        algorithm: mlkem768x25519-sha256 and NIST-curve hybrids
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: not-pq
        note: The published SSH public-key algorithm list remains classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: First available with liboqs installed. From 2.24.0, a compatible PyCA cryptography build also enables ML-KEM without liboqs.
        basis: primary
        since_version: 2.18.0
        algorithm: mlkem768x25519-sha256 and NIST-curve hybrids
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: not-pq
        note: The published SSH public-key algorithm list remains classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: ssh-kem
        target: tool/liboqs
        version_constraint: Compatible liboqs build
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Alternative liboqs KEM implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: eligible
        evaluation:
          status: unresolved
          note: The older path requires liboqs and newer versions can select PyCA cryptography.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: ssh-kem
        target: pypi/cryptography
        version_constraint: cryptography>=48.0.1
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: PyCA ML-KEM implementation
        source_refs:
          - registry-1
          - key-exchange-2
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.24.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/bcrypt
    constraint: '>=3.1.3; extra == "bcrypt"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/cryptography
    constraint: ">=48.0.1"
    usage: runtime
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/fido2
    constraint: '>=2; extra == "fido2"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/gssapi
    constraint: '>=1.2.0; extra == "gssapi"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/ifaddr
    constraint: '>=0.2.0; extra == "ifaddr"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/pyopenssl
    constraint: '>=23.0.0; extra == "pyopenssl"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/python-pkcs11
    constraint: '>=0.7.0; extra == "pkcs11"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/pywin32
    constraint: '>=227; extra == "pywin32"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.0.0"
    usage: runtime
    source: https://pypi.org/pypi/asyncssh/2.24.2/json
    basis: declared
---

Check the recorded algorithm, minimum version and provider for the feature you use.
