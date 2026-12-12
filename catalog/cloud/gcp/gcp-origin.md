---
schema_version: 3
description: Google Cloud load balancers open connections to application backends.
description_source: https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
  status: unknown
  since_version: null
  algorithm: null
  note: Google documents backend certificates, validation rules, and constraints for RSA certificates. The backend supplies its own certificate and the rules vary by backend type. The verified sources give no complete signature-scheme policy for the load balancer’s TLS client.
  sources:
    - url: https://docs.cloud.google.com/load-balancing/docs/ssl-certificates/encryption-to-the-backends
      title: Encryption from the load balancer to the backends | Cloud Load Balancing | Google Cloud Documentation
      published: null
      accessed: 2026-12-11
      quote: For RSA certificates, starting April 28, 2025
    - url: https://docs.cloud.google.com/load-balancing/docs/ssl-certificates/encryption-to-the-backends
      title: Encryption from the load balancer to the backends | Cloud Load Balancing | Google Cloud Documentation
      published: null
      accessed: 2026-12-11
summary: Google Cloud’s documented load-balancer backend path uses classical key exchange. The frontend result does not establish backend certificate authentication.
last_verified: "2026-12-09"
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
  - id: trace-provider-2
    url: https://docs.cloud.google.com/load-balancing/docs/ssl-certificates/encryption-to-the-backends
    title: Google Cloud · Encryption to backends
    published: null
    accessed: 2026-12-10
    quote: the load balancer supports the cipher suites associated with the COMPATIBLE SSL policy profile
  - id: trace-provider-3
    url: https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts
    title: Google Cloud · SSL policies overview
    published: null
    accessed: 2026-12-10
    quote: TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
  - id: trace-provider-4
    url: https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts
    title: Google Cloud · SSL policies overview
    published: null
    accessed: 2026-12-10
    quote: TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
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
  - id: trace-2
    label: Backend TLS 1.2 ECDHE support
    operation: tls
    plane: data
    applies_when: When TLS 1.2 is negotiated to the origin and the origin selects an ECDHE suite from the Google COMPATIBLE profile.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-2
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: standard/ecdh
        version_constraint: Documented connection scope
        applies_when: When TLS 1.2 is negotiated to the origin and the origin selects an ECDHE suite from the Google COMPATIBLE profile.
        feature: Backend TLS 1.2 ECDHE support
        source_refs:
          - trace-provider-2
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-3
    label: Backend TLS 1.2 RSA authentication
    operation: tls
    plane: data
    applies_when: When a TLS 1.2 backend selects the RSA authentication suite from the COMPATIBLE profile that Google documents for this leg.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: signatures
        group: transport
        target: standard/rsa
        version_constraint: Documented connection scope
        applies_when: When a TLS 1.2 backend selects the RSA authentication suite from the COMPATIBLE profile that Google documents for this leg.
        feature: Backend TLS 1.2 RSA authentication
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-4
    label: Backend TLS 1.2 ECDSA authentication
    operation: tls
    plane: data
    applies_when: When a TLS 1.2 backend selects the ECDSA authentication suite from the COMPATIBLE profile that Google documents for this leg.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: signatures
        group: transport
        target: standard/ecdsa
        version_constraint: Documented connection scope
        applies_when: When a TLS 1.2 backend selects the ECDSA authentication suite from the COMPATIBLE profile that Google documents for this leg.
        feature: Backend TLS 1.2 ECDSA authentication
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
---

Google Cloud’s documented load-balancer backend path uses classical key exchange. The frontend result does not establish backend certificate authentication.

## Official statements

- [Post-quantum TLS &#124; Cloud Load Balancing &#124; Google Cloud Documentation](<https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls>) · read 2026-12-03

## Official statements

- [Post-quantum TLS &#124; Cloud Load Balancing &#124; Google Cloud Documentation](<https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls>) · read 2026-12-03
