---
schema_version: 1
id: "azure-front-door-origin"
name: "Front Door to Azure service origin"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Microsoft scopes its current rollout to the client-facing segment."
  sources:
    - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081"
      title: "Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3"
      published: "2026-11-06"
      accessed: "2026-12-03"
      quote: "extending it to Azure service connections is the next engineering phase."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Verify origin TLS separately before counting the path as protected."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Azure manages Front Door. You choose and configure the origin."
docs_url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081"
docs_title: "Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3"
how_to_check: "Verify origin TLS separately before counting the path as protected."
---

Verify origin TLS separately before counting the path as protected.
