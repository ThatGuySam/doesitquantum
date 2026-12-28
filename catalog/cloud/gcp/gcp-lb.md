---
schema_version: 3
description: Google Cloud load balancers distribute traffic across backend services.
description_source: https://docs.cloud.google.com/load-balancing/docs/use-ssl-policies
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-lb"
name: "Application and supported proxy Network Load Balancer frontends"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Hybrid key exchange has been enabled by default since October 2026."
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls"
      title: "Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "it has been enabled by default since October 2026."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/ssl-certificates"
      title: "SSL certificates overview | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "the public key algorithm (ECDSA or RSA) of the certificate that the load balancer selected."
summary: "Keep the default on application or supported global external and classic proxy network load balancers."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
applies_to: "new-and-existing"
effective: "October 2026"
console_url: "https://console.cloud.google.com/net-services/ssl-policies/list"
how_to_check: "Inspect the frontend SSL policy. A DEFERRED policy can turn off the hybrid default."
docs_url: "https://docs.cloud.google.com/load-balancing/docs/use-ssl-policies"
statements:
  - url: "https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts"
    title: "SSL policies overview | Cloud Load Balancing | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Since October 2026, it has been enabled by default in Google Cloud load balancers."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls
    title: Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation
    quote: it has been enabled by default since October 2026.
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Load balancer frontend
    operation: tls
    plane: data
    applies_when: Application or supported proxy Network Load Balancer with default TLS policy and a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - tls-policy-1
        note: Google enables hybrid key exchange on supported frontends by default from October 2026.
        since_version: 2026-10
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Keep the default on application or supported global external and classic proxy network load balancers.

## Official statements

- [SSL policies overview &#124; Cloud Load Balancing &#124; Google Cloud Documentation](<https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts>) · read 2026-12-03
