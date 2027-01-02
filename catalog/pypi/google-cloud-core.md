---
schema_version: 3
description: Google Cloud API client core library.
description_source: https://pypi.org/pypi/google-cloud-core/json
latest_known_version: 2.9.2
latest_known_version_source: https://pypi.org/pypi/google-cloud-core/json
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The client makes authenticated HTTP requests to Google Cloud APIs.
aliases: []
registry: pypi/google-cloud-core
id: google-cloud-core
name: google-cloud-core
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The Client constructor accepts an optional HTTP object for API requests."
  sources:
    - url: https://docs.cloud.google.com/python/docs/reference/google-cloud-core/latest/google.cloud.client.Client
      title: Google Cloud Python Client 2.9.2
      published: null
      accessed: 2026-12-22
      quote: "(Optional) HTTP object to make requests."
    - url: "https://raw.githubusercontent.com/googleapis/google-cloud-python/google-cloud-core-v2.9.2/packages/google-cloud-core/google/cloud/client/__init__.py"
      title: "Google Cloud Core 2.9.2 client HTTP session"
      published: null
      accessed: "2027-01-02"
      quote: "self._http_internal = google.auth.transport.requests.AuthorizedSession("
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Google Cloud Core creates an AuthorizedSession when the caller supplies no HTTP client. The transport and peer determine TLS negotiation.
last_verified: 2027-01-02
confidence: unverified
dependencies:
  - target: pypi/google-api-core
    constraint: <3.0.0,>=2.28.0
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-core/2.9.2/json
    basis: declared
  - target: pypi/google-auth
    constraint: "!=2.24.0,!=2.25.0,<3.0.0,>=2.14.1"
    usage: runtime
    source: https://pypi.org/pypi/google-cloud-core/2.9.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-core/2.9.2/json
    basis: declared
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-core/2.9.2/json
    basis: declared
  - target: pypi/grpcio-status
    constraint: <2.0.0,>=1.59.0; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-core/2.9.2/json
    basis: declared
  - target: pypi/grpcio-status
    constraint: <2.0.0,>=1.75.1; python_version >= "3.14" and extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/google-cloud-core/2.9.2/json
    basis: declared
---

Google Cloud Core creates an AuthorizedSession when the caller supplies no HTTP client. The transport and peer determine TLS negotiation.
