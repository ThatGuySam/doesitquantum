---
schema_version: 2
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
  note: "Inherits from urllib3 and Python ssl."
  sources:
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
summary: "Check urllib3 and Python ssl for the effective algorithms."
last_verified: "2026-12-03"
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
    applies_when: Check urllib3 and Python ssl for the effective algorithms.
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
        note: Inherits from urllib3 and Python ssl.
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
        applies_when: Check urllib3 and Python ssl for the effective algorithms.
        feature: Standard HTTPS connection pool
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.34.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check urllib3 and Python ssl for the effective algorithms.
