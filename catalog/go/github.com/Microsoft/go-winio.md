---
schema_version: 3
description: This package provides utilities for efficiently performing Win32 IO operations in Go.
description_source: https://raw.githubusercontent.com/microsoft/go-winio/v0.6.4/README.md
latest_known_version: v0.6.4
latest_known_version_source: https://proxy.golang.org/github.com/!microsoft/go-winio/@latest
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package can open Windows named pipes using Win32 I/O APIs.
aliases: []
registry: go/github.com/Microsoft/go-winio
id: github.com/Microsoft/go-winio
name: github.com/Microsoft/go-winio
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "DialPipe connects to a Windows named pipe by path."
  sources:
    - url: https://raw.githubusercontent.com/microsoft/go-winio/v0.6.4/README.md
      title: Microsoft go-winio v0.6.4 README
      published: null
      accessed: 2027-01-01
      quote: "This repository contains utilities for efficiently performing Win32 IO operations in\nGo."
    - url: https://raw.githubusercontent.com/Microsoft/go-winio/v0.6.4/pipe.go
      title: Go Windows I/O v0.6.4 named pipes
      published: null
      accessed: 2026-12-22
      quote: "DialPipe connects to a named pipe by path"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package can open Windows named pipes using Win32 I/O APIs.
last_verified: 2027-01-01
confidence: primary
upstream_url: https://github.com/Microsoft/go-winio
dependencies:
  - target: go/github.com/sirupsen/logrus
    constraint: v1.10.2
    usage: runtime
    source: https://proxy.golang.org/github.com/!microsoft/go-winio/@v/v0.6.4.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/github.com/!microsoft/go-winio/@v/v0.6.4.mod
    basis: declared
  - target: tool/windows-smb
    constraint: Remote IPC$ named pipe connection over SMB 3.1.1 with AES-GCM encryption enabled
    phase: runtime
    usage: possible
    source: https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-wpo/4de75e21-36fd-440a-859b-75accc74487c
---

The package can open Windows named pipes using Win32 I/O APIs.
