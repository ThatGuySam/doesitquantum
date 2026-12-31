---
schema_version: 3
description: "AsyncSSH: Asynchronous SSHv2 client and server library."
description_source: https://pypi.org/pypi/asyncssh/json
latest_known_version: 2.26.0
latest_known_version_source: https://pypi.org/pypi/asyncssh/json
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-28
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
  status: "pq-default"
  since_version: "2.24.0"
  algorithm: "mlkem768x25519-sha256 and NIST-curve hybrids"
  note: "The default SSH algorithm list includes hybrid ML-KEM when the backend supports it. AsyncSSH 2.24.0 requires cryptography 48.0.1 or later, whose standard wheels support ML-KEM. A custom build, KexAlgorithms override or incompatible peer can change the result. Earlier releases could use optional liboqs."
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
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/kex_dh.py"
      title: "AsyncSSH 2.25.0 default hybrid registration"
      published: null
      accessed: "2026-12-28"
      quote: "if mlkem_available: # pragma: no branch\n        if curve25519_available: # pragma: no branch\n            register_kex_alg(b'mlkem768x25519-sha256', _KexHybridECDH,\n                             sha256, (MLKEM, b'mlkem768', Curve25519DH), True)"
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/kex.py"
      title: "AsyncSSH registration and default list"
      published: null
      accessed: "2026-12-28"
      quote: "def register_kex_alg(alg: bytes, handler: Type[Kex], hash_alg: HashType,\n                     args: Tuple, default: bool) -> None:\n    \"\"\"Register a key exchange algorithm\"\"\"\n\n    _kex_algs.append(alg)\n\n    if default:\n        _default_kex_algs.append(alg)"
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/connection.py"
      title: "AsyncSSH transport negotiation defaults"
      published: null
      accessed: "2026-12-28"
      quote: "kex_algs = _select_algs('key exchange', kex_algs_arg,\n                            cast(_AlgsArg, config.get('KexAlgorithms', ())),\n                            get_kex_algs(), get_default_kex_algs())"
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.24.0/asyncssh/kex_dh.py"
      title: "AsyncSSH 2.24.0 hybrid group registration"
      published: null
      accessed: "2026-12-28"
      quote: "register_kex_alg(b'mlkem768x25519-sha256', _KexHybridECDH,\n                         sha256, (MLKEM, b'mlkem768', Curve25519DH), True)"
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.24.0/asyncssh/crypto/pq.py"
      title: "AsyncSSH 2.24.0 PyCA backend selection"
      published: null
      accessed: "2026-12-28"
      quote: "if backend.mlkem_supported(): # pragma: no branch\n    mlkem_available = True"
    - url: "https://pypi.org/pypi/asyncssh/2.24.0/json"
      title: "AsyncSSH 2.24.0 required dependency"
      published: null
      accessed: "2026-12-28"
      quote: "cryptography>=48.0.1"
    - url: "https://raw.githubusercontent.com/pyca/cryptography/48.0.1/CHANGELOG.rst"
      title: "PyCA wheel support for ML-KEM in OpenSSL builds"
      published: null
      accessed: "2026-12-28"
      quote: "Added support for :doc:`/hazmat/primitives/asymmetric/mlkem` and\n  :doc:`/hazmat/primitives/asymmetric/mldsa` when using OpenSSL 3.5.0 or\n  later, in addition to the existing AWS-LC and BoringSSL support. This means\n  post-quantum algorithms are now available to users of our wheels."
    - url: "https://pypi.org/pypi/asyncssh/2.25.0/json"
      title: "AsyncSSH 2.25.0 required dependency"
      published: null
      accessed: "2026-12-28"
      quote: "cryptography>=48.0.1"
    - url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/crypto/pq.py"
      title: "AsyncSSH 2.25.0 PyCA backend selection"
      published: null
      accessed: "2026-12-28"
      quote: "if backend.mlkem_supported(): # pragma: no branch\n    mlkem_available = True"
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
summary: "AsyncSSH 2.24.0 and later offer hybrid ML-KEM by default with standard PyCA wheels. A compatible SSH peer is required. Host authentication is separate."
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/kex_dh.py"
    title: "AsyncSSH 2.25.0 default hybrid registration"
    published: null
    accessed: "2026-12-28"
    quote: "if mlkem_available: # pragma: no branch\n        if curve25519_available: # pragma: no branch\n            register_kex_alg(b'mlkem768x25519-sha256', _KexHybridECDH,\n                             sha256, (MLKEM, b'mlkem768', Curve25519DH), True)"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/kex.py"
    title: "AsyncSSH registration and default list"
    published: null
    accessed: "2026-12-28"
    quote: "def register_kex_alg(alg: bytes, handler: Type[Kex], hash_alg: HashType,\n                     args: Tuple, default: bool) -> None:\n    \"\"\"Register a key exchange algorithm\"\"\"\n\n    _kex_algs.append(alg)\n\n    if default:\n        _default_kex_algs.append(alg)"
  - id: "key-exchange-setup-3"
    url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/connection.py"
    title: "AsyncSSH transport negotiation defaults"
    published: null
    accessed: "2026-12-28"
    quote: "kex_algs = _select_algs('key exchange', kex_algs_arg,\n                            cast(_AlgsArg, config.get('KexAlgorithms', ())),\n                            get_kex_algs(), get_default_kex_algs())"
  - id: "key-exchange-setup-4"
    url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.24.0/asyncssh/kex_dh.py"
    title: "AsyncSSH 2.24.0 hybrid group registration"
    published: null
    accessed: "2026-12-28"
    quote: "register_kex_alg(b'mlkem768x25519-sha256', _KexHybridECDH,\n                         sha256, (MLKEM, b'mlkem768', Curve25519DH), True)"
  - id: "key-exchange-setup-5"
    url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.24.0/asyncssh/crypto/pq.py"
    title: "AsyncSSH 2.24.0 PyCA backend selection"
    published: null
    accessed: "2026-12-28"
    quote: "if backend.mlkem_supported(): # pragma: no branch\n    mlkem_available = True"
  - id: "key-exchange-setup-6"
    url: "https://pypi.org/pypi/asyncssh/2.24.0/json"
    title: "AsyncSSH 2.24.0 required dependency"
    published: null
    accessed: "2026-12-28"
    quote: "cryptography>=48.0.1"
  - id: "key-exchange-setup-7"
    url: "https://raw.githubusercontent.com/pyca/cryptography/48.0.1/CHANGELOG.rst"
    title: "PyCA wheel support for ML-KEM in OpenSSL builds"
    published: null
    accessed: "2026-12-28"
    quote: "Added support for :doc:`/hazmat/primitives/asymmetric/mlkem` and\n  :doc:`/hazmat/primitives/asymmetric/mldsa` when using OpenSSL 3.5.0 or\n  later, in addition to the existing AWS-LC and BoringSSL support. This means\n  post-quantum algorithms are now available to users of our wheels."
  - id: "key-exchange-setup-8"
    url: "https://pypi.org/pypi/asyncssh/2.25.0/json"
    title: "AsyncSSH 2.25.0 required dependency"
    published: null
    accessed: "2026-12-28"
    quote: "cryptography>=48.0.1"
  - id: "key-exchange-setup-9"
    url: "https://raw.githubusercontent.com/ronf/asyncssh/v2.25.0/asyncssh/crypto/pq.py"
    title: "AsyncSSH 2.25.0 PyCA backend selection"
    published: null
    accessed: "2026-12-28"
    quote: "if backend.mlkem_supported(): # pragma: no branch\n    mlkem_available = True"
