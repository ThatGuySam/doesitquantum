---
schema_version: 3
id: digitalocean-app-platform
name: DigitalOcean App Platform HTTPS
ecosystem: cloud
kind: cloud-service
vendor: DigitalOcean
parent: null
uses_public_key_crypto: 'yes'
description: App Platform builds and hosts applications with a managed public HTTPS ingress.
description_source: https://docs.digitalocean.com/products/app-platform/how-to/configure-external-cdn/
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
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: The DigitalOcean demo negotiated hybrid key exchange on its default managed hostname with a compatible client.
  sources:
  - url: https://mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
    title: Observed TLS 1.3 handshake
    published: null
    accessed: '2026-12-05'
    quote: 'Negotiated TLS1.3 group: X25519MLKEM768'
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA P-256
  note: The tested App Platform hostname authenticated its TLS 1.3 handshake with ECDSA P-256.
  sources:
  - url: https://mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
    title: Observed TLS 1.3 handshake
    published: null
    accessed: '2026-12-05'
    quote: 'Signature type: ecdsa_secp256r1_sha256'
summary: A tested DigitalOcean App Platform hostname used hybrid key exchange and an ECDSA handshake signature.
confidence: observed
responsibility: provider-managed
docs_url: https://docs.digitalocean.com/products/app-platform/how-to/configure-external-cdn/
docs_title: Use an External CDN in Front of an App Platform App
console_url: https://cloud.digitalocean.com/apps
how_to_check: Test the default ingress and any custom hostname separately. An external CDN has its own TLS settings.
headline_scope: public-https
scope_sources:
- id: key-exchange-1
  url: https://mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
  title: Observed TLS 1.3 handshake
  published: null
  accessed: '2026-12-05'
  quote: 'Negotiated TLS1.3 group: X25519MLKEM768'
- id: key-exchange-2
  url: https://docs.digitalocean.com/products/app-platform/how-to/configure-external-cdn/
  title: Use an External CDN in Front of an App Platform App
  published: null
  accessed: '2026-12-05'
  quote: App Platform includes a built-in CDN powered by Cloudflare.
- id: key-exchange-3
  url: https://www.digitalocean.com/community/tutorials/ai-coding-agent-tickets-to-reviewed-pull-requests
  title: DigitalOcean App Platform demo deployment
  published: null
  accessed: '2026-12-05'
  quote: mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
- id: signatures-1
  url: https://mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
  title: Observed TLS 1.3 handshake
  published: null
  accessed: '2026-12-05'
  quote: 'Signature type: ecdsa_secp256r1_sha256'
- id: signatures-2
  url: https://docs.digitalocean.com/products/app-platform/how-to/configure-external-cdn/
  title: Use an External CDN in Front of an App Platform App
  published: null
  accessed: '2026-12-05'
  quote: App Platform includes a built-in CDN powered by Cloudflare.
scopes:
- id: public-https
  label: Observed App Platform demo ingress
  operation: tls
  plane: data
  applies_when: Client to mars-ticket-to-pr-console-6ms2v.ondigitalocean.app, the default hostname of the tested
    DigitalOcean demo.
  roles:
  - server
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  - key-exchange-2
  - key-exchange-3
  - signatures-1
  - signatures-2
  claims:
  - role: server
    capability: key_exchange
    status: pq-default
    note: The DigitalOcean demo negotiated hybrid key exchange on its default managed hostname with a compatible
      client.
    source_refs:
    - key-exchange-1
    - key-exchange-2
    - key-exchange-3
    basis: observed
    since_version: null
    algorithm: X25519MLKEM768
    endpoint: mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
    effective: '2026-12-05'
  - role: server
    capability: signatures
    status: not-pq
    note: The tested App Platform hostname authenticated its TLS 1.3 handshake with ECDSA P-256.
    source_refs:
    - signatures-1
    - signatures-2
    basis: observed
    since_version: null
    algorithm: ECDSA P-256
    endpoint: mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
    effective: '2026-12-05'
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
check:
- kind: tls
  host: mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
  port: 443
effective: Observed 2026-12-05
statement_hosts:
- docs.digitalocean.com
statements:
- url: https://docs.digitalocean.com/products/app-platform/how-to/configure-external-cdn/
  title: Use an External CDN in Front of an App Platform App
  published: null
  accessed: '2026-12-05'
  quote: App Platform includes a built-in CDN powered by Cloudflare.
  publisher: DigitalOcean
  kind: documentation
dependencies:
  - target: docker-images/digitalocean-app-platform-ubuntu-22
    constraint: Ubuntu 22 stack
    usage: possible
    phase: both
    source: https://docs.digitalocean.com/products/app-platform/reference/buildpacks/
    basis: declared
---

A tested DigitalOcean App Platform hostname used hybrid key exchange and an ECDSA handshake signature.

App Platform includes a Cloudflare-powered CDN. The observation covers the client-to-edge leg of this deployment.

## Handshake evidence

OpenSSL 3.6.5 verified the hostname and negotiated TLS 1.3 with `X25519MLKEM768` and an `ecdsa_secp256r1_sha256` handshake signature on this endpoint on December 5, 2026. To repeat the observation:

```sh
host=mars-ticket-to-pr-console-6ms2v.ondigitalocean.app
openssl s_client -connect "$host:443" -servername "$host" \
  -verify_hostname "$host" -verify_return_error -brief -tls1_3 \
  -groups X25519MLKEM768:X25519 </dev/null
```

## Default images

- App Platform buildpack build/run default image [`Ubuntu 22 stack`](https://doesitquantum.com/docker-images/digitalocean-app-platform-ubuntu-22/). App Platform detects a buildpack for source projects without a Dockerfile. The published default stack is Ubuntu 22.

## Official statements

- [Use an External CDN in Front of an App Platform App](<https://docs.digitalocean.com/products/app-platform/how-to/configure-external-cdn/>) · read 2026-12-05
