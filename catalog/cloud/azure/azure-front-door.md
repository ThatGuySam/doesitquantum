---
schema_version: 3
description: Azure Front Door routes and caches web traffic across Microsoft's edge network.
description_source: https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-front-door"
name: "Front Door client TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "SecP256r1MLKEM768 / X25519MLKEM768"
  note: "The Standard policy prefers a mutually supported hybrid group. Earlier catalog scope and release details include Standard (public announcement 2026-11-06)."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy"
      title: "TLS Key Exchange Policy - Azure Front Door | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Standard is the default key exchange policy for new and existing profiles."
    - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081"
      title: "Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3"
      published: "2026-11-06"
      accessed: "2026-12-03"
      quote: "hybrid PQC is enabled by default"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Use a TLS 1.3 client that offers a hybrid group and check custom-domain policies."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
applies_to: "new-and-existing"
effective: "Standard key exchange policy"
console_url: "https://portal.azure.com/"
how_to_check: "Check the key exchange policy on a custom domain. Front Door’s default domain uses Standard."
docs_url: "https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy"
docs_title: "TLS Key Exchange Policy - Azure Front Door | Microsoft Learn"
statement_hosts:
  - "techcommunity.microsoft.com"
statements:
  - url: "https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081"
    title: "Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3 | Microsoft Community Hub"
    publisher: "Microsoft Azure"
    published: "2026-11-06"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "The default order prefers a mutually supported hybrid group, then falls back to approved classical groups."
  - url: "https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy"
    title: "Azure Front Door TLS key exchange policy"
    published: null
    accessed: "2026-12-03"
    quote: "Standard is the default key exchange policy for new and existing profiles."
    publisher: "Microsoft Azure"
    kind: "policy"
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy
    title: TLS Key Exchange Policy - Azure Front Door | Microsoft Learn
    quote: Standard is the default key exchange policy for new and existing profiles.
    published: null
    accessed: 2026-12-03
  - id: tls-policy-2
    url: https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081
    title: Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3
    quote: hybrid PQC is enabled by default
    published: 2026-11-06
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Visitor to Front Door
    operation: tls
    plane: data
    applies_when: Inbound TLS 1.3 with the Standard key exchange policy and a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
      - tls-policy-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - tls-policy-1
          - tls-policy-2
        note: Microsoft enables hybrid key exchange with the default Standard policy.
        since_version: Standard (public announcement 2026-11-06)
        algorithm: SecP256r1MLKEM768 / X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use a TLS 1.3 client that offers a hybrid group and check custom-domain policies.

## Official statements

- [Azure Front Door now Supports Post-Quantum Resilient Hybrid TLS 1.3 &#124; Microsoft Community Hub](<https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081>) · 2026-11-06
- [Azure Front Door TLS key exchange policy](<https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy>) · read 2026-12-03
