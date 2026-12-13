---
schema_version: 3
description: Low-level, data-driven core of boto 3.
description_source: https://pypi.org/pypi/botocore/json
latest_known_version: 1.44.23
latest_known_version_source: https://pypi.org/pypi/botocore/json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/botocore
id: "botocore"
name: "botocore"
kind: "package"
ecosystem: "pypi"
vendor: "boto"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The standard botocore 1.44.22 HTTPS session uses urllib3 with a stdlib SSL context. The linked OpenSSL build and the target AWS endpoint or proxy's group selection are needed. AWS CRT paths require separate review.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/boto/botocore/1.44.22/botocore/httpsession.py
      title: botocore 1.44.22 HTTPS session
      published: null
      accessed: 2026-12-11
      quote: always use the std lib SSLContext instead of pyopenssl.
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/boto/botocore/1.44.22/botocore/httpsession.py
      title: botocore 1.44.22 HTTPS session
      published: null
      accessed: 2026-12-11
      quote: self._manager = PoolManager(**self._get_pool_manager_kwargs())
    - id: search-key-exchange-3
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The default botocore HTTPS session uses urllib3 with a stdlib SSL context. The linked OpenSSL build and endpoint or proxy certificate are needed. AWS CRT paths require separate review.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/boto/botocore/1.44.22/botocore/httpsession.py
      title: botocore 1.44.22 HTTPS session
      published: null
      accessed: 2026-12-11
      quote: always use the std lib SSLContext instead of pyopenssl.
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/boto/botocore/1.44.22/botocore/httpsession.py
      title: botocore 1.44.22 HTTPS session
      published: null
      accessed: 2026-12-11
      quote: self._manager = PoolManager(**self._get_pool_manager_kwargs())
    - id: search-signatures-3
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: Botocore 1.44.22 delegates HTTPS to urllib3 and Python’s SSL context. Hybrid key exchange and certificate verification depend on the linked OpenSSL and AWS endpoint.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/boto/botocore/develop/botocore/httpsession.py
    title: botocore HTTPS session source
    published: null
    accessed: '2026-12-03'
    quote: from urllib3.poolmanager import PoolKey
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/boto/botocore/develop/botocore/httpsession.py
    title: botocore HTTPS session source
    published: null
    accessed: '2026-12-03'
    quote: from urllib3.poolmanager import PoolKey
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/botocore/1.44.18/json
    title: botocore 1.44.18 registry dependency declaration
    quote: urllib3!=2.2.0,<3,>=1.25.4
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Botocore standard AWS HTTPS
    operation: tls
    plane: data
    applies_when: The standard urllib3 HTTP session. CRT paths use a separate backend.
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
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - search-key-exchange-3
        note: The standard botocore 1.44.22 HTTPS session uses urllib3 with a stdlib SSL context. The linked OpenSSL build and the target AWS endpoint or proxy's group selection are needed. AWS CRT paths require separate review.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
        note: The default botocore HTTPS session uses urllib3 with a stdlib SSL context. The linked OpenSSL build and endpoint or proxy certificate are needed. AWS CRT paths require separate review.
        status: unknown
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: urllib3
        target: pypi/urllib3
        version_constraint: urllib3!=2.2.0,<3,>=1.25.4
        applies_when: The standard urllib3 HTTP session. CRT paths use a separate backend.
        feature: HTTPS connection pool on the standard path
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.44.18 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/awscrt
    constraint: ==0.38.0; extra == "crt"
    usage: possible
    source: https://pypi.org/pypi/botocore/1.44.22/json
    basis: declared
  - target: pypi/jmespath
    constraint: <2.0.0,>=0.7.1
    usage: runtime
    source: https://pypi.org/pypi/botocore/1.44.22/json
    basis: declared
  - target: pypi/python-dateutil
    constraint: <3.0.0,>=2.1
    usage: runtime
    source: https://pypi.org/pypi/botocore/1.44.22/json
    basis: declared
  - target: pypi/urllib3
    constraint: "!=2.2.0,<3,>=1.25.4"
    usage: runtime
    source: https://pypi.org/pypi/botocore/1.44.22/json
    basis: declared
---

Botocore 1.44.22 delegates HTTPS to urllib3 and Python’s SSL context. Hybrid key exchange and certificate verification depend on the linked OpenSSL and AWS endpoint.
