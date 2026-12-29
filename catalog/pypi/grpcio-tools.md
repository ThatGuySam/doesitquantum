---
schema_version: 3
description: gRPC Python Tools generates Python modules from Protocol Buffers definitions.
description_source: https://pypi.org/pypi/grpcio-tools/1.86.1/json
latest_known_version: 1.86.1
latest_known_version_source: https://pypi.org/pypi/grpcio-tools/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: build-time-only
  reason: The compiler reads local definitions and generates Python code for other programs.
aliases: []
registry: pypi/grpcio-tools
id: grpcio-tools
name: gRPC Python Tools
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/tools/distrib/python/grpcio_tools/README.rst
      title: gRPC Python Tools 1.86.1 README.rst
      published: null
      accessed: 2026-12-29
      quote: Command to generate project *_pb2.py modules from proto files.
    - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/tools/distrib/python/grpcio_tools/grpc_tools/protoc.py
      title: gRPC Python Tools 1.86.1 protoc.py
      published: null
      accessed: 2026-12-29
      quote: Returns a gRPC module generated from the indicated proto file.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/tools/distrib/python/grpcio_tools/README.rst
      title: gRPC Python Tools 1.86.1 README.rst
      published: null
      accessed: 2026-12-29
      quote: Command to generate project *_pb2.py modules from proto files.
    - url: https://raw.githubusercontent.com/grpc/grpc/v1.86.1/tools/distrib/python/grpcio_tools/grpc_tools/protoc.py
      title: gRPC Python Tools 1.86.1 protoc.py
      published: null
      accessed: 2026-12-29
      quote: Returns a gRPC module generated from the indicated proto file.
summary: Generating Python modules from protocol definitions performs neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/grpc/grpc
dependencies:
  - target: pypi/grpcio
    constraint: ">=1.86.1"
    usage: runtime
    source: https://pypi.org/pypi/grpcio-tools/1.86.1/json
    basis: declared
    relationship: context
    scope: The generated modules use the gRPC runtime when a separate application loads them.
  - target: pypi/protobuf
    constraint: <8.0.0,>=7.35.1
    usage: runtime
    source: https://pypi.org/pypi/grpcio-tools/1.86.1/json
    basis: declared
---

Generating Python modules from protocol definitions performs neither key exchange nor digital signing.

The [compiler interface](https://raw.githubusercontent.com/grpc/grpc/v1.86.1/tools/distrib/python/grpcio_tools/grpc_tools/protoc.py) distinguishes generated message modules from generated gRPC modules. Assess the runtime and service separately when an application uses the generated code.
