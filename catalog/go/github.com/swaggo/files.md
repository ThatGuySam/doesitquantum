---
schema_version: 3
description: This Go package embeds Swagger UI files.
description_source: https://raw.githubusercontent.com/swaggo/files/v1.0.1/README.md
latest_known_version: v1.0.1
latest_known_version_source: https://proxy.golang.org/github.com/swaggo/files/@latest
latest_known_version_checked: 2026-12-09
status_changed: '2026-12-29'
applicability:
  value: applicable
  reason_code: dependency
  reason: The make init target invokes Git to initialize the Swagger UI submodule from an HTTPS URL.
  phase: build
aliases: []
registry: go/github.com/swaggo/files
id: github.com/swaggo/files
name: github.com/swaggo/files
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The declared submodule URL uses HTTPS. The Git installation and server determine the key exchange when make init needs to fetch assets.
  sources:
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/Makefile
      title: github.com/swaggo/files v1.0.1 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "init:\n\tgit submodule update --init --recursive"
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/.gitmodules
      title: github.com/swaggo/files v1.0.1 .gitmodules
      published: null
      accessed: '2026-12-29'
      quote: url = https://github.com/swagger-api/swagger-ui.git
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/Makefile
      title: github.com/swaggo/files v1.0.1 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "build:\n\tfileb0x fileb0x/b0x.yaml"
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/fileb0x/b0x.yaml
      title: github.com/swaggo/files v1.0.1 fileb0x/b0x.yaml
      published: null
      accessed: '2026-12-29'
      quote: 'base: "swagger-ui/dist"'
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/ab0x.go
      title: github.com/swaggo/files v1.0.1 ab0x.go
      published: null
      accessed: '2026-12-29'
      quote: FS = webdav.NewMemFS()
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The selected Git transport and remote server determine authentication for the source checkout.
  sources:
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/Makefile
      title: github.com/swaggo/files v1.0.1 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "init:\n\tgit submodule update --init --recursive"
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/.gitmodules
      title: github.com/swaggo/files v1.0.1 .gitmodules
      published: null
      accessed: '2026-12-29'
      quote: url = https://github.com/swagger-api/swagger-ui.git
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/Makefile
      title: github.com/swaggo/files v1.0.1 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "build:\n\tfileb0x fileb0x/b0x.yaml"
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/fileb0x/b0x.yaml
      title: github.com/swaggo/files v1.0.1 fileb0x/b0x.yaml
      published: null
      accessed: '2026-12-29'
      quote: 'base: "swagger-ui/dist"'
    - url: https://raw.githubusercontent.com/swaggo/files/1a833f8eb39cfbecb4025979f3a3c8b98a2f1995/ab0x.go
      title: github.com/swaggo/files v1.0.1 ab0x.go
      published: null
      accessed: '2026-12-29'
      quote: FS = webdav.NewMemFS()
summary: Runtime handlers use embedded files. The optional make init target can fetch Swagger UI over HTTPS for a source build.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/swaggo/files
dependencies:
  - target: go/golang.org/x/net
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/files/@v/v1.0.1.mod
    basis: declared
    relationship: context
    scope: The package stores embedded files in a WebDAV memory file system and provides a handler.
---

Runtime handlers use embedded files. The optional make init target can fetch Swagger UI over HTTPS for a source build.
