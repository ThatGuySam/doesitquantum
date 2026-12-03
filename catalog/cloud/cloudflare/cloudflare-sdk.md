---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "customer-configured"
docs_url: "https://developers.cloudflare.com/workers/wrangler/install-and-update/"
docs_title: "Install/Update Wrangler · Cloudflare Workers docs"
how_to_check: "Use an official Node build with PQ-capable OpenSSL (22.20 or 24.9 on those lines) and verify the installed transport."
---

Use an official Node build with PQ-capable OpenSSL (22.20 or 24.9 on those lines) and verify the installed transport.
