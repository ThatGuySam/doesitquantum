---
schema_version: 3
description: An Amazon S3 Transfer Manager.
description_source: https://pypi.org/pypi/s3transfer/json
latest_known_version: 0.19.5
latest_known_version_source: https://pypi.org/pypi/s3transfer/json
latest_known_version_checked: 2026-12-22
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/s3transfer
id: "s3transfer"
name: "s3transfer"
kind: "package"
ecosystem: "pypi"
vendor: "boto"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The CRT client enables TLS by default through use_ssl. The selected client and its configuration determine the algorithms."
  sources:
    - url: "https://pypi.org/pypi/s3transfer/json"
      title: "PyPI publisher metadata for s3transfer"
      published: null
      accessed: "2026-12-03"
      quote: "An Amazon S3 Transfer Manager"
    - url: https://raw.githubusercontent.com/boto/s3transfer/0.19.5/s3transfer/crt.py
      title: "s3transfer 0.19.5 CRT client TLS mode"
      published: null
      accessed: 2026-12-28
      quote: "S3RequestTlsMode.ENABLED if use_ssl else S3RequestTlsMode.DISABLED"
    - url: https://raw.githubusercontent.com/boto/s3transfer/0.19.5/s3transfer/crt.py
      title: "s3transfer 0.19.5 CRT client default"
      published: null
      accessed: 2026-12-28
      quote: "By default, SSL is used."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from botocore or AWS CRT."
  sources:
    - url: "https://pypi.org/pypi/s3transfer/json"
      title: "PyPI publisher metadata for s3transfer"
      published: null
      accessed: "2026-12-03"
      quote: "An Amazon S3 Transfer Manager"
summary: "s3transfer can use botocore or the AWS CRT client. The CRT client enables TLS by default. The selected client and settings determine the negotiated algorithms."
last_verified: "2026-12-28"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/s3transfer/json
    title: PyPI publisher metadata for s3transfer
    published: null
    accessed: '2026-12-03'
    quote: An Amazon S3 Transfer Manager
    id: key-exchange-1
  - url: https://pypi.org/pypi/s3transfer/json
    title: PyPI publisher metadata for s3transfer
    published: null
    accessed: '2026-12-03'
    quote: An Amazon S3 Transfer Manager
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/s3transfer/0.19.5/json
    title: s3transfer 0.19.5 registry dependency declaration
    quote: botocore<2.0a.0,>=1.37.4
    published: null
    accessed: '2026-12-26'
scopes:
  - id: tls
    label: S3 transfer API HTTPS
    operation: tls
    plane: data
    applies_when: The application transfers an S3 object over HTTPS.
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
        note: Inherits from botocore or AWS CRT.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: botocore
        target: pypi/botocore
        version_constraint: botocore<2.0a.0,>=1.37.4
        applies_when: The transfer uses the standard botocore S3 client.
        feature: Standard S3 request transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.19.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/botocore
    constraint: <2.0a.0,>=1.37.4
    usage: runtime
    source: https://pypi.org/pypi/s3transfer/0.19.5/json
    basis: declared
  - target: pypi/botocore
    constraint: '[crt]<2.0a.0,>=1.37.4; extra == "crt"'
    usage: possible
    source: https://pypi.org/pypi/s3transfer/0.19.5/json
    basis: declared
---

s3transfer can use botocore or the AWS CRT client. The CRT client enables TLS by default. The selected client and settings determine the negotiated algorithms.
