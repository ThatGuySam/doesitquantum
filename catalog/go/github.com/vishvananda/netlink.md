---
schema_version: 3
description: Package netlink provides a simple library for netlink.
description_source: https://pkg.go.dev/github.com/vishvananda/netlink
latest_known_version: v1.3.1
latest_known_version_source: https://proxy.golang.org/github.com/vishvananda/netlink/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Configures local network interfaces over kernel netlink sockets; no remote connections.
aliases: []
registry: go/github.com/vishvananda/netlink
id: github.com/vishvananda/netlink
name: github.com/vishvananda/netlink
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Configures local network interfaces over kernel netlink sockets; no remote connections.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/vishvananda/netlink
dependencies:
  - target: go/github.com/vishvananda/netns
    constraint: v0.0.5
    usage: runtime
    source: https://proxy.golang.org/github.com/vishvananda/netlink/@v/v1.3.1.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.10.0
    usage: runtime
    source: https://proxy.golang.org/github.com/vishvananda/netlink/@v/v1.3.1.mod
    basis: declared
---

Configures local network interfaces over kernel netlink sockets; no remote connections.
