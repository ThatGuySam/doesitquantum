---
schema_version: 3
id: digitalocean-spaces-cdn
name: DigitalOcean Spaces CDN HTTPS
ecosystem: cloud
kind: cloud-service
vendor: DigitalOcean
parent: null
uses_public_key_crypto: 'yes'
description: Spaces CDN serves objects from Spaces Standard Storage through edge caches.
description_source: https://docs.digitalocean.com/products/spaces/how-to/enable-cdn/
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
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: The tested provider hostname negotiated hybrid key exchange with a compatible client after CDN enablement.
  sources:
    - url: https://art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
      title: Observed TLS 1.3 handshake
      published: null
      accessed: '2026-12-05'
      quote: 'Negotiated TLS1.3 group: X25519MLKEM768'
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA P-256
  note: The tested CDN hostname authenticated its TLS 1.3 handshake with ECDSA P-256.
  sources:
    - url: https://art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
      title: Observed TLS 1.3 handshake
      published: null
      accessed: '2026-12-05'
      quote: 'Signature type: ecdsa_secp256r1_sha256'
summary: DigitalOcean reports post-quantum cipher support on the Spaces CDN. A tested CDN hostname used hybrid key exchange and an ECDSA handshake signature.
confidence: observed
responsibility: provider-managed
docs_url: https://docs.digitalocean.com/products/spaces/how-to/enable-cdn/
docs_title: How to Enable the DigitalOcean Spaces CDN
console_url: https://cloud.digitalocean.com/spaces
how_to_check: Enable the CDN and test the supplied CDN hostname. Check custom hostnames and origin connections separately.
headline_scope: public-https
scope_sources:
  - id: key-exchange-1
    url: https://art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
    title: Observed TLS 1.3 handshake
    published: null
    accessed: '2026-12-05'
    quote: 'Negotiated TLS1.3 group: X25519MLKEM768'
  - id: key-exchange-2
    url: https://docs.digitalocean.com/products/spaces/how-to/enable-cdn/
    title: How to Enable the DigitalOcean Spaces CDN
    published: null
    accessed: '2026-12-05'
    quote: Once you enable the Spaces CDN for a bucket, you can access the contents of that bucket using the edge URL
  - id: key-exchange-3
    url: https://www.digitalocean.com/blog/post-quantum-cryptography-at-digitalocean
    title: How DigitalOcean is Preparing for Post-Quantum Cryptography
    published: '2026-12-03'
    accessed: '2026-12-05'
    quote: We support PQC-safe ciphers on all DigitalOcean domains, including our Spaces Object Storage CDN product.
  - id: signatures-1
    url: https://art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
    title: Observed TLS 1.3 handshake
    published: null
    accessed: '2026-12-05'
    quote: 'Signature type: ecdsa_secp256r1_sha256'
  - id: signatures-2
    url: https://docs.digitalocean.com/products/spaces/how-to/enable-cdn/
    title: How to Enable the DigitalOcean Spaces CDN
    published: null
    accessed: '2026-12-05'
    quote: Once you enable the Spaces CDN for a bucket, you can access the contents of that bucket using the edge URL
  - id: hostname-operator
    url: https://tangled.org/aesthetic.computer/core/blob/1a1c5ac28d51acfd86e9bcdcfbacdf28891919c0/oven/REPORT.md
    title: Aesthetic Computer deployment report
    published: null
    accessed: '2026-12-05'
    quote: art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
scopes:
  - id: public-https
    label: Observed Spaces CDN edge
    operation: tls
    plane: data
    applies_when: Client to art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com after CDN enablement for its Spaces bucket.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
      - hostname-operator
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: The tested provider hostname negotiated hybrid key exchange with a compatible client after CDN enablement.
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - hostname-operator
        basis: observed
        since_version: null
        algorithm: X25519MLKEM768
        endpoint: art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
        effective: '2026-12-05'
      - role: server
        capability: signatures
        status: not-pq
        note: The tested CDN hostname authenticated its TLS 1.3 handshake with ECDSA P-256.
        source_refs:
          - signatures-1
          - signatures-2
          - hostname-operator
        basis: observed
        since_version: null
        algorithm: ECDSA P-256
        endpoint: art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
        effective: '2026-12-05'
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
check:
  - kind: tls
    host: art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
    port: 443
effective: Observed 2026-12-05
statement_hosts:
  - www.digitalocean.com
statements:
  - url: https://www.digitalocean.com/blog/post-quantum-cryptography-at-digitalocean
    title: How DigitalOcean is Preparing for Post-Quantum Cryptography
    published: '2026-12-03'
    accessed: '2026-12-05'
    quote: We support PQC-safe ciphers on all DigitalOcean domains, including our Spaces Object Storage CDN product.
    publisher: DigitalOcean
    kind: status
---

DigitalOcean reports post-quantum cipher support on the Spaces CDN. A tested CDN hostname used hybrid key exchange and an ECDSA handshake signature.

The rating applies to the public CDN edge. The Spaces API, the bucket origin, and customer-configured hostnames have their own TLS paths.

## Handshake evidence

OpenSSL 3.6.5 verified the hostname and negotiated TLS 1.3 with `X25519MLKEM768` and an `ecdsa_secp256r1_sha256` handshake signature on this endpoint on December 5, 2026. To repeat the observation:

```sh
host=art-aesthetic-computer.sfo3.cdn.digitaloceanspaces.com
openssl s_client -connect "$host:443" -servername "$host" \
  -verify_hostname "$host" -verify_return_error -brief -tls1_3 \
  -groups X25519MLKEM768:X25519 </dev/null
```

## Official statements

- [How DigitalOcean is Preparing for Post-Quantum Cryptography](<https://www.digitalocean.com/blog/post-quantum-cryptography-at-digitalocean>) · 2026-12-03
