---
schema_version: 3
description: Wrangler is the command-line tool for developing and deploying Cloudflare Workers.
description_source: https://developers.cloudflare.com/workers/wrangler/install-and-update/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
  status: pq-default
  since_version: Node.js 22.20.0 on the 22.x line
  algorithm: X25519MLKEM768
  note: The tagged Wrangler path uses Undici request types and fetch; the TypeScript SDK uses the default fetch unless supplied an override. Official Node 22.20+ on the 22.x line uses OpenSSL 3.5 defaults, which offer X25519MLKEM768. Cloudflare’s API negotiates hybrid with compatible TLS 1.3 clients. Other builds, runtimes and custom fetch transports may differ.
  sources:
    - url: https://raw.githubusercontent.com/cloudflare/workers-sdk/wrangler%404.173.1/packages/wrangler/src/cfetch/internal.ts
      title: Wrangler 4.173.1 HTTP request implementation
      published: null
      accessed: 2026-12-11
      quote: "const response = await fetch(request, { dispatcher: init?.dispatcher });"
    - url: https://raw.githubusercontent.com/cloudflare/workers-sdk/wrangler%404.173.1/packages/workers-utils/src/http-transport.ts
      title: Wrangler 4.173.1 default HTTP transport
      published: null
      accessed: 2026-12-11
      quote: return undiciFetch(input, init);
    - url: https://raw.githubusercontent.com/cloudflare/cloudflare-typescript/v7.5.0/src/client.ts
      title: Cloudflare TypeScript SDK v7.5.0 client
      published: null
      accessed: 2026-12-11
      quote: this.fetch = options.fetch ?? Shims.getDefaultFetch();
    - url: https://nodejs.org/en/blog/release/v22.20.0
      title: Node.js — Node.js 22.20.0 (LTS)
      published: null
      accessed: 2026-12-11
      quote: For official Node.js builds, or builds using the default build configuration, Node.js now bundles OpenSSL 3.5.2.
    - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
      title: SSL_CTX_set1_curves - OpenSSL Documentation
      published: null
      accessed: 2026-12-11
      quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
      title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
      published: null
      accessed: 2026-12-11
      quote: The Cloudflare API and dashboard.
    - url: https://developers.cloudflare.com/workers/wrangler/install-and-update/
      title: Install/Update Wrangler · Cloudflare Workers docs
      published: null
      accessed: 2026-12-03
      quote: We support running the Wrangler CLI with the Current, Active, and Maintenance
    - url: https://raw.githubusercontent.com/cloudflare/workers-sdk/main/packages/wrangler/src/cfetch/internal.ts
      title: Wrangler API fetch implementation
      published: null
      accessed: 2026-12-03
      quote: from "undici";
signatures:
  status: not-pq
  since_version: null
  algorithm: null
  note: For the default api.cloudflare.com service endpoint, Cloudflare documents that public-edge post-quantum authentication is still under development. Node’s signature capabilities and custom SDK transport are separate from the default endpoint’s certificate authentication.
  sources:
    - url: https://raw.githubusercontent.com/cloudflare/cloudflare-typescript/v7.5.0/src/client.ts
      title: Cloudflare TypeScript SDK v7.5.0 client
      published: null
      accessed: 2026-12-11
      quote: this.fetch = options.fetch ?? Shims.getDefaultFetch();
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
      title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
      published: null
      accessed: 2026-12-11
      quote: The Cloudflare API and dashboard.
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
      title: Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs
      published: null
      accessed: 2026-12-11
      quote: Post-quantum authentication on the connection from the visitor to Cloudflare's edge and for internal Cloudflare connections is still under development.
