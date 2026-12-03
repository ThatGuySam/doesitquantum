---
schema_version: 2
id: "gcp-origin"
name: "Load balancer to backend TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls"
      title: "Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Post-quantum key exchange is supported only for frontend TLS connections"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Record the backend connection separately from the load-balancer frontend."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Google manages the load balancer. You choose and configure its backend."
docs_url: "https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls"
docs_title: "Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation"
how_to_check: "Record the backend connection separately from the load-balancer frontend."
statements:
  - url: "https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls"
    title: "Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Post-quantum key exchange is supported only for frontend TLS connections, that is, for connections between the client and the load balancer."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls
    title: Post-quantum TLS | Cloud Load Balancing | Google Cloud Documentation
    quote: Post-quantum key exchange is supported only for frontend TLS connections
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Load balancer to backend
    operation: tls
    plane: data
    applies_when: The load balancer initiates TLS to its backend.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        basis: primary
        source_refs:
          - tls-policy-1
        note: Google limits post-quantum key exchange to frontend TLS.
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Record the backend connection separately from the load-balancer frontend.

## Official statements

- [Post-quantum TLS &#124; Cloud Load Balancing &#124; Google Cloud Documentation](<https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls>) · read 2026-12-03
