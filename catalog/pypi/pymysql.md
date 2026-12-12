---
schema_version: 3
description: Pure Python MySQL Driver.
description_source: https://pypi.org/pypi/pymysql/json
latest_known_version: 1.2.4
latest_known_version_source: https://pypi.org/pypi/pymysql/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pymysql
id: "pymysql"
name: "pymysql"
kind: "package"
ecosystem: "pypi"
vendor: "PyMySQL"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This applies to the package’s own classical RSA password wrapping. TLS inherits Python ssl."
  sources:
    - url: "https://raw.githubusercontent.com/PyMySQL/PyMySQL/main/pymysql/_auth.py"
      title: "raw.githubusercontent.com · _auth.py"
      published: null
      accessed: "2026-12-03"
      quote: "def sha2_rsa_encrypt(password, salt, public_key):"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: PyMySQL 1.2.4 wraps the database connection with a Python SSL context when TLS is used. The negotiated TLS signature needs the linked OpenSSL build and server certificate. The RSA password-wrapping verdict covers a separate authentication operation.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/PyMySQL/PyMySQL/v1.2.4/pymysql/connections.py
      title: PyMySQL 1.2.4 TLS socket
      published: null
      accessed: 2026-12-11
      quote: self._sock = self.ctx.wrap_socket(self._sock, server_hostname=self.host)
    - id: search-signatures-2
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: PyMySQL 1.2.4 uses classical RSA for password wrapping. TLS is separate and depends on Python’s SSL context and the database server.
last_verified: "2026-12-07"
confidence: "primary"
headline_scope: database-auth
scope_sources:
  - url: https://raw.githubusercontent.com/PyMySQL/PyMySQL/main/pymysql/_auth.py
    title: raw.githubusercontent.com · _auth.py
    published: null
    accessed: '2026-12-03'
    quote: 'def sha2_rsa_encrypt(password, salt, public_key):'
    id: key-exchange-1
  - url: https://pypi.org/pypi/pymysql/json
    title: PyPI publisher metadata for pymysql
    published: null
    accessed: '2026-12-03'
    quote: Pure Python MySQL Driver
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/pymysql/1.2.4/json
    title: pymysql 1.2.4 registry dependency declaration
    quote: cryptography>=46.0.7
    published: null
    accessed: '2026-12-03'
  - id: provider-evidence
    url: https://raw.githubusercontent.com/PyMySQL/PyMySQL/main/pymysql/connections.py
    title: PyMySQL database TLS provider
    published: null
    accessed: '2026-12-03'
    quote: self.ctx.wrap_socket(self._sock, server_hostname=self.host)
scopes:
  - id: database-auth
    label: PyMySQL RSA password wrapping
    operation: database-auth
    plane: data
    applies_when: The documented SHA-2 plugin password-wrapping path. Network TLS is a separate Python SSLContext operation.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: This applies to the package’s own classical RSA password wrapping. TLS inherits Python ssl.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography>=46.0.7; extra == "rsa"
        applies_when: The documented SHA-2 plugin password-wrapping path. Network TLS is a separate Python SSLContext operation.
        feature: RSA authentication extra
        source_refs:
          - registry-1
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 1.2.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: database-tls
    label: PyMySQL database connection TLS
    operation: tls
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The named provider is Python ssl. Verify the linked OpenSSL version and the chosen SSLContext.
        source_refs:
          - provider-evidence
        basis: primary
        since_version: null
        algorithm: null
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: PyMySQL 1.2.4 wraps the database connection with a Python SSL context when TLS is used. The negotiated TLS signature needs the linked OpenSSL build and server certificate. The RSA password-wrapping verdict covers a separate authentication operation.
        status: unknown
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: runtime/python
        version_constraint: Installed provider and application settings
        applies_when: Review the package’s key exchange and signature paths where it is used.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The named provider is Python ssl. Verify the linked OpenSSL version and the chosen SSLContext.
dependencies:
  - target: pypi/cryptography
    constraint: '>=46.0.7; extra == "rsa"'
    usage: possible
    source: https://pypi.org/pypi/pymysql/1.2.4/json
    basis: declared
  - target: pypi/pynacl
    constraint: '>=1.6.2; extra == "ed25519"'
    usage: possible
    source: https://pypi.org/pypi/pymysql/1.2.4/json
    basis: declared
---

PyMySQL 1.2.4 uses classical RSA for password wrapping. TLS is separate and depends on Python’s SSL context and the database server.