summary: Wrangler and Cloudflare’s TypeScript SDK can offer hybrid TLS by default on supported Node builds. The public API still uses classical certificate authentication.
last_verified: 2026-12-11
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
    accessed: 2026-12-03
    quote: We support running the Wrangler CLI with the Current, Active, and Maintenance
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/cloudflare/workers-sdk/main/packages/wrangler/src/cfetch/internal.ts
    title: Wrangler API fetch implementation
    published: null
    accessed: 2026-12-03
    quote: from "undici";
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/cloudflare/workers-sdk/wrangler%404.173.1/packages/wrangler/src/cfetch/internal.ts
    title: Wrangler 4.173.1 HTTP request implementation
    published: null
    accessed: 2026-12-11
    quote: "const response = await fetch(request, { dispatcher: init?.dispatcher });"
    id: search-gap-key-exchange-1
  - url: https://raw.githubusercontent.com/cloudflare/workers-sdk/wrangler%404.173.1/packages/workers-utils/src/http-transport.ts
    title: Wrangler 4.173.1 default HTTP transport
    published: null
    accessed: 2026-12-11
    quote: return undiciFetch(input, init);
    id: search-gap-key-exchange-2
  - url: https://raw.githubusercontent.com/cloudflare/cloudflare-typescript/v7.5.0/src/client.ts
    title: Cloudflare TypeScript SDK v7.5.0 client
    published: null
    accessed: 2026-12-11
    quote: this.fetch = options.fetch ?? Shims.getDefaultFetch();
    id: search-gap-key-exchange-3
  - url: https://nodejs.org/en/blog/release/v22.20.0
    title: Node.js — Node.js 22.20.0 (LTS)
    published: null
    accessed: 2026-12-11
    quote: For official Node.js builds, or builds using the default build configuration, Node.js now bundles OpenSSL 3.5.2.
    id: search-gap-key-exchange-4
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: 2026-12-11
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: search-gap-key-exchange-5
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: 2026-12-11
    quote: The Cloudflare API and dashboard.
    id: search-gap-key-exchange-6
  - url: https://raw.githubusercontent.com/cloudflare/cloudflare-typescript/v7.5.0/src/client.ts
    title: Cloudflare TypeScript SDK v7.5.0 client
    published: null
    accessed: 2026-12-11
    quote: this.fetch = options.fetch ?? Shims.getDefaultFetch();
    id: search-gap-signatures-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: 2026-12-11
    quote: The Cloudflare API and dashboard.
    id: search-gap-signatures-2
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
    title: Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs
    published: null
    accessed: 2026-12-11
    quote: Post-quantum authentication on the connection from the visitor to Cloudflare's edge and for internal Cloudflare connections is still under development.
    id: search-gap-signatures-3
scopes:
  - id: tls
    label: Node Wrangler outbound HTTPS
    operation: tls
    plane: data
    applies_when: Wrangler and Cloudflare’s TypeScript SDK can offer hybrid TLS by default on supported Node builds. The public API still uses classical certificate authentication.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The tagged Wrangler path uses Undici request types and fetch; the TypeScript SDK uses the default fetch unless supplied an override. Official Node 22.20+ on the 22.x line uses OpenSSL 3.5 defaults, which offer X25519MLKEM768. Cloudflare’s API negotiates hybrid with compatible TLS 1.3 clients. Other builds, runtimes and custom fetch transports may differ.
        basis: primary
        since_version: Node.js 22.20.0 on the 22.x line
        algorithm: X25519MLKEM768
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
          - search-gap-key-exchange-3
          - search-gap-key-exchange-4
          - search-gap-key-exchange-5
          - search-gap-key-exchange-6
      - role: client
        capability: signatures
        status: not-pq
        note: For the default api.cloudflare.com service endpoint, Cloudflare documents that public-edge post-quantum authentication is still under development. Node’s signature capabilities and custom SDK transport are separate from the default endpoint’s certificate authentication.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-signatures-1
          - search-gap-signatures-2
          - search-gap-signatures-3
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

Wrangler and Cloudflare’s TypeScript SDK can offer hybrid TLS by default on supported Node builds. The public API still uses classical certificate authentication.
