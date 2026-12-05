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
description_source: https://www.scaleway.com/en/edge-services/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
last_verified: '2026-12-05'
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
  note: The public Edge Services documentation describes certificate handling without identifying negotiated key
    exchange groups.
  sources:
  - url: https://www.scaleway.com/en/edge-services/
    title: Scaleway Edge Services
    published: null
    accessed: '2026-12-05'
    quote: a Let’s Encrypt certificate generated and managed by Scaleway, or you can import your own certificate.
signatures:
  status: needs-info
  since_version: null
  algorithm: null
  note: The available signature schemes depend on the certificate path and are undocumented for this scope.
  sources:
  - url: https://www.scaleway.com/en/edge-services/
    title: Scaleway Edge Services
    published: null
    accessed: '2026-12-05'
    quote: a Let’s Encrypt certificate generated and managed by Scaleway, or you can import your own certificate.
summary: Scaleway documents managed and imported certificates. Hybrid key exchange and post-quantum signatures remain
  unverified for this custom-domain scope.
confidence: primary
responsibility: provider-managed
docs_url: https://www.scaleway.com/en/edge-services/
docs_title: Scaleway Edge Services
console_url: https://console.scaleway.com/
how_to_check: Open the pipeline in the Scaleway console and check its public hostname and the certificate selected
  for it.
headline_scope: public-https
scope_sources:
- id: key-exchange-1
  url: https://www.scaleway.com/en/edge-services/
  title: Scaleway Edge Services
  published: null
  accessed: '2026-12-05'
  quote: a Let’s Encrypt certificate generated and managed by Scaleway, or you can import your own certificate.
- id: signatures-1
  url: https://www.scaleway.com/en/edge-services/
  title: Scaleway Edge Services
  published: null
  accessed: '2026-12-05'
  quote: a Let’s Encrypt certificate generated and managed by Scaleway, or you can import your own certificate.
- id: custom-domain
  url: https://www.scaleway.com/en/docs/edge-services/quickstart/#how-to-configure-a-custom-domain
  title: Scaleway Edge Services quickstart
  published: null
  accessed: '2026-12-05'
  quote: you can customize an Edge Services pipeline endpoint with a subdomain of your choice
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
    note: The public Edge Services documentation describes certificate handling without identifying negotiated key
      exchange groups.
    source_refs:
    - key-exchange-1
    basis: primary
    since_version: null
    algorithm: null
  - role: server
    capability: signatures
    status: needs-info
    note: The available signature schemes depend on the certificate path and are undocumented for this scope.
    source_refs:
    - signatures-1
    basis: primary
    since_version: null
    algorithm: null
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
statement_hosts:
- www.scaleway.com
---

Scaleway documents managed and imported certificates. Hybrid key exchange and post-quantum signatures remain unverified for this custom-domain scope.
