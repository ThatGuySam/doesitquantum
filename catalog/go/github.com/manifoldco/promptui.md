---
schema_version: 3
description: Promptui provides text prompts and selection menus for Go command-line applications.
description_source: https://raw.githubusercontent.com/manifoldco/promptui/v0.9.0/README.md
latest_known_version: v0.9.0
latest_known_version_source: https://proxy.golang.org/github.com/manifoldco/promptui/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The prompt and selection controls read and display terminal input locally.
aliases: []
registry: go/github.com/manifoldco/promptui
id: github.com/manifoldco/promptui
name: github.com/manifoldco/promptui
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
summary: The terminal controls do not exchange keys or sign data.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/manifoldco/promptui
dependencies:
  - target: go/github.com/chzyer/readline
    constraint: v0.0.0-20180603132655-2972be24d48e
    usage: runtime
    source: https://proxy.golang.org/github.com/manifoldco/promptui/@v/v0.9.0.mod
    basis: declared
    relationship: context
    scope: Terminal input and editing for the prompt.
---

The terminal controls do not exchange keys or sign data.

The [prompt implementation](https://raw.githubusercontent.com/manifoldco/promptui/v0.9.0/prompt.go) uses input and output streams. The application controls validation callbacks and any remote services it calls.
