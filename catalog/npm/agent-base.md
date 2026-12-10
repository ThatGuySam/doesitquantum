---
schema_version: 3
description: Turn a function into an http.Agent instance.
description_source: https://registry.npmjs.org/agent-base/latest
latest_known_version: 9.0.0
latest_known_version_source: https://registry.npmjs.org/agent-base/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The base class delegates socket creation to a subclass or caller-supplied connection function.
aliases: []
registry: npm/agent-base
id: "agent-base"
name: "agent-base"
kind: "package"
ecosystem: "npm"
vendor: "TooTallNate"
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/agent-base/latest
      title: npm publisher metadata for agent-base
      published: null
      accessed: 2026-12-03
      quote: Turn a function into an `http.Agent` instance
    - url: https://raw.githubusercontent.com/TooTallNate/proxy-agents/agent-base%409.0.0/packages/agent-base/src/index.ts
      title: agent-base 9.0.0 connection callback
      published: null
      accessed: 2026-12-10
      quote: .then(() => this.connect(req, connectOpts))
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/agent-base/latest
      title: npm publisher metadata for agent-base
      published: null
      accessed: 2026-12-03
      quote: Turn a function into an `http.Agent` instance
    - url: https://raw.githubusercontent.com/TooTallNate/proxy-agents/agent-base%409.0.0/packages/agent-base/src/index.ts
      title: agent-base 9.0.0 connection callback
      published: null
      accessed: 2026-12-10
      quote: .then(() => this.connect(req, connectOpts))
summary: The caller-supplied connection function controls transport and any TLS negotiation.
last_verified: 2026-12-10
confidence: "primary"
headline_scope: tls
scope_sources:
  - id: connection
    url: https://raw.githubusercontent.com/TooTallNate/proxy-agents/agent-base%409.0.0/packages/agent-base/src/index.ts
    quote: .then(() => this.connect(req, connectOpts))
    title: agent-base 9.0.0 connection callback
    published: null
    accessed: 2026-12-10
scopes:
  - id: tls
    label: Caller-supplied connection
    operation: tls
    plane: data
    applies_when: The caller-supplied connection function controls transport and any TLS negotiation.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - connection
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

The base class delegates socket creation to a subclass or caller-supplied connection function. The caller-supplied connection function controls transport and any TLS negotiation.
