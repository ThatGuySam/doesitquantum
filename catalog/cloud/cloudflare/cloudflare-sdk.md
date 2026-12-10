---
schema_version: 3
description: Wrangler is the command-line tool for developing and deploying Cloudflare Workers.
description_source: https://developers.cloudflare.com/workers/wrangler/install-and-update/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "cloudflare-sdk"
name: "Wrangler and TypeScript SDK on Node.js"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Wrangler uses undici and a custom SDK fetch transport can change which groups it offers."
  sources:
    - url: "https://developers.cloudflare.com/workers/wrangler/install-and-update/"
      title: "Install/Update Wrangler · Cloudflare Workers docs"
      published: null
      accessed: "2026-12-03"
      quote: "We support running the Wrangler CLI with the Current, Active, and Maintenance"
    - url: "https://raw.githubusercontent.com/cloudflare/workers-sdk/main/packages/wrangler/src/cfetch/internal.ts"
      title: "Wrangler API fetch implementation"
      published: null
      accessed: "2026-12-03"
      quote: "from \"undici\";"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Use an official Node build with PQ-capable OpenSSL (22.20 or 24.9 on those lines) and verify the installed transport."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://developers.cloudflare.com/workers/wrangler/install-and-update/"
docs_title: "Install/Update Wrangler · Cloudflare Workers docs"
how_to_check: "Use an official Node build with PQ-capable OpenSSL (22.20 or 24.9 on those lines) and verify the installed transport."
headline_scope: tls
scope_sources:
  - url: https://developers.cloudflare.com/workers/wrangler/install-and-update/
    title: Install/Update Wrangler · Cloudflare Workers docs
    published: null
    accessed: '2026-12-03'
    quote: We support running the Wrangler CLI with the Current, Active, and Maintenance
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/cloudflare/workers-sdk/main/packages/wrangler/src/cfetch/internal.ts
    title: Wrangler API fetch implementation
    published: null
    accessed: '2026-12-03'
    quote: from "undici";
    id: key-exchange-2
scopes:
  - id: tls
    label: Node Wrangler outbound HTTPS
    operation: tls
    plane: data
    applies_when: Use an official Node build with PQ-capable OpenSSL (22.20 or 24.9 on those lines) and verify the installed transport.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Wrangler uses undici. The installed Node/OpenSSL build and selected transport determine the groups offered.
        source_refs:
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: undici
        target: npm/undici
        version_constraint: Wrangler version using the documented import
        applies_when: Use an official Node build with PQ-capable OpenSSL (22.20 or 24.9 on those lines) and verify the installed transport.
        feature: The Wrangler HTTP client
        source_refs:
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: Package use is documented. Its effective HTTPS group depends on the Node TLS stack.
---

Use an official Node build with PQ-capable OpenSSL (22.20 or 24.9 on those lines) and verify the installed transport.
