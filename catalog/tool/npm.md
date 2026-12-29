---
schema_version: 3
description: The npm CLI queries a configured package registry through npm-registry-fetch.
description_source: https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json
latest_known_version: 12.2.3
latest_known_version_source: https://registry.npmjs.org/npm/12.2.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The npm CLI queries a configured package registry through npm-registry-fetch.
aliases: []
id: npm
name: npm CLI registry client
kind: software
ecosystem: tool
vendor: npm
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json
      title: npm CLI v12.2.3 production dependencies
      published: null
      accessed: 2026-12-10
      quote: '"npm-registry-fetch": "^20.0.1"'
signatures:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json
      title: npm CLI v12.2.3 production dependencies
      published: null
      accessed: 2026-12-10
      quote: '"npm-registry-fetch": "^20.0.1"'
summary: The npm CLI queries a configured package registry through npm-registry-fetch.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: npm/npm-registry-fetch
    constraint: ^20.0.1
    source: https://registry.npmjs.org/npm/12.2.3
    basis: declared
    phase: runtime
    usage: runtime
headline_scope: install-metadata
scopes:
  - id: install-metadata
    label: npm install registry metadata requests
    operation: tls
    plane: update
    applies_when: During npm 12.2.3 installation of registry packages, Arborist uses pacote 22.0.1 to fetch uncached package metadata from an HTTPS registry.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - transport-1
      - transport-2
      - transport-3
      - transport-4
      - transport-5
      - transport-6
      - transport-7
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: tls-exchange
        group: transport
        role: client
        capability: key_exchange
        feature: npm install registry metadata requests
        target: npm/npm-registry-fetch
        version_constraint: npm-registry-fetch 20.0.1 in the npm 12.2.3 source lockfile
        applies_when: During npm 12.2.3 installation of registry packages, Arborist uses pacote 22.0.1 to fetch uncached package metadata from an HTTPS registry.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
        selection: selected
        evaluation:
          status: unresolved
          note: The installed transport, agent, registry certificate and TLS settings remain unverified. Cached or local installs may skip this request.
      - id: tls-signatures
        group: transport
        role: client
        capability: signatures
        feature: npm install registry metadata requests
        target: npm/npm-registry-fetch
        version_constraint: npm-registry-fetch 20.0.1 in the npm 12.2.3 source lockfile
        applies_when: During npm 12.2.3 installation of registry packages, Arborist uses pacote 22.0.1 to fetch uncached package metadata from an HTTPS registry.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
        selection: selected
        evaluation:
          status: unresolved
          note: The installed transport, agent, registry certificate and TLS settings remain unverified. Cached or local installs may skip this request.
scope_sources:
  - id: transport-1
    title: npm 12.2.3 install command
    url: https://raw.githubusercontent.com/npm/cli/v12.2.3/lib/commands/install.js
    published: null
    accessed: 2026-12-29
    quote: |-
      const arb = new Arborist(opts)
          await strictAllowScriptsPreflight({ arb, npm: this.npm, idealTreeOpts: opts })
          await arb.reify(opts)
  - id: transport-2
    title: npm 12.2.3 Arborist registry manifest lookup
    url: https://raw.githubusercontent.com/npm/cli/v12.2.3/workspaces/arborist/lib/arborist/build-ideal-tree.js
    published: null
    accessed: 2026-12-29
    quote: const mani = await pacote.manifest(spec, options)
  - id: transport-3
    title: npm 12.2.3 pacote lock entry
    url: https://raw.githubusercontent.com/npm/cli/v12.2.3/package-lock.json
    published: null
    accessed: 2026-12-29
    quote: |-
      "node_modules/pacote": {
            "version": "22.0.1",
  - id: transport-4
    title: npm 12.2.3 registry client lock entry
    url: https://raw.githubusercontent.com/npm/cli/v12.2.3/package-lock.json
    published: null
    accessed: 2026-12-29
    quote: |-
      "node_modules/npm-registry-fetch": {
            "version": "20.0.1",
  - id: transport-5
    title: pacote 22.0.1 registry client import
    url: https://raw.githubusercontent.com/npm/pacote/v22.0.1/lib/registry.js
    published: null
    accessed: 2026-12-29
    quote: const fetch = require('npm-registry-fetch')
  - id: transport-6
    title: pacote 22.0.1 manifest metadata lookup
    url: https://raw.githubusercontent.com/npm/pacote/v22.0.1/lib/registry.js
    published: null
    accessed: 2026-12-29
    quote: const packument = await this.packument()
  - id: transport-7
    title: pacote 22.0.1 registry request
    url: https://raw.githubusercontent.com/npm/pacote/v22.0.1/lib/registry.js
    published: null
    accessed: 2026-12-29
    quote: const res = await fetch(this.packumentUrl, {
---

The npm CLI queries a configured package registry through npm-registry-fetch.

[Upstream documentation](https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json)
