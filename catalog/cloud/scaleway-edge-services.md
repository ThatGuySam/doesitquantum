---
schema_version: 3
id: scaleway-edge-services
name: Scaleway Edge Services HTTPS
ecosystem: cloud
kind: cloud-service
vendor: Scaleway
parent: null
uses_public_key_crypto: 'yes'
description: Scaleway Edge Services provides managed caching and HTTPS for Object Storage and Load Balancers.
description_source: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
last_verified: '2026-12-09'
status_changed: '2026-12-05'
aliases: []
applicability:
  value: applicable
  reason_code: direct
  reason: The provider terminates TLS for the public endpoint.
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: Scaleway’s pipeline quickstart and certificate reference describe HTTPS setup and certificate options. They do not publish TLS 1.3 supported groups or a hybrid default for the public edge.
  sources:
    - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
      title: Scaleway Edge Services quickstart
      published: null
      accessed: 2026-12-11
      quote: Provide an SSL/TLS certificate for your subdomain so that Edge Services can serve traffic for it over HTTPS.
    - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/reference-content/ssl-tls-certificate.mdx
      title: Scaleway Edge Services certificate reference
      published: null
      accessed: 2026-12-11
      quote: Edge Services requires that you import your certificate as a PEM-formatted certificate chain
signatures:
  status: needs-info
  since_version: null
  algorithm: null
  note: Managed Let’s Encrypt certificates use classical public chains. Scaleway also permits certificates imported via Secret Manager. The import documentation gives certificate types and PEM format, but no supported signature schemes for the broader custom-domain scope.
  sources:
    - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
      title: Scaleway Edge Services quickstart
      published: null
      accessed: 2026-12-11
      quote: Generate a free Let's Encrypt certificate, managed by Scaleway, including automatic renewals.
    - url: https://letsencrypt.org/certificates/
      title: Chains of Trust - Let's Encrypt
      published: null
      accessed: 2026-12-11
      quote: Subscriber certificates containing an ECDSA public key will be issued from one of the ECDSA intermediates
    - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/reference-content/ssl-tls-certificate.mdx
      title: Scaleway Edge Services certificate reference
      published: null
      accessed: 2026-12-11
      quote: Edge Services requires that you import your certificate as a PEM-formatted certificate chain
summary: Scaleway documents managed and imported certificates. Hybrid key exchange and post-quantum signatures remain
  unverified for this custom-domain scope.
confidence: primary
responsibility: provider-managed
docs_url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
docs_title: Scaleway Edge Services quickstart
console_url: https://console.scaleway.com/
how_to_check: Open the pipeline in the Scaleway console and check its public hostname and the certificate selected
  for it.
headline_scope: public-https
scope_sources:
  - id: key-exchange-1
    url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
    title: Scaleway Edge Services quickstart
    published: null
    accessed: 2026-12-09
    quote: Generate a free Let's Encrypt certificate, managed by Scaleway, including automatic renewals.
  - id: signatures-1
    url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
    title: Scaleway Edge Services quickstart
    published: null
    accessed: 2026-12-09
    quote: Generate a free Let's Encrypt certificate, managed by Scaleway, including automatic renewals.
  - id: custom-domain
    url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
    title: Scaleway Edge Services quickstart
    published: null
    accessed: 2026-12-09
    quote: A customizable and secure endpoint for accessing content via Edge Services, which can be set to a subdomain of your choice and secured with an SSL/TLS certificate.
  - id: trace-provider-4
    url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
    title: Scaleway managed edge certificate chain
    published: null
    accessed: 2026-12-10
    quote: Generate a free Let's Encrypt certificate, managed by Scaleway
  - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
    title: Scaleway Edge Services quickstart
    published: null
    accessed: 2026-12-11
    quote: Provide an SSL/TLS certificate for your subdomain so that Edge Services can serve traffic for it over HTTPS.
    id: search-gap-key-exchange-1
  - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/reference-content/ssl-tls-certificate.mdx
    title: Scaleway Edge Services certificate reference
    published: null
    accessed: 2026-12-11
    quote: Edge Services requires that you import your certificate as a PEM-formatted certificate chain
    id: search-gap-key-exchange-2
  - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/quickstart.mdx
    title: Scaleway Edge Services quickstart
    published: null
    accessed: 2026-12-11
    quote: Generate a free Let's Encrypt certificate, managed by Scaleway, including automatic renewals.
    id: search-gap-signatures-1
  - url: https://letsencrypt.org/certificates/
    title: Chains of Trust - Let's Encrypt
    published: null
    accessed: 2026-12-11
    quote: Subscriber certificates containing an ECDSA public key will be issued from one of the ECDSA intermediates
    id: search-gap-signatures-2
  - url: https://raw.githubusercontent.com/scaleway/docs-content/main/pages/edge-services/reference-content/ssl-tls-certificate.mdx
    title: Scaleway Edge Services certificate reference
    published: null
    accessed: 2026-12-11
    quote: Edge Services requires that you import your certificate as a PEM-formatted certificate chain
    id: search-gap-signatures-3
scopes:
  - id: public-https
    label: Scaleway Edge Services custom domain
    operation: tls
    plane: data
    applies_when: Client to the HTTPS listener of a configured Edge Services pipeline using a custom domain.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - custom-domain
    claims:
      - role: server
        capability: key_exchange
        status: needs-info
        note: Scaleway’s pipeline quickstart and certificate reference describe HTTPS setup and certificate options. They do not publish TLS 1.3 supported groups or a hybrid default for the public edge.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
      - role: server
        capability: signatures
        status: needs-info
        note: Managed Let’s Encrypt certificates use classical public chains. Scaleway also permits certificates imported via Secret Manager. The import documentation gives certificate types and PEM format, but no supported signature schemes for the broader custom-domain scope.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-signatures-1
          - search-gap-signatures-2
          - search-gap-signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Scaleway managed edge certificate chain
    operation: tls
    plane: data
    applies_when: When Edge Services is configured to use a Scaleway-managed Let’s Encrypt certificate.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: signatures
        group: transport
        target: cloud/letsencrypt
        version_constraint: The certificate chain selected for the endpoint
        applies_when: When Edge Services is configured to use a Scaleway-managed Let’s Encrypt certificate.
        feature: Scaleway managed edge certificate chain
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
statement_hosts:
- www.scaleway.com
---

Scaleway documents managed and imported certificates. Hybrid key exchange and post-quantum signatures remain unverified for this custom-domain scope.
