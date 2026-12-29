---
schema_version: 3
description: Uvicorn is an ASGI server for Python web applications.
description_source: https://pypi.org/pypi/uvicorn/json
latest_known_version: 0.58.0
latest_known_version_source: https://pypi.org/pypi/uvicorn/json
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/uvicorn
id: "uvicorn"
name: "uvicorn"
kind: "package"
ecosystem: "pypi"
vendor: "Kludex"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl and linked OpenSSL."
  sources:
    - url: "https://pypi.org/pypi/uvicorn/json"
      title: "PyPI publisher metadata for uvicorn"
      published: null
      accessed: "2026-12-03"
      quote: "The lightning-fast ASGI server."
    - url: "https://uvicorn.dev/settings/"
      title: "Uvicorn settings for custom TLS contexts"
      published: null
      accessed: "2026-12-16"
      quote: "pass an ssl_context_factory to uvicorn.run() or Config."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl and linked OpenSSL."
  sources:
    - url: "https://pypi.org/pypi/uvicorn/json"
      title: "PyPI publisher metadata for uvicorn"
      published: null
      accessed: "2026-12-03"
      quote: "The lightning-fast ASGI server."
summary: "Uvicorn creates a Python SSL context when serving HTTPS. The context, linked OpenSSL library and connecting client determine TLS negotiation."
last_verified: "2026-12-24"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/uvicorn/json
    title: PyPI publisher metadata for uvicorn
    published: null
    accessed: '2026-12-03'
    quote: The lightning-fast ASGI server.
    id: key-exchange-1
  - url: https://pypi.org/pypi/uvicorn/json
    title: PyPI publisher metadata for uvicorn
    published: null
    accessed: '2026-12-03'
    quote: The lightning-fast ASGI server.
    id: signatures-1
  - id: provider-evidence
    url: "https://raw.githubusercontent.com/Kludex/uvicorn/0.58.0/uvicorn/config.py"
    title: "Uvicorn 0.58.0 Python SSLContext"
    published: null
    accessed: "2026-12-24"
    quote: "ctx = ssl.SSLContext(ssl_version)"
  - url: "https://github.com/Kludex/uvicorn/releases/tag/0.58.0"
    title: "Uvicorn 0.58.0 release notes"
    published: null
    accessed: "2026-12-24"
    quote: "Version 0.58.0"
    id: "release-0-58-0"
scopes:
  - id: tls
    label: Uvicorn HTTPS listener
    operation: tls
    plane: data
    applies_when: Uvicorn handles HTTPS on its own listener.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: needs-info
        note: The named provider is Python ssl. Verify the linked OpenSSL version and the chosen SSLContext.
        source_refs:
          - provider-evidence
        basis: primary
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: requirement-1
        target: runtime/python
        version_constraint: Installed provider and application settings
        applies_when: The Uvicorn listener uses Python’s SSLContext to negotiate TLS.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The named provider is Python ssl. Verify the linked OpenSSL version and the chosen SSLContext.
dependencies:
  - target: pypi/click
    constraint: ">=7.0"
    usage: runtime
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
  - target: pypi/h11
    constraint: ">=0.8"
    usage: runtime
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
  - target: pypi/httptools
    constraint: '>=0.8.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
  - target: pypi/python-dotenv
    constraint: '>=0.13; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
  - target: pypi/pyyaml
    constraint: '>=5.1; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
  - target: pypi/uvloop
    constraint: '>=0.15.1; (sys_platform != "win32" and (sys_platform != "cygwin" and platform_python_implementation != "PyPy")) and extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
  - target: pypi/watchfiles
    constraint: '>=0.20; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
  - target: pypi/websockets
    constraint: '>=13.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/uvicorn/0.58.0/json
    basis: declared
---

Uvicorn creates a Python SSL context when serving HTTPS. The context, linked OpenSSL library and connecting client determine TLS negotiation.

[Uvicorn 0.58.0](https://raw.githubusercontent.com/Kludex/uvicorn/0.58.0/uvicorn/config.py) builds a Python SSLContext for HTTPS. Applications can also [supply their own context factory](https://uvicorn.dev/settings/).
