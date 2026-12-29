---
schema_version: 3
description: Requests is an HTTP client library for Python.
description_source: https://raw.githubusercontent.com/psf/requests/v2.34.2/README.md
latest_known_version: 2.34.2
latest_known_version_source: https://pypi.org/pypi/requests/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/requests
id: "requests"
name: "requests"
kind: "package"
ecosystem: "pypi"
vendor: "psf"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Requests 2.34.2 adapter imports PoolManager from urllib3. Check urllib3 and Python ssl for the negotiated TLS group."
  sources:
    - url: https://raw.githubusercontent.com/psf/requests/v2.34.2/src/requests/adapters.py
      title: Requests 2.34.2 HTTP adapter
      published: null
      accessed: 2026-12-22
      quote: "from urllib3.poolmanager import PoolManager, proxy_from_url"
    - url: "https://raw.githubusercontent.com/psf/requests/main/src/requests/adapters.py"
      title: "raw.githubusercontent.com · adapters.py"
      published: null
      accessed: "2026-12-03"
      quote: "from urllib3.poolmanager import PoolManager"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from urllib3 and Python ssl."
  sources:
    - url: "https://raw.githubusercontent.com/psf/requests/main/src/requests/adapters.py"
      title: "raw.githubusercontent.com · adapters.py"
      published: null
      accessed: "2026-12-03"
      quote: "from urllib3.poolmanager import PoolManager"
summary: "Requests 2.34.2 uses urllib3 for its standard connection pool. The adapter and Python SSL context determine which TLS groups the client offers."
last_verified: "2026-12-22"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/psf/requests/main/src/requests/adapters.py
    title: raw.githubusercontent.com · adapters.py
    published: null
    accessed: '2026-12-03'
    quote: from urllib3.poolmanager import PoolManager
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/psf/requests/main/src/requests/adapters.py
    title: raw.githubusercontent.com · adapters.py
    published: null
    accessed: '2026-12-03'
    quote: from urllib3.poolmanager import PoolManager
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/requests/2.34.2/json
    title: requests 2.34.2 registry dependency declaration
    quote: urllib3<3,>=1.26
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Requests HTTPS adapters
    operation: tls
    plane: data
    applies_when: The application uses the standard Requests HTTPS adapter.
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
        status: unknown
        note: The Requests 2.34.2 adapter imports PoolManager from urllib3. Check urllib3 and Python ssl for the negotiated TLS group.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: urllib3
        target: pypi/urllib3
        version_constraint: urllib3<3,>=1.26
        applies_when: The adapter opens HTTPS connections through the urllib3 pool manager.
        feature: Standard HTTPS connection pool
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.34.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/certifi
    constraint: ">=2023.5.7"
    usage: runtime
    source: https://pypi.org/pypi/requests/2.34.2/json
    basis: declared
  - target: pypi/chardet
    constraint: <8,>=3.0.2; extra == "use-chardet-on-py3"
    usage: possible
    source: https://pypi.org/pypi/requests/2.34.2/json
    basis: declared
  - target: pypi/charset-normalizer
    constraint: <4,>=2
    usage: runtime
    source: https://pypi.org/pypi/requests/2.34.2/json
    basis: declared
  - target: pypi/idna
    constraint: <4,>=2.5
    usage: runtime
    source: https://pypi.org/pypi/requests/2.34.2/json
    basis: declared
  - target: pypi/pysocks
    constraint: '!=1.5.7,>=1.5.6; extra == "socks"'
    usage: possible
    source: https://pypi.org/pypi/requests/2.34.2/json
    basis: declared
  - target: pypi/urllib3
    constraint: <3,>=1.26
    usage: runtime
    source: https://pypi.org/pypi/requests/2.34.2/json
    basis: declared
---

Requests 2.34.2 uses urllib3 for its standard connection pool. The adapter and Python SSL context determine which TLS groups the client offers.
