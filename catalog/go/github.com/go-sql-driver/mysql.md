---
schema_version: 1
id: "github.com/go-sql-driver/mysql"
name: "github.com/go-sql-driver/mysql"
kind: "package"
ecosystem: "go"
vendor: "go-sql-driver"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This applies to the driver’s RSA password wrapping. Its TLS connection inherits Go crypto/tls."
  sources:
    - url: "https://raw.githubusercontent.com/go-sql-driver/mysql/master/auth.go"
      title: "raw.githubusercontent.com · auth.go"
      published: null
      accessed: "2026-12-03"
      quote: "RegisterServerPubKey registers a server RSA public key"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls for server certificates."
  sources:
    - url: "https://github.com/go-sql-driver/mysql"
      title: "go-sql-driver/mysql repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go MySQL Driver is a MySQL driver for Go's (golang) database/sql package"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
