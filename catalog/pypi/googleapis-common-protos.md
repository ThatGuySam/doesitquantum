---
schema_version: 3
description: Common protobufs used in Google APIs.
description_source: https://pypi.org/pypi/googleapis-common-protos/json
latest_known_version: 1.76.0
latest_known_version_source: https://pypi.org/pypi/googleapis-common-protos/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/googleapis-common-protos
dependencies:
  - target: pypi/grpcio
    constraint: <2.0.0,>=1.59.0; extra == "grpc"
    usage: possible
    source: https://pypi.org/pypi/googleapis-common-protos/1.76.0/json
    basis: declared
  - target: pypi/protobuf
    constraint: <8.0.0,>=6.33.5
    usage: runtime
    source: https://pypi.org/pypi/googleapis-common-protos/1.76.0/json
    basis: declared
id: "googleapis-common-protos"
name: "googleapis-common-protos"
kind: "package"
ecosystem: "pypi"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/googleapis-common-protos/json"
      title: "PyPI publisher metadata for googleapis-common-protos"
      published: null
      accessed: "2026-12-03"
      quote: "Common protobufs used in Google APIs"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/googleapis-common-protos/json"
      title: "PyPI publisher metadata for googleapis-common-protos"
      published: null
      accessed: "2026-12-03"
      quote: "Common protobufs used in Google APIs"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
