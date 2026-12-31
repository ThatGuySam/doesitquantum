---
schema_version: 3
description: The AWS SDK for Python (Boto3).
description_source: https://pypi.org/pypi/boto3/json
latest_known_version: 1.45.11
latest_known_version_source: https://pypi.org/pypi/boto3/json
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/boto3
id: "boto3"
name: "boto3"
kind: "package"
ecosystem: "pypi"
vendor: "boto"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Boto3 constructs its default session with botocore. AWS documents post-quantum TLS by default with the python.org installers for Python 3.14.6 on Windows and macOS. The installed Python runtime and configuration determine the result on other builds."
  sources:
    - url: "https://raw.githubusercontent.com/boto/boto3/1.45.11/boto3/session.py"
      title: "Boto3 1.45.11 session source"
      published: null
      accessed: "2026-12-31"
      quote: "self._session = botocore.session.get_session()"
    - url: https://pypi.org/pypi/boto3/1.45.11/json
      title: Boto3 1.45.11 on PyPI
      published: null
      accessed: 2026-12-31
      quote: "\"version\":\"1.45.11\""
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Boto3 constructs its default session with botocore. The transport, request signer and service configuration determine the algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/boto/boto3/1.45.11/boto3/session.py"
      title: "Boto3 1.45.11 session source"
      published: null
      accessed: "2026-12-31"
      quote: "self._session = botocore.session.get_session()"
summary: "Boto3 creates its default session through botocore. TLS negotiation depends on the Python build and transport configuration. AWS request signing is separate."
last_verified: "2026-12-31"
confidence: "primary"
statement_hosts:
  - "docs.aws.amazon.com"
statements:
  - url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html#pq-tls-python"
    title: "Boto3 hybrid post-quantum TLS guidance"
    published: null
    accessed: "2026-12-06"
    quote: "As of Python 3.14.6, the bundled OpenSSL 3.5.7 supports and prefers PQ TLS by default."
    publisher: "Amazon Web Services"
    kind: "documentation"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/boto/boto3/1.45.11/boto3/session.py
    title: Boto3 1.45.11 session source
    published: null
    accessed: '2026-12-31'
    quote: self._session = botocore.session.get_session()
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/boto/boto3/1.45.11/boto3/session.py
    title: Boto3 1.45.11 session source
    published: null
    accessed: '2026-12-31'
    quote: self._session = botocore.session.get_session()
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/boto3/1.45.11/json
    title: boto3 1.45.11 registry dependency declaration
    quote: botocore<1.46.0,>=1.45.11
    published: null
    accessed: '2026-12-31'
scopes:
  - id: tls
    label: Boto3 AWS API HTTPS
    operation: tls
    plane: data
    applies_when: The application sends an AWS API request over HTTPS using Boto3.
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
        note: Boto3 constructs its default session with botocore. AWS documents post-quantum TLS by default with the python.org installers for Python 3.14.6 on Windows and macOS. The installed Python runtime and configuration determine the result on other builds.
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
        version_constraint: botocore<1.46.0,>=1.45.11
        applies_when: Boto3 uses a botocore session for the service request.
        feature: Service request and HTTPS transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.45.11 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/botocore
    constraint: <1.46.0,>=1.45.11
    usage: runtime
    source: https://pypi.org/pypi/boto3/1.45.11/json
    basis: declared
  - target: pypi/botocore
    constraint: '[crt]<2.0a0,>=1.21.0; extra == "crt"'
    usage: possible
    source: https://pypi.org/pypi/boto3/1.45.11/json
    basis: declared
  - target: pypi/jmespath
    constraint: <2.0.0,>=0.7.1
    usage: runtime
    source: https://pypi.org/pypi/boto3/1.45.11/json
    basis: declared
  - target: pypi/s3transfer
    constraint: <0.20.0,>=0.19.0
    usage: runtime
    source: https://pypi.org/pypi/boto3/1.45.11/json
    basis: declared
---

Boto3 creates its default session through botocore. TLS negotiation depends on the Python build and transport configuration. AWS request signing is separate.

## Official statements

- [Boto3 hybrid post-quantum TLS guidance](<https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html#pq-tls-python>) · read 2026-12-06
