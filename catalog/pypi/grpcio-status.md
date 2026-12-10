---
schema_version: 3
description: Status proto mapping for gRPC.
description_source: https://pypi.org/pypi/grpcio-status/json
latest_known_version: 1.86.0
latest_known_version_source: https://pypi.org/pypi/grpcio-status/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/grpcio-status
dependencies:
  - target: pypi/googleapis-common-protos
    constraint: ">=1.5.5"
    usage: runtime
    source: https://pypi.org/pypi/grpcio-status/1.86.0/json
    basis: declared
  - target: pypi/grpcio
    constraint: ">=1.86.0"
    usage: runtime
    source: https://pypi.org/pypi/grpcio-status/1.86.0/json
    basis: declared
  - target: pypi/protobuf
    constraint: <8.0.0,>=6.33.5
    usage: runtime
    source: https://pypi.org/pypi/grpcio-status/1.86.0/json
    basis: declared
id: "grpcio-status"
name: "grpcio-status"
kind: "package"
ecosystem: "pypi"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/grpcio-status/json"
      title: "PyPI publisher metadata for grpcio-status"
      published: null
      accessed: "2026-12-03"
      quote: "Status proto mapping for gRPC"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/grpcio-status/json"
      title: "PyPI publisher metadata for grpcio-status"
      published: null
      accessed: "2026-12-03"
      quote: "Status proto mapping for gRPC"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
