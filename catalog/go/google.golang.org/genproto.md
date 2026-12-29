---
schema_version: 3
description: This module contains generated Go packages for common Protocol Buffers types and Google gRPC APIs.
description_source: https://raw.githubusercontent.com/googleapis/go-genproto/6871568f69e553e9279e6b66fdb07ab955fa452c/README.md
latest_known_version: v0.0.0-20261221170044-6871568f69e5
latest_known_version_source: https://proxy.golang.org/google.golang.org/genproto/@latest
latest_known_version_checked: 2026-12-26
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/google.golang.org/genproto
dependencies:
  - target: go/cloud.google.com/go/aiplatform
    constraint: v1.128.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/appengine
    constraint: v1.18.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/bigquery
    constraint: v1.87.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/cloudtasks
    constraint: v1.22.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/container
    constraint: v1.57.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/containeranalysis
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/dataflow
    constraint: v0.19.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/dataproc/v2
    constraint: v2.31.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/documentai
    constraint: v1.53.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/domains
    constraint: v0.19.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/iam
    constraint: v1.16.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/language
    constraint: v1.21.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/logging
    constraint: v1.22.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/longrunning
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/recommender
    constraint: v1.22.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/securitycenter
    constraint: v1.50.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/servicedirectory
    constraint: v1.20.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/spanner
    constraint: v1.96.2
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/video
    constraint: v1.37.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/cloud.google.com/go/videointelligence
    constraint: v1.20.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.5.4
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/api
    constraint: v0.0.0-20261214173527-5f09e1c32006
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20261214173527-5f09e1c32006
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.86.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
id: "google.golang.org/genproto"
name: "google.golang.org/genproto"
kind: "package"
ecosystem: "go"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/googleapis/go-genproto"
      title: "googleapis/go-genproto repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Generated code for Google Cloud client libraries."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/googleapis/go-genproto"
      title: "googleapis/go-genproto repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Generated code for Google Cloud client libraries."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-26"
confidence: "primary"
statement_hosts:
  - proxy.golang.org
statements:
  - url: https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.info
    title: google.golang.org/genproto v0.0.0-20261221170044-6871568f69e5
    publisher: Go module proxy
    kind: status
    published: null
    accessed: 2026-12-29
    quote: "\"Version\":\"v0.0.0-20261221170044-6871568f69e5\""
---

No public-key cryptography in the package’s documented role.

## Official statements

- [google.golang.org/genproto v0.0.0-20261221170044-6871568f69e5](<https://proxy.golang.org/google.golang.org/genproto/@v/v0.0.0-20261221170044-6871568f69e5.info>) · read 2026-12-29
