---
schema_version: 3
description: Package discordgo provides Discord binding for Go.
description_source: https://pkg.go.dev/github.com/bwmarrin/discordgo
latest_known_version: v0.29.0
latest_known_version_source: https://proxy.golang.org/github.com/bwmarrin/discordgo/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/bwmarrin/discordgo
id: github.com/bwmarrin/discordgo
name: github.com/bwmarrin/discordgo
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/bwmarrin/discordgo
dependencies:
  - target: go/github.com/gorilla/websocket
    constraint: v1.4.2
    usage: runtime
    source: https://proxy.golang.org/github.com/bwmarrin/discordgo/@v/v0.29.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.0.0-20210421170649-83a5a9bb288b
    usage: runtime
    source: https://proxy.golang.org/github.com/bwmarrin/discordgo/@v/v0.29.0.mod
    basis: declared
---

The manifest declares github.com/gorilla/websocket, a networking dependency that can perform requests when used.
