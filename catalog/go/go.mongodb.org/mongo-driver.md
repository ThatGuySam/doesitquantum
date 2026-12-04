---
schema_version: 2
id: "go.mongodb.org/mongo-driver"
name: "go.mongodb.org/mongo-driver"
kind: "package"
ecosystem: "go"
vendor: "mongodb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls or client-side encryption backend."
  sources:
    - url: "https://github.com/mongodb/mongo-go-driver"
      title: "mongodb/mongo-go-driver repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The Official Golang driver for MongoDB"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls."
  sources:
    - url: "https://github.com/mongodb/mongo-go-driver"
      title: "mongodb/mongo-go-driver repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The Official Golang driver for MongoDB"
summary: "Check Go crypto/tls or client-side encryption backend for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/mongodb/mongo-go-driver
    title: mongodb/mongo-go-driver repository description
    published: null
    accessed: '2026-12-03'
    quote: The Official Golang driver for MongoDB
    id: key-exchange-1
  - url: https://github.com/mongodb/mongo-go-driver
    title: mongodb/mongo-go-driver repository description
    published: null
    accessed: '2026-12-03'
    quote: The Official Golang driver for MongoDB
    id: signatures-1
scopes:
  - id: tls
    label: TLS database client connection
    operation: tls
    plane: data
    applies_when: Check Go crypto/tls or client-side encryption backend for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls or client-side encryption backend.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Go crypto/tls or client-side encryption backend for the effective algorithms.