scopes:
  - id: ssh
    label: AsyncSSH client and server transport
    operation: ssh
    plane: data
    applies_when: Client or server using the default SSH key exchange list and standard cryptography wheels.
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
        status: pq-default
        note: "The default SSH algorithm list includes hybrid ML-KEM when the backend supports it. AsyncSSH 2.24.0 requires cryptography 48.0.1 or later, whose standard wheels support ML-KEM. A custom build, KexAlgorithms override or incompatible peer can change the result. Earlier releases could use optional liboqs."
        basis: primary
        since_version: "2.24.0"
        algorithm: mlkem768x25519-sha256 and NIST-curve hybrids
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
          - key-exchange-setup-2
          - key-exchange-setup-3
          - key-exchange-setup-4
          - key-exchange-setup-5
          - key-exchange-setup-6
          - key-exchange-setup-7
          - key-exchange-setup-8
          - key-exchange-setup-9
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
        status: pq-default
        note: "The default SSH algorithm list includes hybrid ML-KEM when the backend supports it. AsyncSSH 2.24.0 requires cryptography 48.0.1 or later, whose standard wheels support ML-KEM. A custom build, KexAlgorithms override or incompatible peer can change the result. Earlier releases could use optional liboqs."
        basis: primary
        since_version: "2.24.0"
        algorithm: mlkem768x25519-sha256 and NIST-curve hybrids
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
          - key-exchange-setup-2
          - key-exchange-setup-3
          - key-exchange-setup-4
          - key-exchange-setup-5
          - key-exchange-setup-6
          - key-exchange-setup-7
          - key-exchange-setup-8
          - key-exchange-setup-9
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
        applies_when: PyCA has no usable ML-KEM backend and an optional liboqs library is available.
        feature: Alternative liboqs KEM implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: eligible
        evaluation:
          status: unresolved
          note: AsyncSSH can use liboqs when the default PyCA provider lacks ML-KEM support.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: ssh-kem
        target: pypi/cryptography
        version_constraint: cryptography>=48.0.1
        applies_when: The installed PyCA cryptography build supports ML-KEM.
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
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/cryptography
    constraint: ">=48.0.1"
    usage: runtime
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/fido2
    constraint: '>=2; extra == "fido2"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/gssapi
    constraint: '>=1.2.0; extra == "gssapi"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/ifaddr
    constraint: '>=0.2.0; extra == "ifaddr"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/pyopenssl
    constraint: '>=23.0.0; extra == "pyopenssl"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/python-pkcs11
    constraint: '>=0.7.0; extra == "pkcs11"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/pywin32
    constraint: '>=227; extra == "pywin32"'
    usage: possible
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.0.0"
    usage: runtime
    source: https://pypi.org/pypi/asyncssh/2.26.0/json
    basis: declared
---

AsyncSSH 2.24.0 and later offer hybrid ML-KEM by default with standard PyCA wheels. A compatible SSH peer is required. Host authentication is separate.
